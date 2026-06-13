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
          <p>Cancel a booking and we’ll refund the amount paid</p>
        </div>
      </div>

      <div class="txn-table">
        <div class="txn-row" v-for="txn in list" :key="txn.id" :class="{ 'is-cancelled': txn.status === 'Cancelled' }">
          <div class="txn-row__main">
            <span class="txn-row__title">{{ txn.room }}</span>
            <span class="txn-row__sub">{{ txn.id }} · {{ txn.nights }} {{ txn.nights === 1 ? 'night' : 'nights' }}</span>
            <span v-if="txn.refund" class="txn-refund">
              ↩ Refund of ${{ txn.refund }} to {{ txn.method }} · arrives in 5–7 days
            </span>
          </div>

          <div class="txn-row__meta">
            <small>{{ txn.date }}</small>
            {{ txn.method }}
          </div>

          <div class="txn-row__end">
            <span class="txn-row__amount">${{ txn.amount }}</span>
            <span class="txn-status" :class="`txn-status--${txn.status.toLowerCase()}`">{{ txn.status }}</span>
            <button
              v-if="canCancel(txn)"
              type="button"
              class="txn-cancel"
              @click="cancel(txn)"
            >
              {{ txn.status === 'Paid' ? 'Cancel & refund' : 'Cancel booking' }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </AccountShell>
</template>

<script setup lang="ts">
import { transactions, type Transaction } from '~/data/transactions'

interface Row extends Transaction {
  refund?: number
}

// Local reactive copy so cancelling/refunding updates the view without touching source data.
const list = reactive<Row[]>(transactions.map((txn) => ({ ...txn })))

const canCancel = (txn: Row) => txn.status === 'Paid' || txn.status === 'Pending'

const cancel = (txn: Row) => {
  const isPaid = txn.status === 'Paid'
  const message = isPaid
    ? `Cancel your booking for ${txn.room} and request a refund of $${txn.amount}?`
    : `Cancel your booking for ${txn.room}? This can’t be undone.`

  if (import.meta.client && !window.confirm(message)) return

  if (isPaid) {
    txn.status = 'Refunded'
    txn.refund = txn.amount
  } else {
    txn.status = 'Cancelled'
  }
}

const totalPaid = computed(() =>
  list.filter((txn) => txn.status === 'Paid').reduce((sum, txn) => sum + txn.amount, 0)
)

const activeCount = computed(() =>
  list.filter((txn) => txn.status === 'Paid' || txn.status === 'Pending').length
)

const totalRefunded = computed(() =>
  list.filter((txn) => txn.status === 'Refunded').reduce((sum, txn) => sum + txn.amount, 0)
)
</script>
