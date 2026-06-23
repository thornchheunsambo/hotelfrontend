import type { ApiBooking } from '~/composables/useBookings'
import type { ApiRoom } from '~/composables/useRooms'

export interface ApiUser {
  id: number
  username: string
  email: string
  fullName: string
  phone: string | null
  role: string
  isActive: boolean
  createdAt: string
}

export const useAdmin = () => {
  const { apiFetch } = useApi()

  // ─── Bookings ────────────────────────────────────────────
  const getAllBookings = () => apiFetch<ApiBooking[]>('/bookings')

  const updateBookingStatus = (id: number, status: ApiBooking['status']) =>
    apiFetch<ApiBooking>(`/bookings/${id}/status?status=${status}`, { method: 'PUT' })

  const cancelBooking = (id: number) =>
    apiFetch<ApiBooking>(`/bookings/${id}/cancel`, { method: 'PUT' })

  // ─── Rooms ───────────────────────────────────────────────
  const createRoom = (payload: {
    roomNumber: string
    name: string
    roomType: string
    price: number
    description?: string
    capacity: number
    imageUrl?: string
  }) => apiFetch<ApiRoom>('/rooms', { method: 'POST', body: payload })

  const updateRoom = (id: number, payload: Partial<{
    name: string
    roomType: string
    price: number
    description: string
    capacity: number
    status: string
    imageUrl: string
  }>) => apiFetch<ApiRoom>(`/rooms/${id}`, { method: 'PUT', body: payload })

  const deleteRoom = (id: number) =>
    apiFetch<void>(`/rooms/${id}`, { method: 'DELETE' })

  // ─── Users ───────────────────────────────────────────────
  const getAllUsers = () => apiFetch<ApiUser[]>('/users')

  const toggleUserStatus = (id: number) =>
    apiFetch<ApiUser>(`/users/${id}/toggle-status`, { method: 'PUT' })

  return {
    getAllBookings, updateBookingStatus, cancelBooking,
    createRoom, updateRoom, deleteRoom,
    getAllUsers, toggleUserStatus
  }
}