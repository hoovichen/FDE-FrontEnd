<script setup lang="ts">
import { useLanguage } from '~/composables/useLanguage'
import { wholesaleWhatsAppUrl } from '~/lib/wholesale.whatsapp'
import { WHOLESALE_TEXT } from '~/locales/wholesale'
import { SEO_BASE } from '~/lib/seo.base'

const { lang } = useLanguage()
const t = computed(() => WHOLESALE_TEXT[lang.value])
useSeoMeta({ title: () => t.value.title, description: () => t.value.intro, ogTitle: () => t.value.title })
useHead(() => ({ htmlAttrs: { lang: lang.value === 'bm' ? 'ms' : lang.value }, link: [{ rel: 'canonical', href: SEO_BASE.siteUrl + '/wholesale' }] }))
</script>

<template>
  <div class="wholesale-shell">
    <article class="wholesale-page">
      <div class="wholesale-page__copy">
        <h1>{{ t.title }}</h1>
        <p>{{ t.intro }}</p>
        <a data-portal-event="click_whatsapp_wholesale" :href="wholesaleWhatsAppUrl(lang)" target="_blank" rel="noopener">{{ t.contact }}</a>
        <dl>
          <div v-for="term in t.terms" :key="term.label"><dt>{{ term.label }}</dt><dd>{{ term.value }}</dd></div>
        </dl>
      </div>
      <div class="wholesale-page__photo"><img src="/images/hero/hero-home-desktop.webp" width="2560" height="1200" alt="" /></div>
    </article>
  </div>
</template>

<style scoped>
.wholesale-shell { width: 100%; background: var(--fdg-color-white); }
.wholesale-page { max-width: 1480px; margin: auto; padding: clamp(32px,6vw,96px) clamp(20px,5vw,72px); display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.2fr); align-items: center; gap: clamp(24px,5vw,84px); color: var(--fdg-color-ink); }
.wholesale-page h1 { margin: 0; font-size: clamp(36px,4.4vw,68px); line-height: 1.04; color: var(--fdg-color-maroon); }
.wholesale-page p { color: var(--fdg-color-ink); margin: 18px 0 24px; font-size: clamp(16px,1.3vw,20px); line-height: 1.55; }
.wholesale-page a { display: inline-flex; align-items: center; min-height: 46px; padding: 9px 25px; border-radius: var(--fdg-radius-pill); background: var(--color-brand); color: white; font-weight: 700; text-decoration: none; }
.wholesale-page dl { margin: 32px 0 0; }
.wholesale-page dl div { border-top: 1px solid var(--fdg-color-border); padding: 14px 0; display: grid; grid-template-columns: minmax(8ch, .7fr) minmax(0, 1.3fr); align-items: baseline; gap: 12px; }
.wholesale-page dt { font-weight: 650; }
.wholesale-page dd { margin: 0; color: var(--fdg-color-ink); text-align: start; }
.wholesale-page__photo img { display: block; width: 100%; height: auto; aspect-ratio: 1.48; object-fit: cover; object-position: right center; }
@media (max-width: 767px) {
  .wholesale-page, .wholesale-page dl div { grid-template-columns: 1fr; }
  .wholesale-page dl div { gap: 4px; }
}
</style>
