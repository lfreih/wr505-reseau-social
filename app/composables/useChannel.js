export const useChannel = () => {

    const authStore = useAuthStore()
    const baseUrlSlug = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const getChannels = async () => {
        try {
            const data = await $fetch(`${baseUrlSlug}/channels`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${authStore.token}`
                }
            })
            // console.log('Réponse API :', data)

            return data
        } catch (error) {
            throw error
        }
    }

    return {
        getChannels
    }
}
