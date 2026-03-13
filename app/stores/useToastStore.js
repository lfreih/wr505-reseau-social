// stores/useToastStore.js
import { defineStore } from 'pinia'

export const useToastStore = defineStore('toast', () => {
    const show = ref(false)
    const message = ref('')
    const type = ref('success')
    let timer = null

    const router = useRouter()

    // On surveille chaque changement de page
    // watch(() => router.currentRoute.value.fullPath, () => {
    //     show.value = false
    //     if (timer) clearTimeout(timer)
    // })

    const trigger = (msg, toastType = 'success') => {
        // Si un toast est déjà affiché, on le réinitialise
        show.value = false
        if (timer) clearTimeout(timer)

        // Petit délai pour relancer l'animation de transition
        nextTick(() => {
            message.value = msg
            type.value = toastType
            show.value = true

            if (toastType === 'success') {
                timer = setTimeout(() => {
                    show.value = false
                }, 4500)
            }
        })
    }

    return { 
        show, 
        message, 
        type, 
        trigger, 
    }
})