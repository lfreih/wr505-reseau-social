<template>
  <div class="p-4 space-y-8 transition-colors">

    <div class="flex justify-between items-center">
        <div>
            <h1 class="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                Groupes
            </h1>
            <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Échangez avec votre communauté</p>
        </div>

        <NuxtLink 
            aria-label="Créer un nouveau groupe" 
            to="/channels/create" 
            class="fixed bottom-10 right-10 z-50 group flex items-center justify-end"
            >
            <div class="flex items-center h-14 bg-gradient-to-br from-orange-500 to-orange-600 
                        rounded-2xl shadow-[0_15px_30px_-5px_rgba(249,115,22,0.4)] 
                        text-white transition-all duration-500 ease-in-out
                        max-w-[56px] group-hover:max-w-[240px] overflow-hidden
                        active:scale-95">
                
                <div class="min-w-[56px] h-14 flex items-center justify-center">
                <svg 
                    class="transition-transform duration-500 group-hover:scale-110"
                    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>
                    <path d="M12 8v8"/><path d="M8 12h8"/>
                </svg>
                </div>

                <span class="whitespace-nowrap pr-6 font-semibold tracking-widest text-sm 
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                Nouveau groupe
                </span>
            </div>
            </NuxtLink>
  </div>
    
    <UiSearchBar 
        v-model="searchQuery" 
        placeholder="Rechercher un groupe..." 
        class="mb-4" />

    <ChatChannelList 
        :channels="filteredChannels"
        :loading="loading"
     />
  </div>
</template>

<script setup>
useHead({
  title: 'Groupes',
})

const { getChannels } = useChannel()
const allChannels = ref([])      // Liste complète venant de l'API
const searchQuery = ref('')      // Saisie brute de l'utilisateur
const loading = ref(true)

// Liste filtrée qui sera envoyée à l'enfant
const filteredChannels = computed(() => {
    let list = [...allChannels.value]

    // 1. Filtrage
    const query = searchQuery.value.trim().toLowerCase()
    if (query.length >= 3) {
        list = list.filter(c => c.name.toLowerCase().includes(query))
    }

    // 2. TRI ROBUSTE
    return list.sort((a, b) => {
        const getTimestamp = (channel) => {
            // On cherche le message le plus récent (on trie les pubs au cas où l'API est désordonnée)
            let lastMessageTime = 0
            if (channel.publications && channel.publications.length > 0) {
                // On récupère le timestamp le plus élevé parmi les publications
                lastMessageTime = Math.max(...channel.publications.map(p => new Date(p.createdAt).getTime()))
            }

            // Date de création du channel (on vérifie si elle existe, sinon 0)
            const creationTime = channel.createdAt ? new Date(channel.createdAt).getTime() : 0

            // On retourne le plus récent des deux
            return Math.max(lastMessageTime, creationTime)
        }

        return getTimestamp(b) - getTimestamp(a)
    })
})

onMounted(async () => {
    try {
        const data = await getChannels()
        allChannels.value = data.member
    } catch (error) {
        toast.trigger(error.stack || "Erreur de channels", "error")
    } finally {
        loading.value = false
    }
})


</script>