<template>
    <div class="max-w-md mx-auto w-full px-6 py-8">
        <form @submit.prevent="handleUpdate" class="space-y-6">
            <div class="bg-white dark:bg-gray-900 p-6 pt-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm space-y-5">
                
                <UiInput
                    id="oldPassword"
                    label="Ancien"
                    type="password"
                    v-model="oldPassword"
                    placeholder="••••••••"
                    required
                />

                <UiInput
                    id="newPassword"
                    label="Nouveau"
                    type="password"
                    v-model="newPassword"
                    placeholder="••••••••"
                    required
                />

                <UiInput
                    id="confirmNewPassword"
                    label="Confirmation"
                    type="password"
                    v-model="confirmNewPassword"
                    placeholder="••••••••"
                    required
                />

            </div>

            <div class="pt-3">
                <!-- <UiButton type="submit" :disabled="loading" class="w-full h-14 rounded-2xl shadow-orange-500/20 shadow-lg disable">
                    {{ loading ? 'Réinitialisation en cours...' : 'Réinitialiser' }}
                </UiButton> -->
                <div class="text-center text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-900 p-5 border-2 border-dashed border-orange-400/80 dark:border-orange-500/50 rounded-2xl shadow-gray-300 dark:shadow-gray-600/50 shadow-lg transition-colors duration-500">
                    Fonctionnalité non disponible <br> pour le moment
                </div>
            </div>
            
        </form>
    </div>
</template>

<script setup>
const { updateProfile } = useProfile()

const authStore = useAuthStore()

const username = ref(authStore.user?.username)
const email = ref(authStore.user?.email)

console.log(authStore.user)
const oldPassword = ref('')
const newPassword = ref('')
const confirmNewPassword = ref('')
const loading = ref(false)

async function handleUpdate() {
    loading.value = true
    try {
        // console.log(username.value, email.value)

        await updateProfile({
            displayName: username.value,
            email: email.value
        })

        navigateTo('/profile') // Redirection
    } catch (error) {
        // console.log({error})
        alert("Erreur d'édition : " + error.data.detail)
    } finally {
        loading.value = false
    }
}

</script>