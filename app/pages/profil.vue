<template>
  <div class="max-w-md mx-auto">
    <div class="w-full px-2 py-1 hover:bg-red-50 flex justify-end items-center gap-4">
      <button @click="" 
        class=" cursor-pointer">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-icon lucide-pencil">
          <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
          <path d="m15 5 4 4"/>
        </svg>
      </button>
      <button @click="authStore.logout()" 
        class=" cursor-pointer">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
          class="lucide lucide-log-out-icon lucide-log-out text-red-600 ">
          <path d="m16 17 5-5-5-5"/>
          <path d="M21 12H9"/>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        </svg>
      </button>
    </div>
    <div class="flex flex-col items-center py-8">
      <div class="w-24 h-24 bg-gray-200 rounded-full mb-4 flex items-center justify-center">
        <UiAvatar :username="authStore.user.username" size="lg" />
      </div>

      <h2 class="text-2xl font-bold">
        {{ authStore.user.username }}
      </h2>
      <p class="text-gray-500 text-sm">Membre depuis ...</p>
    </div>
    
    <div class="space-y-4">
      <div class="border-b pb-2 text-gray-600">
        Email : {{ authStore.user.email }}
      </div>
    </div>
    <!-- <UiInput 
      id="email"
      label="Email"
      type="email"
      v-model="email"
      placeholder="votre@email.com"
    /> -->
  </div>

  <!-- <button class="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2">
      Thème
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun-medium-icon lucide-sun-medium">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 3v1"/><path d="M12 20v1"/>
          <path d="M3 12h1"/><path d="M20 12h1"/>
          <path d="m18.364 5.636-.707.707"/>
          <path d="m6.343 17.657-.707.707"/>
          <path d="m5.636 5.636.707.707"/>
          <path d="m17.657 17.657.707.707"/>
      </svg>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="gray" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-icon lucide-moon">
          <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>
      </svg>
  </button> -->
  <!-- <NuxtLink to="/" class="block px-4 py-2 hover:bg-gray-50 flex items-center gap-2">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock-icon lucide-lock">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
      Reset password
  </NuxtLink> -->

    <!-- <section v-if="authStore.user" class="bg-blue-50 p-4 rounded-lg border border-blue-200">
      <h3 class="text-sm font-semibold text-blue-500 uppercase mb-2">Données Utilisateur (JSON)</h3>
      <pre class="text-xs overflow-auto bg-white p-2 rounded border">{{ JSON.stringify(authStore.user, null, 2) }}</pre>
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