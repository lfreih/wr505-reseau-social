<template>
    <div class="mb-4">
        <label :for="id" class="block text-sm font-medium text-gray-700 mb-1">
            {{ label }}
        </label>
        <input 
            :id="id"
            :type="type" 
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
            class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
            :placeholder="placeholder"
            required
        />
    </div>
</template>

<script setup>
defineProps(['modelValue', 'label', 'type', 'id', 'placeholder'])
defineEmits(['update:modelValue'])
</script>