<template>
    <button
        :type="type"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-colors cursor-pointer"
    >
        <slot />
    </button>
</template>

<script setup>
defineProps({
    type: { type: String, default: 'button' }
})
</script>