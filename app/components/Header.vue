<template>  
    <!-- <header class="bg-sky-500 py-3 px-4 fixed w-full top-100 z-50 shadow-md"> -->
    <header class="bg-sky-500 py-3 px-4 shadow-md">

        <div class="flex justify-between items-center">
            <button v-if="showBack" @click="router.back()" class="p-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            
            <div>
                <NuxtLink 
                    to="/"
                >
                    Name app
                </NuxtLink>
            </div>

            <div v-if="authStore.isAuthenticated" class="flex items-center gap-3">        
                <NuxtLink to="/profil">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNpcmNsZS11c2VyLXJvdW5kLWljb24gbHVjaWRlLWNpcmNsZS11c2VyLXJvdW5kIj48cGF0aCBkPSJNMTggMjBhNiA2IDAgMCAwLTEyIDAiLz48Y2lyY2xlIGN4PSIxMiIgY3k9IjEwIiByPSI0Ii8+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiLz48L3N2Zz4=" alt="">
                </NuxtLink>

                <button @click="authStore.logout()"
                    class="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
                >Déconnexion</button>
            </div>
            <div v-else>
                <NuxtLink 
                    to="/login"
                >
                    Se connecter
                </NuxtLink> /
                <NuxtLink 
                    to="/register"
                >
                    S'inscrire
                </NuxtLink>
            </div>
        </div>
    </header>
</template>

<script setup>
defineProps({
    title: { type: String, default: 'Name App' },
    showBack: { type: Boolean, default: false }
})

const router = useRouter()
const authStore = useAuthStore()
</script>
