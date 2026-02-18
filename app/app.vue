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

const appConfig = useAppConfig()

useHead({
  htmlAttrs: {
    lang: 'fr'
  },
  titleTemplate: (chunk) => {
    return chunk ? `${chunk} | ${appConfig.name}` : appConfig.name
  }
})


</script>
