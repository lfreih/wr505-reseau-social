<template>
    <div style="border: 1px solid palegreen;">
        {{ channel.name }} - {{ channel.slug }}
    </div>
</template>

<script setup>
defineProps({
  channel: {
    type: Object,
    required: true,
  }
})
</script>

<style scoped>
</style>