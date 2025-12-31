export default defineNuxtRouteMiddleware((to, from) => {
    const authStore = useAuthStore()
    
    // Liste des pages accessibles sans être connecté
    const publicPages = ['/login', '/register']
    
    if (!authStore.token && !publicPages.includes(to.path)) {
        return navigateTo('/login')
    }

    // Si l'utilisateur est connecté
    if (authStore.token && publicPages.includes(to.path)) {
        return navigateTo('/')
    }
})