<template>
  <div class="home-page">
    <AppNavbar />

    <main class="info-page">
      <!-- Hero -->
      <section class="home-hero" aria-label="Welcome to InnSync">
        <div class="home-hero__inner">
          <div class="home-hero__copy">
            <p class="section-kicker">Welcome to InnSync</p>
            <h1 class="home-hero__title">
              A calm, comfortable stay, <span>ready before you arrive.</span>
            </h1>
            <p class="home-hero__sub">
              Thoughtful rooms, clear pricing, and friendly service, so every guest
              feels at home from the moment they check in.
            </p>
            <div class="home-hero__actions">
              <NuxtLink class="btn btn--primary" to="/rooms">View rooms</NuxtLink>
              <NuxtLink class="btn btn--outline" to="/transactions">Manage booking</NuxtLink>
            </div>
            <ul class="home-hero__stats">
              <li><strong>24/7</strong><span>Front desk</span></li>
              <li><strong>120+</strong><span>Rooms &amp; suites</span></li>
              <li><strong>4.8</strong><span>Guest rating</span></li>
            </ul>
          </div>

          <div class="home-hero__media">
            <img src="/images/image1.png" alt="Comfortable hotel suite" />
          </div>
        </div>
      </section>

      <!-- Featured rooms -->
      <section class="home-rooms" aria-labelledby="featured-heading">
        <div class="home-section-title">
          <div>
            <p class="section-kicker">Featured stays</p>
            <h2 id="featured-heading">Rooms our guests love most</h2>
          </div>
          <NuxtLink to="/rooms">View all rooms</NuxtLink>
        </div>

        <p v-if="loadingRooms" class="rooms-count">Loading rooms…</p>
        <p v-else-if="roomsError" class="rooms-count">Couldn't load featured rooms.</p>

        <div v-else class="room-grid">
          <RoomCard v-for="room in featured" :key="room.id" :room="room" />
        </div>
      </section>

      <!-- Features -->
      <section class="values" aria-labelledby="features-heading">
        <div class="home-section-title">
          <div>
            <p class="section-kicker">What we offer</p>
            <h2 id="features-heading">Everything you need for a great stay</h2>
          </div>
        </div>

        <div class="values__grid">
          <article class="value-card" v-for="feature in features" :key="feature.title">
            <span class="value-card__icon" v-html="feature.icon"></span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.text }}</p>
          </article>
        </div>
      </section>

      <!-- CTA band -->
      <section class="cta-band" aria-labelledby="promise-heading">
        <p class="section-kicker">Our promise</p>
        <h2 id="promise-heading">Comfort you can count on, every time</h2>
        <p>
          Clean rooms, fast Wi-Fi, a real breakfast, and a front desk that never closes.
          If we ever fall short, tell us and we will make it right.
        </p>
        <NuxtLink class="btn btn--ghost-light" to="/rooms">Find your room</NuxtLink>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { useRooms, type ApiRoom } from '~/composables/useRooms'

interface DisplayRoom {
  id: number
  name: string
  guests: string
  price: number
  category: string
  rating: string
  image: string
}

const typeToCategory: Record<string, string> = {
  STANDARD: 'Single',
  COUPLE: 'Couple',
  DELUXE: 'Deluxe',
  SUITE: 'Suite',
  PENTHOUSE: 'Suite'
}

const featured = ref<DisplayRoom[]>([])
const loadingRooms = ref(true)
const roomsError = ref(false)

onMounted(async () => {
  const { getAllRooms } = useRooms()
  try {
    const apiRooms: ApiRoom[] = await getAllRooms()
    featured.value = apiRooms.slice(0, 3).map((r) => ({
      id: r.id,
      name: r.name,
      guests: `${r.capacity} ${r.capacity === 1 ? 'guest' : 'guests'}`,
      price: r.price,
      category: typeToCategory[r.roomType] || 'Single',
      rating: '4.8',
      image: r.imageUrl || '/images/hotel-room.svg'
    }))
  } catch (err) {
    console.error('Failed to load featured rooms', err)
    roomsError.value = true
  } finally {
    loadingRooms.value = false
  }
})

const features = [
  {
    title: '24/7 front desk',
    text: 'Real people ready to check you in and help, at any hour of the night.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>'
  },
  {
    title: 'Free fast Wi-Fi',
    text: 'Reliable, high-speed internet in every room and shared space, always free.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.8a15 15 0 0 1 20 0"/><line x1="12" y1="20" x2="12" y2="20"/></svg>'
  },
  {
    title: 'Breakfast included',
    text: 'A fresh, satisfying breakfast served daily, plus coffee that is actually good.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>'
  },
  {
    title: 'Daily housekeeping',
    text: 'Fresh linens, restocked essentials, and a tidy room each and every day.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M19 15v4M17 17h4"/></svg>'
  },
  {
    title: 'Secure parking',
    text: 'On-site, monitored, and well-lit parking so you can come and go freely.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>'
  },
  {
    title: 'Airport shuttle',
    text: 'Comfortable transfers to and from the airport at the start and end of your trip.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a.5.5 0 0 0-.5.8L8 11l-2 2-2-.5-1 1 3 2 2 3 1-1L11 16l3.4 3.7a.5.5 0 0 0 .8-.5Z"/></svg>'
  }
]
</script>