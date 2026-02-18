
<template>
  <div class="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
    <div class="flex items-start justify-between mb-3">
      <h3 class="text-lg font-bold text-gray-900 leading-tight">
        {{ pub.title }}
      </h3>
      <div class="bg-orange-50 p-2 rounded-lg">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
      </div>
    </div>

    <p class="text-gray-600 text-sm leading-relaxed mb-4 whitespace-pre-line">
      {{ pub.body }}
    </p>

    <div class="flex items-center gap-4 pt-4 border-t border-gray-50 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
      <div class="flex items-center gap-1">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
        <span>Créé le {{ formatDate(pub.createdAt) }}</span>
      </div>
      
      <div v-if="pub.updatedAt !== pub.createdAt" class="flex items-center gap-1">
        <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
        <span>Modifié</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  pub: {
    type: Object,
    required: true
  }
})
    
// Fonction pour formater la date proprement
const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>