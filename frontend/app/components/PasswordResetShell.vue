<template>
  <main class="reset-page">
    <section class="reset-card" :aria-label="`${title} page`">
      <div class="reset-card__content">
        <BrandLogo />

        <div class="reset-form-wrap">
          <NuxtLink class="reset-back" to="/login" aria-label="Back to login" title="Back to login">
            <img class="reset-back__icon" :src="backIcon" alt="" aria-hidden="true" />
            <span class="reset-back__text">Back to login</span>
          </NuxtLink>
          <slot />
        </div>
      </div>

      <div class="reset-card__visual">
        <img :src="image" :alt="imageAlt" />
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const backIcon = new URL('~/assets/css/back.png', import.meta.url).href

withDefaults(
  defineProps<{
    title: string
    image?: string
    imageAlt?: string
  }>(),
  {
    image: '/images/password-security.svg',
    imageAlt: 'Password security illustration'
  }
)
</script>
