export const useReaction = () => {

    const authStore = useAuthStore()
    const baseUrlSlug = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const getReactionsByPublication = async (publicationId) => {
        // On filtre les réactions qui appartiennent à cette publication
        try {
            const data = await $fetch(`${baseUrlSlug}/reactions/publication/${publicationId}`, {
                method: 'GET',
                headers: { 
                    Authorization: `Bearer ${authStore.token}` 
                }
            })
            // console.log('Réponse API :', data.member)

            return data.member
        } catch(error) {
            throw error
        }
    }

    const createReaction = async (reactionData) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/reactions`, {
                method: 'POST',
                body: {
                    type: reactionData.type,
                    publication: reactionData.pubIri,
                },
                headers: {
                    Authorization: `Bearer ${authStore.token}`,
                    'Content-Type': 'application/ld+json',
                    Accept: `application/ld+json`
                }
            })
            // console.log('Réponse API :', data)

            return data
        } catch(error) {
            throw error
        }
    }

    const deleteReaction = async (reactionId) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/reactions/${reactionId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${authStore.token}`,
                }
            })
            // console.log('Réponse API :', data)

            return data
        } catch(error) {
            throw error
        }
    }

    return {
        getReactionsByPublication,
        createReaction,
        deleteReaction
    }
}