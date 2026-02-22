<template>
    <form @submit.prevent="handleCreate" 
        class="space-y-6 p-4">
        <UiInput 
            id="Nom du groupe"
            label="Nom du groupe"
            type="text"
            v-model="name"
            placeholder="Nom du groupe"
            required
        />

        <UiInput 
            id="description"
            label="Description (optionnelle)"
            type="text"
            v-model="description"
            placeholder="Description du groupe"
        />

        <UiButton type="submit" :disabled="loading">
            {{ loading ? 'Création en cours...' : 'Créer un groupe' }}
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