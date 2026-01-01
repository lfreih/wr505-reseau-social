<template>
  <div class="max-w-md mx-auto">
    <div class="flex flex-col items-center py-8">
      <div class="w-24 h-24 bg-gray-200 rounded-full mb-4 flex items-center justify-center">
        <UiAvatar :username="authStore.user.username" size="lg" />
      </div>

      <h2 class="text-2xl font-bold">
        Pseudo : {{ authStore.user.username }}
      </h2>
      <p class="text-gray-500 text-sm">Membre depuis ...</p>
    </div>
    
    <div class="space-y-4">
      <div class="border-b pb-2 text-gray-600">
        Email : {{ authStore.user.email }}
      </div>
    </div>
  </div>

  <!-- <section v-if="authStore.user" class="space-y-2">
    <h3 class="text-sm font-semibold text-gray-500 uppercase">Aperçu des champs</h3>
    <div class="flex justify-between p-2 bg-white shadow-sm rounded">
      <span class="text-gray-500">Nom affiché :</span>
      <span class="font-bold">{{ authStore.user.username || 'Non défini' }}</span>
    </div>
    <div class="flex justify-between p-2 bg-white shadow-sm rounded">
      <span class="text-gray-500">Email :</span>
      <span class="font-bold">{{ authStore.user.email || 'Non défini' }}</span>
    </div>
  </section> -->
  <!-- {{ authStore.user.avatar }} -->
</template>

<script setup>
useHead({
  title: 'Mon profil',
})

definePageMeta({
  layout: 'action' // Utilise le header avec flèche retour
})

const authStore = useAuthStore()
</script>