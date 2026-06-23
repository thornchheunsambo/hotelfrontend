<template>
  <AuthShell title="Login">
    <form class="auth-form" @submit.prevent="handleLogin">
      <h1 class="auth-form__title">Login to your account!</h1>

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
            placeholder="Your username"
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
            autocomplete="current-password"
            placeholder="Enter Password"
          />
        </div>
      </div>

      <!-- <div class="auth-form__meta">
        <NuxtLink class="auth-form__link" to="/forgot-password">Forget password</NuxtLink>
      </div> -->

      <p v-if="errorMessage" class="auth-form__error">{{ errorMessage }}</p>

      <button class="auth-form__submit" type="submit" :disabled="loading">
        {{ loading ? 'Logging in…' : 'Login' }}
      </button>

      <p class="auth-form__footer">
        Don't have an account ?
        <NuxtLink class="auth-form__link" to="/signup">Sign up</NuxtLink>
      </p>
    </form>
  </AuthShell>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

const router = useRouter()
const { login } = useAuth()

const handleLogin = async () => {
  errorMessage.value = ''

  if (!username.value || !password.value) {
    errorMessage.value = 'Please enter your username and password.'
    return
  }

  loading.value = true
  try {
    const res = await login({ username: username.value, password: password.value })
    if (res.role === 'ROLE_ADMIN') {
      router.push('/admin')
    } else {
      router.push('/')
    }
  } catch (err: any) {
    errorMessage.value =
      err?.data?.message || 'Invalid username or password. Please try again.'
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