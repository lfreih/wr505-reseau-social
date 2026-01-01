<template>
    <form @submit.prevent="handleRegister" class="space-y-6">
        <UiInput 
            id="displayName"
            label="Pseudo"
            type="text"
            v-model="displayName"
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
            {{ loading ? 'Inscription en cours...' : 'S\'inscrire' }}
        </UiButton>
    </form>
</template>

<script setup>
const { register } = useAuth()

const displayName = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleRegister() {
    loading.value = true
    try {
        // console.log(displayName.value, email.value, password.value)

        await register({
            displayName: displayName.value,
            email: email.value,
            password: password.value
        })

        navigateTo('/login') // Redirection
    } catch (error) {
        // console.error({error})

        // Gestion d'erreur uniforme
        const message = error.data?.error || "Une erreur est survenue"
        alert("Erreur d'inscription : " + message)
    } finally {
        loading.value = false
    }
}
</script>