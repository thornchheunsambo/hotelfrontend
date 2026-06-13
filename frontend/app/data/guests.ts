export type GuestStatus = 'VIP' | 'Active' | 'New'

export interface Guest {
  id: string
  name: string
  email: string
  phone: string
  country: string
  bookings: number
  totalSpent: number
  lastStay: string
  status: GuestStatus
}

export const guests: Guest[] = [
  { id: 'G-1042', name: 'Sophea Chan', email: 'sophea.chan@email.com', phone: '097 382 728', country: 'Cambodia', bookings: 12, totalSpent: 3120, lastStay: 'Jun 2, 2026', status: 'VIP' },
  { id: 'G-1039', name: 'Daniel Reyes', email: 'daniel.reyes@email.com', phone: '+63 917 555 020', country: 'Philippines', bookings: 7, totalSpent: 1980, lastStay: 'Jun 1, 2026', status: 'Active' },
  { id: 'G-1036', name: 'Mara Lin', email: 'mara.lin@email.com', phone: '+65 8123 4456', country: 'Singapore', bookings: 9, totalSpent: 2460, lastStay: 'May 31, 2026', status: 'VIP' },
  { id: 'G-1031', name: 'Tobias Frank', email: 'tobias.frank@email.com', phone: '+49 151 23456', country: 'Germany', bookings: 4, totalSpent: 1290, lastStay: 'May 30, 2026', status: 'Active' },
  { id: 'G-1028', name: 'Aisha Noor', email: 'aisha.noor@email.com', phone: '+971 50 778 9001', country: 'UAE', bookings: 2, totalSpent: 410, lastStay: 'May 29, 2026', status: 'New' },
  { id: 'G-1024', name: 'Liam Walsh', email: 'liam.walsh@email.com', phone: '+353 86 220 1188', country: 'Ireland', bookings: 5, totalSpent: 1340, lastStay: 'May 27, 2026', status: 'Active' },
  { id: 'G-1019', name: 'Nary Sok', email: 'nary.sok@email.com', phone: '098 221 4567', country: 'Cambodia', bookings: 3, totalSpent: 720, lastStay: 'May 25, 2026', status: 'New' },
  { id: 'G-1014', name: 'Elena Popov', email: 'elena.popov@email.com', phone: '+7 921 555 33 22', country: 'Russia', bookings: 6, totalSpent: 1610, lastStay: 'May 22, 2026', status: 'Active' },
  { id: 'G-1009', name: 'Marcus Bell', email: 'marcus.bell@email.com', phone: '+44 7700 900123', country: 'United Kingdom', bookings: 11, totalSpent: 2890, lastStay: 'May 20, 2026', status: 'VIP' },
  { id: 'G-1003', name: 'Yuki Tanaka', email: 'yuki.tanaka@email.com', phone: '+81 90 1234 5678', country: 'Japan', bookings: 1, totalSpent: 176, lastStay: 'May 18, 2026', status: 'New' }
]
