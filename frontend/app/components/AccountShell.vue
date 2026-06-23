<template>
  <div class="home-page">
    <AppNavbar />

    <main>
      <header class="page-head">
        <p class="section-kicker">My account</p>
        <h1>{{ title }}</h1>
      </header>

      <div class="account">
        <aside class="account__aside">
          <div class="account__profile">
            <span class="account__avatar">{{ initials }}</span>
            <p class="account__name">{{ displayName }}</p>
            <p class="account__email">{{ displayEmail }}</p>
          </div>

          <nav class="account__nav" aria-label="Account navigation">
            <NuxtLink to="/profile" :class="{ 'is-active': active === 'profile' }">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Profile
            </NuxtLink>
            <NuxtLink to="/transactions" :class="{ 'is-active': active === 'transactions' }">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
              Transactions
            </NuxtLink>
            <NuxtLink to="/rooms">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5"/><path d="M3 18h18M6 11V8a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3"/><path d="M4 18v2M20 18v2"/></svg>
              Book a room
            </NuxtLink>
            <NuxtLink v-if="isAdmin" to="/admin">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>
              Admin dashboard
            </NuxtLink>
            <a href="#" class="account__signout" @click.prevent="handleSignOut">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>
              Sign out
            </a>
          </nav>
        </aside>

        <div class="account__main">
          <slot />
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

defineProps<{
  title: string
  active: 'profile' | 'transactions'
}>()

const router = useRouter()
const { getMyProfile } = useAuth()

const displayName = ref('')
const displayEmail = ref('')
const isAdmin = ref(false)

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
    isAdmin.value = localStorage.getItem('role') === 'ROLE_ADMIN'
  }
  try {
    const profile = await getMyProfile()
    displayName.value = profile.fullName
    displayEmail.value = profile.email
  } catch (err) {
    console.error('Failed to load profile for account shell', err)
  }
})

const handleSignOut = () => {
  if (import.meta.client) {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('username')
  }
  router.push('/login')
}
</script>