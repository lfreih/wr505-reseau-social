import { defineStore } from 'pinia'

export const useUserStore = defineStore('users', () => {

    // Le cache : un objet où la clé est l'IRI (/api/users/36)
    const cache = ref({})
    const authStore = useAuthStore()
    const { getUserById } = useUser()

    // Pour éviter les appels API en double si plusieurs messages du même auteur arrivent avant que le premier appel ne soit terminé.
    const pendingRequests = new Map()

    const fetchUser = async (iri) => {
        // 1. Si l'utilisateur est déjà dans le cache, on le renvoie immédiatement
        if (cache.value[iri]) {
            return cache.value[iri]
        }

        // 2. Si c'est "Moi", on peut utiliser les infos du authStore sans appel API
        if (iri === authStore.user?.['@id']) {
            return authStore.user
        }

        // 3. Check si une requête est déjà en cours pour cet IRI
        if (pendingRequests.has(iri)) return pendingRequests.get(iri)

        // 4. Sinon, on fait l'appel API
        const userPromise = (async () => {
            try {
                const data = await getUserById(iri)

                // On stocke dans le cache avant de renvoyer
                cache.value[iri] = data
                return data
            } catch (error) {
                console.error(`Erreur lors de la récupération de l'utilisateur ${iri}:`, error)
                return { name: 'Anonyme', id: iri.split('/').pop() }
            } finally {
                // Une fois fini, on retire de la liste des requêtes en cours
                pendingRequests.delete(iri)
            }
        })()

        pendingRequests.set(iri, userPromise)
        return userPromise
    }

    return { 
        cache, 
        fetchUser 
    }
})