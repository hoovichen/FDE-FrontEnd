import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { get } from 'node:http'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const denylist = /\b(?:TODO|FIXME|XXX|lorem|placeholder|Codex|Claude|dev\s+note|internal)\b|保持轻量|保留安静入口|主导航|文案|占位|设计说明|开发备注/giu
const stockistCode = /(?:#|%23|&#(?:35|x23);|\\u0023|\\x23)300-[a-z0-9]{4}\b|[a-z][a-z0-9-]+-300-[a-z0-9]{4}\b/giu
const stockistAssetCode = /^(?:[a-z][a-z0-9-]+-)?300-[a-z0-9]{4}(?:\.|$)/iu
const priceField = /["']price["']\s*:|[,{]\s*price\s*:/gu
const quote = /\b(?:RM|MYR)(?:\s|&nbsp;|&#160;|&#xA0;)*\d|\d(?:[\d,.]*)(?:\s|&nbsp;|&#160;|&#xA0;)*(?:RM|MYR)\b/giu
const offerSchema = /["']@type["']\s*:\s*["'](?:Offer|AggregateOffer)["']/gu
const sourceMapDirective = /(?:\/\/[#@]|\/\*[#@])\s*sourceMappingURL=/gu
const debugLog = /\bconsole\s*(?:\.\s*(?:log|debug)\b|\[\s*['"](?:log|debug)['"]\s*\])\s*\(/gu
const vueMarkers = new Set(['<!--[-->', '<!--]-->', '<!---->'])
const findings = new Set()

// These patterns capture only the matched technical token. Customer text is still scanned.
const htmlExceptions = [
  /<(?:input|textarea)\b(?:\s[\w:-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=`<>]+))?)*?\s(placeholder)(?=\s*=\s*["'])/gdu,
]

const nuxtChunkExceptions = [
  // Vue suspense and VNode properties.
  /\b[\w$]+\(null,[\w$]+,[\w$]+,[\w$]+\),[\w$]+\.(placeholder)(?==[\w$]+\.el\}\}else )/gdu,
  /\bif\([\w$]+\.(placeholder)(?=\)return [\w$]+\.placeholder;const )/gdu,
  /\breturn [\w$]+\.(placeholder)(?=;const [\w$]+=[\w$]+\.component;return )/gdu,
  /&&\([\w$]+\.(placeholder)(?==null,[\w$]+\([\w$]+\)\))/gdu,
  /\.ssFallback\),(placeholder)(?=:[\w$]+\.placeholder,el:)/gdu,
  /\bplaceholder:[\w$]+\.(placeholder)(?=,el:[\w$]+\.el,anchor:)/gdu,
  // NuxtImage component prop.
  /custom:\{type:Boolean,required:!1\},(placeholder)(?=:\{type:\[Boolean,String,Number,Array\])/gdu,
  /"data-nuxt-img":"",\.\.\.![\w$]+\.(placeholder)(?=\|\|[\w$]+\.value\?\{sizes:)/gdu,
  /\.value\)return!1;const [\w$]+=[\w$]+\.(placeholder)(?====""\?\[10,10\]:)/gdu,
  /\?\[10,10\]:[\w$]+\.(placeholder)(?=;if\(![\w$]+\)return!1)/gdu,
  // Vue's compiled bindings for the app's search fields and contact dock.
  /stockists-location-status",role:"status"\},[\w$]+=\["(placeholder)(?=","aria-label"\],[\w$]+=\{class:"stockists-filters")/gdu,
  /class:"stockists-search",type:"search",(placeholder)(?=:[\w$]+\.value\.searchPlaceholder,"aria-label":[\w$]+\.value\.searchPlaceholder,autocomplete:"off")/gdu,
  /"faq-group__filter"\},[\w$]+=\["value","onInput","(placeholder)(?="\])/gdu,
  /\.target\.value\),(placeholder)(?=:[\w$]+\.ui\.classicFilterPlaceholder\},null,40,)/gdu,
  /"faq-search__box"\},[\w$]+=\["(placeholder)(?=","onKeydown"\])/gdu,
  /class:"faq-search__input",type:"search",autocomplete:"off",(placeholder)(?=:[\w$]+\.value,onKeydown:)/gdu,
  /"fdg-chat__field"\},[\w$]+=\["(placeholder)(?="\],[\w$]+=\["href"\])/gdu,
  /,rows:"3",(placeholder)(?=:[\w$]+\.value\.messageHint\},null,8,)/gdu,
  // Standard Nuxt HTTP 500 fallback.
  /\.statusMessage\?\?\([\w$]+\?"Page Not Found":"(Internal)(?= Server Error"\))/gdu,
  /statusMessage:\{type:String,default:"(Internal)(?= server error"\},description:)/gdu,
]

function approvedDenylistOffsets(location, content, html) {
  const exceptions = html ? htmlExceptions : /(?:^|\/)_nuxt\/[^/]+\.js$/u.test(location) ? nuxtChunkExceptions : []
  const approved = new Set()
  for (const pattern of exceptions) {
    for (const match of content.matchAll(pattern)) approved.add(match.indices[1][0])
  }
  return approved
}

function checkContent(location, content, html) {
  if (html) {
    for (const { 0: comment, index } of content.matchAll(/<!--[\s\S]*?(?:-->|$)/gu)) {
      if (!vueMarkers.has(comment)) findings.add(`${location}:${index} unexpected HTML comment: ${comment.slice(0, 100)}`)
    }
  }

  const approved = approvedDenylistOffsets(location, content, html)
  for (const pattern of [denylist, stockistCode, priceField, quote, offerSchema, sourceMapDirective, debugLog]) {
    for (const { 0: match, index } of content.matchAll(pattern)) {
      if (pattern === denylist && approved.has(index)) continue
      const context = content.slice(Math.max(0, index - 45), index + match.length + 45)
      findings.add(`${location}:${index} unexpected ${JSON.stringify(match)} in ${JSON.stringify(context)}`)
    }
  }
}

async function checkDirectory(directory, prefix = directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  for (const entry of entries) {
    const path = `${directory}/${entry.name}`
    const location = `${prefix}/${entry.name}`
    if (stockistAssetCode.test(entry.name)) findings.add(`${location}: unexpected stockist code in public path`)
    if (entry.isSymbolicLink() || /\.map(?:\.(?:br|gz))?$/iu.test(entry.name) ||
      /\.(?:md|mdx|markdown)$/iu.test(entry.name) || entry.name.toLowerCase() === 'docs') {
      findings.add(`${location}: unexpected public file or directory`)
    } else if (entry.isDirectory()) {
      await checkDirectory(path, location)
    } else if (/\.(?:html|js|json|mjs|cjs)$/iu.test(entry.name)) {
      checkContent(location, await readFile(path, 'utf8'), /\.html$/iu.test(entry.name))
    }
  }
}

function readPage(socketPath, path, locale) {
  return new Promise((resolvePage, rejectPage) => {
    const request = get({
      socketPath,
      path,
      headers: { cookie: `lang=${locale}`, 'accept-language': locale === 'bm' ? 'ms-MY' : locale },
      timeout: 10_000,
    }, response => {
      response.setEncoding('utf8')
      let html = ''
      response.on('data', chunk => { html += chunk })
      response.on('error', rejectPage)
      response.on('end', () => {
        if (response.statusCode !== 200 || !response.headers['content-type']?.startsWith('text/html')) {
          rejectPage(new Error(`${path} (${locale}) returned HTTP ${response.statusCode}`))
          return
        }
        resolvePage(html)
      })
    })
    request.on('error', rejectPage)
    request.on('timeout', () => request.destroy(new Error(`Timed out reading ${path} (${locale})`)))
  })
}

async function checkRenderedPages(vercel) {
  const directory = await mkdtemp('/tmp/fde-leak-')
  const socketPath = `${directory}/ssr.sock`
  const entry = vercel
    ? ['--input-type=module', '--eval', `
        import { createServer } from 'node:http'
        import handler from './.vercel/output/functions/__fallback.func/index.mjs'
        createServer(handler).listen(process.env.NITRO_UNIX_SOCKET)
      `]
    : ['.output/server/index.mjs']
  const server = spawn(process.execPath, entry, {
    env: { ...process.env, NITRO_UNIX_SOCKET: socketPath },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  const closed = once(server, 'close')
  let startupOutput = ''
  const recordOutput = chunk => { startupOutput = (startupOutput + chunk).slice(-4096) }
  server.stdout.on('data', recordOutput)
  server.stderr.on('data', recordOutput)

  try {
    for (let attempt = 0; ; attempt++) {
      try {
        await readPage(socketPath, '/', 'en')
        break
      } catch (error) {
        if (!['ENOENT', 'ECONNREFUSED'].includes(error.code)) throw error
        if (attempt === 99 || server.exitCode !== null || server.signalCode !== null) {
          throw new Error(`Built Nuxt server did not start. ${startupOutput.trim()}`, { cause: error })
        }
        await delay(100)
      }
    }

    const checks = ['zh', 'en', 'bm'].flatMap(locale => (
      ['/', `/${locale}`, '/products', '/products/green-cap', '/stockists', '/stockists/ipoh', '/wholesale', '/contact',
        `/faq/${locale}`, `/blog/${locale}/hello-fire-dragon`]
        .map(path => ({ locale, path }))
    ))
    await Promise.all(checks.map(async ({ locale, path }) => {
      const html = await readPage(socketPath, path, locale)
      checkContent(`${path} (${locale})`, html, true)
    }))
    console.log(`Checked ${checks.length} rendered pages across zh, en, and bm.`)
  } finally {
    server.kill()
    await closed
    await rm(directory, { recursive: true, force: true })
  }
}

try {
  const vercel = process.argv[2] === '--vercel'
  const publicOutput = vercel ? '.vercel/output/static' : '.output/public'
  await checkDirectory(resolve('public'), 'public')
  await checkDirectory(resolve(publicOutput), publicOutput)
  await checkRenderedPages(vercel)

  if (findings.size) {
    for (const finding of findings) console.error(finding)
    throw new Error(`Public leakage check failed with ${findings.size} findings.`)
  }
  console.log(`Public leakage check passed for ${publicOutput}.`)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
