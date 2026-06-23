export interface ApiRoom {
  id: number
  roomNumber: string
  name: string
  roomType: 'STANDARD' | 'COUPLE' | 'DELUXE' | 'SUITE' | 'PENTHOUSE'
  price: number
  description: string
  capacity: number
  status: 'AVAILABLE' | 'BOOKED' | 'MAINTENANCE'
  imageUrl: string | null
  createdAt: string
}

export const useRooms = () => {
  const { apiFetch } = useApi()

  const getAllRooms = () => apiFetch<ApiRoom[]>('/rooms')
  const getAvailableRooms = () => apiFetch<ApiRoom[]>('/rooms/available')
  const searchRooms = (checkIn: string, checkOut: string, guests: number) =>
    apiFetch<ApiRoom[]>(`/rooms/search?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`)
  const getRoomById = (id: number) => apiFetch<ApiRoom>(`/rooms/${id}`)

  return { getAllRooms, getAvailableRooms, searchRooms, getRoomById }
}