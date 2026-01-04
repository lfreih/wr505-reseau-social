<template>
    <div class="p-4 space-y-4">
        <div class="flex justify-between items-center">
            <h1 class="text-2xl font-bold px-2">Discussions</h1>
            <!-- TODO: Bouton de création de channel -->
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