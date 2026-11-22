<script setup lang="ts">
const props = defineProps<{ name: string }>()
const cap = computed(() => props.name.match(/ · [青绿綠红紅黄黃][盖蓋]$/u)?.[0] || '')
</script>

<template>
  <template v-if="cap">{{ name.slice(0, -cap.length) }}<span class="product-display-name__cap">{{ cap }}</span></template>
  <template v-else>{{ name }}</template>
</template>

<style scoped>
.product-display-name__cap {
  white-space: nowrap;
}
</style>
