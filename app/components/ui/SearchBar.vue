<template>
    <div class="relative w-full group">
        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg class="w-5 h-5 text-gray-400 group-focus-within:text-orange-500 group-focus-within:scale-110 transition-all duration-300" 
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="m21 21-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"/>
            </svg>
        </div>

        <input
            :value="modelValue" 
            @input="handleInput" 
            type="text" 
            :placeholder="placeholder" 
            class="w-full pl-12 pr-12 py-3.5 
                   bg-gray-100/50 dark:bg-gray-800/50 
                   border-2 border-transparent
                   focus:bg-white dark:focus:bg-gray-900 
                   focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 
                   rounded-[1.25rem] transition-all duration-300 outline-none 
                   text-base text-gray-900 dark:text-white
                   placeholder:text-gray-400 dark:placeholder:text-gray-500 shadow-sm"
        />

        <button aria-label="Rechercher" 
            v-if="modelValue"
            @click="$emit('update:modelValue', '')"
            class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-orange-500 active:scale-90 transition-all"
        >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/>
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