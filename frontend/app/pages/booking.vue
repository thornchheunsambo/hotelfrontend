<template>
  <div class="home-page">
    <AppNavbar />

    <main>
      <header class="page-head">
        <p class="section-kicker">Reserve your stay</p>
        <h1>{{ confirmed ? 'Booking confirmed' : 'Complete your booking' }}</h1>
      </header>

      <!-- Booking form -->
      <form v-if="!confirmed" class="booking" @submit.prevent="handleConfirm">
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
                  <option
                    v-for="r in apiRooms"
                    :key="r.id"
                    :value="r.id"
                  >
                    {{ r.name }} — ${{ r.price }}/night
                  </option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3 class="form-section__title">Guest details</h3>
            <div class="field-grid">
              <div class="field">
                <label for="b-name">Full name</label>
                <input
                  id="b-name"
                  v-model="guestName"
                  type="text"
                  placeholder="Your name"
                  autocomplete="name"
                  required
                />
              </div>
              <div class="field">
                <label for="b-email">Email</label>
                <input
                  id="b-email"
                  v-model="guestEmail"
                  type="email"
                  placeholder="you@email.com"
                  autocomplete="email"
                  required
                />
              </div>
            </div>
            <div class="field field--full">
              <label for="b-requests">Special requests (optional)</label>
              <textarea
                id="b-requests"
                v-model="specialRequests"
                placeholder="Early check-in, quiet floor, extra pillows..."
              ></textarea>
            </div>
          </div>

          <div class="form-section">
            <h3 class="form-section__title">Payment</h3>
            <div class="field field--full">
              <label for="b-card">Card number</label>
              <input
                id="b-card"
                v-model="cardNumber"
                type="text"
                inputmode="numeric"
                placeholder="1234 5678 9012 3456"
                autocomplete="cc-number"
                required
              />
            </div>
            <div class="field-grid">
              <div class="field">
                <label for="b-exp">Expiry</label>
                <input
                  id="b-exp"
                  v-model="cardExpiry"
                  type="text"
                  placeholder="MM / YY"
                  autocomplete="cc-exp"
                  required
                />
              </div>
              <div class="field">
                <label for="b-cvc">CVC</label>
                <input
                  id="b-cvc"
                  v-model="cardCvc"
                  type="text"
                  inputmode="numeric"
                  placeholder="123"
                  autocomplete="cc-csc"
                  required
                />
              </div>
            </div>
          </div>

          <p v-if="errorMessage" style="color:#dc2626;font-size:0.875rem;padding:0 1rem 1rem;">
            {{ errorMessage }}
          </p>
        </div>

        <!-- Summary -->
        <aside class="booking__summary">
          <div class="booking__summary-media">
            <span class="room-card__tag">{{ room?.roomType || '' }}</span>
          </div>
          <div class="booking__summary-body">
            <h2>{{ room?.name || 'Select a room' }}</h2>
            <p>{{ room ? `${room.capacity} guests` : '' }} · Breakfast included</p>

            <div class="summary-rows">
              <div class="summary-row">
                <span>${{ room?.price ?? 0 }} × {{ nights }} {{ nights === 1 ? 'night' : 'nights' }}</span>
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

            <button class="btn btn--primary" type="submit" :disabled="submitting">
              {{ submitting ? 'Confirming…' : 'Confirm booking' }}
            </button>
            <p class="booking__note">You won't be charged until check-in.</p>
          </div>
        </aside>
      </form>

      <!-- Confirmation -->
      <section v-else class="rooms-page">
        <div class="account-card booking-success" style="max-width: 680px; margin-inline: auto;">
          <span class="booking-success__icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m20 6-11 11-5-5"/>
            </svg>
          </span>
          <h2>You're all set, {{ confirmedBooking?.roomName }} is booked</h2>
          <p>
            A confirmation has been sent to your email. We can't wait to welcome you for
            {{ nights }} {{ nights === 1 ? 'night' : 'nights' }}.
          </p>
          <span class="booking-success__ref">
            Reference {{ confirmedBooking?.bookingCode }} · ${{ total }}
          </span>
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
import { useRooms, type ApiRoom } from '~/composables/useRooms'
import { useBookings, type ApiBooking } from '~/composables/useBookings'

const route = useRoute()
const { getAllRooms } = useRooms()
const { createBooking } = useBookings()

// ─── State ────────────────────────────────────────────────
const apiRooms = ref<ApiRoom[]>([])
const roomId = ref<number>(Number(route.query.room) || 0)
const checkIn = ref(new Date().toISOString().split('T')[0])
const checkOut = ref(
  new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]
)
const guests = ref(2)
const guestName = ref('')
const guestEmail = ref('')
const specialRequests = ref('')
const cardNumber = ref('')
const cardExpiry = ref('')
const cardCvc = ref('')
const submitting = ref(false)
const confirmed = ref(false)
const errorMessage = ref('')
const confirmedBooking = ref<ApiBooking | null>(null)

// ─── Computed ─────────────────────────────────────────────
const room = computed(() =>
  apiRooms.value.find((r) => r.id === roomId.value) ?? apiRooms.value[0] ?? null
)

const nights = computed(() => {
  const start = Date.parse(checkIn.value)
  const end = Date.parse(checkOut.value)
  if (Number.isNaN(start) || Number.isNaN(end)) return 1
  const diff = Math.round((end - start) / 86_400_000)
  return diff > 0 ? diff : 1
})

const subtotal = computed(() => (room.value?.price ?? 0) * nights.value)
const taxes = computed(() => Math.round(subtotal.value * 0.1))
const total = computed(() => subtotal.value + taxes.value)

// ─── Load rooms ───────────────────────────────────────────
onMounted(async () => {
  // Redirect to login if not logged in — booking requires auth
  if (import.meta.client && !localStorage.getItem('token')) {
    navigateTo('/login')
    return
  }

  try {
    apiRooms.value = await getAllRooms()
    // If no room was pre-selected from query string, default to first
    if (!roomId.value && apiRooms.value.length > 0) {
      roomId.value = apiRooms.value[0].id
    }
  } catch (err) {
    console.error('Failed to load rooms', err)
    errorMessage.value = 'Could not load rooms. Please try again.'
  }
})

// ─── Submit ───────────────────────────────────────────────
const handleConfirm = async () => {
  errorMessage.value = ''

  if (!checkIn.value || !checkOut.value) {
    errorMessage.value = 'Please select check-in and check-out dates.'
    return
  }
  if (!room.value) {
    errorMessage.value = 'Please select a room.'
    return
  }
  if (Date.parse(checkOut.value) <= Date.parse(checkIn.value)) {
    errorMessage.value = 'Check-out must be after check-in.'
    return
  }

  submitting.value = true
  try {
    const booking = await createBooking({
      roomId: room.value.id,
      checkInDate: checkIn.value,
      checkOutDate: checkOut.value,
      numGuests: guests.value,
      specialRequests: specialRequests.value || undefined
    })
    confirmedBooking.value = booking
    confirmed.value = true
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (err: any) {
    errorMessage.value =
      err?.data?.message || 'Could not complete booking. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>