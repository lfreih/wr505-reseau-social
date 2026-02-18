<template>
    <NuxtLayout name="auth">
        <h2 class="text-xl text-center font-semibold mb-6">Connexion</h2>
    
        <AuthLoginForm />

        <p class="mt-4 text-center text-sm text-gray-600">
            Pas encore de compte ? 
            <NuxtLink to="/register" class="text-orange-600 underline">S'inscrire</NuxtLink>
        </p>
    </NuxtLayout>
</template>

<script setup>
useHead({
    title: 'Connexion'
})
</script>
