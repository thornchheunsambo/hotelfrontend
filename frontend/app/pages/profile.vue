<template>
  <AccountShell title="Profile" active="profile">
    <section class="account-card">
      <div class="account-card__head">
        <div>
          <h2>Personal information</h2>
          <p v-if="profile">Member since {{ formatDate(profile.createdAt) }}</p>
        </div>
      </div>

      <p v-if="loadingProfile">Loading profile…</p>

      <form v-else @submit.prevent="saveProfile">
        <div class="field field--full">
          <label for="p-username">Username</label>
          <input id="p-username" :value="profile?.username" type="text" disabled />
        </div>

        <div class="field field--full">
          <label for="p-fullname">Full name</label>
          <input id="p-fullname" v-model="form.fullName" type="text" />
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

        <p v-if="profileError" class="form-error">{{ profileError }}</p>

        <div class="form-actions">
          <button class="btn btn--primary" type="submit" :disabled="savingProfile">
            {{ savingProfile ? 'Saving…' : 'Save changes' }}
          </button>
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

      <form @submit.prevent="updatePassword">
        <div class="field field--full">
          <label for="p-current">Current password</label>
          <input
            id="p-current"
            v-model="passwordForm.currentPassword"
            type="password"
            placeholder="Enter current password"
            autocomplete="current-password"
          />
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="p-new">New password</label>
            <input
              id="p-new"
              v-model="passwordForm.newPassword"
              type="password"
              placeholder="Enter new password"
              autocomplete="new-password"
            />
          </div>
          <div class="field">
            <label for="p-confirm">Confirm password</label>
            <input
              id="p-confirm"
              v-model="passwordForm.confirmPassword"
              type="password"
              placeholder="Re-enter new password"
              autocomplete="new-password"
            />
          </div>
        </div>

        <p v-if="passwordError" class="form-error">{{ passwordError }}</p>

        <div class="form-actions">
          <button class="btn btn--outline" type="submit" :disabled="savingPassword">
            {{ savingPassword ? 'Updating…' : 'Update password' }}
          </button>
          <span v-if="savedPassword" class="form-saved">✓ Password updated</span>
        </div>
      </form>
    </section>
  </AccountShell>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const { getMyProfile, updateProfile, changePassword } = useAuth()

const profile = ref<any>(null)
const loadingProfile = ref(true)
const profileError = ref('')
const savingProfile = ref(false)
const savedProfile = ref(false)

const form = reactive({
  fullName: '',
  email: '',
  phone: ''
})

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})
const passwordError = ref('')
const savingPassword = ref(false)
const savedPassword = ref(false)

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })

onMounted(async () => {
  try {
    const data = await getMyProfile()
    profile.value = data
    form.fullName = data.fullName
    form.email = data.email
    form.phone = data.phone || ''
  } catch (err: any) {
    profileError.value = err?.data?.message || 'Could not load profile.'
  } finally {
    loadingProfile.value = false
  }
})

const saveProfile = async () => {
  profileError.value = ''
  savedProfile.value = false
  savingProfile.value = true
  try {
    const updated = await updateProfile({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone
    })
    profile.value = updated
    savedProfile.value = true
  } catch (err: any) {
    profileError.value = err?.data?.message || 'Could not save changes.'
  } finally {
    savingProfile.value = false
  }
}

const updatePassword = async () => {
  passwordError.value = ''
  savedPassword.value = false

  if (!passwordForm.currentPassword || !passwordForm.newPassword) {
    passwordError.value = 'Please fill in both password fields.'
    return
  }
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    passwordError.value = 'New passwords do not match.'
    return
  }
  if (passwordForm.newPassword.length < 6) {
    passwordError.value = 'New password must be at least 6 characters.'
    return
  }

  savingPassword.value = true
  try {
    await changePassword({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword
    })
    savedPassword.value = true
    passwordForm.currentPassword = ''
    passwordForm.newPassword = ''
    passwordForm.confirmPassword = ''
  } catch (err: any) {
    passwordError.value = err?.data?.message || 'Could not update password.'
  } finally {
    savingPassword.value = false
  }
}
</script>

<style scoped>
.form-error {
  color: #dc2626;
  font-size: 0.875rem;
  margin: 0.5rem 0;
}
</style>