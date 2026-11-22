import type { StockistBase } from './stockists.types'

export function normalizeText(x: string) {
  return (x || '').toLowerCase().trim()
}

export function buildMapsHref(s: StockistBase) {
  if (s.mapUrl && s.mapUrl.trim()) return s.mapUrl.trim()
  const q = [s.name, s.address, s.city, s.state].filter(Boolean).join(', ')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
}

export function filterStockists(list: StockistBase[], q: string) {
  const query = normalizeText(q)
  if (!query) return list

  return list.filter(s => {
    const hay = [
      s.name,
      s.phoneRaw,
      s.state,
      s.city,
      s.address,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return hay.includes(query)
  })
}

export type StockistsGrouped = Record<string, Record<string, StockistBase[]>>

export function groupByStateCity(list: StockistBase[]): StockistsGrouped {
  const out: StockistsGrouped = {}

  for (const s of list) {
    const state = (s.state && s.state.trim()) ? s.state.trim() : '未设置州'
    const city = (s.city && s.city.trim()) ? s.city.trim() : '未设置城市'

    out[state] ||= {}
    out[state][city] ||= []
    out[state][city].push(s)
  }

  // 让每组内部排序稳定一点
  for (const [, cities] of Object.entries(out)) {
    for (const [, items] of Object.entries(cities)) {
      items.sort((a, b) => a.name.localeCompare(b.name))
    }
  }

  return out
}

export function uniqueSorted(values: string[]) {
  return Array.from(new Set(values.filter(Boolean).map(v => v.trim())))
    .sort((a, b) => a.localeCompare(b))
}

export function getCityOptions(list: StockistBase[]) {
  return uniqueSorted(list.map(x => x.city || ''))
}

export function getStateOptions(list: StockistBase[]) {
  return uniqueSorted(list.map(x => x.state || ''))
}

export function filterByStateCity(list: StockistBase[], state?: string, city?: string) {
  const st = (state || '').trim()
  const ct = (city || '').trim()

  return list.filter(s => {
    if (st && (s.state || '').trim() !== st) return false
    if (ct && (s.city || '').trim() !== ct) return false
    return true
  })
}


export function formatPhoneMY(phoneRaw?: string) {
  const raw = phoneRaw?.trim().replace(/[() .-]/g, '') ?? ''
  const national = raw.replace(/^\+?60/, '0')
  const match = national.match(/^(011)(\d{4})(\d{4})$/) ??
    national.match(/^(01[02-9])(\d{3})(\d{4})$/) ??
    national.match(/^(03)(\d{4})(\d{4})$/) ??
    national.match(/^(0[4-79]|08[2-9])(\d{3})(\d{4})$/)
  if (!match) return null

  const [, prefix, exchange, line] = match
  return { label: `${prefix}-${exchange} ${line}`, href: `tel:+60${national.slice(1)}` }
}

export interface StockistCoordinates {
  latitude: number
  longitude: number
}

export function stockistCoordinates(stockist: StockistBase): StockistCoordinates | null {
  const match = stockist.mapQuery?.trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/)
  if (!match) return null

  const latitude = Number(match[1])
  const longitude = Number(match[2])
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null
  return { latitude, longitude }
}

export function stockistDistanceKm(origin: StockistCoordinates, destination: StockistCoordinates) {
  const radians = Math.PI / 180
  const dLat = (destination.latitude - origin.latitude) * radians
  const dLon = (destination.longitude - origin.longitude) * radians
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(origin.latitude * radians) * Math.cos(destination.latitude * radians) * Math.sin(dLon / 2) ** 2
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, a)))
}
