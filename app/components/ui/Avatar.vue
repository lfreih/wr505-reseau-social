<template>
    <div 
        :class="[
            colorClass, 
            sizes[size], 
            'rounded-[2rem] flex items-center justify-center overflow-hidden flex-shrink-0 transition-transform duration-300'
        ]"
    >
        <img v-if="avatar" :src="avatar" class="w-full h-full object-cover" />
        
        <div v-else class="w-full h-full flex items-center justify-center">
            <span v-if="username !== '👤'" class="font-black uppercase select-none tracking-tighter">
                {{ initial }}
            </span>
            <svg v-else width="60%" height="60%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-orange-500">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    username: { type: String, default: '👤' },
    avatar: { type: String, default: null },
    size: { type: String, default: 'md' }
})

const sizes = {
    sm: 'w-8 h-8 text-xs rounded-xl',
    md: 'w-12 h-12 text-base rounded-2xl',
    lg: 'w-24 h-24 text-4xl rounded-[2.5rem]'
}

// Nouvelle palette : Bordures uniquement pour un look plus léger
const avatarBorderColors = [
    'bg-red-100/60 text-red-600 dark:bg-red-500/20 dark:text-red-400', 
    'bg-pink-100/60 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400', 
    'bg-purple-100/60 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400', 
    'bg-indigo-100/60 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400',
    'bg-blue-100/60 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400', 
    'bg-sky-100/60 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400', 
    'bg-cyan-100/60 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400', 
    'bg-teal-100/60 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400',
    'bg-emerald-100/60 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400', 
    'bg-green-100/60 text-green-600 dark:bg-green-500/20 dark:text-green-400', 
    'bg-orange-100/60 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400', 
    'bg-amber-100/60 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400'
]

const initial = computed(() => props.username.charAt(0).toUpperCase())

const colorClass = computed(() => {
    let hash = 0
    // Si c'est le picto par défaut, on force la couleur orange
    if (props.username === '👤') return 'text-orange-500 bg-orange-50 dark:bg-orange-500/20 dark:text-orange-400'
    
    for (let i = 0; i < props.username.length; i++) {
        hash = props.username.charCodeAt(i) + ((hash << 5) - hash)
    }
    return avatarBorderColors[Math.abs(hash) % avatarBorderColors.length]
})
</script>