<!-- <template>
    <button
        :type="type"
        class="w-full flex justify-center py-3.5 px-4 rounded-xl shadow-lg shadow-orange-500/20 
               text-base font-bold text-white bg-orange-600 
               hover:bg-orange-700 hover:shadow-orange-500/40 
               focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 
               dark:focus:ring-offset-gray-900
               disabled:opacity-50 active:scale-[0.98] transition-all cursor-pointer"
    >
        <slot />
    </button>
</template> -->
<template>
  <button
    :type="type"
    :disabled="loading"
    class="group relative w-full flex justify-center py-4 px-4 rounded-2xl 
           /* Ombre plus large et moins saturée */
           shadow-lg shadow-orange-950/5 dark:shadow-orange-900/20
           
           /* Dégradé pour adoucir la couleur unie */
           text-base font-bold text-white 
           bg-gradient-to-br from-orange-500 to-orange-600
           
           /* Hover : On assombrit au lieu d'éclaircir */
           hover:from-orange-600 hover:to-orange-700
           
           /* Bordure subtile pour définir la forme sans éclat */
           border border-orange-400/20
           
           focus:outline-none focus:ring-4 focus:ring-orange-500/10
           disabled:opacity-60 disabled:cursor-not-allowed
           active:scale-[0.98] transition-all duration-300 cursor-pointer overflow-hidden"
  >
    <div class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>

    <span v-if="!loading" class="relative flex items-center gap-2 tracking-wide">
      <slot />
    </span>

    <svg v-else class="animate-spin h-5 w-5 text-white/80" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  </button>
</template>

<script setup>
defineProps({
  type: { type: String, default: 'button' },
  loading: { type: Boolean, default: false }
})
</script>

<style scoped>
@keyframes shimmer {
  100% { transform: translateX(100%); }
}
</style>