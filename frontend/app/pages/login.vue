<template>
  <AuthShell title="Login">
    <form class="auth-form" @submit.prevent>
      <h1 class="auth-form__title">Login to your account!</h1>

      <div class="auth-form__fields">
        <FormInput
          autocomplete="email"
          label="Email Address"
          name="email"
          placeholder="Youraddress@email.com"
          type="email"
        />
        <FormInput
          autocomplete="current-password"
          label="Password"
          name="password"
          placeholder="Enter Password"
          type="password"
        />
      </div>

      <div class="auth-form__meta">
        <NuxtLink class="auth-form__link" to="/forgot-password">Forget password</NuxtLink>
      </div>

      <button class="auth-form__submit" type="submit">Login</button>

      <NuxtLink class="auth-form__link" to="/"></NuxtLink>


      <p class="auth-form__footer">
        Don't have an account ?
        <NuxtLink class="auth-form__link" to="/signup">Sign up</NuxtLink>
      </p>
    </form>
  </AuthShell>
</template>
