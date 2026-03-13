<template>
    <Teleport to="body">
        <div v-if="modelValue" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div 
                class="absolute inset-0 bg-gray-950/60 backdrop-blur-sm animate-in fade-in duration-300" 
                @click="$emit('update:modelValue', false)"
            ></div>
        
            <div class="relative w-full max-w-sm bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200">
                <div :class="[
                'w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6',
                    variant === 'danger' ? 'bg-red-100 dark:bg-red-900/30 text-red-600' : 'bg-orange-100 dark:bg-orange-900/30 text-orange-600'
                ]">
                <slot name="icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2m-6 5v6m4-6v6"/>
                    </svg>
                </slot>
                </div>

                <h3 class="text-xl font-black text-center text-gray-900 dark:text-white mb-2">
                {{ title }}
                </h3>
                
                <p class="text-sm text-center text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                    <slot name="message">
                        {{ message }}
                    </slot>
                </p>

                <div class="flex flex-col gap-3">
                    <button aria-label="Confirmer l'action" 
                        @click="$emit('confirm')" 
                        :class="[
                        'w-full py-4 text-white font-black rounded-2xl shadow-lg transition-all active:scale-95',
                        variant === 'danger' ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20' : 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/20'
                        ]"
                    >
                        {{ confirmLabel }}
                    </button>
                
                    <button aria-label="Annuler l'action" 
                        @click="$emit('update:modelValue', false)" 
                        class="w-full py-4 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                    >
                        {{ cancelLabel }}
                    </button>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
defineProps({
    modelValue: Boolean, // Gère l'affichage (v-model)
    title: { type: String, default: 'Êtes-vous sûr ?' },
    message: { type: String, default: 'Cette action est irréversible.' },
    confirmLabel: { type: String, default: 'Confirmer' },
    cancelLabel: { type: String, default: 'Annuler' },
    variant: { type: String, default: 'danger' } // 'danger' ou 'warning'
})

defineEmits(['update:modelValue', 'confirm'])
</script>