<template>
    <div class="flex-1 flex flex-col justify-center sm:px-6 lg:px-8 transition-colors duration-300">
        
        <div class="sm:mx-auto sm:w-full sm:max-w-md">
            <div class="bg-white dark:bg-gray-900 py-8 px-4 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-gray-800 rounded-2xl px-8">

                <slot />

            </div>
        </div>

        <UiToast 
            v-model="toastStore.show"
            :message="toastStore.message"
            :type="toastStore.type"
        />

    </div>
</template>

<script setup>
const toastStore = useToastStore()
</script>
