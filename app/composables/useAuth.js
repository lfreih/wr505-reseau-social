export const useAuth = () => {
    const authStore = useAuthStore() // Store Pinia

    const baseUrl = `${import.meta.env.VITE_API_URL}`
    const baseUrlSlug = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const register = async (userData) => {
        try {
            const data = await $fetch(`${baseUrlSlug}/register`, {
                method: 'POST',
                body: {
                    displayName: userData.displayName,
                    email: userData.email,
                    password: userData.password,
                    codeInscription: import.meta.env.VITE_API_SLUG
                }
            })
            // console.log('Réponse API :', data)

            return data
        } catch (error) {
            throw error
        }
    }

    const login = async (credentials) => {
        try {
            const data = await $fetch(`${baseUrl}/login`, {
                method: 'POST',
                body: { 
                    email: credentials.email, 
                    password: credentials.password 
                }
            })
            // console.log('Réponse API :', data)
            
            // Mise à jour du store
            authStore.setToken(data.token)
            await fetchMe() // On récupère l'utilisateur immédiatement après
        
            return data
        } catch (error) {
            throw error
        }
    }

    const fetchMe = async () => {
        if (!authStore.token) return

        try {
            const data = await $fetch(`${baseUrlSlug}/users/me`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${authStore.token}`
                }
            })
            // console.log('Réponse API :', data)

            authStore.setUser(data)

            return data
        } catch (error) {
            authStore.logout()
            throw error
        }
    }


    return {
        register,
        login,
        fetchMe
    }
}