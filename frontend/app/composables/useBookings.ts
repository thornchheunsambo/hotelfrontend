export interface ApiBooking {
  id: number
  bookingCode: string
  userId: number
  guestName: string
  roomId: number
  roomNumber: string
  roomName: string
  checkInDate: string
  checkOutDate: string
  numGuests: number
  totalPrice: number
  specialRequests: string | null
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED'
  createdAt: string
}

interface CreateBookingPayload {
  roomId: number
  checkInDate: string
  checkOutDate: string
  numGuests: number
  specialRequests?: string
}

export const useBookings = () => {
  const { apiFetch } = useApi()

  const createBooking = (payload: CreateBookingPayload) =>
    apiFetch<ApiBooking>('/bookings', { method: 'POST', body: payload })

  const getMyBookings = () => apiFetch<ApiBooking[]>('/bookings/my')

  const cancelBooking = (id: number) =>
    apiFetch<ApiBooking>(`/bookings/${id}/cancel`, { method: 'PUT' })

  return { createBooking, getMyBookings, cancelBooking }
}