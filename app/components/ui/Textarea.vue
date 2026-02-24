<template>
    <div class="flex flex-col w-full">
        <label 
            v-if="label" 
            :for="id" 
            class="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300 ml-1"
        >
            {{ label }}
        </label>

        <textarea
            :id="id"
            v-model="model"
            :rows="rows"
            :placeholder="placeholder"
            :required="required"
            class="block w-full px-4 py-3.5 rounded-2xl border-2 transition-all outline-none sm:text-sm
                    bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700
                    focus:border-orange-500 focus:bg-white dark:focus:bg-gray-800
                    text-gray-900 dark:text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
        ></textarea>
        
        <p v-if="error" class="mt-1 ml-1 text-xs text-red-500 font-medium italic">
            {{ error }}
        </p>
    </div>
</template>

<script setup>
// Utilisation de defineModel pour un v-model simplifié (Vue 3.4+)
const model = defineModel()

const props = defineProps({
    id: { type: String, required: true },
    label: { type: String, default: null },
    placeholder: { type: String, default: '' },
    rows: { type: [String, Number], default: 4 },
    required: { type: Boolean, default: false },
    error: { type: String, default: null }
})
</script>