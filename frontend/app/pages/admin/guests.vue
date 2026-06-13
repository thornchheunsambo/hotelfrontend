<template>
  <AdminShell title="Guests" subtitle="Your guest directory and loyalty overview." active="guests">
    <section class="kpi-grid">
      <article class="kpi-card" v-for="stat in stats" :key="stat.label">
        <div class="kpi-card__top">
          <span class="kpi-card__label">{{ stat.label }}</span>
          <span class="kpi-card__icon" v-html="stat.icon"></span>
        </div>
        <p class="kpi-card__value">{{ stat.value }}</p>
        <span class="kpi-card__trend kpi-card__trend--flat">{{ stat.note }}</span>
      </article>
    </section>

    <section class="chart-card">
      <div class="chart-card__head">
        <div>
          <h2>Guest directory</h2>
          <p>{{ filtered.length }} of {{ guests.length }} guests</p>
        </div>
        <label class="admin-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input v-model="query" type="search" placeholder="Search name or email" />
        </label>
      </div>

      <div class="admin-table-wrap">
        <div class="admin-table admin-table--guests">
          <div class="admin-table__head">
            <span>Guest</span>
            <span>Country</span>
            <span>Bookings</span>
            <span>Total spent</span>
            <span>Status</span>
          </div>

          <div class="admin-table__row" v-for="g in filtered" :key="g.id">
            <span class="admin-table__guest">
              <span class="admin-table__ava">{{ initials(g.name) }}</span>
              <span>
                <span class="admin-table__name">{{ g.name }}</span><br />
                <span class="admin-table__sub">{{ g.email }}</span>
              </span>
            </span>
            <span class="admin-table__cell">{{ g.country }}</span>
            <span class="admin-table__cell">{{ g.bookings }}</span>
            <span class="admin-table__amount">${{ g.totalSpent.toLocaleString() }}</span>
            <span class="guest-tag" :class="`guest-tag--${g.status.toLowerCase()}`">{{ g.status }}</span>
          </div>

          <p v-if="!filtered.length" class="admin-empty">No guests match “{{ query }}”.</p>
        </div>
      </div>
    </section>
  </AdminShell>
</template>

<script setup lang="ts">
import { guests } from '~/data/guests'

const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return guests
  return guests.filter((g) => g.name.toLowerCase().includes(q) || g.email.toLowerCase().includes(q))
})

const initials = (name: string) =>
  name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

const vipCount = guests.filter((g) => g.status === 'VIP').length
const newCount = guests.filter((g) => g.status === 'New').length
const avgSpend = Math.round(guests.reduce((s, g) => s + g.totalSpent, 0) / guests.length)

const stats = [
  {
    label: 'Total guests',
    value: '2,418',
    note: 'All time',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>'
  },
  {
    label: 'VIP members',
    value: String(142),
    note: `${vipCount} shown here`,
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.8 5.9 20.3l1.3-6.7-5-4.6 6.8-.8z"/></svg>'
  },
  {
    label: 'New this month',
    value: String(86),
    note: `${newCount} shown here`,
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>'
  },
  {
    label: 'Avg. spend',
    value: `$${avgSpend.toLocaleString()}`,
    note: 'Per guest',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
  }
]
</script>
