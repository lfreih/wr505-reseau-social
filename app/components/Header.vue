<template>  
    <header class="bg-sky-500 py-3 px-4 sticky top-0 z-50 shadow-md">
        <div class="flex justify-between items-center relative h-8">

            <div class="z-10 flex items-center">
                <button v-if="showBack" @click="router.back()" class="hover:bg-white/20 rounded-full transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                    </svg>
                </button>
                <NuxtLink v-else to="/" class="font-bold text-lg tracking-tight">{{ title }}</NuxtLink>
            </div>

            <div v-if="showBack" class="absolute left-1/2 -translate-x-1/2 pointer-events-none">
                <span class="font-semibold text-lg whitespace-nowrap">{{ title }}</span>
            </div>

            <div class="z-10 flex items-center">
                <slot name="actions">
                </slot>
                <template v-if="!$slots.actions && !showBack">
                    <div v-if="authStore.isAuthenticated && !showBack">
                        <NuxtLink to="/profile" class="flex hover:bg-sky-600 rounded-lg transition p-1">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/></svg>
                        </NuxtLink>
                    </div>
                    <div v-else-if="!authStore.isAuthenticated && !showBack" class="flex gap-2 text-sm">
                        <NuxtLink to="/login" class="px-3 py-1 bg-white/20 rounded-md">Connexion</NuxtLink>
                        <NuxtLink to="/register" class="px-3 py-1 bg-white font-medium text-sky-500 rounded-md shadow-sm">Inscription</NuxtLink>
                    </div>
                </template>
            </div>

            <!-- <div class="z-10 flex items-center">
                <button v-if="showBack" 
                    @click="router.back()" 
                    class="hover:bg-white/20 rounded-full transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                    </svg>
                </button>

                <NuxtLink v-else to="/" 
                    class="font-bold text-lg tracking-tight">
                    {{ title }}
                </NuxtLink>

                <div v-if="showBack" class="absolute left-1/2 -translate-x-1/2 pointer-events-none">
                    <span class="font-semibold text-lg whitespace-nowrap">
                        {{ title }}
                    </span>
                </div>
            </div>

            <div v-if="authStore.isAuthenticated && !showBack">
                <NuxtLink to="/profile" 
                    class="flex hover:bg-sky-600 rounded-lg transition">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-user-round-icon lucide-circle-user-round"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/></svg>
                </NuxtLink>
            </div>

            <div v-else-if="!authStore.isAuthenticated && !showBack" 
                class="flex gap-2 text-sm">
                <NuxtLink to="/login" 
                    class="px-3 py-1 bg-white/20 rounded-md">
                    Connexion
                </NuxtLink>
                <NuxtLink to="/register" 
                    class="px-3 py-1 bg-white font-medium text-sky-500 rounded-md shadow-sm">
                    Inscription
                </NuxtLink>
            </div> -->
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
</script>
