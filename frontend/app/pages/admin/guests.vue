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
          <p>{{ filtered.length }} of {{ list.length }} guests</p>
        </div>
        <label class="admin-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input v-model="query" type="search" placeholder="Search name or email" />
        </label>
      </div>

      <p v-if="loading" style="padding:1rem;">Loading guests…</p>
      <p v-else-if="error" style="padding:1rem;color:#dc2626;">{{ error }}</p>

      <div v-else class="admin-table-wrap">
        <div class="admin-table admin-table--guests">
          <div class="admin-table__head">
            <span>Guest</span>
            <span>Username</span>
            <span>Phone</span>
            <span>Role</span>
            <span>Status</span>
          </div>

          <div class="admin-table__row" v-for="g in filtered" :key="g.id">
            <span class="admin-table__guest">
              <span class="admin-table__ava">{{ initials(g.fullName) }}</span>
              <span>
                <span class="admin-table__name">{{ g.fullName }}</span><br />
                <span class="admin-table__sub">{{ g.email }}</span>
              </span>
            </span>
            <span class="admin-table__cell">{{ g.username }}</span>
            <span class="admin-table__cell">{{ g.phone || '—' }}</span>
            <span class="admin-table__cell">{{ g.role === 'ROLE_ADMIN' ? 'Admin' : 'User' }}</span>
            <span>
              <span
                class="guest-tag"
                :class="g.isActive ? 'guest-tag--vip' : 'guest-tag--inactive'"
              >
                {{ g.isActive ? 'Active' : 'Blocked' }}
              </span>
              <button
                type="button"
                class="txn-cancel"
                style="margin-left:8px;"
                :disabled="toggling === g.id"
                @click="handleToggle(g)"
              >
                {{ toggling === g.id ? '…' : g.isActive ? 'Block' : 'Unblock' }}
              </button>
            </span>
          </div>

          <p v-if="!filtered.length" class="admin-empty">
            No guests match "{{ query }}".
          </p>
        </div>
      </div>
    </section>
  </AdminShell>
</template>

<script setup lang="ts">
import { useAdmin, type ApiUser } from '~/composables/useAdmin'

const { getAllUsers, toggleUserStatus } = useAdmin()

const list = ref<ApiUser[]>([])
const loading = ref(true)
const error = ref('')
const query = ref('')
const toggling = ref<number | null>(null)

const initials = (name: string) =>
  (name || '?').split(' ').map((p: string) => p[0]).slice(0, 2).join('').toUpperCase()

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (g) =>
      g.fullName.toLowerCase().includes(q) ||
      g.email.toLowerCase().includes(q) ||
      g.username.toLowerCase().includes(q)
  )
})

const activeCount = computed(() => list.value.filter((g) => g.isActive).length)
const adminCount = computed(() => list.value.filter((g) => g.role === 'ROLE_ADMIN').length)

const stats = computed(() => [
  {
    label: 'Total guests',
    value: String(list.value.length),
    note: 'All time',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>'
  },
  {
    label: 'Active users',
    value: String(activeCount.value),
    note: 'Currently active',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.8 5.9 20.3l1.3-6.7-5-4.6 6.8-.8z"/></svg>'
  },
  {
    label: 'Admins',
    value: String(adminCount.value),
    note: 'Admin accounts',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>'
  },
  {
    label: 'Blocked',
    value: String(list.value.length - activeCount.value),
    note: 'Blocked accounts',
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
  }
])

onMounted(async () => {
  if (import.meta.client && localStorage.getItem('role') !== 'ROLE_ADMIN') {
    navigateTo('/')
    return
  }
  try {
    list.value = await getAllUsers()
  } catch (err: any) {
    error.value = err?.data?.message || 'Could not load guests.'
  } finally {
    loading.value = false
  }
})

const handleToggle = async (g: ApiUser) => {
  toggling.value = g.id
  try {
    const updated = await toggleUserStatus(g.id)
    const i = list.value.findIndex((u) => u.id === g.id)
    if (i !== -1) list.value[i] = updated
  } catch (err: any) {
    alert(err?.data?.message || 'Could not update user status.')
  } finally {
    toggling.value = null
  }
}
</script>