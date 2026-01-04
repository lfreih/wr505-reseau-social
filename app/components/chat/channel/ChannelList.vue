<template>
    <div v-if="loading">Chargement...</div>
    <ul v-else class="space-y-2">
        <li v-for="channel in channels" :key="channel.id" 
            class="p-4 bg-gray-100 rounded-xl flex justify-between">
            <span>{{ channel.name }}</span>
            <span class="text-gray-400 text-sm">#{{ channel.slug }}</span>
        </li>
    </ul>

    <p v-if="!loading && channels.length === 0">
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