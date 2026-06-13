<template>
  <label class="form-field">
    <span class="form-field__label">{{ label }}</span>
    <span class="form-field__control">
      <input
        class="form-field__input"
        :class="{ 'form-field__input--password': isPassword }"
        :autocomplete="autocomplete"
        :name="name"
        :placeholder="placeholder"
        :type="resolvedType"
      />

      <button
        v-if="isPassword"
        class="icon-button form-field__toggle"
        type="button"
        :aria-label="showPassword ? 'Hide password' : 'Show password'"
        :title="showPassword ? 'Hide password' : 'Show password'"
        @click="showPassword = !showPassword"
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>
    </span>
  </label>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string
  name: string
  placeholder: string
  type?: string
  autocomplete?: string
}>()

const showPassword = ref(false)
const isPassword = computed(() => props.type === 'password')
const resolvedType = computed(() => (isPassword.value && showPassword.value ? 'text' : props.type || 'text'))
</script>
