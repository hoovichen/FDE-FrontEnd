<script setup lang="ts">
import { useLanguage } from '~/composables/useLanguage'
import { wholesaleWhatsAppUrl } from '~/lib/wholesale.whatsapp'
import { WHOLESALE_TEXT } from '~/locales/wholesale'

const { lang } = useLanguage()
const t = computed(() => WHOLESALE_TEXT[lang.value])
</script>

<template>
  <div class="wholesale-entry">
    <p>{{ t.retailer }}</p>
    <a class="wholesale-entry__action" data-portal-event="click_whatsapp_wholesale" :href="wholesaleWhatsAppUrl(lang)" target="_blank" rel="noopener">{{ t.contact }}</a>
    <NuxtLink class="wholesale-entry__details" to="/wholesale">{{ t.details }}</NuxtLink>
  </div>
</template>

<style scoped>
.wholesale-entry { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; }
.wholesale-entry p { flex-basis: 100%; margin: 0 0 4px; font-weight: 700; color: var(--fdg-color-ink); }
.wholesale-entry__action, .wholesale-entry__details { display: inline-flex; align-items: center; min-height: 44px; color: var(--fdg-color-ink); }
.wholesale-entry__action { padding: 8px 22px; border: 1px solid rgba(16, 21, 17, .16); border-radius: var(--fdg-radius-pill); background: var(--fdg-color-white); font-weight: 650; text-decoration: none; }
.wholesale-entry__details { text-decoration: underline; text-underline-offset: 4px; }
</style>
