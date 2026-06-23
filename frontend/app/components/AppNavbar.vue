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

        <template v-if="isLoggedIn">
          <NuxtLink class="site-nav__profile" to="/profile" :title="displayName">
            <span class="site-nav__profile-avatar">{{ initials }}</span>
            <span class="site-nav__profile-name">{{ displayName }}</span>
          </NuxtLink>
        </template>
        <template v-else>
          <NuxtLink class="site-nav__login" to="/login">Log in</NuxtLink>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const { getMyProfile } = useAuth()

const displayName = ref('')
const isLoggedIn = ref(false)

const initials = computed(() =>
  displayName.value
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
)

onMounted(async () => {
  if (import.meta.client) {
    const token = localStorage.getItem('token')
    if (token) {
      isLoggedIn.value = true
      try {
        const profile = await getMyProfile()
        displayName.value = profile.fullName
      } catch (err) {
        console.error('Failed to load profile for navbar', err)
        isLoggedIn.value = false
      }
    }
  }
})
</script>

<style scoped>
.site-nav__profile {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
}
.site-nav__profile-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #2563eb;
  color: #fff;
  font-size: 0.875rem;
  font-weight: 600;
  flex-shrink: 0;
}
.site-nav__profile-name {
  font-size: 0.9375rem;
  font-weight: 500;
  white-space: nowrap;
}
.site-nav__login {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid #d1d5db;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  color: inherit;
}
</style>