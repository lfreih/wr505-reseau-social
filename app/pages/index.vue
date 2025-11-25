<template>
    <p>Accueil</p>
    <ul>
      <li v-for="publication in publications" :key="publication.id">
        <strong>{{ publication.title }}</strong> : {{ publication.content }}
      </li>

     </ul>
</template>

<script setup>
useHead({
  title: 'Accueil',
})

const publications = ref([
  { id: 1, title: 'Publication 1', content: 'Publication 1 content', channel: 1 },
  { id: 2, title: 'Publication 2', content: 'Publication 2 content', channel: 1 },
  { id: 3, title: 'Publication 3', content: 'Publication 3 content', channel: 1 },
  { id: 4, title: 'Publication 4', content: 'Publication 4 content', channel: 2 },
  { id: 5, title: 'Publication 5', content: 'Publication 5 content', channel: 2 },
  { id: 6, title: 'Publication 6', content: 'Publication 6 content', channel: 3 }
])
</script>

<style scoped>
</style>