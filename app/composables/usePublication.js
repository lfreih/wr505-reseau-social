export const usePublication = () => {

    const authStore = useAuthStore()
    const baseUrlSlug = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const getPublicationsByChannel = async (channelId) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/publications/channels/${channelId}`, {
                method: 'GET',
                headers: { 
                    Authorization: `Bearer ${authStore.token}`,
                    Accept: `application/ld+json`
                }
            })
            // console.log('Réponse API :', data.member)

            return data
        } catch(error) {
            throw error
        }
    }
    
    const createPublication = async (publicationData) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/publications`, {
                method: 'POST',
                body: {
                    channel: publicationData.channelIRI,
                    title: publicationData.title,
                    body: publicationData.body,
                    media: publicationData.media,
                },
                headers: {
                    Authorization: `Bearer ${authStore.token}`,
                    'Content-Type': 'application/ld+json',
                    Accept: `application/ld+json`
                }
            })
            // console.log('Réponse Pub API :', data)

            return data
        } catch (error) {
            throw error
        }
    }

    const updatePublication = async (publicationData) => {
        try {
            // console.log(publicationData)

            const data = await $fetch(`${baseUrlSlug}/publications/${publicationData.id}`, {
                method: 'PATCH',
                body: {
                    body: publicationData.body,
                    // media: publicationData.media,
                },
                headers: {
                    'Content-Type': 'application/merge-patch+json',
                    Authorization: `Bearer ${authStore.token}`,
                    Accept: `application/ld+json`
                }
            })
            // console.log('Réponse API update :', data)

            return data
        } catch (error) {
            throw error
        }
    }

    const deletePublication = async (publicationId) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/publications/${publicationId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${authStore.token}`,
                }
            })

            return data
        } catch (error) {
            throw error
        }
    }


    return {
        createPublication,
        updatePublication,
        deletePublication,
        getPublicationsByChannel,
    }
}
