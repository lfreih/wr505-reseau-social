<template>

    <NuxtLayout name="action" :title="channel?.name">
        <template #actions>
            <div class="flex items-center gap-2">
                <button 
                    @click="isSearchVisible = !isSearchVisible"
                    class="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-xl transition-all"
                    :class="isSearchVisible ? 'text-orange-500' : 'text-gray-600 dark:text-gray-300'"
                    aria-label="Rechercher un message"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                    </svg>
                </button>

                <button 
                    aria-label="Accéder aux paramètres" 
                    v-if="channel"
                    @click="openSettings" 
                    class="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-xl transition-all text-gray-600 dark:text-gray-300"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>
                    </svg>
                </button>
            </div>
        </template>

        <div class="flex flex-col h-[calc(100dvh-66px)] overflow-hidden dark:bg-gray-950 transition-colors">

            <transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="transform -translate-y-2 opacity-0"
                enter-to-class="transform translate-y-0 opacity-100"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="transform translate-y-0 opacity-100"
                leave-to-class="transform -translate-y-2 opacity-0"
            >
                <div v-if="isSearchVisible" class="px-4 py-3 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-900">
                    <UiSearchBar 
                        v-model="searchQuery" 
                        placeholder="Rechercher un message..." 
                        size="sm" />
                </div>
            </transition>
        
            <div class="flex-1 overflow-y-auto overflow-x-hidden px-4 py-2 scroll-smooth" ref="scrollContainer">
                <div v-if="!channel" class="flex flex-col items-center justify-center h-full">
                    <div class="animate-spin rounded-full h-10 w-10 border-4 border-orange-500/20 border-t-orange-500"></div>
                </div>

                <div v-else class="max-w-3xl mx-auto w-full">
                    <div class="text-center py-10">
                        <div class="w-14 h-14 bg-orange-100 dark:bg-orange-950/30 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-xl font-black">
                            {{ channel.name.charAt(0).toUpperCase() }}
                        </div>
                        <h1 class="text-xl font-black text-gray-900 dark:text-white tracking-tight">#{{ channel.name }}</h1>
                        
                        <p class="text-gray-500 dark:text-gray-400 mt-2 max-w-sm mx-auto text-sm italic">
                            {{ channel.description || 'C\'est le début d\'une nouvelle conversation.' }}
                        </p>
                    </div>

                    <div v-if="loadingPublications" class="space-y-6 pb-4">
                        <div v-for="n in 3" :key="n" class="animate-pulse flex gap-3" :class="n % 2 === 0 ? 'flex-row-reverse' : ''">
                            <div class="w-8 h-8 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
                            <div class="flex-1 space-y-2">
                                <div class="h-10 bg-gray-100 dark:bg-gray-900 rounded-2xl w-3/4" :class="n % 2 === 0 ? 'ml-auto' : ''"></div>
                                <div class="h-3 bg-gray-100 dark:bg-gray-900 rounded w-1/4" :class="n % 2 === 0 ? 'ml-auto' : ''"></div>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-4 pb-4">
                        <ChatPublicationCard 
                            v-for="(pub, index) in filteredPublications" 
                            :key="pub['@id']" 
                            :pub="pub" 
                            :search-query="searchQuery" 
                            :is-me="isAuthorMe(pub.author)" 
                            :show-day-divider="index === 0 || isDifferentDay(pub, filteredPublications[index-1])" 
                            :is-dropdown-open="activeDropdownId === pub['@id']" 
                            @toggle-dropdown="toggleDropdown(pub['@id'])" 
                            @close-dropdown="activeDropdownId = null" 
                            @edit-pub="handleEdit" 
                            @delete-pub="confirmDeletePub" 
                        />
                    </div>
                    
                    <div v-if="publications.length === 0" class="py-20 text-center opacity-50">
                        <p class="text-sm italic">Aucun message pour le moment.</p>
                    </div>

                    <div v-if="filteredPublications.length === 0 && searchQuery" class="py-20 text-center">
                        <p class="text-gray-500 italic">Aucun message ne correspond à "{{ searchQuery }}"</p>
                        <button @click="searchQuery = ''" class="text-orange-500 text-sm font-bold mt-2">Effacer la recherche</button>
                    </div>
                </div>
            </div>

            <div class="p-4 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900">
                <div v-if="editingPub" 
                    class="max-w-3xl mx-auto mb-2 flex items-center justify-between px-4 py-2 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-100 dark:border-orange-800">
                    <p class="text-xs font-bold text-orange-600">Modification du message...</p>
                    <button 
                        aria-label="Annuler l'édition" 
                        @click="cancelEdit" class="text-xs font-black uppercase text-gray-400 hover:text-red-500 transition-colors">Annuler</button>
                </div>

                <div v-if="imagePreview" class="max-w-3xl mx-auto mb-3 relative inline-block">
                    <img :src="imagePreview" class="h-32 w-auto rounded-2xl border-2 border-orange-100 object-cover shadow-sm" />
                    <button 
                        aria-label="Supprimer le media" 
                        @click="removeMedia" class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <path d="M18 6 6 18M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
    
                <form @submit.prevent="editingPub ? handleUpdate() : sendMessage()" 
                    class="max-w-3xl mx-auto flex items-center gap-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-1.5 pl-4 focus-within:border-orange-400 transition-all">
                    <input 
                        v-model="messageText" 
                        ref="messageInput" 
                        type="text" 
                        placeholder="Écrire un message..." 
                        class="flex-1 bg-transparent border-none outline-none focus:ring-0 text-gray-900 dark:text-white text-sm py-2"
                    />

                    <button 
                        aria-label="Ajouter une image" type="button" 
                        @click="fileInput.click()" class="text-gray-400 hover:text-orange-500 transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.51a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                    </button>
                    <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="onFileChange" />

                    <button aria-label="Envoyer le message" :disabled="!canSend"
                        :class="[
                            'p-2.5 rounded-xl transition-all duration-300 shadow-md',
                            canSend 
                                ? 'bg-orange-500 text-white shadow-orange-500/20 hover:bg-orange-600 scale-100' 
                                : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed scale-95 opacity-50 shadow-none'
                    ]">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                    </button>
                </form>
            </div>
        </div>
        <UiModalConfirm
            v-model="showDeletePubModal"
            title="Supprimer le message ?"
            confirm-label="Oui, supprimer"
            variant="danger"
            @confirm="handleDeletePublication"
        >
            <template #message>
                Es-tu sûr.e de vouloir supprimer définitivement ce message ? Cette action est irréversible.
            </template>
        </UiModalConfirm>
    </NuxtLayout>
</template>

<script setup>
definePageMeta({
    layout: false,
    // Le titre sera mis à jour dynamiquement une fois le channel chargé
    title: 'Chargement...' 
})

const route = useRoute()
const { getChannelBySlug } = useChannel()
const { createPublication, updatePublication, deletePublication, getPublicationsByChannel } = usePublication()

const toast = useToastStore()
const authStore = useAuthStore()
const { createMedia } = useMedia()

const channel = ref(null)
const publications = ref([])
const loading = ref(false)
const loadingPublications = ref(false)

const messageText = ref('')
const messageInput = ref(null)

const scrollContainer = ref(null)

const editingPub = ref(null)

const activeDropdownId = ref(null)
const showDeletePubModal = ref(false)
const pubToDelete = ref(null)

const fileInput = ref(null)
const selectedFile = ref(null)
const imagePreview = ref(null)

const searchQuery = ref('')
const isSearchVisible = ref(false)
const searchInput = ref(null)

const openSettings = () => {
    // On utilise le slug actuel pour aller à la page de réglages
    navigateTo(`/channels/${route.params.slug}/settings`)
}

const canSend = computed(() => {
    const hasText = messageText.value && messageText.value.trim().length > 0
    const hasImage = selectedFile.value !== null
    return hasText || hasImage
})

const focusInput = () => {
    nextTick(() => {
        messageInput.value?.focus()
    })
}

const isAuthorMe = (authorIri) => {
    if (!authorIri || !authStore.user?.id) return false
    const authorId = getResourceId(authorIri)
    // On s'assure que les deux sont des nombres pour la comparaison
    return Number(authorId) === Number(authStore.user.id)
}

const getResourceId = (iri) => {
    if (!iri) return null;
    return iri.split('/').pop(); // Récupère le dernier élément après le "/"
}

const toggleDropdown = (id) => {
    // Si on clique sur le même, on ferme. Sinon, on ouvre le nouveau (et ferme l'ancien)
    activeDropdownId.value = activeDropdownId.value === id ? null : id
}

const confirmDeletePub = (pub) => {
    pubToDelete.value = pub
    showDeletePubModal.value = true
}


const onFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    selectedFile.value = file
    // Créer une URL temporaire pour l'aperçu visuel
    imagePreview.value = URL.createObjectURL(file)
}

const removeMedia = () => {
    selectedFile.value = null
    imagePreview.value = null
    if (fileInput.value) fileInput.value.value = ''
}

const filteredPublications = computed(() => {
    if (!searchQuery.value.trim()) {
        return publications.value
    }
    
    const query = searchQuery.value.toLowerCase()
    
    return publications.value.filter(pub => {
        // On cherche dans le corps du message (body) ou le titre s'il existe
        const bodyMatch = pub.body?.toLowerCase().includes(query)
        const titleMatch = pub.title?.toLowerCase().includes(query)
        return bodyMatch || titleMatch
    })
})

const pageTitle = computed(() => {
    return channel.value ? `Groupe ${channel.value.name}` : 'Chargement...'
})

useHead({
    title: pageTitle
})


onMounted(async () => {
     try {
        // Get channel
        const channelData = await getChannelBySlug(route.params.slug)
        channel.value = channelData
        route.meta.title = channelData.name // Mise à jour du titre du Header dynamiquement

        // Get publications
        loadingPublications.value = true
        const pubData = await getPublicationsByChannel(channelData.id)
        publications.value = pubData.member

    } catch (error) {        
        toast.trigger(error.message || "Erreur lors du chargement du groupe", "error")
    } finally {
        loadingPublications.value = false // On coupe le loader
    }
})

const isDifferentDay = (currentPub, previousPub) => {
    if (!previousPub) return true
    
    const currentDate = new Date(currentPub.createdAt).toDateString()
    const previousDate = new Date(previousPub.createdAt).toDateString()
    
    return currentDate !== previousDate
}

const handleEdit = (pub) => {
    editingPub.value = pub
    messageText.value = pub.body // Le texte "revient" dans le champ
    activeDropdownId.value = null // On ferme le menu
    focusInput()
}

const cancelEdit = () => {
    editingPub.value = null
    messageText.value = '' // On vide le champ
}

async function sendMessage() {
    if (!canSend.value) return
    loading.value = true

    try {
        let uploadedMediaIris = []

        // Si un fichier est sélectionné, on l'upload en le liant à la pub
        if (selectedFile.value) {
            const mediaResponse = await createMedia(selectedFile.value)
            
            uploadedMediaIris.push(mediaResponse['@id'])
        }

        const newPub = await createPublication({
            title: '',
            channelIRI: channel.value['@id'],
            body: messageText.value ?? '',
            media: uploadedMediaIris,
        })

        // Ajouter la nouvelle publication à la liste locale
        publications.value.push(newPub)

        // Reset du champ
        messageText.value = ''
        removeMedia()
    } catch (error) {
        toast.trigger(error.message || "Erreur lors de l'envoi d'un message", "error")
    } 
    finally {
        loading.value = false
    }
}

async function handleUpdate() {
    if (!canSend.value) return

    loading.value = true
    try {

        const pubId = getResourceId(editingPub.value['@id'])

        const updated = await updatePublication({
            body: messageText.value,
            id: pubId,
            // media: media,
        })

        const index = publications.value.findIndex(p => p['@id'] === editingPub.value['@id'])

        if (index !== -1) {
            publications.value[index].body = updated.body || messageText.value
            publications.value[index].updatedAt = updated.updatedAt || new Date().toISOString()
            toast.trigger("Message modifié !")
        }

        cancelEdit()
    } catch (error) {
        toast.trigger(error.message || "Erreur lors de la modification du message", "error")
    } 
    finally {
        loading.value = false
    }
}


const handleDeletePublication = async () => {
    try {
        const pubId = getResourceId(pubToDelete.value['@id'])
        await deletePublication(pubId)
        
        publications.value = publications.value.filter(p => p['@id'] !== pubToDelete.value['@id'])

        showDeletePubModal.value = false
        toast.trigger("Message supprimé")
    } catch (error) {
        toast.trigger(error.message || "Erreur lors de la suppression du message", "error")
    }
}

watch(publications, () => {
    nextTick(() => {
        if (scrollContainer.value) {
            scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight
        }
    })
}, { deep: true })

// Focus l'input quand on l'ouvre
watch(isSearchVisible, (visible) => {
    if (visible) {
        nextTick(() => searchInput.value?.focus())
    } else {
        searchQuery.value = '' // Optionnel : reset la recherche quand on ferme
    }
})
</script>