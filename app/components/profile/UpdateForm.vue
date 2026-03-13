<template>
    <div class="max-w-md mx-auto w-full px-6 py-8">
        <form @submit.prevent="handleUpdate" class="space-y-6">
            <div class="bg-white dark:bg-gray-900 p-6 py-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm space-y-5">
                
                <UiInput 
                    id="displayName"
                    label="Pseudo"
                    type="text"
                    v-model="username"
                    placeholder="Votre pseudo"
                />

                <UiInput 
                    id="email"
                    label="Email"
                    type="email"
                    v-model="email"
                    placeholder="votre@email.com"
                />

                <UiTextarea
                    id="biographie" 
                    label="Biographie" 
                    v-model="biographie" 
                    placeholder="Me présenter ?" 
                    rows="4" 
                />
            </div>

            <div class="pt-3">
                <UiButton type="submit" :disabled="loading" class="w-full h-14 rounded-2xl shadow-orange-500/20 shadow-lg">
                    {{ loading ? 'Enregistrement en cours...' : 'Enregistrer les modifications' }}
                </UiButton>
            </div>
            
        </form>
    </div>
</template>

<script setup>
const { updateProfile } = useProfile()
const authStore = useAuthStore()
const toast = useToastStore()

const username = ref(authStore.user?.username)
const email = ref(authStore.user?.email)
const biographie = ref(authStore.user?.biographie)
const loading = ref(false)

async function handleUpdate() {
    loading.value = true
    try {
        // console.log(username.value, email.value)

        await updateProfile({
            displayName: username.value,
            email: email.value,
            biographie: biographie.value.trim() || ''
        })

        toast.trigger("Profil mis à jour avec succès !")
        navigateTo('/profile') // Redirection
    } catch (error) {
        // console.log({error})
        toast.trigger(error.message || "Erreur d'édition", "error")
    } finally {
        loading.value = false
    }
}

</script>