<template>
    <div v-if="loading" class="flex flex-col items-center justify-center py-20 space-y-4">
        <div class="relative flex items-center justify-center">
            <div class="animate-spin rounded-full h-12 w-12 border-4 border-orange-500/20 border-t-orange-500"></div>
        </div>
        <p class="text-sm font-medium text-gray-400 animate-pulse">Chargement des discussions...</p>
    </div>

    <div v-else-if="channels.length > 0" class="grid gap-4">
        <ChatChannelCard 
            v-for="item in channels" 
            :key="item.id" 
            :channel="item" 
        />
    </div>

    <div v-else class="flex flex-col items-center justify-center py-10 px-6 bg-gray-50/50 dark:bg-gray-900/20 rounded-4xl border-2 border-dashed border-gray-200/70 dark:border-gray-800">
        <p class="text-gray-400 dark:text-gray-500 font-medium">
            Aucune discussion trouvée
        </p>
    </div>
</template>

<script setup>
defineProps({
    channels: Array,
    loading: Boolean
})
</script>