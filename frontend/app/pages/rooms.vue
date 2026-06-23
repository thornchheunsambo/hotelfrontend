<template>
  <div class="home-page">
    <AppNavbar />
    <main class="rooms-page">
      <header class="rooms-head">
        <p class="section-kicker">Available stays</p>
        <h1>Find your room</h1>
        <p>
          Singles, couples, deluxe rooms, and suites, with breakfast included and
          ready the moment you arrive.
        </p>
      </header>
      <div class="room-filter" aria-label="Room categories">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="room-filter__item"
          :class="{ 'room-filter__item--active': activeCategory === category }"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <p v-if="loading" class="rooms-count">Loading rooms…</p>
      <p v-else-if="error" class="rooms-count">
        Couldn't load rooms. Is the API running on port 8080?
      </p>

      <template v-else>
        <p class="rooms-count">
          Showing {{ filteredRooms.length }}
          {{ filteredRooms.length === 1 ? 'room' : 'rooms' }}
          <template v-if="activeCategory !== 'All'">in {{ activeCategory }}</template>
        </p>
        <div class="room-grid">
          <RoomCard v-for="room in filteredRooms" :key="room.id" :room="room" />
        </div>
      </template>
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

const categories = ['All', 'Single', 'Couple', 'Deluxe', 'Suite']
const activeCategory = ref('All')
const rooms = ref<DisplayRoom[]>([])
const loading = ref(true)
const error = ref(false)

// Backend RoomType -> frontend display category
const typeToCategory: Record<ApiRoom['roomType'], string> = {
  STANDARD: 'Single',
  COUPLE: 'Couple',
  DELUXE: 'Deluxe',
  SUITE: 'Suite',
  PENTHOUSE: 'Suite'
}

const filteredRooms = computed(() =>
  activeCategory.value === 'All'
    ? rooms.value
    : rooms.value.filter((room) => room.category === activeCategory.value)
)

onMounted(async () => {
  const { getAllRooms } = useRooms()
  try {
    const apiRooms = await getAllRooms()
    rooms.value = apiRooms.map((r) => ({
      id: r.id,
      name: r.name,
      guests: `${r.capacity} ${r.capacity === 1 ? 'guest' : 'guests'}`,
      price: r.price,
      category: typeToCategory[r.roomType] || 'Single',
      rating: '4.8',
      image: r.imageUrl || '/images/hotel-room.svg'
    }))
  } catch (err) {
    console.error('Failed to load rooms', err)
    error.value = true
  } finally {
    loading.value = false
  }
})
</script>