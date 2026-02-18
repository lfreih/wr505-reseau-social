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

    // const getChannelById = async (channelId) => {
    //     try {
    //         const data = await $fetch(`${baseUrlSlug}/channels/by-id/${channelId}`, {
    //             method: 'GET',
    //             headers: {
    //                 Authorization: `Bearer ${authStore.token}`
    //             }
    //         })
    //         console.log('Réponse API :', data)

    //         return data
    //     } catch (error) {
    //         throw error
    //     }
    // }

    const getChannelBySlug = async (channelSlug) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/channels/${channelSlug}`, {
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

    const createChannel = async (channelData) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/channels`, {
                method: 'POST',
                body: {
                    name: channelData.name,
                    image: channelData.image,
                    // tags: [], description
                },
                headers: {
                    Authorization: `Bearer ${authStore.token}`,
                    'Content-Type': 'application/ld+json',
                    Accept: `application/ld+json`
                }
            })
            // console.log('Réponse API :', data)

            return data
        } catch (error) {
            throw error
        }
    }


    return {
        getChannels, 
        // getChannelById, 
        getChannelBySlug,
        createChannel
    }
}
