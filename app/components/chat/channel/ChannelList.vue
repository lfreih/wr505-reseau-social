<template>
    <div v-if="loading" 
        class="flex justify-center py-10">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500">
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

    <p v-if="!loading && channels.length === 0"
        class="text-center text-gray-400 mt-10">
        Aucune discussion trouvée
    </p>
</template>

<script setup>
defineProps({
    channels: Array,
    loading: Boolean
})
</script>