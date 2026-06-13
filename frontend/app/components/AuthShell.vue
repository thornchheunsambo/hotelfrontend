<template>
  <main class="auth-page">
    <section class="auth-card" :aria-label="`${title} page`">
      <div class="auth-card__image">
        <img :src="heroImage" :alt="heroAlt" loading="eager" />
      </div>

      <div class="auth-card__panel">
        <BrandLogo />
        <slot />
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    heroImage?: string
    heroAlt?: string
  }>(),
  {
    heroImage: '/images/hotel-room.svg',
    heroAlt: 'Modern hotel suite with a city view'
  }
)
</script>
