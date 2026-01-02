export default defineNuxtRouteMiddleware(async (to, from) => {
    const authStore = useAuthStore()
    const { fetchMe } = useAuth()
    
    // Si on a un token mais PAS d'utilisateur (cas du F5 / Refresh)
    // On récupère les infos utilisateur AVANT d'afficher la page
    if (authStore.token && !authStore.user) {
        try {
            // On tente de récupérer l'utilisateur
            await fetchMe()
        } catch (error) {
            // SI L'API RENVOIE UNE ERREUR (ex: Token expiré ou serveur relancé)
            console.error("Session invalide, redirection...")
            authStore.logout() // On vide le cookie et le store
            return navigateTo('/login')
        }
    }

    // Liste des pages accessibles sans être connecté
    const publicPages = ['/login', '/register']
    const isPublic = publicPages.includes(to.path)

    if (!authStore.isAuthenticated && !isPublic) {
        return navigateTo('/login')
    }

    // Si l'utilisateur est connecté
    if (authStore.isAuthenticated && isPublic) {
        return navigateTo('/')
    }
})