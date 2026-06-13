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

      <div class="admin-table-wrap">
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
            :class="{ 'is-cancelled': b.status === 'Cancelled' }"
          >
            <span class="admin-table__guest">
              <span class="admin-table__ava">{{ initials(b.guest) }}</span>
              <span>
                <span class="admin-table__name">{{ b.guest }}</span><br />
                <span class="admin-table__sub">{{ b.id }}</span>
              </span>
            </span>
            <span class="admin-table__cell">
              {{ b.room }}<br />
              <span class="admin-table__sub">{{ b.nights }} {{ b.nights === 1 ? 'night' : 'nights' }}</span>
            </span>
            <span class="admin-table__cell">{{ b.checkIn }}</span>
            <span class="admin-table__amount">${{ b.amount }}</span>
            <span class="txn-status" :class="`txn-status--${b.status.toLowerCase()}`">{{ b.status }}</span>
            <span>
              <button v-if="canCancel(b)" type="button" class="txn-cancel" @click="cancel(b)">
                {{ b.status === 'Paid' ? 'Cancel & refund' : 'Cancel' }}
              </button>
              <span v-else class="admin-table__sub">—</span>
            </span>
          </div>

          <p v-if="!filtered.length" class="admin-empty">No bookings with this status.</p>
        </div>
      </div>
    </section>
  </AdminShell>
</template>

<script setup lang="ts">
import { bookings, type Booking } from '~/data/bookings'

const statuses = ['All', 'Paid', 'Pending', 'Refunded', 'Cancelled'] as const
const activeStatus = ref<(typeof statuses)[number]>('All')

const list = reactive(bookings.map((b) => ({ ...b })))

const filtered = computed(() =>
  activeStatus.value === 'All' ? list : list.filter((b) => b.status === activeStatus.value)
)

const initials = (name: string) =>
  name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

const canCancel = (b: Booking) => b.status === 'Paid' || b.status === 'Pending'

const cancel = (b: Booking) => {
  const isPaid = b.status === 'Paid'
  const message = isPaid
    ? `Cancel ${b.guest}'s booking (${b.id}) and refund $${b.amount}?`
    : `Cancel ${b.guest}'s booking (${b.id})?`
  if (import.meta.client && !window.confirm(message)) return
  b.status = isPaid ? 'Refunded' : 'Cancelled'
}
</script>
