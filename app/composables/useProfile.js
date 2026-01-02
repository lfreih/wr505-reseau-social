export const useProfile = () => {
    const authStore = useAuthStore() // Store Pinia

    const baseUrl = `${import.meta.env.VITE_API_URL}`
    const baseUrlSlug = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const updateUser = async (userData) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/user`, {
                method: 'POST',
                body: {
                    displayName: userData.displayName,
                    email: userData.email,
                }
            })
            // console.log('Réponse API :', data)

            return data
        } catch (error) {
            throw error
        }
    }


    return {
        updateUser
    }
}