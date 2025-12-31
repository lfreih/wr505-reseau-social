<template>
  <header class="bg-sky-500 p-4">
    <div class="flex justify-between items-center">
      <div>
        <NuxtLink 
          to="/"
        >
          Name app
        </NuxtLink>
      </div>

      <div v-if="authStore.isAuthenticated" class="flex items-center gap-3">        
        <NuxtLink to="/profil">
          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNpcmNsZS11c2VyLXJvdW5kLWljb24gbHVjaWRlLWNpcmNsZS11c2VyLXJvdW5kIj48cGF0aCBkPSJNMTggMjBhNiA2IDAgMCAwLTEyIDAiLz48Y2lyY2xlIGN4PSIxMiIgY3k9IjEwIiByPSI0Ii8+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiLz48L3N2Zz4=" alt="">
        </NuxtLink>

        <button @click="authStore.logout()"
          class="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
        >Déconnexion</button>
      </div>
      <div v-else>
        <NuxtLink 
          to="/login"
        >
          Se connecter
        </NuxtLink> /
        <NuxtLink 
          to="/register"
        >
          S'inscrire
        </NuxtLink>
      </div>
    </div>
  </header>

  <main>
    
    <!-- <aside style="width: 25%; height: 100vh;">
    
      <div style="border: 1px solid; border-radius: 8px;">
        <div>Barre de recherche</div>

        <NuxtLink v-for="channel in channels.member" :key="channel.id"
          :to="`/${channel.slug}`">
          <div
            style="border-bottom: 1px gray; padding:1rem;">
            {{ channel.name }}
          </div>
        </NuxtLink>
      </div>
    </aside> -->


    <div>
      <!-- <NuxtRouteAnnouncer /> -->
      
      <NuxtPage />
    </div>
  </main>
  
  <footer style="background: pink;">
    Footer content
  </footer>
</template>

<script setup>
useSeoMeta({
  description: 'Page description',
  meta: [
	{ name: 'description', content: 'Page description for SEO' }
  ]
})
useHead({
  htmlAttrs: {
    lang: 'fr'
  },
  titleTemplate: '%s | @here'
})


const authStore = useAuthStore()

const { data: channels, pending, error } = await useFetch(`${import.meta.env.VITE_API_URL}/channels`,
  {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`
    }
  }
)

</script>
