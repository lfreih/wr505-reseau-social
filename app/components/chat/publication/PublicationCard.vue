<template>
  <div class="flex flex-col w-full mb-5 px-2">
    <Teleport to="body">
      <transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div 
          v-if="selectedFullImage" 
          class="fixed inset-0 z-[999] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 md:p-10"
          @click="closeImage"
        >
          <button 
            @click="closeImage" 
            class="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>

          <img 
            :src="selectedFullImage" 
            class="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
            @click.stop 
          />

          <div v-if="pub.body" 
            class="absolute bottom-0 left-0 right-0 w-full p-12 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"
            @click.stop>
            <div class="w-8 h-1 bg-orange-500 mx-auto mb-3 rounded-full opacity-80"></div>
            <p class="text-white md:text-lg max-w-2xl mx-auto text-center leading-relaxed font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {{ pub.body }}
            </p>
          </div>
        </div>
      </transition>
    </Teleport>
    
    <div v-if="showDayDivider" class="flex items-center my-6">
      <div class="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
      <span class="px-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
        {{ formatDay(pub.createdAt) }}
      </span>
      <div class="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
    </div>

    <div :class="['flex gap-3 max-w-[80%] sm:max-w-[80%]', isMe ? 'flex-row-reverse self-end' : 'flex-row self-start']">

      <UiAvatar v-if="!isMe" :username="authorData?.displayName" size="sm" />

      <div :class="['flex flex-col', isMe ? 'self-end' : 'self-start']">
        <div :class="[
          'group relative p-4 shadow-sm border transition-all duration-200 w-full',
          isDropdownOpen ? 'z-40' : 'z-10',
          isMe 
            ? 'bg-orange-100 border-orange-200/60 text-gray-900 rounded-2xl rounded-tr-none' 
            : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white rounded-2xl rounded-tl-none'
        ]">
          
          <div v-if="isMe" class="absolute top-2 right-2 z-10">
            <button 
              aria-label="Voir les paramètres du message" 
              @click.stop="handleDropdownClick" 
              class="p-1 opacity-100 lg:opacity-0 group-hover:opacity-100 text-gray-600 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>
              </svg>
            </button>

            <div v-if="isDropdownOpen" 
                v-click-outside="() => $emit('close-dropdown')"
                class="absolute right-0 mt-1 w-40 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl z-50 overflow-hidden py-1">
              <button 
                aria-label="Modifier le message"
               @click="handleAction('edit')" class="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
                Modifier
              </button>
              <div class="h-px bg-gray-100 dark:bg-gray-700 my-1"></div>
              <button 
                aria-label="Supprimer le message"
                @click="handleAction('delete')" class="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-semibold">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                Supprimer
              </button>
            </div>
          </div>
          
          <div v-if="!isMe" class="text-[10px] font-black text-orange-600 dark:text-orange-500 uppercase tracking-wider mb-1 pr-6">
            {{ authorData?.displayName || 'Chargement...' }}
          </div>

          <div class="relative">
            <h3 v-if="pub.title" class="text-sm font-bold mb-0.5 leading-tight text-gray-900 dark:text-white" 
              :class="isMe ? ' pr-8' : ''">
              {{ pub.title }}
            </h3>

            <div v-if="pub.media && pub.media.length > 0" class="mb-2 overflow-hidden rounded-xl">
              <img 
                  v-for="item in pub.media" 
                  :key="item['@id']"
                  :src="`${urlImages}/${item.path}`" 
                  @click="openImage(item.path)" 
                  class="flex-1 min-w-[120px] max-h-[300px] object-cover hover:brightness-96 transition-all cursor-pointer rounded-lg border border-black/5"
                  alt="Image jointe" 
              />
            </div>

            <p v-if="pub.body" 
              class="text-sm leading-relaxed whitespace-pre-line" 
              :class="isMe ? ' pr-8 text-gray-800' : 'text-gray-600 dark:text-gray-400'"
              v-html="highlightText(pub.body, searchQuery)"
            ></p>
          </div>

        </div>

        <div class="flex items-center gap-3 mt-1.5" :class="reactions ? 'justify-between flex-row-reverse' : 'justify-end flex-row'">
            <div class="flex items-center gap-1 px-1 opacity-40 group-hover:opacity-100 transition-opacity">

              <span class="text-[9px] font-black text-gray-700 dark:text-gray-400 uppercase">
                {{ formatTime(pub.createdAt) }}
              </span>
              
              <svg v-if="pub.updatedAt !== pub.createdAt" class="w-2.5 h-2.5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
              </svg>

            </div>

            <div v-if="reactions" class="flex flex-wrap gap-1">

              <div 
                v-for="(count, emoji) in groupedReactions" 
                :key="emoji"
                class="flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border shadow-sm text-xs transition-all hover:scale-110 active:scale-95 cursor-pointer"
                :class="[
                  getMyReaction(emoji) 
                    ? 'bg-orange-100 border-orange-300 text-orange-700 dark:bg-orange-500/20 dark:border-orange-500/50 dark:text-orange-400' 
                    : 'bg-white/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                ]"
                @click.stop="handleToggleReaction(emoji)"
              >
                <span>{{ emoji }}</span>
                <span v-if="count > 1" class="font-bold text-gray-700 dark:text-gray-300">{{ count }}</span>
              </div>

              <div class="relative">
                <button 
                  aria-label="Ajouter une réaction" 
                  @click.stop="showEmojiPicker = !showEmojiPicker" 
                  class="p-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-orange-500 transition-all"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </button>

                <div 
                  v-if="showEmojiPicker"
                  v-click-outside="() => showEmojiPicker = false"
                  class="absolute bottom-full mb-2 z-50 flex gap-2 p-2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700" 
                  :class="isMe ? 'right-0' : 'left-0'"
                >
                  <button 
                    aria-label="Choisir une réaction" 
                    v-for="emoji in popularEmojis" 
                    :key="emoji" 
                    @click.stop="handleToggleReaction(emoji)"
                    class="hover:scale-125 transition-transform text-lg"
                  >
                    {{ emoji }}
                  </button>
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>

  </div>

</template>

<script setup>
const props = defineProps({
  pub: { type: Object, required: true },
  searchQuery: { type: String, default: '' },
  showDayDivider: { type: Boolean, default: false }, // À gérer dans la boucle parente
  isMe: { type: Boolean, default: false }, // Déterminé par l'ID utilisateur
  isDropdownOpen: { type: Boolean, default: false } // Reçu du parent
})

const emit = defineEmits([
  'toggle-dropdown', 
  'close-dropdown', 
  'edit-pub', 
  'delete-pub'
])


const urlImages = `${import.meta.env.VITE_URL_IMG}/${import.meta.env.VITE_API_SLUG}`

const toast = useToastStore()
const userStore = useUserStore()
const authStore = useAuthStore()
const authorData = ref(null)

const { getReactionsByPublication, createReaction, deleteReaction } = useReaction()
const reactions = ref(props.pub.reactions || [])

const showEmojiPicker = ref(false) // Pour gérer l'affichage du menu emoji
const popularEmojis = ['❤️', '👍', '🔥', '😂', '😮']

const selectedFullImage = ref(null)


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

const getResourceId = (iri) => {
    if (!iri) return null;
    return iri.split('/').pop(); // Récupère le dernier élément après le "/"
}

const handleDropdownClick = () => {
  emit('toggle-dropdown')
  
  // console.log(props.pub)
}

const handleAction = (type) => {
  if (type === 'edit') {
    emit('edit-pub', props.pub) // On envoie la pub au parent
  } else if (type === 'delete') {
    emit('delete-pub', props.pub) // On prévient le parent qu'on veut supprimer CETTE pub
  }
  emit('close-dropdown')
}

// Groupement des emojis : { "❤️": 3, "🔥": 1 }
const groupedReactions = computed(() => {

  if (!Array.isArray(reactions.value)) return {}

    return reactions.value.reduce((acc, curr) => {
        if (curr && curr.type) {
            acc[curr.type] = (acc[curr.type] || 0) + 1
        }
        return acc
    }, {})
})

const getMyReaction = (emoji) => {
    if (!Array.isArray(reactions.value)) return null
    
    const myIri = `/api/users/${authStore.user.id}`
    
    return reactions.value.find(r => 
        r.type === emoji && 
        (r.author === myIri)
    )
}

const handleToggleReaction = async (emoji) => {
    showEmojiPicker.value = false
    const existingReaction = getMyReaction(emoji)

    try {
        if (existingReaction) {
            // CAS 1 : La réaction existe déjà -> On la supprime
            const reactionId = getResourceId(existingReaction['@id'] || existingReaction.id)
            await deleteReaction(reactionId)
            
            // Mise à jour locale : on filtre le tableau pour retirer la réaction
            reactions.value = reactions.value.filter(r => 
                (r['@id'] || r.id) !== (existingReaction['@id'] || existingReaction.id)
            )
            // toast.trigger("Réaction retirée")
        } else {
            // CAS 2 : Elle n'existe pas -> On l'ajoute
            const newReaction = await createReaction({
                type: emoji,
                pubIri: props.pub['@id']
            })
            reactions.value.push(newReaction)
        }
    } catch (error) {
        // console.error(error)
        toast.trigger(error.message || "Action impossible", "error")
    }
}

const highlightText = (text, query) => {
    if (!query || !text) return text
    
    // Protection contre les caractères spéciaux regex
    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi')
    
    // On remplace le mot par lui même entouré d'une balise mark
    return text.replace(regex, '<mark class="bg-orange-200 dark:bg-orange-500/40 text-current rounded-sm px-0.5">$1</mark>')
}

const openImage = (path) => {
  selectedFullImage.value = `${urlImages}/${path}`
  // Optionnel : Bloquer le scroll du corps de la page
  document.body.style.overflow = 'hidden'
}

const closeImage = () => {
  selectedFullImage.value = null
  document.body.style.overflow = 'auto'
}

onMounted(async () => {
    if (!props.isMe && props.pub.author) {
        // Le store s'occupe de tout : cache ou API.
        authorData.value = await userStore.fetchUser(props.pub.author)
    }
})
</script>