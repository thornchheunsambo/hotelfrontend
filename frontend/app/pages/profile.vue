<template>
  <AccountShell title="Profile" active="profile">
    <section class="account-card">
      <div class="account-card__head">
        <div>
          <h2>Personal information</h2>
          <p>Member since {{ user.memberSince }}</p>
        </div>
      </div>

      <form @submit.prevent="saveProfile">
        <div class="field-grid">
          <div class="field">
            <label for="p-first">First name</label>
            <input id="p-first" v-model="form.firstName" type="text" />
          </div>
          <div class="field">
            <label for="p-last">Last name</label>
            <input id="p-last" v-model="form.lastName" type="text" />
          </div>
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="p-email">Email</label>
            <input id="p-email" v-model="form.email" type="email" autocomplete="email" />
          </div>
          <div class="field">
            <label for="p-phone">Phone</label>
            <input id="p-phone" v-model="form.phone" type="tel" autocomplete="tel" />
          </div>
        </div>

        <div class="field field--full">
          <label for="p-address">Address</label>
          <input id="p-address" v-model="form.address" type="text" />
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="p-city">City</label>
            <input id="p-city" v-model="form.city" type="text" />
          </div>
          <div class="field">
            <label for="p-country">Country</label>
            <input id="p-country" v-model="form.country" type="text" />
          </div>
        </div>

        <div class="form-actions">
          <button class="btn btn--primary" type="submit">Save changes</button>
          <span v-if="savedProfile" class="form-saved">✓ Saved</span>
        </div>
      </form>
    </section>

    <section class="account-card">
      <div class="account-card__head">
        <div>
          <h2>Security</h2>
          <p>Update the password you use to sign in</p>
        </div>
      </div>

      <form @submit.prevent="savedPassword = true">
        <div class="field field--full">
          <label for="p-current">Current password</label>
          <input id="p-current" type="password" placeholder="Enter current password" autocomplete="current-password" />
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="p-new">New password</label>
            <input id="p-new" type="password" placeholder="Enter new password" autocomplete="new-password" />
          </div>
          <div class="field">
            <label for="p-confirm">Confirm password</label>
            <input id="p-confirm" type="password" placeholder="Re-enter new password" autocomplete="new-password" />
          </div>
        </div>

        <div class="form-actions">
          <button class="btn btn--outline" type="submit">Update password</button>
          <span v-if="savedPassword" class="form-saved">✓ Password updated</span>
        </div>
      </form>
    </section>
  </AccountShell>
</template>

<script setup lang="ts">
import { user } from '~/data/user'

const form = reactive({
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  phone: user.phone,
  address: user.address,
  city: user.city,
  country: user.country
})

const savedProfile = ref(false)
const savedPassword = ref(false)

const saveProfile = () => {
  savedProfile.value = true
}
</script>
