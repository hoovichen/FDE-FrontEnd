<script setup lang="ts">
import type { StockistBase } from '~/lib/stockists/stockists.types'
import type { StockistsUiText } from '~/locales/stockists/stockists.ui'
import { buildMapsHref, formatPhoneMY } from '~/lib/stockists/stockists.helpers'

defineProps<{ s: StockistBase; ui: StockistsUiText; distanceKm?: number | null }>()
</script>

<template>
    <article :data-stockist-key="s.key" class="stockist-card">
        <a v-if="s.image" class="stockist-card__media" :href="buildMapsHref(s)"
            target="_blank" rel="noopener" data-portal-event="stockist_map_open" :aria-label="`${ui.openMaps} · ${s.name}`">
            <img :src="s.image" :alt="s.name" loading="lazy" decoding="async" />
        </a>
        <StockistMapPreview v-else :stockist="s" :label="ui.openMaps" :pending-label="ui.pinPending" />

        <div class="stockist-card__body">
            <div class="stockist-card__top">
                <div>
                    <div class="stockist-card__name">{{ s.name }}</div>
                    <div class="stockist-card__place muted">
                        <span v-if="s.city">{{ ui.cityName(s.city) }}</span>
                        <span v-if="s.city && s.state">, </span>
                        <span v-if="s.state">{{ s.state }}</span>
                    </div>
                </div>
                <div v-if="s.code" class="stockist-card__code muted">#{{ s.code }}</div>
            </div>

            <div class="stockist-card__meta muted">
                <div v-if="s.address">{{ s.address }}</div>
                <div v-else>{{ ui.addressUnavailable }}</div>
                <div v-if="s.openingHours">{{ ui.hours }} · {{ s.openingHours }}</div>
                <div v-if="distanceKm !== null && distanceKm !== undefined">{{ ui.distance(distanceKm) }}</div>
                <div v-if="s.phoneRaw">{{ formatPhoneMY(s.phoneRaw) }}</div>
            </div>

            <div class="stockist-card__actions">
                <NuxtLink :to="`/stockists/${encodeURIComponent(s.key)}`" class="stockist-card__detail"
                    :aria-label="`${ui.viewDetails} · ${s.name}`">{{ ui.viewDetails }}</NuxtLink>
                <a v-if="s.mapUrl || s.mapQuery || s.address" class="stockist-card__maps" :href="buildMapsHref(s)" target="_blank"
                    rel="noopener" data-portal-event="stockist_map_open">
                    {{ ui.openMaps }}
                </a>
            </div>
        </div>
    </article>
</template>
