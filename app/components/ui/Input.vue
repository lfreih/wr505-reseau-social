<!-- <template>
    <div class="mb-5">
        <label :for="id" class="block font-semibold mb-1.5 transition-colors text-gray-700 dark:text-gray-300">
            {{ label }}
        </label>
        <div class="relative group">
            <input 
                :id="id"
                :type="currentType" 
                :value="modelValue"
                @input="$emit('update:modelValue', $event.target.value)"
                class="block w-full px-4 py-3 rounded-xl border-2 transition-all outline-none
                       bg-gray-50 dark:bg-gray-800 
                       border-transparent focus:border-orange-500 
                       text-gray-900 dark:text-white
                       placeholder-gray-400 dark:placeholder-gray-500"
                :placeholder="placeholder"
                :required="required"
            />
            
            <button v-if="type === 'password'"
                type="button"
                @click="toggleVisibility"
                class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-orange-500 transition-colors"
            >
                </button>
        </div>
    </div>
</template> -->

<template>
  <div class="mb-5">
    <label :for="id" class="block text-sm font-bold mb-2 transition-colors text-gray-700 dark:text-gray-300 ml-1">
      {{ label }}
    </label>
    <div class="relative group">
      <input 
        :id="id"
        :type="currentType" 
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        class="block w-full px-4 py-3.5 rounded-2xl border-2 transition-all outline-none sm:text-sm
               bg-gray-50/50 dark:bg-gray-800/50 
               border-gray-100 dark:border-gray-700
               hover:border-gray-200 dark:hover:border-gray-600
               focus:border-orange-500 focus:bg-white dark:focus:bg-gray-800
               text-gray-900 dark:text-white
               placeholder-gray-400 dark:placeholder-gray-500"
        :placeholder="placeholder"
        :required="required"
      />
      
      <button aria-label="Voir le mot de passe" v-if="type === 'password'"
        type="button"
        @click="toggleVisibility"
        class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-orange-500 transition-colors"
      >
        <svg v-if="currentType === 'password'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
    modelValue: {
        type: String,
        default: ''
    },
    label: {
        type: String,
        required: true
    },
    type: {
        type: String,
        default: 'text'
    },
    id: {
        type: String,
        required: true
    },
    placeholder: {
        type: String,
        default: ''
    },
    required: {
        type: Boolean,
        default: false
    }
 })
defineEmits(['update:modelValue'])

const currentType = ref(props.type)
const toggleVisibility = () => {
    currentType.value = currentType.value === 'password' ? 'text' : 'password'
}
</script>