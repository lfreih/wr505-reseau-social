<template>
    <div class="p-4 space-y-4">
        <div class="flex justify-between items-center">
            <h1 class="text-2xl font-bold px-2">Discussions</h1>
            <!-- TODO: Bouton de création de channel -->
            <NuxtLink to="/channels/create" class="fixed bottom-8 right-8 z-50">
                <div class="w-12 h-12 flex items-center justify-center rounded-2xl bg-sky-500 shadow-xl text-white active:scale-90 transition-transform">
                    <svg 
                        width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M8 12h8"/><path d="M12 8v8"/>
                    </svg>
                </div>
            </NuxtLink>
        </div>
        

        <div v-if="loading" 
            class="flex justify-center py-10">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500">
            </div>
        </div>

        <!-- TODO: Bouton de modification de channel + page de modification -->
        <!-- TODO: Bouton de suppression de channel + modal de confirmation -->
        <div v-else class="space-y-3">
            <ChatChannelCard 
                v-for="item in channels" 
                :key="item.id" 
                :channel="item" 
            />
        </div>
    </div>

    <p v-if="!loading && channels.length === 0"
        class="text-center text-gray-400 mt-10">
        Aucun channel trouvé.
    </p>
</template>

<script setup>
const { getChannels } = useChannel()
const channels = ref([])
const loading = ref(true)

onMounted(async () => {
    try {
        const data = await getChannels()
        channels.value = data.member
    } catch (error) {
        // console.log({error})
        alert("Erreur de channels : " + error.stack)
    } finally {
        loading.value = false
    }
})
</script>