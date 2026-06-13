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

      <p class="rooms-count">
        Showing {{ filteredRooms.length }}
        {{ filteredRooms.length === 1 ? 'room' : 'rooms' }}
        <template v-if="activeCategory !== 'All'">in {{ activeCategory }}</template>
      </p>

      <div class="room-grid">
        <RoomCard v-for="room in filteredRooms" :key="room.id" :room="room" />
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { rooms } from '~/data/rooms'

const categories = ['All', 'Single', 'Couple', 'Deluxe', 'Suite']
const activeCategory = ref('All')

const filteredRooms = computed(() =>
  activeCategory.value === 'All'
    ? rooms
    : rooms.filter((room) => room.category === activeCategory.value)
)
</script>
