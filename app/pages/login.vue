<template>
    <NuxtLayout name="auth">
        <h2 class="text-xl text-center font-semibold mb-6">Connexion</h2>
    
        <AuthLoginForm />

        <p class="mt-4 text-center text-sm text-gray-600">
            Pas encore de compte ? 
            <NuxtLink to="/register" class="text-blue-600 hover:underline">S'inscrire</NuxtLink>
        </p>
    </NuxtLayout>
</template>

<script setup>
useHead({
    titleTemplate: 'Connexion'
})
</script>
