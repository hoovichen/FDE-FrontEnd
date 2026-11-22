<script setup lang="ts">
import { Analytics } from '@vercel/analytics/nuxt'
import { track } from '@vercel/analytics'

function trackPortalClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return
  const control = event.target.closest<HTMLElement>('a[href], button')
  if (!control || control.matches(':disabled')) return
  const action = control.dataset.portalEvent
  if (action === 'click_whatsapp_wholesale' || action === 'stockist_near_me' || action === 'stockist_map_open') {
    track(action)
    return
  }
  if (!(control instanceof HTMLAnchorElement)) return
  const host = control.hostname
  if (host === 'shopee.com.my' || host === 'www.shopee.com.my') track('click_shopee')
  else if (host === 'lazada.com.my' || host === 'www.lazada.com.my') track('click_lazada')
  else if (host === 'wa.me' || host === 'api.whatsapp.com') track('click_whatsapp_retail')
}

onMounted(() => document.addEventListener('click', trackPortalClick, true))
onBeforeUnmount(() => document.removeEventListener('click', trackPortalClick, true))
</script>

<template>
  <Analytics />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
