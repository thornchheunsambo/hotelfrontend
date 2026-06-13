<template>
  <NuxtLink class="brand-logo" to="/" aria-label="InnSync home">
    <img class="brand-logo__mark" :src="logoImage" alt="" />
    <span class="brand-logo__text">InnSync</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import logoImage from '~/assets/css/logo.png'
</script>
