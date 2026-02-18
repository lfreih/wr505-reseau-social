<template>
    <form @submit.prevent="handleCreate" 
        class="space-y-6 p-4">
        <UiInput 
            id="Nom de la discussion"
            label="Nom de la discussion"
            type="text"
            v-model="name"
            placeholder="Nom de la discussion"
            required
        />

        <UiInput 
            id="description"
            label="Description (optionnelle)"
            type="text"
            v-model="description"
            placeholder="Description de la discussion"
        />

        <UiButton type="submit" :disabled="loading">
            {{ loading ? 'Création en cours...' : 'Créer la discussion' }}
        </UiButton>
    </form>
</template>

<script setup>
const { createChannel } = useChannel()
const name = ref('')
const description = ref('')
const loading = ref(false)

const handleCreate = async () => {
    if (!name.value) return alert("Le nom est obligatoire")
    
    loading.value = true
    try {
        const newChannel = await createChannel({
            name: name.value,
            // description: description.value,
        })
        
        // Redirection vers le nouveau salon créé
        navigateTo(`/channels/${newChannel.slug}`, {
            replace: true
        })
    } catch (error) {
        alert("Erreur lors de la création : " + (error.data?.detail || "Une erreur est survenue"))
    } finally {
        loading.value = false
    }
}

</script>