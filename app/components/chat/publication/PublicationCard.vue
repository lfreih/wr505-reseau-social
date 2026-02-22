<template>
  <div class="flex flex-col w-full mb-3 px-2 overflow-hidden">
    
    <div v-if="showDayDivider" class="flex items-center my-6">
      <div class="flex-1 h-px bg-gray-100 dark:bg-gray-800"></div>
      <span class="px-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
        {{ formatDay(pub.createdAt) }}
      </span>
      <div class="flex-1 h-px bg-gray-100 dark:bg-gray-800"></div>
    </div>

    <div :class="[
      'group relative max-w-[85%] sm:max-w-[75%] p-3.5 shadow-sm border transition-all duration-200',
      isMe 
        ? 'self-end bg-orange-100 border-orange-200 text-gray-900 rounded-2xl rounded-tr-none' 
        : 'self-start bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white rounded-2xl rounded-tl-none'
    ]">
      
      <div v-if="!isMe" class="text-[10px] font-black text-orange-600 dark:text-orange-500 uppercase tracking-wider mb-1">
        {{ pub.author?.name || 'Anonyme' }}
      </div>

      <div class="relative">
        <h3 v-if="pub.title" class="text-sm font-bold mb-0.5 leading-tight" :class="isMe ? 'text-gray-900' : 'text-gray-900 dark:text-white'">
          {{ pub.title }}
        </h3>
        
        <p class="text-sm leading-relaxed whitespace-pre-line pr-12" :class="isMe ? 'text-gray-800' : 'text-gray-600 dark:text-gray-400'">
          {{ pub.body }}
        </p>

        <div :class="[
          'absolute bottom-[-2px] right-[-4px] flex items-center gap-1 px-1.5 py-0.5 rounded-lg backdrop-blur-sm',
          isMe ? 'bg-orange-600/20' : 'bg-gray-100/50 dark:bg-gray-800/50'
        ]">
          <span class="text-[9px] font-bold" :class="isMe ? 'text-gray-700' : 'text-gray-400'">
            {{ formatTime(pub.createdAt) }}
          </span>
          <svg v-if="pub.updatedAt !== pub.createdAt" class="w-2.5 h-2.5 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
        </div>
      </div>

      <div :class="[
        'absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity z-10',
        isMe ? 'right-full mr-2' : 'left-full ml-2'
      ]">
        <button @click="isDropdownOpen = !isDropdownOpen" class="p-1.5 bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700 rounded-lg text-gray-400 hover:text-orange-600">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
        </button>
      </div>
    </div>

    <div :class="['mt-1 flex', isMe ? 'justify-end pr-1' : 'justify-start pl-1']">
        <button @click="toggleLike" class="flex items-center gap-1 text-[10px] font-bold transition-colors" :class="isLiked ? 'text-orange-600' : 'text-gray-300 hover:text-orange-400'">
            <svg :class="{ 'fill-current': isLiked }" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            <span>{{ likeCount }}</span>
        </button>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  pub: { type: Object, required: true },
  showDayDivider: { type: Boolean, default: false }, // À gérer dans la boucle parente
  isMe: { type: Boolean, default: false } // Déterminé par l'ID utilisateur
})

const isDropdownOpen = ref(false)
const isLiked = ref(false)
const likeCount = ref(Math.floor(Math.random() * 5))

// Format pour le séparateur Discord
const formatDay = (dateString) => {
  const date = new Date(dateString)
  const today = new Date()
  const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === today.toDateString()) return "Aujourd'hui"
  if (date.toDateString() === yesterday.toDateString()) return "Hier"
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

// Format pour l'heure WhatsApp
const formatTime = (dateString) => {
  return new Date(dateString).toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const toggleLike = () => {
  isLiked.value = !isLiked.value
  isLiked.value ? likeCount.value++ : likeCount.value--
}
</script>