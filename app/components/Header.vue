<template>
  <header class="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between relative">
      
      <div class="z-10 flex items-center gap-4">
        <button aria-label="Retourner en arrière" 
          v-if="showBack" 
          @click="router.back()" 
          class="p-2 -ml-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>

        <NuxtLink aria-label="Retourner à l'accueil" v-else to="/" class="group flex items-center gap-2">
          <span class="font-black text-2xl tracking-tighter text-orange-600 transition-transform group-hover:scale-105">
            {{ appConfig.name }}
          </span>
        </NuxtLink>
      </div>

      <div v-if="showBack" class="absolute left-1/2 -translate-x-1/2 pointer-events-none">
        <h1 class="font-bold text-gray-900 dark:text-white text-base text-lg whitespace-nowrap">
          {{ title || appConfig.name }}
        </h1>
      </div>

      <div class="z-10 flex items-center gap-2">
        <slot name="actions"></slot>
        
        <template v-if="!$slots.actions">
          <div v-if="authStore.isAuthenticated" class="flex items-center">
            <NuxtLink aria-label="Accéder à mon profile" 
              to="/profile" 
              class="flex items-center gap-3 p-1.5 rounded-xl border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all"
            >
              <span class="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[120px]">
                {{ authStore.user?.username || 'Mon profil' }}
              </span>
              <div class="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
            </NuxtLink>
          </div>

          <div v-else class="flex items-center gap-1">
            <NuxtLink aria-label="Accéder à la page de connexion" 
                to="/login" 
                class="px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
                Connexion
            </NuxtLink>
            
            <NuxtLink aria-label="Accéder à la page d'inscription" 
                to="/register" 
                class="px-4 py-1.5 text-sm font-bold text-white 
                    bg-gradient-to-br from-orange-500 to-orange-600 
                    hover:from-orange-600 hover:to-orange-700
                    border border-white/10 
                    shadow-lg shadow-orange-900/10 dark:shadow-orange-900/20 
                    rounded-xl active:scale-95 transition-all duration-300"
            >
                Inscription
            </NuxtLink>
            </div>
        </template>
      </div>
    </div>
  </header>
</template>


<script setup>
const appConfig = useAppConfig()
const router = useRouter() // Utile pour router.back()
const authStore = useAuthStore()

defineProps({
    title: { type: String, default: '' },
    showBack: { type: Boolean, default: false }
})
</script>
