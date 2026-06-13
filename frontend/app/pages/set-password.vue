<template>
  <PasswordResetShell title="Set Password">
    <form class="reset-form" @submit.prevent="goToLogin">
      
      <h1 class="reset-form__title">Set a Password</h1>
      <p class="reset-form__copy">
        Your previous password has been reset. Please set a new password for your account.
      </p>

      <div class="auth-form__fields">
        <FormInput
          autocomplete="new-password"
          label="Create Password"
          name="password"
          placeholder="Enter Password"
          type="password"
        />
        <FormInput
          autocomplete="new-password"
          label="Re-enter Password"
          name="confirmPassword"
          placeholder="Enter Password"
          type="password"
        />
      </div>

      <button class="auth-form__submit" type="submit">Set Password</button>
    </form>
  </PasswordResetShell>
</template>

<script setup lang="ts">
const goToLogin = () => navigateTo('/login')
</script>
