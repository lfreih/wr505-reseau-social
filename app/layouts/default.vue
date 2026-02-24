<template>
  <div class="h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
    <Header class="flex-none" />

    <main class="flex-1 flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-inherit">
      <slot />
    </main>

    <Footer class="flex-none" />
  </div>
</template>