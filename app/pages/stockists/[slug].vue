<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '~/composables/useLanguage'
import { STOCKISTS_UI, type LangCode } from '~/locales/stockists/stockists.ui'
import { ACTIVE_STOCKISTS, STOCKIST_CITIES } from '~/lib/stockists/stockists.cities'
import { buildMapsHref, formatPhoneMY, stockistCoordinates } from '~/lib/stockists/stockists.helpers'

const route = useRoute()
const { lang } = useLanguage()
const l = computed(() => (lang.value as LangCode) || 'en')
const ui = computed(() => STOCKISTS_UI[l.value])

const slug = computed(() => String(route.params.slug || ''))

const stockist = computed(() => ACTIVE_STOCKISTS.find(s => s.key === slug.value))
const phone = computed(() => formatPhoneMY(stockist.value?.phoneRaw))
const city = computed(() => stockist.value ? undefined : STOCKIST_CITIES.find(city => city.path === `/stockists/${slug.value}`))
const cityName = computed(() => ui.value.cityName(city.value?.name || ''))
const title = computed(() => {
    if (stockist.value) return `${stockist.value.name} - ${ui.value.title}`
    if (city.value) return ui.value.cityTitle(cityName.value)
    return `${ui.value.title} - Fire Dragon`
})
const description = computed(() => city.value ? ui.value.cityDesc(cityName.value) : stockist.value?.address || ui.value.desc)
const siteUrl = String(useRuntimeConfig().public.siteUrl).replace(/\/$/, '')

useSeoMeta({
    title: () => title.value,
    description: () => description.value,
    ogTitle: () => title.value,
    ogDescription: () => description.value,
    ogType: 'website',
})

useHead(() => {
    if (stockist.value) {
        return { link: [{ rel: 'canonical', href: `${siteUrl}/stockists/${stockist.value.key}` }] }
    }
    if (!city.value) return {}
    const graph = city.value.stockists.map(store => {
        const coordinates = stockistCoordinates(store)
        const url = `${siteUrl}/stockists/${encodeURIComponent(store.key)}`
        return {
            '@type': 'Store',
            '@id': `${url}#store`,
            name: store.name,
            url,
            address: {
                '@type': 'PostalAddress',
                streetAddress: store.address,
                addressLocality: store.city,
                addressRegion: store.state,
                addressCountry: 'MY',
            },
            ...(coordinates ? { geo: { '@type': 'GeoCoordinates', ...coordinates } } : {}),
            ...(store.mapUrl ? { hasMap: store.mapUrl } : {}),
        }
    })
    return {
        link: [{ rel: 'canonical', href: siteUrl + city.value.path }],
        script: [{
            key: 'stockists-city-stores',
            type: 'application/ld+json',
            innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
        }],
    }
})
</script>

<template>
    <section v-if="city" class="stockists-page" data-stockists-city>
        <div class="container">
            <NuxtLink to="/stockists" class="stockist-back">
                <span class="stockist-back__icon">←</span>
                <span>{{ ui.backToList }}</span>
            </NuxtLink>
            <header class="stockists-head">
                <h1 class="stockists-title">{{ title }}</h1>
                <p class="stockists-desc">{{ description }}</p>
            </header>
            <div class="stockists-list">
                <StockistCard v-for="store in city.stockists" :key="store.key" :s="store" :ui="ui" />
            </div>
        </div>
    </section>
    <section v-else class="stockist-detail">
        <div class="container" v-if="stockist">
            <NuxtLink to="/stockists" class="stockist-back">
                <span class="stockist-back__icon">←</span>
                <span>{{ ui.backToList }}</span>
            </NuxtLink>

            <header class="stockist-hero">
                <p class="stockist-eyebrow">{{ ui.title }}</p>
                <h1 class="stockist-title">{{ stockist.name }}</h1>
                <p class="stockist-sub muted">
                    <span v-if="stockist.city">{{ stockist.city }}</span>
                    <span v-if="stockist.city && stockist.state"> · </span>
                    <span v-if="stockist.state">{{ stockist.state }}</span>
                </p>
            </header>

            <div class="stockist-grid">
                <aside v-if="stockist.image" class="stockist-media">
                    <figure class="stockist-photo">
                        <img :src="stockist.image" :alt="stockist.name" loading="lazy" decoding="async" />
                    </figure>
                </aside>

                <div class="stockist-info">
                    <div class="stockist-card">
                        <div class="stockist-card__title">{{ ui.address }}</div>
                        <p class="stockist-card__text">
                            {{ stockist.address || ui.addressUnavailable }}
                        </p>
                    </div>

                    <div v-if="stockist.openingHours" class="stockist-card">
                        <div class="stockist-card__title">{{ ui.hours }}</div>
                        <p class="stockist-card__text">{{ stockist.openingHours }}</p>
                    </div>

                    <div class="stockist-card" v-if="phone">
                        <div class="stockist-card__title">{{ ui.contact }}</div>
                        <p class="stockist-card__text">{{ phone.label }}</p>
                    </div>

                    <div class="stockist-card">
                        <div class="stockist-card__title">{{ ui.groupLabel }}</div>
                        <p class="stockist-card__text">
                            <span v-if="stockist.city">{{ stockist.city }}</span>
                            <span v-if="stockist.city && stockist.state">, </span>
                            <span v-if="stockist.state">{{ stockist.state }}</span>
                        </p>
                    </div>

                    <div class="stockist-actions">
                        <a v-if="stockist.mapUrl || stockist.mapQuery || stockist.address" class="btn-primary" :href="buildMapsHref(stockist)" target="_blank" rel="noopener" data-portal-event="stockist_map_open">
                            {{ ui.openMaps }}
                        </a>

                        <a v-if="phone" class="btn-ghost" :href="phone.href">
                            {{ ui.call }}
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="container" v-else>
            <h1>Not found</h1>
            <p class="muted">This stockist does not exist.</p>
        </div>
    </section>
</template>
