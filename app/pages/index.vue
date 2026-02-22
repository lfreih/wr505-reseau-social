<template>
  <div class="p-4 space-y-8 transition-colors">

    <div class="flex justify-between items-center">
        <div>
            <h1 class="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                Discussions
            </h1>
            <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Échangez avec votre communauté</p>
        </div>

        <NuxtLink to="/channels/create" class="fixed bottom-10 right-10 z-50 group">
            <div class="w-14 h-14 flex items-center justify-center rounded-2xl 
                        bg-gradient-to-br from-orange-500 to-orange-600 
                        shadow-[0_15px_30px_-5px_rgba(249,115,22,0.4)] 
                        text-white active:scale-90 transition-all duration-300">
                    <svg 
                        class="group-hover:rotate-90 transition-transform duration-300"
                        width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>
                        <path d="M12 8v8"/><path d="M8 12h8"/>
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

<!-- <template>
  <div class="max-w-4xl mx-auto p-6 space-y-8 transition-colors">
    
    <div class="flex justify-between items-end px-2">
      <div>
        <h1 class="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
          Discussions
        </h1>
        <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Échangez avec votre communauté</p>
      </div>

      <NuxtLink to="/channels/create" class="fixed bottom-10 right-10 z-50 group">
          <div class="w-14 h-14 flex items-center justify-center rounded-2xl 
                      bg-gradient-to-br from-orange-500 to-orange-600 
                      shadow-[0_15px_30px_-5px_rgba(249,115,22,0.4)] 
                      text-white active:scale-90 transition-all duration-300">
              <svg 
                class="group-hover:rotate-90 transition-transform duration-300"
                width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>
                <path d="M12 8v8"/><path d="M8 12h8"/>
              </svg>
          </div>
      </NuxtLink>
    </div>
    
    <div class="px-2">
      <UiSearchBar 
          v-model="searchQuery" 
          placeholder="Rechercher une discussion..." 
          class="mb-2" />
    </div>

    <ChatChannelList 
        :channels="filteredChannels"
        :loading="loading"
     />
  </div>
</template> -->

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