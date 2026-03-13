<!-- <template>
    <footer class="bg-orange-500 flex p-3 justify-center items-center gap-5 text-white">
        © 2026 {{ appConfig.name }}. Tous droits réservés.
        <NuxtLink 
            to="https://github.com/lfreih/wr505-reseau-social" 
            target="_blank" 
            class="flex gap-1 items-center bg-orange-700 px-3 py-1 rounded-full hover:bg-gray-200 hover:text-gray-800 transition"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github-icon lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>
            </svg>
            Github
        </NuxtLink>
    </footer>
</template> -->

<template>
  <footer class="w-full py-6 px-4 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
      
      <p class="text-sm font-medium text-gray-500 dark:text-gray-400 order-2 sm:order-1">
        © 2026 <span class="text-orange-600 dark:text-orange-500 font-bold">{{ appConfig.name }}</span>. Tous droits réservés.
      </p>

      <!-- <NuxtLink 
        to="https://github.com/lfreih/wr505-reseau-social" 
        target="_blank" 
        class="order-1 sm:order-2 flex gap-2 items-center px-5 py-2 rounded-xl text-sm font-bold
               bg-white dark:bg-gray-900 
               text-gray-700 dark:text-gray-200 
               border border-gray-200 dark:border-gray-700
               shadow-sm hover:shadow-md hover:border-orange-500 dark:hover:border-orange-500 
               hover:text-orange-600 dark:hover:text-orange-500
               transition-all active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>
        </svg>
        Github
      </NuxtLink> -->

    </div>
  </footer>
</template>

<script setup>
const appConfig = useAppConfig()
</script>