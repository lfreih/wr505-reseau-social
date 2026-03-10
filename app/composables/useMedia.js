export const useMedia = () => {

    const authStore = useAuthStore()
    const baseUrlSlug = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const createMedia = async (file) => {
        // console.log(file)

        const formData = new FormData()
        formData.append('file', file)
        formData.append('originalName', file.name)

        try {
            const data = await $fetch(`${baseUrlSlug}/media`, {
                method: 'POST',
                body: formData,
                headers: {
                    Authorization: `Bearer ${authStore.token}`,
                    Accept: `application/ld+json`
                }
            })
            // console.log('Réponse Media API :', data)

            return data
        } catch (error) {
            throw error
        }
    }

    return {
        createMedia,
    }
}
