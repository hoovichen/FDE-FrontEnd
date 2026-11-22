import { STOCKISTS_BASE } from './stockists.data'
import { getCityOptions } from './stockists.helpers'

export const ACTIVE_STOCKISTS = STOCKISTS_BASE.filter(stockist => stockist.active)

export function stockistCityPath(city: string) {
  return `/stockists/${city.toLowerCase().replaceAll(' ', '-')}`
}

export const STOCKIST_CITIES = getCityOptions(ACTIVE_STOCKISTS).map(name => ({
  name,
  path: stockistCityPath(name),
  stockists: ACTIVE_STOCKISTS.filter(stockist => stockist.city?.trim() === name)
}))
