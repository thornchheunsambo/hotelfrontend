<template>
  <AdminShell title="Rooms" subtitle="Manage your room inventory, pricing, and availability." active="rooms">
    <!-- Add room form -->
    <section v-if="showAdd" class="account-card">
      <div class="account-card__head">
        <div>
          <h2>Add a room</h2>
          <p>Create a new room type for guests to book</p>
        </div>
      </div>
      <form @submit.prevent="handleAdd">
        <div class="field-grid">
          <div class="field">
            <label for="r-number">Room number</label>
            <input id="r-number" v-model.trim="draft.roomNumber" type="text" placeholder="e.g. 301" required />
          </div>
          <div class="field">
            <label for="r-name">Room name</label>
            <input id="r-name" v-model.trim="draft.name" type="text" placeholder="e.g. Garden Deluxe" required />
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label for="r-type">Room type</label>
            <select id="r-type" v-model="draft.roomType">
              <option value="STANDARD">Standard</option>
              <option value="COUPLE">Couple</option>
              <option value="DELUXE">Deluxe</option>
              <option value="SUITE">Suite</option>
              <option value="PENTHOUSE">Penthouse</option>
            </select>
          </div>
          <div class="field">
            <label for="r-price">Price per night ($)</label>
            <input id="r-price" v-model.number="draft.price" type="number" min="0" placeholder="0" required />
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label for="r-guests">Max guests</label>
            <input id="r-guests" v-model.number="draft.capacity" type="number" min="1" max="10" placeholder="2" required />
          </div>
          <div class="field">
            <label for="r-desc">Description</label>
            <input id="r-desc" v-model.trim="draft.description" type="text" placeholder="Short description" />
          </div>
        </div>
        <p v-if="addError" style="color:#dc2626;font-size:0.875rem;">{{ addError }}</p>
        <div class="form-actions">
          <button class="btn btn--primary" type="submit" :disabled="adding">
            {{ adding ? 'Adding…' : 'Add room' }}
          </button>
          <button class="btn btn--outline" type="button" @click="showAdd = false">Cancel</button>
        </div>
      </form>
    </section>

    <!-- Room list -->
    <section class="chart-card">
      <div class="chart-card__head">
        <div>
          <h2>All rooms</h2>
          <p v-if="!loading">{{ list.length }} rooms · {{ availableCount }} available</p>
        </div>
        <button v-if="!showAdd" class="btn btn--primary btn--sm" type="button" @click="showAdd = true">
          + Add room
        </button>
      </div>

      <p v-if="loading" style="padding:1rem;">Loading rooms…</p>
      <p v-else-if="error" style="padding:1rem;color:#dc2626;">{{ error }}</p>

      <div v-else class="admin-table-wrap">
        <div class="admin-table admin-table--rooms">
          <div class="admin-table__head">
            <span>Room</span>
            <span>Guests</span>
            <span>Price / night</span>
            <span>Status</span>
            <span>Action</span>
          </div>
          <div class="admin-table__row" v-for="room in list" :key="room.id">
            <span class="admin-table__guest">
              <span class="admin-table__ava">{{ room.roomType[0] }}</span>
              <span>
                <span class="admin-table__name">{{ room.name }}</span><br />
                <span class="admin-table__sub">{{ room.roomType }} · #{{ room.roomNumber }}</span>
              </span>
            </span>
            <span class="admin-table__cell">{{ room.capacity }} guests</span>
            <span class="admin-price">
              <span>$</span>
              <input
                type="number"
                min="0"
                :value="room.price"
                @change="handlePriceChange(room, ($event.target as HTMLInputElement).value)"
              />
            </span>
            <label class="switch">
              <input
                type="checkbox"
                :checked="room.status === 'AVAILABLE'"
                @change="handleStatusToggle(room)"
              />
              <span class="switch__track"></span>
              <span class="switch__label">{{ room.status === 'AVAILABLE' ? 'Available' : 'Hidden' }}</span>
            </label>
            <span>
              <button type="button" class="txn-cancel" @click="handleDelete(room.id)">Remove</button>
            </span>
          </div>
        </div>
      </div>
    </section>
  </AdminShell>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { useRooms, type ApiRoom } from '~/composables/useRooms'

const { createRoom, updateRoom, deleteRoom } = useAdmin()
const { getAllRooms } = useRooms()

const list = ref<ApiRoom[]>([])
const loading = ref(true)
const error = ref('')
const showAdd = ref(false)
const adding = ref(false)
const addError = ref('')

const draft = reactive({
  roomNumber: '',
  name: '',
  roomType: 'DELUXE',
  price: 0,
  capacity: 2,
  description: ''
})

const availableCount = computed(() =>
  list.value.filter((r) => r.status === 'AVAILABLE').length
)

onMounted(async () => {
  if (import.meta.client && localStorage.getItem('role') !== 'ROLE_ADMIN') {
    navigateTo('/')
    return
  }
  try {
    list.value = await getAllRooms()
  } catch (err: any) {
    error.value = err?.data?.message || 'Could not load rooms.'
  } finally {
    loading.value = false
  }
})

const handleAdd = async () => {
  addError.value = ''
  adding.value = true
  try {
    const created = await createRoom({
      roomNumber: draft.roomNumber,
      name: draft.name,
      roomType: draft.roomType,
      price: draft.price,
      capacity: draft.capacity,
      description: draft.description || undefined
    })
    list.value.unshift(created)
    Object.assign(draft, { roomNumber: '', name: '', roomType: 'DELUXE', price: 0, capacity: 2, description: '' })
    showAdd.value = false
  } catch (err: any) {
    addError.value = err?.data?.message || 'Could not add room.'
  } finally {
    adding.value = false
  }
}

const handlePriceChange = async (room: ApiRoom, value: string) => {
  const price = Number(value)
  if (isNaN(price) || price < 0) return
  try {
    const updated = await updateRoom(room.id, { price })
    const i = list.value.findIndex((r) => r.id === room.id)
    if (i !== -1) list.value[i] = updated
  } catch (err: any) {
    alert(err?.data?.message || 'Could not update price.')
  }
}

const handleStatusToggle = async (room: ApiRoom) => {
  const newStatus = room.status === 'AVAILABLE' ? 'MAINTENANCE' : 'AVAILABLE'
  try {
    const updated = await updateRoom(room.id, { status: newStatus })
    const i = list.value.findIndex((r) => r.id === room.id)
    if (i !== -1) list.value[i] = updated
  } catch (err: any) {
    alert(err?.data?.message || 'Could not update status.')
  }
}

const handleDelete = async (id: number) => {
  if (import.meta.client && !window.confirm('Remove this room?')) return
  try {
    await deleteRoom(id)
    list.value = list.value.filter((r) => r.id !== id)
  } catch (err: any) {
    alert(err?.data?.message || 'Could not delete room.')
  }
}
</script>