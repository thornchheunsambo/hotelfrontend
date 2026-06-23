<template>
  <PasswordResetShell title="Forgot Password">
    <form class="reset-form" @submit.prevent="handleSubmit">
      <h1 class="reset-form__title">Forgot your password?</h1>
      <p class="reset-form__copy">
        Don't worry, happens to all of us. Enter your email below to recover your password.
      </p>

      <div class="form-field">
        <label class="form-field__label" for="email">Email</label>
        <input
          id="email"
          v-model="email"
          class="form-field__input"
          type="email"
          name="email"
          autocomplete="email"
          placeholder="Enter your email"
        />
      </div>

      <p v-if="errorMessage" class="reset-form__error">{{ errorMessage }}</p>

      <button class="auth-form__submit" type="submit" :disabled="loading">
        {{ loading ? 'Sending…' : 'Submit' }}
      </button>
    </form>
  </PasswordResetShell>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const email = ref('')
const loading = ref(false)
const errorMessage = ref('')

const { forgotPassword } = useAuth()

const handleSubmit = async () => {
  errorMessage.value = ''

  if (!email.value) {
    errorMessage.value = 'Please enter your email.'
    return
  }

  loading.value = true
  try {
    await forgotPassword({ email: email.value })
    if (import.meta.client) {
      sessionStorage.setItem('resetEmail', email.value)
    }
    navigateTo('/set-password')
  } catch (err: any) {
    errorMessage.value = err?.data?.message || 'Could not send reset instructions.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.form-field {
  margin-bottom: 1rem;
}
.form-field__label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #4b5563;
  margin-bottom: 0.375rem;
}
.form-field__input {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
}
.reset-form__error {
  color: #dc2626;
  font-size: 0.875rem;
  margin: 0.5rem 0;
}
</style>