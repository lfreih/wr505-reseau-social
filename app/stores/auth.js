import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    // L'état (les données à stocker)
    state: () => ({
        user: null,
        token: useCookie('token').value || null, // On récupère le token du cookie s'il existe
    }),

    // Les getters (fonctions pour accéder aux données)
    getters: {
        isAuthenticated: (state) => !!state.token, // Renvoie true si le token existe
    },

    // Les actions (fonctions pour modifier les données)
    actions: {
        // Action pour enregistrer les données après un login réussi
        setToken(newToken) {
            this.token = newToken
            const tokenCookie = useCookie('token') // On utilise useCookie de Nuxt
            tokenCookie.value = newToken // Sauvegarde dans le navigateur
        },

        setUser(userData) {
            this.user = userData // Les infos (nom, email) deviennent globales
        },

        logout() {
            this.user = null
            this.token = null
            const tokenCookie = useCookie('token')
            tokenCookie.value = null // Efface le cookie

            // Rediriger vers le login après déconnexion
            navigateTo('/login')
        }
    }
})