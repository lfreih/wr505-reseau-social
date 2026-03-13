export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.directive('click-outside', {
        mounted(el, binding) {
        el.clickOutsideEvent = (event) => {
            // Vérifie que le clic n'est ni sur l'élément lui-même, ni sur ses enfants
            if (!(el === event.target || el.contains(event.target))) {
            binding.value();
            }
        };
            document.addEventListener('click', el.clickOutsideEvent);
        },
        unmounted(el) {
            document.removeEventListener('click', el.clickOutsideEvent);
        },
    });
});