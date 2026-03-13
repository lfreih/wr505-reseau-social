import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

// 1. Simulation manuelle des cookies
let cookieValue = null
vi.stubGlobal('useCookie', () => ({
    get value() { return cookieValue },
    set value(val) { cookieValue = val }
}))
vi.stubGlobal('navigateTo', vi.fn())

describe('Auth Store - Test de persistance', () => {
    let useAuthStore;

    beforeEach(async () => {
        setActivePinia(createPinia())
        cookieValue = null
        
        // On importe le store ici pour s'assurer que les mocks globaux sont bien en place
        const module = await import('@/stores/useAuthStore')
        useAuthStore = module.useAuthStore
    })

    it('doit mettre le token dans le cookie quand on enregistre une session', () => {
        const store = useAuthStore()
        const fakeToken = 'mon_token_de_test_abc'

        store.setToken(fakeToken)

        expect(store.token).toBe(fakeToken)
        expect(cookieValue).toBe(fakeToken)
    })

    it('doit vider le cookie lors du logout', () => {
        const store = useAuthStore()
        store.setToken('token-a-supprimer')
        
        store.logout()

        expect(store.token).toBeNull()
        expect(cookieValue).toBeNull()
    })
})