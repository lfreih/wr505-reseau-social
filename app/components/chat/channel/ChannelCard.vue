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
        <div class="flex items-center gap-4 min-w-0">
            <div class="shrink-0 w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/30 text-orange-600 flex items-center justify-center font-bold text-xl group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                {{ channel.name.charAt(0).toUpperCase() }}
            </div>
        
            <div class="flex flex-col min-w-0 flex-1">
                <div class="flex items-baseline justify-between gap-2">
                    <span class="font-bold text-lg text-gray-800 dark:text-gray-100 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors truncate">
                        {{ channel.name }}
                    </span>
                    <span v-if="lastPublication" class="text-[10px] font-black uppercase text-gray-400 shrink-0">
                        {{ lastPublication ? formatTime(lastPublication.createdAt) : formatTime(channel.createdAt) }}
                    </span>
                </div>

                <p v-if="lastPublication" class="text-sm text-gray-500 dark:text-gray-400 line-clamp-1 pr-4">
                    {{ lastPublication.body }}
                </p>
                <p v-else class="text-sm text-gray-400 dark:text-gray-600 italic">
                    Nouveau groupe créé
                </p>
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
const props = defineProps({
    channel: {
        type: Object,
        required: true
    }
})

// Récupérer la dernière publication du tableau
const lastPublication = computed(() => {
    if (!props.channel.publications || props.channel.publications.length === 0) return null
    return props.channel.publications[props.channel.publications.length - 1]
})

// Formater l'heure proprement
const formatTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    
    // Si c'est aujourd'hui, on affiche l'heure, sinon la date courte
    if (date.toDateString() === now.toDateString()) {
        return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    }
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })
}
</script>