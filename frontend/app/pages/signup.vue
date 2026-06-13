<template>
  <AuthShell title="Sign Up">
    <form class="auth-form" @submit.prevent>
      <h1 class="auth-form__title">Create Account</h1>

      <div class="auth-form__fields">
        <FormInput
          autocomplete="username"
          label="Username"
          name="username"
          placeholder="Enter your username"
        />
        <FormInput
          autocomplete="email"
          label="Email Address"
          name="email"
          placeholder="Youraddress@email.com"
          type="email"
        />
        <FormInput autocomplete="tel" label="Phone" name="phone" placeholder="Enter your phone numbers" type="tel" />
        <FormInput
          autocomplete="new-password"
          label="Password"
          name="password"
          placeholder="Enter Password"
          type="password"
        />
      </div>

      <button class="auth-form__submit" type="submit">Create an Account</button>

      <p class="auth-form__footer">
        Already have an account ?
        <NuxtLink class="auth-form__link" to="/login">Log in</NuxtLink>
      </p>
    </form>
  </AuthShell>
</template>
