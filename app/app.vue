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


const authStore = useAuthStore()

const { data: channels, pending, error } = await useFetch(`${import.meta.env.VITE_API_URL}/channels`,
  {
    // headers: {
    //   Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`
    // }
  }
)

</script>
