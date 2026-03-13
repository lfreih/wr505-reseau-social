export const useProfile = () => {
    const { fetchMe } = useAuth()

    const authStore = useAuthStore() // Store Pinia

    const baseUrl = `${import.meta.env.VITE_API_URL}`
    const baseUrlSlug = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const updateProfile = async (userData) => {
        try {
            const data = await $fetch(`${baseUrl}/users/${authStore.user.id}`, {
                method: 'PATCH',
                body: {
                    displayName: userData.displayName,
                    email: userData.email,
                    biographie: userData.biographie,
                },
                headers: {
                    'Content-Type': 'application/merge-patch+json',
                    Authorization: `Bearer ${authStore.token}`,
                    Accept: `application/ld+json`
                }
            })
            // console.log('Réponse API :', data)

            await fetchMe() // On récupère l'utilisateur mis à jour

            return data
        } catch (error) {
            throw error
        }
    }


    return {
        updateProfile
    }
}