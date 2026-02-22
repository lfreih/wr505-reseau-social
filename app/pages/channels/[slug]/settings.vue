<template>
    <div class="w-full max-w-2xl mx-auto p-6 space-y-8 transition-colors duration-300">
        <div v-if="!channel" class="flex flex-col items-center justify-center py-20 space-y-4">
            <div class="animate-spin rounded-full h-10 w-10 border-4 border-orange-500/20 border-t-orange-500"></div>
            <p class="text-sm text-gray-400 font-medium">Chargement des paramètres...</p>
        </div>

        <div v-else class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
            <section class="flex flex-col items-center p-8 bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm">

                <div class="w-18 h-18 bg-orange-100 dark:bg-orange-950/30 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl font-black mb-6">
                    {{ channel.name.charAt(0).toUpperCase() }}
                </div>

                <UiInput
                    id="channel"
                    label="Nom du groupe"
                    type="text" 
                    v-model="formName" 
                    :placeholder="channel?.name" 
                    class="w-full"
                    required
                />

                <div class="flex flex-col w-full mb-5">
                    <label class="block text-sm font-bold mb-2 transition-colors text-gray-700 dark:text-gray-300 ml-1">
                        Description
                    </label>
                    <textarea
                        v-model="formDescription"
                        rows="3"
                        class="block w-full px-4 py-3.5 rounded-2xl border-2 transition-all outline-none sm:text-sm
                            bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700
                            focus:border-orange-500 focus:bg-white dark:focus:bg-gray-800
                            text-gray-900 dark:text-white placeholder-gray-400"
                        placeholder="Décrivez l'objectif de ce salon..."
                    ></textarea>
                </div>

                <UiButton 
                    @click="handleUpdateChannel"
                    :disabled="!isChanged"
                >
                    Enregistrer les modifications
                </UiButton>
            </section>

            <section class="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
                <div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-3xl bg-gray-50/50 dark:bg-gray-900/30">
                    <div class="text-center sm:text-left">
                        <h3 class="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
                            Supprimer le groupe
                        </h3>
                        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Action irréversible et définitive.</p>
                    </div>
                    
                    <button 
                        @click="showDeleteModal = true" 
                        class="px-6 py-2.5 text-xs font-black text-red-500 hover:text-white border border-red-200 dark:border-red-900/50 hover:bg-red-500 rounded-xl transition-all active:scale-95"
                    >
                        Supprimer
                    </button>
                </div>
            </section>

        </div>

        <UiModalConfirm
            v-model="showDeleteModal"
            title="Supprimer le groupe ?"
            confirm-label="Oui, supprimer"
            variant="danger"
            @confirm="handleDeleteChannel"
        >
            <template #message>
                Es-tu sûr.e de vouloir supprimer définitivement 
                <span class="font-black text-gray-900 dark:text-white">
                #{{ channel?.name }}
                </span> ?
            </template>
        </UiModalConfirm>
    </div>
</template>


<script setup>
useHead({
    title: 'Paramètres du groupe',
})
definePageMeta({
    layout: 'action',
    title: 'Paramètres' 
})


const route = useRoute()
const { getChannelBySlug, updateChannel, deleteChannel } = useChannel()
const toast = useToastStore()

const channel = ref(null)
const formName = ref('')
const formDescription = ref('')
const showDeleteModal = ref(false)
const loading = ref(false)


onMounted(async () => {
     try { 
        const data = await getChannelBySlug(route.params.slug)
        channel.value = data
        formName.value = data.name
        formDescription.value = data.description || ''
    } catch (error) {
        toast.trigger(error.message || "Erreur lors du chargement du groupe", "error")
    }
})


const isChanged = computed(() => {
    if (!channel.value) return false
    
    const nameChanged = formName.value.trim() !== '' && formName.value !== channel.value.name
    const descChanged = formDescription.value !== (channel.value.description || '')

    return nameChanged || descChanged
})

async function handleUpdateChannel() {
    if (!formName.value) return toast.trigger("Le nom est obligatoire", "error")

    loading.value = true
    try {
       const newChannel = await updateChannel({
            name: formName.value.trim(),
            description: formDescription.value || '',
            id: channel.value.id,
        })

        channel.value = newChannel
        toast.trigger("Groupe mis à jour avec succès !")

    } catch (error) {
        toast.trigger(error.message || "Erreur lors de la mise à jour du groupe", "error")
    } 
    finally {
        loading.value = false
    }
}

const handleDeleteChannel = async () => {
    try {
        // 1. On lance l'appel API
        await deleteChannel(channel.value.id)
        
        // 2. On ferme la modale
        showDeleteModal.value = false
        
        // 3. On affiche un message de succès
        toast.trigger("Le groupe a été supprimé avec succès")
        
        navigateTo('/')
    } catch (error) {
        toast.trigger(error.message || "Erreur lors de la suppression du groupe", "error")
    }
}
</script>