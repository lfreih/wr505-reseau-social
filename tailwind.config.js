/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./components/**/*.{js,vue,ts}",
        "./layouts/**/*.vue",
        "./pages/**/*.vue",
        "./plugins/**/*.{js,ts}",
        "./app.vue",
        "./error.vue",
    ],
    // Active la détection du mode sombre par la classe "dark"
    darkMode: 'class', 
    theme: {
        extend: {
        // Tu pourras ajouter tes personnalisations ici
        },
    },
    plugins: [],
}