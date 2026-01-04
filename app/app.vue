<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
useSeoMeta({
  description: 'Page description',
  meta: [
	{ name: 'description', content: 'Page description for SEO' }
  ]
})
useHead({
  htmlAttrs: {
    lang: 'fr'
  },
  titleTemplate: '%s | @here'
})


</script>
