<template>
  <div class="p-4 space-y-4">

    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold px-2">Discussions</h1>

      <NuxtLink to="/channels/create" class="fixed bottom-8 right-8 z-50">
          <div class="w-12 h-12 flex items-center justify-center rounded-2xl bg-orange-500 shadow-xl text-white active:scale-90 transition-transform">
              <svg 
                  width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M8 12h8"/><path d="M12 8v8"/>
              </svg>
          </div>
      </NuxtLink>
  </div>
    
    <UiSearchBar 
        v-model="searchQuery" 
        placeholder="Rechercher une discussion..." 
        class="mb-4" />

    <ChatChannelList 
        :channels="filteredChannels"
        :loading="loading"
     />
  </div>
</template>

<script setup>
useHead({
  title: 'Discussions',
})

const { getChannels } = useChannel()
const allChannels = ref([])      // Liste complète venant de l'API
const searchQuery = ref('')      // Saisie brute de l'utilisateur
const loading = ref(true)

// Liste filtrée qui sera envoyée à l'enfant
const filteredChannels = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    
    // Condition : On ne filtre que si on a au moins 3 caractères
    if (query.length < 3) {
        return allChannels.value
    }
    
    return allChannels.value.filter(c => 
        c.name.toLowerCase().includes(query)
    )
})

onMounted(async () => {
    try {
        const data = await getChannels()
        allChannels.value = data.member
    } catch (error) {
        // console.log({error})
        alert("Erreur de channels : " + error.stack)
    } finally {
        loading.value = false
    }
})


</script>