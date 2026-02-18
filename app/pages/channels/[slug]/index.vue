<template>
    <NuxtLayout name="action">

        <template #actions>
            <button 
                v-if="channel"
                @click="openSettings" 
                class="p-1 hover:bg-white/20 rounded-full transition text-white"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>
                </svg>
            </button>
        </template>

        <div class="flex flex-col h-[calc(100dvh-64px)]">

            <div class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                <div v-if="!channel" class="flex justify-center py-10">
                    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                </div>

                <div v-else>
                    <!-- <div class="text-center py-8">
                        <h1 class="text-xl font-bold text-gray-800">Bienvenue dans #{{ channel.name }}</h1>
                        <p class="text-gray-500 text-sm px-10">{{ channel.description || 'Début de l\'histoire de ce channel.' }}</p>
                    </div> -->

                    <!-- <div class="text-center text-xs text-gray-400 uppercase tracking-widest py-4">
                    Aujourd'hui
                    </div> -->

                    <div class="max-w-2xl mx-auto p-4 bg-gray-50 min-h-screen">                    
                        <div class="space-y-4">
                            <ChatPublicationCard 
                                v-for="pub in publications" 
                                :key="pub.id" 
                                :pub="pub" 
                            />
                        </div>

                        <div v-if="publications.length === 0" class="text-center py-20 text-gray-400">
                            Soyez le premier à publier dans cette discussion !
                        </div>
                    </div>
                </div>
            </div>

            <div class="p-4 bg-white border-t border-gray-100">
            <div class="flex items-center gap-2 bg-gray-100 rounded-2xl px-4 py-2">
                <input 
                type="text" 
                placeholder="Message..." 
                class="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2"
                />
                <button class="text-orange-500 p-2 hover:bg-orange-50 rounded-full transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                </button>
            </div>
            </div>
        </div>
    </NuxtLayout>
</template>

<script setup>
definePageMeta({
    layout: false,
    // Le titre sera mis à jour dynamiquement une fois le channel chargé
    title: 'Chargement...' 
})

const route = useRoute()
const { getChannelBySlug } = useChannel()
const authStore = useAuthStore()

const channel = ref(null)
const publications = ref([])

const openSettings = () => {
    // On utilise le slug actuel pour aller à la page de réglages
    navigateTo(`/channels/${route.params.slug}/settings`)
}

onMounted(async () => {
     try {        
        const data = await getChannelBySlug(route.params.slug)
        channel.value = data
        publications.value = data.publications

        // Mise à jour du titre du Header dynamiquement
        route.meta.title = data.name 
    } catch (error) {
        // console.log({error})
        alert("Erreur chargement de channel : " + error.message)
    }
})
</script>