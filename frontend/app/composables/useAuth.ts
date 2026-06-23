interface AuthResponse {
  token: string
  type: string
  userId: number
  username: string
  email: string
  role: string
}

interface LoginPayload {
  username: string
  password: string
}

interface RegisterPayload {
  username: string
  password: string
  email: string
  fullName: string
  phone?: string
}

interface UserProfile {
  id: number
  username: string
  email: string
  fullName: string
  phone: string | null
  role: string
  isActive: boolean
  createdAt: string
}

interface UpdateProfilePayload {
  fullName?: string
  email?: string
  phone?: string
}

interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}
interface ForgotPasswordPayload {
  email: string
}

interface ResetPasswordPayload {
  email: string
  code: string
  newPassword: string
}

export const useAuth = () => {
  const { apiFetch } = useApi()

  const login = async (payload: LoginPayload) => {
    const res = await apiFetch<AuthResponse>('/auth/login', {
      method: 'POST',
      body: payload
    })
    if (import.meta.client) {
      localStorage.setItem('token', res.token)
      localStorage.setItem('role', res.role)
      localStorage.setItem('username', res.username)
    }
    return res
  }

  const register = async (payload: RegisterPayload) => {
    const res = await apiFetch<AuthResponse>('/auth/register', {
      method: 'POST',
      body: payload
    })
    if (import.meta.client) {
      localStorage.setItem('token', res.token)
      localStorage.setItem('role', res.role)
      localStorage.setItem('username', res.username)
    }
    return res
  }

  const getMyProfile = () => apiFetch<UserProfile>('/users/me')

  const updateProfile = (payload: UpdateProfilePayload) =>
    apiFetch<UserProfile>('/users/me', { method: 'PUT', body: payload })

  const changePassword = (payload: ChangePasswordPayload) =>
    apiFetch<{ message: string }>('/users/me/password', {
      method: 'PUT',
      body: payload
    })

  const forgotPassword = (payload: ForgotPasswordPayload) =>
    apiFetch<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: payload
    })

  const resetPassword = (payload: ResetPasswordPayload) =>
    apiFetch<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: payload
    })

  return { login, register, getMyProfile, updateProfile, changePassword, forgotPassword, resetPassword }
}