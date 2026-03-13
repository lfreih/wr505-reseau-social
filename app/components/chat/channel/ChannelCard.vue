<template>
    <NuxtLink 
        :to="`/channels/${channel.slug}`"
        class="flex items-center justify-between p-5 
               bg-white dark:bg-gray-900/40 
               border border-gray-100 dark:border-gray-800 
               rounded-[1.5rem] shadow-sm hover:shadow-xl 
               hover:border-orange-500/30 dark:hover:border-orange-500/30
               transition-all duration-300 active:scale-[0.98] group"
    >
        <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/30 text-orange-600 flex items-center justify-center font-bold text-xl group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                {{ channel.name.charAt(0).toUpperCase() }}
            </div>
        
            <div class="flex flex-col">
                <span class="font-bold text-lg text-gray-800 dark:text-gray-100 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                    {{ channel.name }}
                </span>
                <!-- <span class="text-sm text-gray-400 dark:text-gray-500 font-medium">
                    #{{ channel.slug }}
                </span> -->
            </div>
        </div>

        <div class="flex items-center gap-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                class="w-7 h-7 text-gray-300 dark:text-gray-700 group-hover:text-orange-500 transform group-hover:translate-x-1 transition-all">
                <path d="m9 18 6-6-6-6"/>
            </svg>
        </div>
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