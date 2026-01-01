<template>
  <div class="max-w-md mx-auto">
    <div class="flex flex-col items-center py-8">
      <div class="w-24 h-24 bg-gray-200 rounded-full mb-4 flex items-center justify-center">
         <span class="text-3xl text-gray-500">👤</span>
      </div>
      <h2 class="text-2xl font-bold">Pseudo</h2>
    </div>
    
    <div class="space-y-4">
      <div class="border-b pb-2 text-gray-600">
        Email : user@example.com
      </div>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'Mon profil',
})

definePageMeta({
  layout: 'action' // Utilise le header avec flèche retour
})
</script>