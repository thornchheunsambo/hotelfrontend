<template>
  <AccountShell title="Transactions" active="transactions">
    <ul class="txn-summary">
      <li>
        <strong>${{ totalPaid.toLocaleString() }}</strong>
        <span>Total spent</span>
      </li>
      <li>
        <strong>{{ activeCount }}</strong>
        <span>Active bookings</span>
      </li>
      <li>
        <strong>${{ totalRefunded.toLocaleString() }}</strong>
        <span>Refunded</span>
      </li>
    </ul>

    <section class="account-card">
      <div class="account-card__head">
        <div>
          <h2>Payment history</h2>
          <p>Cancel a booking and we'll refund the amount paid</p>
        </div>
      </div>

      <p v-if="loading" style="padding:1rem;">Loading your bookings…</p>
      <p v-else-if="error" style="padding:1rem;color:#dc2626;">{{ error }}</p>

      <div v-else class="txn-table">
        <div
          v-for="txn in list"
          :key="txn.id"
          class="txn-row"
          :class="{ 'is-cancelled': txn.status === 'CANCELLED' }"
        >
          <div class="txn-row__main">
            <span class="txn-row__title">{{ txn.roomName }}</span>
            <span class="txn-row__sub">
              {{ txn.bookingCode }} · {{ nights(txn) }} {{ nights(txn) === 1 ? 'night' : 'nights' }}
            </span>
            <span v-if="txn.status === 'CANCELLED'" class="txn-refund">
              ↩ Booking cancelled · refund arrives in 5–7 days
            </span>
          </div>

          <div class="txn-row__meta">
            <small>{{ formatDate(txn.createdAt) }}</small>
            Visa ···· 4242
          </div>

          <div class="txn-row__end">
            <span class="txn-row__amount">${{ txn.totalPrice }}</span>
            <span
              class="txn-status"
              :class="`txn-status--${statusLabel(txn.status).toLowerCase()}`"
            >
              {{ statusLabel(txn.status) }}
            </span>
            <button
              v-if="canCancel(txn)"
              type="button"
              class="txn-cancel"
              :disabled="cancelling === txn.id"
              @click="handleCancel(txn)"
            >
              {{ cancelling === txn.id ? 'Cancelling…' : 'Cancel & refund' }}
            </button>
          </div>
        </div>

        <p v-if="list.length === 0" style="padding:1rem;color:#6b7280;">
          No bookings yet.
          <NuxtLink to="/rooms">Book a room</NuxtLink>
        </p>
      </div>
    </section>
  </AccountShell>
</template>

<script setup lang="ts">
import { useBookings, type ApiBooking } from '~/composables/useBookings'

const { getMyBookings, cancelBooking } = useBookings()

const list = ref<ApiBooking[]>([])
const loading = ref(true)
const error = ref('')
const cancelling = ref<number | null>(null)

// ─── Load bookings ────────────────────────────────────────
onMounted(async () => {
  if (import.meta.client && !localStorage.getItem('token')) {
    navigateTo('/login')
    return
  }
  try {
    list.value = await getMyBookings()
  } catch (err: any) {
    error.value = err?.data?.message || 'Could not load bookings.'
  } finally {
    loading.value = false
  }
})

// ─── Helpers ─────────────────────────────────────────────
const nights = (txn: ApiBooking) => {
  const start = Date.parse(txn.checkInDate)
  const end = Date.parse(txn.checkOutDate)
  if (Number.isNaN(start) || Number.isNaN(end)) return 1
  const diff = Math.round((end - start) / 86_400_000)
  return diff > 0 ? diff : 1
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })

// Map backend status to display label matching your existing CSS classes
const statusLabel = (status: ApiBooking['status']) => {
  const map: Record<ApiBooking['status'], string> = {
    PENDING: 'Pending',
    CONFIRMED: 'Paid',
    CANCELLED: 'Cancelled',
    COMPLETED: 'Paid'
  }
  return map[status] ?? status
}

const canCancel = (txn: ApiBooking) =>
  txn.status === 'PENDING' || txn.status === 'CONFIRMED'

// ─── Cancel ───────────────────────────────────────────────
const handleCancel = async (txn: ApiBooking) => {
  const confirmed = import.meta.client &&
    window.confirm(
      `Cancel your booking for ${txn.roomName} and request a refund of $${txn.totalPrice}?`
    )
  if (!confirmed) return

  cancelling.value = txn.id
  try {
    const updated = await cancelBooking(txn.id)
    const index = list.value.findIndex((b) => b.id === txn.id)
    if (index !== -1) list.value[index] = updated
  } catch (err: any) {
    alert(err?.data?.message || 'Could not cancel booking. Please try again.')
  } finally {
    cancelling.value = null
  }
}

// ─── Summary computed ─────────────────────────────────────
const totalPaid = computed(() =>
  list.value
    .filter((b) => b.status === 'CONFIRMED' || b.status === 'COMPLETED')
    .reduce((sum, b) => sum + Number(b.totalPrice), 0)
)

const activeCount = computed(() =>
  list.value.filter((b) => b.status === 'PENDING' || b.status === 'CONFIRMED').length
)

const totalRefunded = computed(() =>
  list.value
    .filter((b) => b.status === 'CANCELLED')
    .reduce((sum, b) => sum + Number(b.totalPrice), 0)
)
</script>