<template>
    <NuxtLink 
        :to="`/channels/${channel.slug}`"
        class="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-orange-200 transition-all active:scale-[0.98] group"
    >
        <div class="flex items-center gap-4">
        
            <div class="flex flex-col">
                <span class="font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
                {{ channel.name }}
                </span>
                <span class="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                #{{ channel.slug }}
                </span>
            </div>
        </div>

        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" 
            class="text-gray-300 group-hover:text-orange-500 transform group-hover:translate-x-1 transition-all">
            <path d="m9 18 6-6-6-6"/>
        </svg>
    </NuxtLink>
</template>

<script setup>
defineProps({
    channel: {
        type: Object,
        required: true
    }
})
</script>