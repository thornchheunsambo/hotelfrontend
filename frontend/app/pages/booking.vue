<template>
  <div class="home-page">
    <AppNavbar />

    <main>
      <header class="page-head">
        <p class="section-kicker">Reserve your stay</p>
        <h1>{{ confirmed ? 'Booking confirmed' : 'Complete your booking' }}</h1>
      </header>

      <!-- Booking form -->
      <form v-if="!confirmed" class="booking" @submit.prevent="confirm">
        <div class="account-card">
          <div class="form-section">
            <h3 class="form-section__title">Your stay</h3>
            <div class="field-grid">
              <div class="field">
                <label for="b-in">Check in</label>
                <input id="b-in" v-model="checkIn" type="date" />
              </div>
              <div class="field">
                <label for="b-out">Check out</label>
                <input id="b-out" v-model="checkOut" type="date" />
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label for="b-guests">Guests</label>
                <select id="b-guests" v-model="guests">
                  <option :value="1">1 guest</option>
                  <option :value="2">2 guests</option>
                  <option :value="3">3 guests</option>
                  <option :value="4">4 guests</option>
                </select>
              </div>
              <div class="field">
                <label for="b-room">Room</label>
                <select id="b-room" v-model="roomId">
                  <option v-for="r in rooms" :key="r.id" :value="r.id">{{ r.name }} — ${{ r.price }}/night</option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3 class="form-section__title">Guest details</h3>
            <div class="field-grid">
              <div class="field">
                <label for="b-name">Full name</label>
                <input id="b-name" type="text" placeholder="Your name" autocomplete="name" required />
              </div>
              <div class="field">
                <label for="b-email">Email</label>
                <input id="b-email" type="email" placeholder="you@email.com" autocomplete="email" required />
              </div>
            </div>
            <div class="field field--full">
              <label for="b-requests">Special requests (optional)</label>
              <textarea id="b-requests" placeholder="Early check-in, quiet floor, extra pillows..."></textarea>
            </div>
          </div>

          <div class="form-section">
            <h3 class="form-section__title">Payment</h3>
            <div class="field field--full">
              <label for="b-card">Card number</label>
              <input id="b-card" type="text" inputmode="numeric" placeholder="1234 5678 9012 3456" autocomplete="cc-number" required />
            </div>
            <div class="field-grid">
              <div class="field">
                <label for="b-exp">Expiry</label>
                <input id="b-exp" type="text" placeholder="MM / YY" autocomplete="cc-exp" required />
              </div>
              <div class="field">
                <label for="b-cvc">CVC</label>
                <input id="b-cvc" type="text" inputmode="numeric" placeholder="123" autocomplete="cc-csc" required />
              </div>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <aside class="booking__summary">
          <div class="booking__summary-media">
            <span class="room-card__tag">{{ room.category }}</span>
          </div>
          <div class="booking__summary-body">
            <h2>{{ room.name }}</h2>
            <p>{{ room.guests }} · Breakfast included</p>

            <div class="summary-rows">
              <div class="summary-row">
                <span>${{ room.price }} × {{ nights }} {{ nights === 1 ? 'night' : 'nights' }}</span>
                <span>${{ subtotal }}</span>
              </div>
              <div class="summary-row">
                <span>Taxes &amp; fees (10%)</span>
                <span>${{ taxes }}</span>
              </div>
            </div>

            <div class="summary-total">
              <span>Total</span>
              <strong>${{ total }}</strong>
            </div>

            <button class="btn btn--primary" type="submit">Confirm booking</button>
            <p class="booking__note">You won't be charged until check-in.</p>
          </div>
        </aside>
      </form>

      <!-- Confirmation -->
      <section v-else class="rooms-page">
        <div class="account-card booking-success" style="max-width: 680px; margin-inline: auto;">
          <span class="booking-success__icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>
          </span>
          <h2>You're all set, {{ room.name }} is booked</h2>
          <p>A confirmation has been sent to your email. We can't wait to welcome you for {{ nights }} {{ nights === 1 ? 'night' : 'nights' }}.</p>
          <span class="booking-success__ref">Reference {{ reference }} · ${{ total }}</span>
          <div class="booking-success__actions">
            <NuxtLink class="btn btn--primary" to="/transactions">View transactions</NuxtLink>
            <NuxtLink class="btn btn--outline" to="/rooms">Browse more rooms</NuxtLink>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { rooms } from '~/data/rooms'

const route = useRoute()

const roomId = ref(Number(route.query.room) || rooms[0].id)
const checkIn = ref('2026-06-15')
const checkOut = ref('2026-06-18')
const guests = ref(2)
const confirmed = ref(false)

const room = computed(() => rooms.find((r) => r.id === roomId.value) ?? rooms[0])

const nights = computed(() => {
  const start = Date.parse(checkIn.value)
  const end = Date.parse(checkOut.value)
  if (Number.isNaN(start) || Number.isNaN(end)) return 1
  const diff = Math.round((end - start) / 86_400_000)
  return diff > 0 ? diff : 1
})

const subtotal = computed(() => room.value.price * nights.value)
const taxes = computed(() => Math.round(subtotal.value * 0.1))
const total = computed(() => subtotal.value + taxes.value)
const reference = computed(() => `INV-${20500 + room.value.id}`)

const confirm = () => {
  confirmed.value = true
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
