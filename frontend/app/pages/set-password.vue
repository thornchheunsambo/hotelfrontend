<template>
  <PasswordResetShell title="Set Password">
    <form class="reset-form" @submit.prevent="handleSetPassword">
      <h1 class="reset-form__title">Set a Password</h1>
      <p class="reset-form__copy">
        Enter the verification code sent to <strong>{{ email }}</strong> and choose a new password.
      </p>

      <div class="form-field">
        <label class="form-field__label" for="code">Verification Code</label>
        <input
          id="code"
          v-model="code"
          class="form-field__input"
          type="text"
          name="code"
          placeholder="Enter the code from your email"
        />
      </div>

      <div class="auth-form__fields">
        <div class="form-field">
          <label class="form-field__label" for="password">Create Password</label>
          <input
            id="password"
            v-model="newPassword"
            class="form-field__input"
            type="password"
            name="password"
            autocomplete="new-password"
            placeholder="Enter Password"
          />
        </div>
        <div class="form-field">
          <label class="form-field__label" for="confirmPassword">Re-enter Password</label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            class="form-field__input"
            type="password"
            name="confirmPassword"
            autocomplete="new-password"
            placeholder="Enter Password"
          />
        </div>
      </div>

      <p v-if="errorMessage" class="reset-form__error">{{ errorMessage }}</p>
      <p v-if="successMessage" class="reset-form__success">{{ successMessage }}</p>

      <button class="auth-form__submit" type="submit" :disabled="loading">
        {{ loading ? 'Saving…' : 'Set Password' }}
      </button>
    </form>
  </PasswordResetShell>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const email = ref('')
const code = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const { resetPassword } = useAuth()

onMounted(() => {
  if (import.meta.client) {
    const stored = sessionStorage.getItem('resetEmail')
    if (!stored) {
      navigateTo('/forgot-password')
      return
    }
    email.value = stored
  }
})

const handleSetPassword = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!code.value) {
    errorMessage.value = 'Please enter the verification code.'
    return
  }
  if (!newPassword.value || !confirmPassword.value) {
    errorMessage.value = 'Please fill in both password fields.'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.'
    return
  }
  if (newPassword.value.length < 6) {
    errorMessage.value = 'Password must be at least 6 characters.'
    return
  }

  loading.value = true
  try {
    await resetPassword({
      email: email.value,
      code: code.value,
      newPassword: newPassword.value
    })
    if (import.meta.client) {
      sessionStorage.removeItem('resetEmail')
    }
    successMessage.value = 'Password reset! Redirecting to login…'
    setTimeout(() => navigateTo('/login'), 1500)
  } catch (err: any) {
    errorMessage.value = err?.data?.message || 'Could not reset password. Check your code and try again.'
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
.reset-form__success {
  color: #16a34a;
  font-size: 0.875rem;
  margin: 0.5rem 0;
}
</style>