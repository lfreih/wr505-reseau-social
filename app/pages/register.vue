<template>
    <NuxtLayout name="auth">
        <h2 class="text-xl text-center font-semibold mb-6">Inscription</h2>

        <AuthRegisterForm />

        <p class="mt-4 text-center text-sm text-gray-600">
            Déjà un compte ? 
            <NuxtLink to="/login" class="text-blue-600 hover:underline">Se connecter</NuxtLink>
        </p>
    </NuxtLayout>
</template>

<script setup>
useHead({
    titleTemplate: 'Inscription'
})
</script>
