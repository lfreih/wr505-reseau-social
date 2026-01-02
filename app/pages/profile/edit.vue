<template>
    <ProfileUpdateForm />

    <p>Cet endpoint ne fonctionne pas !</p>
    <p class="text-red-500 rounded border border-red-300 p-2 bg-red-50">
        Erreur 400 : A circular reference has been detected when serializing the object of class "Proxies\__CG__\App\Entity\Workspace" (configured limit: 1).
    </p>
</template>

<script setup>
useHead({
    title: 'Éditer mon profil',
})
definePageMeta({
    layout: 'action',
    title: 'Éditer mon profil'
})

</script>