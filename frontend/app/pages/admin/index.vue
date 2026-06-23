<template>
  <AdminShell title="Dashboard" subtitle="Welcome back, here is what is happening at InnSync today." active="dashboard">
    <!-- KPI cards -->
    <section class="kpi-grid">
      <article class="kpi-card" v-for="kpi in kpis" :key="kpi.label">
        <div class="kpi-card__top">
          <span class="kpi-card__label">{{ kpi.label }}</span>
          <span class="kpi-card__icon" v-html="kpi.icon"></span>
        </div>
        <p class="kpi-card__value">{{ kpi.value }}</p>
        <span class="kpi-card__trend" :class="`kpi-card__trend--${kpi.dir}`">
          {{ kpi.dir === 'up' ? '↑' : '↓' }} {{ kpi.trend }}
          <small>vs last month</small>
        </span>
      </article>
    </section>

    <!-- Revenue + category -->
    <section class="chart-grid">
      <div class="chart-card">
        <div class="chart-card__head">
          <div>
            <h2>Revenue</h2>
            <p>Monthly revenue over the last 12 months</p>
          </div>
          <span class="chart-legend"><i></i> Revenue ($k)</span>
        </div>
        <EChart :option="revenueOption" height="320px" />
      </div>

      <div class="chart-card">
        <div class="chart-card__head">
          <div>
            <h2>Bookings by room</h2>
            <p>This year</p>
          </div>
        </div>
        <EChart :option="categoryOption" height="320px" />
      </div>
    </section>

    <!-- Occupancy -->
    <section class="chart-card">
      <div class="chart-card__head">
        <div>
          <h2>Occupancy by day</h2>
          <p>Average room occupancy across the week</p>
        </div>
      </div>
      <EChart :option="occupancyOption" height="300px" />
    </section>

    <!-- Recent bookings -->
    <section class="chart-card">
      <div class="chart-card__head">
        <div>
          <h2>Recent bookings</h2>
          <p>Latest reservations and their status</p>
        </div>
        <NuxtLink class="section-head__link" to="/admin/bookings">View all</NuxtLink>
      </div>

      <p v-if="loadingBookings">Loading…</p>

      <div v-else class="admin-table-wrap">
        <div class="admin-table">
          <div class="admin-table__head">
            <span>Guest</span>
            <span>Room</span>
            <span>Check in</span>
            <span>Amount</span>
            <span>Status</span>
          </div>
          <div class="admin-table__row" v-for="b in recentBookings" :key="b.id">
            <span class="admin-table__guest">
              <span class="admin-table__ava">{{ initials(b.guestName) }}</span>
              <span class="admin-table__name">{{ b.guestName }}</span>
            </span>
            <span class="admin-table__cell">{{ b.roomName }}</span>
            <span class="admin-table__cell">{{ b.checkInDate }}</span>
            <span class="admin-table__amount">${{ b.totalPrice }}</span>
            <span class="txn-status" :class="`txn-status--${statusLabel(b.status).toLowerCase()}`">
              {{ statusLabel(b.status) }}
            </span>
          </div>
        </div>
      </div>
    </section>
  </AdminShell>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import type { ApiBooking } from '~/composables/useBookings'

const { getAllBookings } = useAdmin()

const loadingBookings = ref(true)
const recentBookings = ref<ApiBooking[]>([])

const initials = (name: string) =>
  (name || '?').split(' ').map((p: string) => p[0]).slice(0, 2).join('').toUpperCase()

const statusLabel = (status: string) => {
  const map: Record<string, string> = {
    PENDING: 'Pending', CONFIRMED: 'Paid',
    CANCELLED: 'Cancelled', COMPLETED: 'Paid'
  }
  return map[status] ?? status
}

onMounted(async () => {
  if (import.meta.client && localStorage.getItem('role') !== 'ROLE_ADMIN') {
    navigateTo('/')
    return
  }
  try {
    const all = await getAllBookings()
    recentBookings.value = all.slice(0, 5)
  } catch (err) {
    console.error('Failed to load bookings', err)
  } finally {
    loadingBookings.value = false
  }
})

// KPI computed from real bookings
const totalRevenue = computed(() =>
  recentBookings.value.reduce((s, b) => s + Number(b.totalPrice), 0)
)

const kpis = computed(() => [
  {
    label: 'Total revenue',
    value: `$${totalRevenue.value.toLocaleString()}`,
    trend: '12.4%', dir: 'up',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
  },
  {
    label: 'Bookings',
    value: String(recentBookings.value.length),
    trend: '8.2%', dir: 'up',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'
  },
  {
    label: 'Occupancy',
    value: '86%', trend: '4.1%', dir: 'up',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5"/><path d="M3 18h18M6 11V8a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3"/></svg>'
  },
  {
    label: 'Avg. rating',
    value: '4.8', trend: '0.1', dir: 'down',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.8 5.9 20.3l1.3-6.7-5-4.6 6.8-.8z"/></svg>'
  }
])

const months = ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun']
const revenueOption = {
  grid: { left: 6, right: 16, top: 18, bottom: 4, containLabel: true },
  tooltip: { trigger: 'axis', valueFormatter: (v: number) => `$${v}k` },
  xAxis: { type: 'category', boundaryGap: false, data: months, axisTick: { show: false }, axisLine: { lineStyle: { color: '#e0e5eb' } }, axisLabel: { color: '#858b94' } },
  yAxis: { type: 'value', axisLabel: { color: '#858b94', formatter: '${value}k' }, splitLine: { lineStyle: { color: '#eef1f4' } } },
  series: [{ name: 'Revenue', type: 'line', smooth: true, showSymbol: false, data: [142,158,149,176,188,179,205,196,221,214,236,248], lineStyle: { color: '#2f7fbf', width: 3 }, itemStyle: { color: '#2f7fbf' }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(47,127,191,0.26)' }, { offset: 1, color: 'rgba(47,127,191,0.02)' }] } } }]
}
const categoryOption = {
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0, left: 'center', icon: 'circle', itemGap: 18, textStyle: { color: '#5d6570' } },
  series: [{ name: 'Bookings', type: 'pie', radius: ['56%','78%'], center: ['50%','43%'], avoidLabelOverlap: true, itemStyle: { borderColor: '#ffffff', borderWidth: 2, borderRadius: 4 }, label: { show: false }, labelLine: { show: false }, data: [{ value: 386, name: 'Couple', itemStyle: { color: '#2f7fbf' } }, { value: 312, name: 'Deluxe', itemStyle: { color: '#3a96dc' } }, { value: 228, name: 'Suite', itemStyle: { color: '#7cc0ec' } }, { value: 164, name: 'Single', itemStyle: { color: '#bfe0f6' } }] }]
}
const occupancyOption = {
  grid: { left: 6, right: 14, top: 18, bottom: 4, containLabel: true },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v: number) => `${v}%` },
  xAxis: { type: 'category', data: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], axisTick: { show: false }, axisLine: { lineStyle: { color: '#e0e5eb' } }, axisLabel: { color: '#858b94' } },
  yAxis: { type: 'value', max: 100, axisLabel: { color: '#858b94', formatter: '{value}%' }, splitLine: { lineStyle: { color: '#eef1f4' } } },
  series: [{ name: 'Occupancy', type: 'bar', data: [72,68,74,79,88,95,91], barWidth: '48%', itemStyle: { color: '#3a96dc', borderRadius: [6,6,0,0] } }]
}
</script>