<template>
    <div>
        <Header :title="pageTitle":showBack="true" />
        <main class="p-4">
            <slot />
        </main>
    </div>
</template>

<script setup>
const route = useRoute()
// On récupère le titre défini dans la page, sinon une valeur par défaut
const pageTitle = computed(() => route.meta.title || 'Mon Profil')
</script>