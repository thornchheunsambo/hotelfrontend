<template>
  <AdminShell title="Bookings" subtitle="Manage every reservation across all guests." active="bookings">
    <section class="chart-card">
      <div class="chart-card__head">
        <div>
          <h2>All bookings</h2>
          <p>{{ filtered.length }} {{ filtered.length === 1 ? 'reservation' : 'reservations' }}</p>
        </div>
      </div>

      <div class="room-filter" aria-label="Filter by status">
        <button
          v-for="status in statuses"
          :key="status"
          type="button"
          class="room-filter__item"
          :class="{ 'room-filter__item--active': activeStatus === status }"
          @click="activeStatus = status"
        >
          {{ status }}
        </button>
      </div>

      <p v-if="loading" style="padding:1rem;">Loading bookings…</p>
      <p v-else-if="error" style="padding:1rem;color:#dc2626;">{{ error }}</p>

      <div v-else class="admin-table-wrap">
        <div class="admin-table admin-table--bookings">
          <div class="admin-table__head">
            <span>Guest</span>
            <span>Room</span>
            <span>Check in</span>
            <span>Amount</span>
            <span>Status</span>
            <span>Action</span>
          </div>
          <div
            class="admin-table__row"
            v-for="b in filtered"
            :key="b.id"
            :class="{ 'is-cancelled': b.status === 'CANCELLED' }"
          >
            <span class="admin-table__guest">
              <span class="admin-table__ava">{{ initials(b.guestName) }}</span>
              <span>
                <span class="admin-table__name">{{ b.guestName }}</span><br />
                <span class="admin-table__sub">{{ b.bookingCode }}</span>
              </span>
            </span>
            <span class="admin-table__cell">
              {{ b.roomName }}<br />
              <span class="admin-table__sub">{{ nights(b) }} {{ nights(b) === 1 ? 'night' : 'nights' }}</span>
            </span>
            <span class="admin-table__cell">{{ b.checkInDate }}</span>
            <span class="admin-table__amount">${{ b.totalPrice }}</span>
            <span class="txn-status" :class="`txn-status--${statusLabel(b.status).toLowerCase()}`">
              {{ statusLabel(b.status) }}
            </span>
            <span>
              <button
                v-if="canApprove(b)"
                type="button"
                class="btn btn--sm btn--primary"
                style="margin-bottom:4px;"
                :disabled="acting === b.id"
                @click="handleApprove(b)"
              >
                Approve
              </button>
              <button
                v-if="canCancel(b)"
                type="button"
                class="txn-cancel"
                :disabled="acting === b.id"
                @click="handleCancel(b)"
              >
                Cancel
              </button>
              <span v-if="!canApprove(b) && !canCancel(b)" class="admin-table__sub">—</span>
            </span>
          </div>
          <p v-if="!filtered.length" class="admin-empty">No bookings with this status.</p>
        </div>
      </div>
    </section>
  </AdminShell>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import type { ApiBooking } from '~/composables/useBookings'

const { getAllBookings, updateBookingStatus, cancelBooking } = useAdmin()

const list = ref<ApiBooking[]>([])
const loading = ref(true)
const error = ref('')
const acting = ref<number | null>(null)

const statuses = ['All', 'Pending', 'Paid', 'Cancelled'] as const
const activeStatus = ref<typeof statuses[number]>('All')

const statusLabel = (s: string) => {
  const map: Record<string, string> = {
    PENDING: 'Pending', CONFIRMED: 'Paid',
    CANCELLED: 'Cancelled', COMPLETED: 'Paid'
  }
  return map[s] ?? s
}

const filtered = computed(() => {
  if (activeStatus.value === 'All') return list.value
  return list.value.filter((b) => statusLabel(b.status) === activeStatus.value)
})

const initials = (name: string) =>
  (name || '?').split(' ').map((p: string) => p[0]).slice(0, 2).join('').toUpperCase()

const nights = (b: ApiBooking) => {
  const diff = Math.round(
    (Date.parse(b.checkOutDate) - Date.parse(b.checkInDate)) / 86_400_000
  )
  return diff > 0 ? diff : 1
}

const canApprove = (b: ApiBooking) => b.status === 'PENDING'
const canCancel = (b: ApiBooking) => b.status === 'PENDING' || b.status === 'CONFIRMED'

onMounted(async () => {
  if (import.meta.client && localStorage.getItem('role') !== 'ROLE_ADMIN') {
    navigateTo('/')
    return
  }
  try {
    list.value = await getAllBookings()
  } catch (err: any) {
    error.value = err?.data?.message || 'Could not load bookings.'
  } finally {
    loading.value = false
  }
})

const handleApprove = async (b: ApiBooking) => {
  acting.value = b.id
  try {
    const updated = await updateBookingStatus(b.id, 'CONFIRMED')
    const i = list.value.findIndex((x) => x.id === b.id)
    if (i !== -1) list.value[i] = updated
  } catch (err: any) {
    alert(err?.data?.message || 'Could not approve booking.')
  } finally {
    acting.value = null
  }
}

const handleCancel = async (b: ApiBooking) => {
  if (import.meta.client && !window.confirm(
    `Cancel ${b.guestName}'s booking (${b.bookingCode})?`
  )) return
  acting.value = b.id
  try {
    const updated = await cancelBooking(b.id)
    const i = list.value.findIndex((x) => x.id === b.id)
    if (i !== -1) list.value[i] = updated
  } catch (err: any) {
    alert(err?.data?.message || 'Could not cancel booking.')
  } finally {
    acting.value = null
  }
}
</script>