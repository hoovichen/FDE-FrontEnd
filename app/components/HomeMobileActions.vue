<script setup lang="ts">
import { CONTACT_SEO_BASE } from '~/lib/seo.contact'
import { FLOATING_CONTACT_TEXT } from '~/locales/floating-contact'
import { HOME_REDESIGN_TEXT } from '~/locales/home.redesign'

const { lang } = useLanguage()
const pastHero = ref(false)
const footerNear = ref(false)
const stockistsLabel = computed(() => HOME_REDESIGN_TEXT[lang.value].hero.stockists)
const message = computed(() => encodeURIComponent(FLOATING_CONTACT_TEXT[lang.value].messageHint))
let observer: IntersectionObserver | undefined

onMounted(() => {
  const hero = document.getElementById('home-hero')
  const footer = document.querySelector('footer.footer')
  if (!hero || !footer) return

  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === hero) pastHero.value = entry.boundingClientRect.bottom <= 0
      if (entry.target === footer) footerNear.value = entry.isIntersecting
    }
  })
  observer.observe(hero)
  observer.observe(footer)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div v-if="pastHero && !footerNear" class="home-mobile-actions">
    <NuxtLink class="home-hero-editorial__button home-hero-editorial__button--primary" to="/stockists">
      {{ stockistsLabel }}
    </NuxtLink>
    <a
      class="home-hero-editorial__button"
      :href="`https://wa.me/${CONTACT_SEO_BASE.waNumber}?text=${message}`"
      data-portal-event="click_whatsapp_retail"
      target="_blank"
      rel="noopener"
    >
      WhatsApp
    </a>
  </div>
</template>
