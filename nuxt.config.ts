// nuxt.config.ts
import { defineNuxtConfig } from 'nuxt/config'

const production = process.env.NODE_ENV === 'production'
const pure = production ? ['console.log', 'console.debug'] : []

export default defineNuxtConfig({
  compatibilityDate: '2025-10-07',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
  sourcemap: { client: false, server: false },
  vue: { compilerOptions: { comments: !production } },
  vite: { esbuild: { pure } },
  typescript: { typeCheck: true, strict: true },
  nitro: {
    sourceMap: false,
    minify: production,
    esbuild: { options: { pure } },
    serverAssets: [
      {
        baseName: 'blog',
        dir: './server/assets/content/blog'
      }
    ]
  },
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '品牌与产品介绍的门户站点' },
        { property: 'og:site_name', content: 'Brand Portal' }
      ],
      link: [{ rel: 'icon', href: '/fdicon.ico' }]
    }
  },

  // 你的全局样式保持不变
  css: [
    '@fontsource-variable/inter',

    // token and base
    '~/assets/styles/tokens/_color.css',
    '~/assets/styles/tokens/_spacing.css',
    '~/assets/styles/base/reset.css',
    '~/assets/styles/base/typography.css',

    // pages 
    '~/assets/styles/pages/home.css',
    '~/assets/styles/pages/home-redesign.css',
    '~/assets/styles/pages/products.css',
    '~/assets/styles/pages/keyproducts.css',
    '~/assets/styles/pages/reviews.css',
    '~/assets/styles/pages/contact.css',
    '~/assets/styles/pages/about.css',
    '~/assets/styles/pages/recipes.css',
    '~/assets/styles/pages/recipe-detail.css',
    '~/assets/styles/pages/blog.css',
    '~/assets/styles/pages/blog-detail.css',
    '~/assets/styles/pages/stockists.css',
    '~/assets/styles/pages/stockists-detail.css',
    '~/assets/styles/pages/legal.css',
    '~/assets/styles/pages/faq.css',

    // components
    '~/assets/styles/components/cards.css',
    '~/assets/styles/components/button.css',
    '~/assets/styles/components/cta.css',
    '~/assets/styles/components/header.css',
    '~/assets/styles/components/footer.css',
    '~/assets/styles/components/recipes.css',
    '~/assets/styles/components/blog.css',
    '~/assets/styles/components/back-to-top.css'
  ],

  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY,
    contactToEmail: process.env.CONTACT_TO_EMAIL,
    contactFromEmail: process.env.CONTACT_FROM_EMAIL,
    public: {
      siteUrl: process.env.SITE_URL || 'https://www.firedragonmy.com'
    }
  },

  modules: ['@nuxtjs/sitemap', '@nuxtjs/robots', '@nuxt/image'],

  // ✅ v6 配置：不再有 sitemap.siteUrl；xsl 为 string | false
  sitemap: {
    // 固定页面
    urls: [
      { loc: '/', priority: 1.0, changefreq: 'weekly' },
      { loc: '/about', priority: 0.8, changefreq: 'monthly' },
      { loc: '/contact', priority: 0.7, changefreq: 'monthly' },
      { loc: '/products', priority: 0.9, changefreq: 'weekly' },
      { loc: '/wholesale', priority: 0.7, changefreq: 'monthly' },
      { loc: '/reviews', priority: 0.6, changefreq: 'weekly' },
      { loc: '/recipes', priority: 0.6, changefreq: 'monthly' },
      { loc: '/faq', priority: 0.6, changefreq: 'monthly' },
      { loc: '/privacy-policy', priority: 0.5, changefreq: 'monthly' },
      { loc: '/terms', priority: 0.5, changefreq: 'monthly' },
      { loc: '/blog/zh', priority: 0.7, changefreq: 'weekly' },
      { loc: '/blog/en', priority: 0.7, changefreq: 'weekly' },
      { loc: '/blog/bm', priority: 0.7, changefreq: 'weekly' },
      { loc: '/stockists', priority: 0.6, changefreq: 'weekly' }
    ],

    defaults: {
      // lastmod 可以给定字符串；也可以省略让模块自动处理
      changefreq: 'weekly',
      priority: 0.7
    },

    // 不要用 true；可用 false（关闭）或提供自定义 XSL 路径字符串
    // xsl: '/sitemap.xsl',
    xsl: false,
    sources: [
      '/api/__sitemap__/urls'
    ],
    exclude: ['/api/**']
    // 可先省略缓存选项，避免类型不匹配
    // cacheMaxAge: 3600
  },

  robots: {
    groups: [{ userAgent: '*', allow: '/' }],
    sitemap: ['https://www.firedragonmy.com/sitemap.xml']
  },

  // 可顺便加上旧路径 301（如果你旧站是 /sitemap_index.xml）
  routeRules: {
    // 旧路径 → 新路径（永久 301）
    '/stories': { redirect: { to: '/blog/en', statusCode: 301 } },
    '/product': { redirect: { to: '/products', statusCode: 301 } },
    // （可选）把非 www 全部 301 到 www（建议在 Vercel 域名设置做，更可靠）
  },
  // 图片优化模块
  image: {
    screens: { xs: 360, sm: 640, md: 768, lg: 1024, xl: 1280 },
    quality: 60, // 默认质量
    presets: {
      productCard: {
        // 只能放允许的 modifiers（width/height/blur等），不要放 fit/format/background
        modifiers: { width: 320, height: 320, quality: 55 },
        sizes: '(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 320px'
      },
      productThumb: {
        modifiers: { width: 96, height: 96, quality: 50 },
        sizes: '(max-width: 640px) 24vw, 96px'
      },
      productDetail: {
        modifiers: { width: 960, height: 960, quality: 60 },
        sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 960px'
      }
    }
  }
})
