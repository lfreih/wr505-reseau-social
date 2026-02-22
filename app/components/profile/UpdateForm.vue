<template>
    <form @submit.prevent="handleUpdate" 
        class="space-y-6 p-4">
        <UiInput 
            id="displayName"
            label="Pseudo"
            type="text"
            v-model="username"
            placeholder="Votre pseudo"
        />

        <UiInput 
            id="email"
            label="Email"
            type="email"
            v-model="email"
            placeholder="votre@email.com"
        />

        <UiButton type="submit" :disabled="loading">
            {{ loading ? 'Enregistrement en cours...' : 'Enregistrer' }}
        </UiButton>
    </form>
</template>

<script setup>
const { updateProfile } = useProfile()

const authStore = useAuthStore()

const username = ref(authStore.user?.username)
const email = ref(authStore.user?.email)
const loading = ref(false)

async function handleUpdate() {
    loading.value = true
    try {
        // console.log(username.value, email.value)

        await updateProfile({
            displayName: username.value,
            email: email.value
        })

        navigateTo('/profile') // Redirection
    } catch (error) {
        // console.log({error})
        alert("Erreur d'édition : " + error.data.detail)
    } finally {
        loading.value = false
    }
}

</script>