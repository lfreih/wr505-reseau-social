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
      
        <UiInput
            id="password"
            label="Mot de passe"
            type="password"
            v-model="password"
            placeholder="••••••••"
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

async function handleUpdate() {
    // Ici tu appelleras ton composable useAuth pour mettre à jour
    console.log("Mise à jour de :", username.value)
}

</script>