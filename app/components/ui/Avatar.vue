<template>
    <div 
        :class="[
        colorClass, 
        sizes[size], 
        'rounded-full flex items-center justify-center shadow-sm border-2 border-white overflow-hidden flex-shrink-0'
        ]"
    >
        <img v-if="avatar" :src="avatar" class="w-full h-full object-cover" />
        <span v-else class="font-bold uppercase select-none">
            {{ initial }}
        </span>
    </div>
</template>

<script setup>
const props = defineProps({
    username: { type: String, default: '👤' },
    avatar: { type: String, default: null },
    size: { type: String, default: 'md' } // 'sm', 'md', 'lg'
})

// Configuration des tailles (Mobile First)
const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-xl',
    lg: 'w-24 h-24 text-4xl'
}

const avatarColors = [
    'bg-red-100 text-red-700', 
    'bg-pink-100 text-pink-700', 
    'bg-purple-100 text-purple-700', 
    'bg-indigo-100 text-indigo-700',
    'bg-blue-100 text-blue-700', 
    'bg-sky-100 text-sky-700', 
    'bg-cyan-100 text-cyan-700', 
    'bg-teal-100 text-teal-700',
    'bg-emerald-100 text-emerald-700', 
    'bg-green-100 text-green-700', 
    'bg-orange-100 text-orange-700', 
    'bg-amber-100 text-amber-700'
]

const initial = computed(() => props.username.charAt(0).toUpperCase())

const colorClass = computed(() => {
    let hash = 0
    for (let i = 0; i < props.username.length; i++) {
        hash = props.username.charCodeAt(i) + ((hash << 5) - hash)
    }
    return avatarColors[Math.abs(hash) % avatarColors.length]
})
</script>