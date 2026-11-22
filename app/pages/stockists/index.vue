<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useLanguage } from '~/composables/useLanguage'
import { STOCKISTS_UI, type LangCode } from '~/locales/stockists/stockists.ui'
import { ACTIVE_STOCKISTS, stockistCityPath } from '~/lib/stockists/stockists.cities'
import { filterStockists, groupByStateCity, getCityOptions, getStateOptions, filterByStateCity, stockistCoordinates, stockistDistanceKm, type StockistCoordinates } from '~/lib/stockists/stockists.helpers'

const { lang } = useLanguage()
const l = computed(() => (lang.value as LangCode) || 'en')
const ui = computed(() => STOCKISTS_UI[l.value])

const q = ref('')
const filtersOpen = ref(false)

const stateSel = ref('')
const citySel = ref('')
const stateOptions = getStateOptions(ACTIVE_STOCKISTS)
const cityOptions = computed(() => getCityOptions(filterByStateCity(ACTIVE_STOCKISTS, stateSel.value)))
const activeCitiesCount = getCityOptions(ACTIVE_STOCKISTS).length
const filtered = computed(() => filterStockists(
    filterByStateCity(ACTIVE_STOCKISTS, stateSel.value, citySel.value), q.value
))
const grouped = computed(() => groupByStateCity(filtered.value))

watch(stateSel, () => {
    if (citySel.value && !cityOptions.value.includes(citySel.value)) citySel.value = ''
})

const origin = ref<StockistCoordinates | null>(null)
const locationStatus = ref<'idle' | 'pending' | 'denied' | 'unavailable'>('idle')
const ranked = computed(() => {
    const nearby = origin.value
    if (!nearby) return []
    return filtered.value
        .map(stockist => {
            const coordinates = stockistCoordinates(stockist)
            return { stockist, distanceKm: coordinates ? stockistDistanceKm(nearby, coordinates) : null }
        })
        .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity))
})

let stopLocation: (() => void) | undefined
function findNearby() {
    origin.value = null
    if (!navigator.geolocation) {
        locationStatus.value = 'unavailable'
        filtersOpen.value = true
        return
    }
    stopLocation?.()
    locationStatus.value = 'pending'
    let settled = false
    const timeout = window.setTimeout(() => fail('unavailable'), 3000)

    stopLocation = () => {
        settled = true
        window.clearTimeout(timeout)
    }
    function fail(status: 'denied' | 'unavailable') {
        if (settled) return
        stopLocation?.()
        locationStatus.value = status
        filtersOpen.value = true
    }

    navigator.geolocation.getCurrentPosition(({ coords }) => {
        if (settled) return
        stopLocation?.()
        origin.value = { latitude: coords.latitude, longitude: coords.longitude }
        locationStatus.value = 'idle'
    }, error => fail(error.code === 1 ? 'denied' : 'unavailable'), {
        timeout: 3000,
        maximumAge: 60000
    })
}

function clearFilters() {
    q.value = ''
    stateSel.value = ''
    citySel.value = ''
    origin.value = null
    stopLocation?.()
    locationStatus.value = 'idle'
}

onBeforeUnmount(() => stopLocation?.())

useSeoMeta({
    title: () => `${ui.value.title} - Fire Dragon`,
    description: () => ui.value.desc,
    ogTitle: () => `${ui.value.title} - Fire Dragon`,
    ogDescription: () => ui.value.desc,
    ogType: 'website',
})
</script>

<template>
    <section class="stockists-page">
        <div class="container">
            <header class="stockists-head">
                <h1 class="stockists-title">{{ ui.title }}</h1>
                <p class="stockists-desc muted">{{ ui.desc }}</p>
            </header>

            <div class="stockists-layout">
                <aside class="stockists-panel" :aria-label="ui.filters">
                    <div class="stockists-stats">
                        <div>
                            <strong>{{ filtered.length }}</strong>
                            <span>{{ ui.storesLabel }}</span>
                        </div>
                        <div>
                            <strong>{{ stateOptions.length }}</strong>
                            <span>{{ ui.regionsLabel }}</span>
                        </div>
                        <div>
                            <strong>{{ activeCitiesCount }}</strong>
                            <span>{{ ui.citiesLabel }}</span>
                        </div>
                    </div>

                    <div class="stockists-tools">
                        <div class="stockists-tool-actions">
                            <button class="stockists-nearby" type="button" data-portal-event="stockist_near_me"
                                :disabled="locationStatus === 'pending'" @click="findNearby">
                                {{ ui.nearMe }}
                            </button>
                            <button class="stockists-filter-toggle" type="button" :aria-expanded="filtersOpen"
                                aria-controls="stockists-filter-fields" @click="filtersOpen = !filtersOpen">
                                {{ ui.filters }}
                            </button>
                        </div>
                        <p v-if="locationStatus !== 'idle'" class="stockists-hint stockists-location-status" role="status">
                            {{ ui.locationStatus[locationStatus] }}
                        </p>
                        <div id="stockists-filter-fields" class="stockists-filter-fields" :class="{ 'is-open': filtersOpen }">
                            <input v-model="q" class="stockists-search" type="search" :placeholder="ui.searchPlaceholder" :aria-label="ui.searchPlaceholder"
                                autocomplete="off" />

                            <div class="stockists-filters">
                                <select v-model="stateSel" class="stockists-select" :aria-label="ui.allStates">
                                    <option value="">{{ ui.allStates }}</option>
                                    <option v-for="s in stateOptions" :key="s" :value="s">{{ s }}</option>
                                </select>

                                <select v-model="citySel" class="stockists-select" :aria-label="ui.allCities">
                                    <option value="">{{ ui.allCities }}</option>
                                    <option v-for="c in cityOptions" :key="c" :value="c">{{ ui.cityName(c) }}</option>
                                </select>

                                <button class="stockists-clear" type="button" @click="clearFilters"
                                    v-if="q || stateSel || citySel || origin">
                                    {{ ui.clear }}
                                </button>
                            </div>
                            <span class="stockists-hint muted">{{ origin ? ui.nearest : ui.groupLabel }}</span>
                        </div>
                    </div>
                </aside>

                <section v-if="origin && ranked.length" class="stockists-groups" data-stockists-ranked aria-labelledby="nearby-stockists-title">
                    <h2 id="nearby-stockists-title" class="stockists-stateTitle">{{ ui.nearest }}</h2>
                    <div class="stockists-list">
                        <StockistCard v-for="{ stockist, distanceKm } in ranked" :key="stockist.key"
                            :s="stockist" :ui="ui" :distance-km="distanceKm" />
                    </div>
                </section>

                <div v-else-if="filtered.length" class="stockists-groups">
                    <div v-for="(cities, state) in grouped" :key="state" class="stockists-state">
                        <div class="stockists-stateHead">
                            <h2 class="stockists-stateTitle">{{ state }}</h2>
                        </div>

                        <div v-for="(items, city) in cities" :key="city" class="stockists-city">
                            <h3 class="stockists-cityTitle">
                                <NuxtLink v-if="items[0]?.city" :to="stockistCityPath(city)" data-stockists-city-link>
                                    {{ ui.cityName(city) }}
                                </NuxtLink>
                                <template v-else>{{ city }}</template>
                            </h3>

                            <div class="stockists-list">
                                <StockistCard v-for="s in items" :key="s.key" :s="s" :ui="ui" />
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else class="stockists-empty">
                    <h2>{{ ui.emptyTitle }}</h2>
                    <p class="muted">{{ ui.emptyDesc }}</p>
                </div>
            </div>
            <WholesaleEntry />
        </div>
    </section>
</template>
