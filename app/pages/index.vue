<script setup lang="ts">
import { useSeoPage } from '~/composables/useSeoPage'
import { HOME_TEXT } from '~/locales/seo.home'
import { Analytics } from '@vercel/analytics/nuxt'
import { SpeedInsights } from "@vercel/speed-insights/nuxt"
definePageMeta({
  alias: ['/zh', '/en', '/bm'],
  middleware(to) {
    const locale = to.path.split('/')[1] || to.query.lang
    if (locale === 'zh' || locale === 'en' || locale === 'bm') {
      useState<string>('lang').value = locale
      useCookie('lang', { sameSite: 'lax', path: '/' }).value = locale
      if (import.meta.client) localStorage.setItem('lang', locale)
    }
  }
})

const { apply } = useSeoPage(HOME_TEXT, {
  ogImage: '/logo-3-topic.png', // 可复用默认图也行
  path: '/'                          // 用于 canonical
})
apply()

onMounted(() => {
  document.documentElement.classList.add('js-ready')
})
</script>

<template>
  <Analytics />
  <SpeedInsights />
  <HomeRedesign />
</template>
