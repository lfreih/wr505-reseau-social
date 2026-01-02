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
            {{ loading ? 'Connexion en cours...' : 'Enregistrer' }}
        </UiButton>
    </form>
</template>

<script setup>
const authStore = useAuthStore()
const username = ref(authStore.user?.username)
const email = ref(authStore.user?.email)
const loading = ref(false)

async function handleUpdate() {
    loading.value = true
    // Ici tu appelleras ton composable useAuth pour mettre à jour
    console.log("Mise à jour de :", username.value)
}

</script>