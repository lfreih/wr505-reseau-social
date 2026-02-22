<!-- <template>  
    <header class="text-white bg-orange-600 py-3 px-4 sticky top-0 z-50 shadow-md">
        <div class="flex justify-between items-center relative h-8">

            <div class="z-10 flex items-center">
                <button v-if="showBack" @click="router.back()" class="hover:bg-white/20 rounded-full transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                    </svg>
                </button>
                <NuxtLink v-else to="/" class="font-bold text-lg tracking-tight">{{ title || appConfig.name }}</NuxtLink>
            </div>

            <div v-if="showBack" class="absolute left-1/2 -translate-x-1/2 pointer-events-none">
                <span class="font-semibold text-lg whitespace-nowrap">{{ title || appConfig.name }}</span>
            </div>

            <div class="z-10 flex items-center">
                <slot name="actions">
                </slot>
                <template v-if="!$slots.actions && !showBack">
                    <div v-if="authStore.isAuthenticated && !showBack">
                        <NuxtLink to="/profile" class="flex hover:bg-orange-600 rounded-lg transition p-1">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/></svg>
                        </NuxtLink>
                    </div>
                    <div v-else-if="!authStore.isAuthenticated && !showBack" class="flex gap-2 text-sm">
                        <NuxtLink to="/login" class="px-3 py-1 bg-white/20 rounded-md">Connexion</NuxtLink>
                        <NuxtLink to="/register" class="px-3 py-1 bg-white font-medium text-orange-500 rounded-md shadow-sm">Inscription</NuxtLink>
                    </div>
                </template>
            </div>
        </div>
    </header>
</template> -->

<template>
  <header class="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between relative">
      
      <div class="z-10 flex items-center gap-4">
        <button 
          v-if="showBack" 
          @click="router.back()" 
          class="p-2 -ml-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>

        <NuxtLink v-else to="/" class="group flex items-center gap-2">
          <span class="font-black text-2xl tracking-tighter text-orange-600 transition-transform group-hover:scale-105">
            {{ appConfig.name }}
          </span>
        </NuxtLink>
      </div>

      <div v-if="showBack" class="absolute left-1/2 -translate-x-1/2 pointer-events-none">
        <h1 class="font-bold text-gray-900 dark:text-white text-base md:text-lg whitespace-nowrap">
          {{ title || appConfig.name }}
        </h1>
      </div>

      <div class="z-10 flex items-center gap-2">
        <slot name="actions"></slot>
        
        <template v-if="!$slots.actions">
          <div v-if="authStore.isAuthenticated" class="flex items-center">
            <NuxtLink 
              to="/profile" 
              class="flex items-center gap-2 p-1.5 rounded-xl border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all"
            >
              <div class="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
            </NuxtLink>
          </div>

          <div v-else class="flex items-center gap-1">
            <NuxtLink 
                to="/login" 
                class="px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
                Connexion
            </NuxtLink>
            
            <NuxtLink 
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
