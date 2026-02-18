<!-- <template>
    <div class="p-6 space-y-6">
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1 ml-1">Nom du salon</label>
                <input v-model="name" type="text" placeholder="Ex: Développement Web" 
                    class="w-full p-4 bg-gray-100 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none" />
            </div>
            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1 ml-1">Description (optionnel)</label>
                <textarea v-model="description" rows="3" placeholder="De quoi va-t-on parler ?" 
                    class="w-full p-4 bg-gray-100 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none" />
            </div>
        </div>

        <button @click="handleCreate" :disabled="loading"
            class="w-full py-4 bg-sky-500 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-50">
            {{ loading ? 'Création en cours...' : 'Créer le salon' }}
        </button>
    </div>
</template> -->


<template>
    <ChatChannelCreateForm />
</template>

<script setup>
useHead({
    title: 'Nouvelle discussion',
})
definePageMeta({
    layout: 'action',
    title: 'Nouvelle discussion'
})
</script>