<script setup lang="ts">
import { HOME_REDESIGN_TEXT } from '~/locales/home.redesign'
import { useLanguage } from '~/composables/useLanguage'
import { wholesaleWhatsAppUrl } from '~/lib/wholesale.whatsapp'

const { lang } = useLanguage()
const hero = computed(() => HOME_REDESIGN_TEXT[lang.value].hero)
</script>

<template>
  <section id="home-hero" class="home-hero-editorial" aria-labelledby="home-hero-title" :lang="lang === 'bm' ? 'ms' : lang">
    <picture class="home-hero-editorial__picture">
      <source media="(max-width: 767px)" type="image/webp" srcset="/images/hero/hero-home-mobile.webp" width="1080" height="1760" />
      <source media="(max-width: 767px)" type="image/jpeg" srcset="/images/hero/hero-home-mobile.jpg" width="1080" height="1760" />
      <source type="image/webp" srcset="/images/hero/hero-home-desktop.webp" width="2560" height="1200" />
      <img
        class="home-hero-editorial__image"
        src="/images/hero/hero-home-desktop.jpg"
        :alt="hero.alt"
        width="2560"
        height="1200"
        loading="eager"
        fetchpriority="high"
        decoding="async"
      />
    </picture>
    <div class="home-hero-editorial__copy">
      <p class="home-hero-editorial__signature" lang="en">FDG HOT SAUCE &amp; PASTE</p>
      <h1 id="home-hero-title" class="home-hero-editorial__title">
        <template v-if="lang === 'zh'"><span v-for="phrase in hero.heading.split('\n')" :key="phrase" class="home-hero-editorial__phrase">{{ phrase }}</span></template>
        <template v-else>{{ hero.heading }}</template>
      </h1>
      <p class="home-hero-editorial__text">
        {{ hero.body }}
      </p>
      <div class="home-hero-editorial__actions">
        <NuxtLink class="home-hero-editorial__button home-hero-editorial__button--primary" to="/stockists">
          {{ hero.stockists }}
        </NuxtLink>
        <a class="home-hero-editorial__button" :href="wholesaleWhatsAppUrl(lang)" data-portal-event="click_whatsapp_wholesale">
          {{ hero.wholesale }}
        </a>
      </div>
    </div>
  </section>
</template>
