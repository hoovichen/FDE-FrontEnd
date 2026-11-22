<script setup lang="ts">
import { HOME_REDESIGN_TEXT, type LangCode } from '~/locales/home.redesign'
import { useLanguage } from '~/composables/useLanguage'
import { useFeaturedProducts } from '~/composables/useProducts'

const { lang } = useLanguage()
const l = computed<LangCode>(() => (lang.value as LangCode) || 'en')
const ui = computed(() => HOME_REDESIGN_TEXT[l.value].featured)
const { featured: products } = useFeaturedProducts()
</script>

<template>
  <section class="home-featured" aria-labelledby="home-featured-title">
    <h2 id="home-featured-title" class="home-featured__title">
      {{ ui.title }}
    </h2>

    <div class="home-featured__grid">
      <NuxtLink
        v-for="product in products"
        :key="product.key"
        class="home-product-tile"
        :to="`/products/${product.key}`"
      >
        <span class="home-product-tile__media">
          <NuxtImg
            class="home-product-tile__image"
            :src="product.image"
            :alt="product.name"
            width="1080"
            height="1350"
            sizes="80vw sm:25vw"
            loading="lazy"
            decoding="async"
          />
        </span>
        <span class="home-product-tile__name"><ProductDisplayName :name="product.name" /></span>
      </NuxtLink>
    </div>
  </section>
</template>
