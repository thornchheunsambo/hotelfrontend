export type TransactionStatus = 'Paid' | 'Pending' | 'Refunded' | 'Cancelled'

export interface Transaction {
  id: string
  date: string
  room: string
  nights: number
  amount: number
  method: string
  status: TransactionStatus
}

export const transactions: Transaction[] = [
  { id: 'INV-20489', date: 'Jun 2, 2026', room: 'Deluxe City', nights: 3, amount: 304, method: 'Visa •••• 4242', status: 'Paid' },
  { id: 'INV-20455', date: 'May 18, 2026', room: 'Family Suite', nights: 2, amount: 282, method: 'Visa •••• 4242', status: 'Paid' },
  { id: 'INV-20431', date: 'Apr 30, 2026', room: 'Quiet Single', nights: 1, amount: 64, method: 'PayPal', status: 'Refunded' },
  { id: 'INV-20410', date: 'Apr 12, 2026', room: 'Skyline Deluxe', nights: 4, amount: 519, method: 'Visa •••• 4242', status: 'Paid' },
  { id: 'INV-20388', date: 'Mar 28, 2026', room: 'Premium Suite', nights: 2, amount: 319, method: 'Mastercard •••• 8810', status: 'Pending' },
  { id: 'INV-20362', date: 'Mar 9, 2026', room: 'Garden View', nights: 2, amount: 194, method: 'Visa •••• 4242', status: 'Paid' }
]
