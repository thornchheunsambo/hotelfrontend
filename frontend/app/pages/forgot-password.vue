<template>
  <PasswordResetShell title="Forgot Password">
    <form class="reset-form" @submit.prevent="goToSetPassword">
      <h1 class="reset-form__title">Forgot your password?</h1>
      <p class="reset-form__copy">
        Don't worry, happens to all of us. Enter your email below to recover your password.
      </p>

      <FormInput autocomplete="email" label="Email" name="email" placeholder="Enter your email" type="email" />

      <button class="auth-form__submit" type="submit">Submit</button>
    </form>
  </PasswordResetShell>
</template>

<script setup lang="ts">
const goToSetPassword = () => navigateTo('/set-password')
</script>
