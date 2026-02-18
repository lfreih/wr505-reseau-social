<template>
    <div class="relative w-full group">
        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg class="w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" 
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"/>
            </svg>
        </div>

        <input
            :value="modelValue" 
            @input="handleInput" 
            type="text" 
            :placeholder="placeholder" 
            class="w-full pl-11 pr-11 py-3 bg-gray-100 border-transparent border-2 rounded-2xl focus:bg-white focus:border-orange-500 focus:ring-0 transition-all outline-none text-sm placeholder:text-gray-400"
        />

        <button
            v-if="modelValue"
            @click="$emit('update:modelValue', '')"
            class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
        >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
        </button>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: String,
    placeholder: {
        type: String,
        default: 'Rechercher...'
    }, 
    modelValue: {
        type: String,
        default: ''
    },
    placeholder: {
        type: String,
        default: 'Rechercher...'
    }
})

const emit = defineEmits(['update:modelValue'])

let timeout = null

const handleInput = (e) => {
    const value = e.target.value
    
    // Efface le timer précédent
    clearTimeout(timeout)
    
    // On attend 300ms après la fin de la saisie pour mettre à jour le v-model
    timeout = setTimeout(() => {
        emit('update:modelValue', value)
    }, 300)
}
</script>