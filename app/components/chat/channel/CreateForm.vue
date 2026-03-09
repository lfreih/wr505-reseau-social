<template>
    <div class="max-w-md mx-auto w-full px-6 py-8">
        <form @submit.prevent="handleCreate" class="space-y-6 p-4">
            <div class="bg-white dark:bg-gray-900 p-6 py-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm space-y-5">
                
                <UiInput 
                    id="Nom du groupe"
                    label="Nom du groupe"
                    type="text"
                    v-model="name"
                    placeholder="Nom du groupe"
                    required
                />

                <UiTextarea
                    id="description" 
                    label="Description du groupe" 
                    v-model="description" 
                    placeholder="À quoi sert ce salon ?" 
                    rows="4" 
                />
            </div>

            <div class="pt-3">
                <UiButton type="submit" :disabled="loading" class="w-full h-14 rounded-2xl shadow-orange-500/20 shadow-lg">
                    {{ loading ? 'Création...' : 'Créer un groupe' }}
                </UiButton>
            </div>
            
        </form>
    </div>
</template>

<script setup>
const { createChannel } = useChannel()
const toast = useToastStore()

const name = ref('')
const description = ref('')
const loading = ref(false)

const handleCreate = async () => {
    if (!name.value) return toast.trigger("Le nom est obligatoire", "error")
    
    loading.value = true
    try {
        const newChannel = await createChannel({
            name: name.value,
            description: description.value.trim() || '',
        })
        
        toast.trigger("Nouveau groupe créé avec succès !")
        // Redirection vers le nouveau salon créé
        navigateTo(`/channels/${newChannel.slug}`, {
            replace: true
        })
    } catch (error) {
        toast.trigger(error.data?.detail || "Erreur lors de la création", "error")
    } finally {
        loading.value = false
    }
}
</script>