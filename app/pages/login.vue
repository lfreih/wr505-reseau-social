<!-- <template>
    <NuxtLayout name="auth">
        <div class="text-center mb-8">
            <h2 class="text-3xl font-extrabold text-gray-900 dark:text-white">Ravi de vous revoir</h2>
            <p class="text-gray-500 dark:text-gray-400 mt-2">Entrez vos accès pour continuer</p>
        </div>
    
        <AuthLoginForm />

        <p class="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Pas encore de compte ? 
            <NuxtLink to="/register" class="text-orange-600 font-bold hover:underline ml-1">Créer un compte</NuxtLink>
        </p>
    </NuxtLayout>
</template> -->

<template>
  <NuxtLayout name="auth">
    <div class="text-center mb-10">
      <h2 class="text-3xl font-black tracking-tight text-gray-900 dark:text-white mb-3">
        Ravi de vous revoir
      </h2>
      <p class="text-base text-gray-500 dark:text-gray-400">
        Entrez vos accès pour continuer sur <span class="text-orange-600 font-semibold italic">SYNK</span>
      </p>
    </div>

    <AuthLoginForm />

    <div class="mt-10 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
      <p class="text-sm text-gray-500 dark:text-gray-400">
        Pas encore de compte ? 
        <NuxtLink to="/register" class="text-orange-600 font-bold hover:text-orange-700 transition-colors ml-1 px-2 py-1 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg">
          Créer un compte
        </NuxtLink>
      </p>
    </div>
  </NuxtLayout>
</template>

<script setup>
useHead({
    title: 'Connexion'
})
</script>
