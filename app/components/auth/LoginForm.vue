<template>
    <form @submit.prevent="handleLogin" class="space-y-6">
        <UiAppInput 
            id="email"
            label="Email"
            type="email"
            v-model="email"
            placeholder="votre@email.com"
        />
      
        <UiAppInput 
            id="password"
            label="Mot de passe"
            type="password"
            v-model="password"
            placeholder="••••••••"
        />

        <UiAppButton type="submit" :disabled="loading">
            {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
        </UiAppButton>
    </form>
</template>

<script setup>
const { login } = useAuth()

const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
    loading.value = true
    try {
        console.log(email.value, password.value)

        await login({
            email: email.value,
            password: password.value
        })

        navigateTo('/') // Redirection
    } catch (error) {
        alert("Erreur de connexion : " + error.data.message)
    } finally {
        loading.value = false
    }
}
</script>