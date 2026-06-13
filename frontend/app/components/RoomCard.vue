<template>
  <article class="room-card">
    <div class="room-card__media">
      <img class="room-card__image" :src="room.image" :alt="room.name" />
      <span class="room-card__tag">{{ room.category }}</span>
    </div>

    <div class="room-card__body">
      <div class="room-card__heading">
        <div>
          <h3>{{ room.name }}</h3>
          <p class="room-card__guests">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            </svg>
            {{ room.guests }}
          </p>
        </div>
        <span class="room-card__rating">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="m12 2 2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.8 5.9 20.3l1.3-6.7-5-4.6 6.8-.8z" />
          </svg>
          {{ room.rating }}
        </span>
      </div>

      <div class="room-card__footer">
        <span class="room-card__price">
          <strong>${{ room.price }}</strong>
          per night
        </span>
        <NuxtLink class="btn btn--primary room-card__book" :to="`/booking?room=${room.id}`">Book</NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  room: {
    id: number
    name: string
    guests: string
    price: number
    category: string
    rating: string
    image: string
  }
}>()
</script>
