<template>
  <div class="max-w-md mx-auto w-full px-8 py-8 space-y-6 transition-colors duration-300">
    
    <div class="relative group">
      <NuxtLink aria-label="Mettre à jour les informations" to="/profile/edit" 
        class="absolute top-4 right-4 z-10 p-2 hover:scale-110 transition-all active:scale-95 text-gray-500 hover:text-orange-600">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
      </NuxtLink>

      <div class="p-6 bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center space-y-4">
        <div class="flex flex-col items-center">
          <UiAvatar 
            :username="authStore.user.username" 
            size="lg" 
            class="shadow-sm shadow-gray-200/80 dark:shadow-gray-400/80" 
          />
        </div>
        
        <div class="space-y-1">
          <h2 class="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            {{ authStore.user.username }}
          </h2>
          <p class="text-gray-500 dark:text-gray-400 font-medium italic text-sm">
            {{ authStore.user.email }}
          </p>
        </div>

        <div v-if="authStore.user.biographie" class="w-full pt-2">
          <div class="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800/50">
            <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-300 italic">
              « {{ authStore.user.biographie }} »
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="space-y-3 mb-10">
      <div class="flex items-center justify-between w-full p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-50 dark:border-gray-800 shadow-sm">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-orange-100 dark:bg-orange-950/30 text-orange-600 rounded-xl">
            
            <svg v-if="!isDark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>
            </svg>

            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          </div>
          <span class="font-semibold text-gray-700 dark:text-gray-200 text-sm">Apparence</span>
        </div>

        <button aria-label="Changer l'apparence du site" @click="toggleTheme"
          class="relative w-14 h-8 flex items-center rounded-full p-1 transition-all duration-500 shadow-inner"
          :class="isDark ? 'bg-slate-800' : 'bg-orange-500'">
          <div class="bg-white w-6 h-6 rounded-full shadow-lg transform transition-transform duration-300 flex items-center justify-center"
            :class="isDark ? 'translate-x-6' : 'translate-x-0'">
            <div :class="isDark ? 'text-slate-800' : 'text-orange-500'">

              <svg v-if="!isDark" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>
              </svg>

              <svg v-else width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            </div>
          </div>
        </button>
      </div>

      <NuxtLink to="/profile/reset-password"
        class="flex items-center justify-between w-full p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-50 dark:border-gray-800 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group">

        <div class="flex items-center gap-3">
          <div class="p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-xl group-hover:bg-orange-100 dark:group-hover:bg-orange-950/30 group-hover:text-orange-600 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <span class="font-semibold text-gray-700 dark:text-gray-200 text-sm">Sécurité</span>
        </div>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-gray-300 group-hover:text-orange-500 transition-colors">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </NuxtLink>
    </div>

    <div class="pt-6">
      <button aria-label="Se déconnecter" @click="authStore.logout()" 
        class="w-full h-14 px-6 flex items-center justify-center gap-3 bg-red-50 dark:bg-red-950/20 hover:bg-red-500 hover:text-white text-red-600 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all active:scale-[0.98] border border-red-100 dark:border-red-900/30">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        <span>Déconnexion</span>
      </button>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'Mon profil',
})

definePageMeta({
  layout: 'action',
  title: 'Mon profil',
})

const authStore = useAuthStore()
const colorMode = useColorMode()

const isDark = computed({
  get: () => colorMode.value === 'dark',
  set: (val) => {
    colorMode.preference = val ? 'dark' : 'light'
  }
})

const toggleTheme = () => {
  isDark.value = !isDark.value
}
</script>