export const useUser = () => {

    const baseUrlSimple = import.meta.env.VITE_URL

    const getUserById = async (userIri) => {
        try {
            const data = await $fetch(userIri, {
                method: 'GET',
                baseURL: baseUrlSimple,
            })
            // console.log('Réponse API :', data)

            return data
        } catch (error) {
            throw error
        }
    }

    return { 
        getUserById, 
    }
}