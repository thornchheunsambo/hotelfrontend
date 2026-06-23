<template>
  <AuthShell title="Sign Up">
    <form class="auth-form" @submit.prevent="handleSignup">
      <h1 class="auth-form__title">Create Account</h1>

      <div class="auth-form__fields">
        <div class="form-field">
          <label class="form-field__label" for="username">Username</label>
          <input
            id="username"
            v-model="username"
            class="form-field__input"
            type="text"
            name="username"
            autocomplete="username"
            placeholder="Enter your username"
          />
        </div>

        <div class="form-field">
          <label class="form-field__label" for="fullName">Full Name</label>
          <input
            id="fullName"
            v-model="fullName"
            class="form-field__input"
            type="text"
            name="fullName"
            autocomplete="name"
            placeholder="Enter your full name"
          />
        </div>

        <div class="form-field">
          <label class="form-field__label" for="email">Email Address</label>
          <input
            id="email"
            v-model="email"
            class="form-field__input"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="Youraddress@email.com"
          />
        </div>

        <div class="form-field">
          <label class="form-field__label" for="phone">Phone</label>
          <input
            id="phone"
            v-model="phone"
            class="form-field__input"
            type="tel"
            name="phone"
            autocomplete="tel"
            placeholder="Enter your phone numbers"
          />
        </div>

        <div class="form-field">
          <label class="form-field__label" for="password">Password</label>
          <input
            id="password"
            v-model="password"
            class="form-field__input"
            type="password"
            name="password"
            autocomplete="new-password"
            placeholder="Enter Password"
          />
        </div>
      </div>

      <p v-if="errorMessage" class="auth-form__error">{{ errorMessage }}</p>

      <button class="auth-form__submit" type="submit" :disabled="loading">
        {{ loading ? 'Creating account…' : 'Create an Account' }}
      </button>

      <p class="auth-form__footer">
        Already have an account ?
        <NuxtLink class="auth-form__link" to="/login">Log in</NuxtLink>
      </p>
    </form>
  </AuthShell>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const username = ref('')
const fullName = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

const router = useRouter()
const { register } = useAuth()

const handleSignup = async () => {
  errorMessage.value = ''

  if (!username.value || !fullName.value || !email.value || !password.value) {
    errorMessage.value = 'Please fill in all required fields.'
    return
  }
  if (password.value.length < 6) {
    errorMessage.value = 'Password must be at least 6 characters.'
    return
  }

  loading.value = true
  try {
    await register({
      username: username.value,
      fullName: fullName.value,
      email: email.value,
      phone: phone.value || undefined,
      password: password.value
    })
    router.push('/')
  } catch (err: any) {
    errorMessage.value =
      err?.data?.message || 'Could not create account. Please try again.'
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
  background: #fff;
}
.form-field__input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}
.auth-form__error {
  color: #dc2626;
  font-size: 0.875rem;
  margin: 0.5rem 0;
}
</style>