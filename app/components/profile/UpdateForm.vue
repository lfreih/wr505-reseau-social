<template>
    <div class="max-w-md mx-auto w-full px-6 py-8">
        <form @submit.prevent="handleUpdate" class="space-y-6">
            <div class="bg-white dark:bg-gray-900 p-6 pt-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm space-y-5">
                
                <!-- <p class="text-xl font-bold text-center mb-6">Modifier votre profil</p> -->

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

                <!-- <div class="flex flex-col w-full">
                    <label class="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300 ml-1">
                        Biographie
                    </label>
                    <textarea
                        v-model="bio"
                        rows="4"
                        class="block w-full px-4 py-3.5 rounded-2xl border-2 transition-all outline-none sm:text-sm
                            bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700
                            focus:border-orange-500 focus:bg-white dark:focus:bg-gray-800
                            text-gray-900 dark:text-white placeholder-gray-400"
                        placeholder="Parlez-nous de vous..."
                    ></textarea>
                </div> -->
            </div>

            <div class="pt-3">
                <UiButton type="submit" :disabled="loading" class="w-full h-14 rounded-2xl shadow-orange-500/20 shadow-lg">
                    {{ loading ? 'Enregistrement...' : 'Enregistrer les modifications' }}
                </UiButton>
                
                <button type="button" @click="navigateTo('/profile')" class="w-full mt-4 text-sm font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    Annuler
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
const { updateProfile } = useProfile()

const authStore = useAuthStore()

const username = ref(authStore.user?.username)
const email = ref(authStore.user?.email)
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