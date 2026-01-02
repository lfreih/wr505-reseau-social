<template>
  <div class="max-w-md mx-auto px-4">
    <div class="mb-6 pt-6">
      
        <div class="flex justify-between items-center px-4 py-5 bg-gray-100 rounded-xl sm:text-sm  gap-4">
            <div class="flex flex-col justify-between gap-4">
              
              <div class="flex items-center relative">
                <div class="rounded-full flex items-center justify-center">
                    <UiAvatar :username="authStore.user.username" size="lg" />
                </div>
                <!-- {{ authStore.user.avatar }} -->

                <div class="flex flex-col ml-4">
                  <h2 class="text-2xl font-bold">
                    {{ authStore.user.username }}
                  </h2>
                  <p class="text-gray-600 text-md">
                    {{ authStore.user.email }}
                  </p>
                </div>

                <!-- <div class="absolute top-0 right-0 p-2 cursor-pointer hover:bg-gray-200 rounded-full transition">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                    class="text-gray-500">
                      <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>
                  </svg>
                </div> -->
              </div>

              <!-- <div class="">
                <p class="bg-gray-50 rounded-md p-2 border border-gray-200 text-gray-600 text-sm">
                  😎🐱 Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.
                </p>
              </div> -->

            </div>

            <NuxtLink to="/profil/edit">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                class="text-gray-500">
                <path d="m9 18 6-6-6-6"/>
            </svg>
            </NuxtLink>

              
            
        </div>
    </div>
    
    <div class="mb-6">
        <div class="flex items-center justify-between w-full h-12 px-4 bg-gray-100 rounded-xl sm:text-sm">
            <span class="text-gray-700">Thème</span>

            <div @click="toggleTheme"
              class="relative w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300"
              :class="isDark ? 'bg-slate-700' : 'bg-sky-400'">

              <div 
                class="bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 flex items-center justify-center"
                :class="isDark ? 'translate-x-6' : 'translate-x-0'">

                <svg v-if="!isDark" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-sky-500">
                    <circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>
                </svg>

                <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" 
                  class="text-slate-700">
                    <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>
                </svg>
              </div>
            </div>
        </div>
    </div>
    
    <div class="mb-5">
        <div class="flex items-center justify-between w-full h-12 px-4 bg-gray-100 rounded-xl sm:text-sm">
            <span class="text-gray-700">Reset password</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
              class="text-gray-500">
              <path d="m9 18 6-6-6-6"/>
            </svg>
        </div>
    </div>

    <div class="mb-5 flex gap-4 pt-10">
        <button @click="authStore.logout()" 
          class="cursor-pointer flex justify-center items-center w-full h-12 px-4 gap-2 bg-red-50 rounded-xl sm:text-sm text-red-600">
            <!-- <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
            >
              <path d="m16 17 5-5-5-5"/>
              <path d="M21 12H9"/>
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            </svg> -->
            <span>Déconnexion</span>
        </button>
    </div>
  </div>


    <!-- <section v-if="authStore.user" class="bg-blue-50 p-4 rounded-lg border border-blue-200">
      <h3 class="text-sm font-semibold text-blue-500 uppercase mb-2">Données Utilisateur (JSON)</h3>
      <pre class="text-xs overflow-auto bg-white p-2 rounded border">{{ JSON.stringify(authStore.user, null, 2) }}</pre>
    </section> -->
</template>

<script setup>
useHead({
  title: 'Mon profil',
})

definePageMeta({
  layout: 'action' // Utilise le header avec flèche retour
})

const authStore = useAuthStore()

const isDark = ref(false) // A lier à un ColorMode de Nuxt

const toggleTheme = () => {
  isDark.value = !isDark.value
  // Logique pour changer le thème (ex: document.documentElement.classList.toggle('dark'))
}
</script>