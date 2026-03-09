<template>
    <form @submit.prevent="handleLogin" class="space-y-6">
        <UiInput 
            id="email"
            label="Email"
            type="email"
            v-model="email"
            placeholder="votre@email.com"
            required
        />
      
        <UiInput
            id="password"
            label="Mot de passe"
            type="password"
            v-model="password"
            placeholder="••••••••"
            required
        />

        <UiButton type="submit" :disabled="loading" class="text-lg">
            {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
        </UiButton>
    </form>
</template>

<script setup>
const { login } = useAuth()
const toast = useToastStore()

const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
    loading.value = true
    try {
        // console.log(email.value, password.value)

        await login({
            email: email.value,
            password: password.value
        })

        toast.trigger("Bienvenue sur SYNK")
        navigateTo('/') // Redirection
    } catch (error) {
        toast.trigger(error?.data?.message || "Erreur de connexion", "error")
    } finally {
        loading.value = false
    }
}
</script>