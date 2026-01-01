<template>
  <div>
    <Header />

    <main class="p-4">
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

      <slot />
    </main>

    <!-- <Footer /> -->
  </div>
</template>