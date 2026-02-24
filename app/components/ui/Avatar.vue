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
    'bg-red-100/60 text-red-600', 
    'bg-pink-100/60 text-pink-600', 
    'bg-purple-100/60 text-purple-600', 
    'bg-indigo-100/60 text-indigo-600',
    'bg-blue-100/60 text-blue-600', 
    'bg-sky-100/60 text-sky-600', 
    'bg-cyan-100/60 text-cyan-600', 
    'bg-teal-100/60 text-teal-600',
    'bg-emerald-100/60 text-emerald-600', 
    'bg-green-100/60 text-green-600', 
    'bg-orange-100/60 text-orange-600', 
    'bg-amber-100/60 text-amber-600'
]

const initial = computed(() => props.username.charAt(0).toUpperCase())

const colorClass = computed(() => {
    let hash = 0
    // Si c'est le picto par défaut, on force la couleur orange de ta charte
    if (props.username === '👤') return 'border-orange-500 text-orange-500 bg-orange-50'
    
    for (let i = 0; i < props.username.length; i++) {
        hash = props.username.charCodeAt(i) + ((hash << 5) - hash)
    }
    return avatarBorderColors[Math.abs(hash) % avatarBorderColors.length]
})
</script>