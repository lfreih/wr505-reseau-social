<template>
    <Transition
        enter-active-class="transform transition duration-300 ease-out"
        enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-4"
        enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
    >
        <div v-if="modelValue" 
            class="fixed top-5 right-5 z-[200] w-full max-w-sm overflow-hidden rounded-2xl border shadow-xl backdrop-blur-md"
            :class="[
            type === 'success' 
            ? 'bg-emerald-50/90 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/50' 
            : 'bg-red-50/90 border-red-100 dark:bg-red-950/20 dark:border-red-900/50'
            ]"
        >
            <div class="p-4 flex items-start gap-3">
                <div v-if="type === 'success'" class="text-emerald-500 mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <div v-else class="text-red-500 mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
                </div>

                <div class="flex-1">
                <p class="text-sm font-black tracking-tight" :class="type === 'success' ? 'text-emerald-900 dark:text-emerald-400' : 'text-red-900 dark:text-red-400'">
                    {{ type === 'success' ? 'Succès' : 'Erreur' }}
                </p>
                <p class="text-xs mt-1 font-medium leading-relaxed" :class="type === 'success' ? 'text-emerald-700/80 dark:text-emerald-500/60' : 'text-red-700/80 dark:text-red-500/60'">
                    {{ message }}
                </p>
                </div>

                <button 
                    aria-label="Fermer la notification" 
                    @click="$emit('update:modelValue', false)" class="text-gray-400 hover:text-gray-600 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
            </div>

        </div>
    </Transition>
</template>

<script setup>
const props = defineProps({
    modelValue: Boolean,
    message: String,
    type: { type: String, default: 'success' }
})

const emit = defineEmits(['update:modelValue'])

// Auto-fermeture après 3 secondes
watch(() => props.modelValue, (next) => {
    if (next && props.type === 'success') {
        setTimeout(() => {
            emit('update:modelValue', false)
        }, 5000)
    }
})
</script>

<style scoped>
@keyframes progress {
    from { width: 100%; }
    to { width: 0%; }
}
</style>