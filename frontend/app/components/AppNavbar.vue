<template>
  <header class="site-nav">
    <div class="site-nav__inner">
      <BrandLogo />

      <nav class="site-nav__links" aria-label="Primary navigation">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/rooms">Rooms</NuxtLink>
        <NuxtLink to="/about">About Us</NuxtLink>
        <NuxtLink to="/contact">Contact Us</NuxtLink>
      </nav>

      <div class="site-nav__actions">
        <label class="site-nav__search">
          <span class="sr-only">Search rooms</span>
          <svg
            aria-hidden="true"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input type="search" placeholder="Search here..." />
        </label>

        <NuxtLink class="site-nav__cta" to="/rooms">Book now</NuxtLink>

        <NuxtLink class="site-nav__profile" to="/profile" :aria-label="`${user.name} — profile`" :title="user.name">
          {{ initials }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { user } from '~/data/user'

const initials = computed(() =>
  user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
)
</script>
