export const useAuth = () => {
    const authStore = useAuthStore() // Store Pinia

    const baseUrl = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_SLUG}`

    const register = async (userData) => {
        try {
            const data = await $fetch(`${baseUrl}/register`, {
                method: 'POST',
                body: {
                    displayName: userData.displayName,
                    email: userData.email,
                    password: userData.password,
                    codeInscription: import.meta.env.VITE_API_SLUG
                }
            })
        
            console.log('Réponse API :', data)

            return data
        } catch (error) {
            throw error
        }
    }

    const login = async (credentials) => {
        try {
            const data = await $fetch(`${apiBase}/login`, {
                method: 'POST',
                body: { 
                    email: credentials.email, 
                    password: credentials.password 
                }
            })
            
            // Mise à jour du store centralisée ici
            authStore.setToken(data.token) 
            authStore.login(data.user)
        
            // console.log('Réponse API :', data)
            return data
        } catch (error) {
            throw error
        }
    }

    return {
        register,
        login
    }
}