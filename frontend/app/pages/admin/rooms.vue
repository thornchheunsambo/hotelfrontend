<template>
  <AdminShell title="Rooms" subtitle="Manage your room inventory, pricing, and availability." active="rooms">
    <!-- Add room -->
    <section v-if="showAdd" class="account-card">
      <div class="account-card__head">
        <div>
          <h2>Add a room</h2>
          <p>Create a new room type for guests to book</p>
        </div>
      </div>

      <form @submit.prevent="addRoom">
        <div class="field-grid">
          <div class="field">
            <label for="r-name">Room name</label>
            <input id="r-name" v-model.trim="draft.name" type="text" placeholder="e.g. Garden Deluxe" required />
          </div>
          <div class="field">
            <label for="r-category">Category</label>
            <select id="r-category" v-model="draft.category">
              <option>Single</option>
              <option>Couple</option>
              <option>Deluxe</option>
              <option>Suite</option>
            </select>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label for="r-price">Price per night ($)</label>
            <input id="r-price" v-model.number="draft.price" type="number" min="0" placeholder="0" required />
          </div>
          <div class="field">
            <label for="r-guests">Max guests</label>
            <input id="r-guests" v-model.number="draft.guests" type="number" min="1" max="10" placeholder="2" required />
          </div>
        </div>
        <div class="form-actions">
          <button class="btn btn--primary" type="submit">Add room</button>
          <button class="btn btn--outline" type="button" @click="showAdd = false">Cancel</button>
        </div>
      </form>
    </section>

    <!-- Room list -->
    <section class="chart-card">
      <div class="chart-card__head">
        <div>
          <h2>All rooms</h2>
          <p>{{ list.length }} rooms · {{ availableCount }} available</p>
        </div>
        <button v-if="!showAdd" class="btn btn--primary btn--sm" type="button" @click="showAdd = true">
          + Add room
        </button>
      </div>

      <div class="admin-table-wrap">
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
              <span class="admin-table__ava">{{ room.category[0] }}</span>
              <span>
                <span class="admin-table__name">{{ room.name }}</span><br />
                <span class="admin-table__sub">{{ room.category }}</span>
              </span>
            </span>
            <span class="admin-table__cell">{{ room.guests }}</span>
            <span class="admin-price">
              <span>$</span>
              <input type="number" min="0" v-model.number="room.price" />
            </span>
            <label class="switch">
              <input type="checkbox" v-model="room.available" />
              <span class="switch__track"></span>
              <span class="switch__label">{{ room.available ? 'Available' : 'Hidden' }}</span>
            </label>
            <span>
              <button type="button" class="txn-cancel" @click="remove(room.id)">Remove</button>
            </span>
          </div>
        </div>
      </div>
    </section>
  </AdminShell>
</template>

<script setup lang="ts">
import { rooms as roomData } from '~/data/rooms'

const list = reactive(roomData.map((r) => ({ ...r, available: true })))

const availableCount = computed(() => list.filter((r) => r.available).length)

const showAdd = ref(false)
const draft = reactive({ name: '', category: 'Deluxe', price: 0, guests: 2 })

const addRoom = () => {
  const nextId = Math.max(0, ...list.map((r) => r.id)) + 1
  list.unshift({
    id: nextId,
    name: draft.name || 'New room',
    guests: `${draft.guests} ${draft.guests === 1 ? 'guest' : 'guests'}`,
    price: draft.price,
    category: draft.category,
    rating: '5.0',
    image: '/images/hotel-room.svg',
    available: true
  })
  Object.assign(draft, { name: '', category: 'Deluxe', price: 0, guests: 2 })
  showAdd.value = false
}

const remove = (id: number) => {
  if (import.meta.client && !window.confirm('Remove this room?')) return
  const index = list.findIndex((r) => r.id === id)
  if (index !== -1) list.splice(index, 1)
}
</script>
