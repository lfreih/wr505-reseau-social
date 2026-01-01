<template>  
    <header class="bg-sky-500 py-3 px-4 sticky top-0 z-50 shadow-md">

        <div class="flex justify-between items-center relative h-8">

            <div class="z-10 flex items-center">

                <button v-if="showBack" 
                    @click="router.back()" 
                    class="p-1 hover:bg-white/20 rounded-full transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </button>

                <NuxtLink v-else to="/" 
                    class="font-bold text-lg tracking-tight">
                    {{ title }}
                </NuxtLink>

                <div v-if="showBack" 
                    class="absolute left-1/2 -translate-x-1/2 pointer-events-none">
                    <span class="font-semibold text-lg whitespace-nowrap">
                        {{ title }}
                    </span>
                </div>
            </div>

            <div v-if="authStore.isAuthenticated && !showBack" 
                class="relative">

                <button @click="toggleMenu" 
                    class="p-1 hover:bg-sky-600 rounded-lg transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </button>

                <div v-if="isMenuOpen" 
                    class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 text-gray-800"
                    @click="isMenuOpen = false">
                    <NuxtLink to="/profil" class="block px-4 py-2 hover:bg-gray-50 flex items-center gap-2">
                        <span>👤</span> Mon profil
                    </NuxtLink>
                    <button class="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2">
                        <span>🎨</span> Thème
                    </button>
                    <NuxtLink to="/" class="block px-4 py-2 hover:bg-gray-50 flex items-center gap-2">
                        <span>🔑</span> Reset password
                    </NuxtLink>
                    <hr class="my-1 border-gray-100">
                    <button @click="authStore.logout()" class="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center gap-2">
                        <span>🚪</span> Déconnexion
                    </button>
                </div>
            </div>
            <div v-else-if="!authStore.isAuthenticated && !showBack" 
                class="flex gap-2 text-sm">
                <NuxtLink to="/login" 
                    class="px-3 py-1 bg-white/20 rounded-md">
                    Login
                </NuxtLink>
                <NuxtLink to="/register" 
                    class="px-3 py-1 bg-white font-medium text-sky-500 rounded-md shadow-sm">
                    Sign Up
                </NuxtLink>
            </div>
        </div>
    </header>
</template>

<script setup>
defineProps({
    title: { type: String, default: 'Mon App' },
    showBack: { type: Boolean, default: false }
})

const router = useRouter() // Utile pour router.back()
const authStore = useAuthStore()
const isMenuOpen = ref(false)

// Fermer le menu si on clique ailleurs
const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value }
</script>
