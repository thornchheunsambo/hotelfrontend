export type BookingStatus = 'Paid' | 'Pending' | 'Refunded' | 'Cancelled'

export interface Booking {
  id: string
  guest: string
  room: string
  checkIn: string
  nights: number
  amount: number
  status: BookingStatus
}

export const bookings: Booking[] = [
  { id: 'BK-20489', guest: 'Sophea Chan', room: 'Deluxe City', checkIn: 'Jun 2, 2026', nights: 3, amount: 304, status: 'Paid' },
  { id: 'BK-20488', guest: 'Daniel Reyes', room: 'Family Suite', checkIn: 'Jun 1, 2026', nights: 2, amount: 282, status: 'Paid' },
  { id: 'BK-20486', guest: 'Mara Lin', room: 'Premium Suite', checkIn: 'May 31, 2026', nights: 2, amount: 319, status: 'Pending' },
  { id: 'BK-20483', guest: 'Tobias Frank', room: 'Skyline Deluxe', checkIn: 'May 30, 2026', nights: 4, amount: 519, status: 'Paid' },
  { id: 'BK-20479', guest: 'Aisha Noor', room: 'Quiet Single', checkIn: 'May 29, 2026', nights: 1, amount: 64, status: 'Refunded' },
  { id: 'BK-20475', guest: 'Liam Walsh', room: 'Garden View', checkIn: 'May 27, 2026', nights: 2, amount: 194, status: 'Paid' },
  { id: 'BK-20470', guest: 'Nary Sok', room: 'Executive Stay', checkIn: 'May 25, 2026', nights: 3, amount: 363, status: 'Pending' },
  { id: 'BK-20466', guest: 'Elena Popov', room: 'Sweet Couple', checkIn: 'May 22, 2026', nights: 2, amount: 165, status: 'Cancelled' },
  { id: 'BK-20461', guest: 'Marcus Bell', room: 'Business Single', checkIn: 'May 20, 2026', nights: 1, amount: 70, status: 'Paid' },
  { id: 'BK-20457', guest: 'Yuki Tanaka', room: 'Weekend Couple', checkIn: 'May 18, 2026', nights: 2, amount: 176, status: 'Paid' }
]
