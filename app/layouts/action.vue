<template>
    <div class="h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors">
        <Header class="flex-none"  :title="pageTitle" :showBack="true">
            <template #actions>
                <slot name="actions" />
            </template>
        </Header>

        <main class="flex-1 flex flex-col w-full max-w-7xl mx-auto">
            <slot />
        </main>
    </div>
</template>

<script setup>
const route = useRoute()
// On récupère le titre défini dans la page, sinon une valeur par défaut
const pageTitle = computed(() => route.meta.title || 'Chargement...')
</script>