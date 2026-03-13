<template>
    <NuxtLayout name="auth">
        <div class="text-center mb-10">
            <h2 class="text-3xl font-black tracking-tight text-gray-900 dark:text-white mb-3">
                Créer un compte
            </h2>
            <p class="text-base text-gray-500 dark:text-gray-400">
                Rejoignez l'aventure <span class="text-orange-600 font-semibold italic">SYNK</span> dès maintenant
            </p>
        </div>

        <AuthRegisterForm />

        <div class="mt-10 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
            <p class="text-sm text-gray-500 dark:text-gray-400">
                Déjà un compte ? 
                <NuxtLink to="/login" class="text-orange-600 font-bold hover:text-orange-700 transition-colors ml-1 px-2 py-1 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg">
                    Se connecter
                </NuxtLink>
            </p>
        </div>
    </NuxtLayout>
</template>

<script setup>
useHead({
    title: 'Inscription'
})
</script>
