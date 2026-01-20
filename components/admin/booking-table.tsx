'use client'

import { useState } from 'react'
import Link from 'next/link'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export default function BookingTable({ bookings, onRefresh }: any) {
  const [updating, setUpdating] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleStatusUpdate = async (id: string, status: string) => {
    setUpdating(id)
    const supabase = getSupabaseBrowserClient()

    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status, updated_at: new Date() })
        .eq('id', id)

      if (error) throw error

      onRefresh()
    } catch (error) {
      console.error('Error updating booking:', error)
      alert('Failed to update booking')
    } finally {
      setUpdating(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) return

    setDeleting(id)
    const supabase = getSupabaseBrowserClient()

    try {
      const { error } = await supabase.from('bookings').delete().eq('id', id)

      if (error) throw error

      onRefresh()
    } catch (error) {
      console.error('Error deleting booking:', error)
      alert('Failed to delete booking')
    } finally {
      setDeleting(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b bg-muted">
          <tr>
            <th className="text-left px-4 py-2">Tour</th>
            <th className="text-left px-4 py-2">Customer</th>
            <th className="text-left px-4 py-2">Travelers</th>
            <th className="text-left px-4 py-2">Total Price</th>
            <th className="text-left px-4 py-2">Status</th>
            <th className="text-left px-4 py-2">Date</th>
            <th className="text-left px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking: any) => (
            <tr key={booking.id} className="border-b hover:bg-muted/50">
              <td className="px-4 py-3">{booking.tours?.title}</td>
              <td className="px-4 py-3">
                <div className="text-sm">
                  <div className="font-medium">{booking.profiles?.full_name}</div>
                  <div className="text-muted-foreground">{booking.profiles?.email}</div>
                </div>
              </td>
              <td className="px-4 py-3">{booking.num_travelers}</td>
              <td className="px-4 py-3">${booking.total_price}</td>
              <td className="px-4 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    booking.status
                  )}`}
                >
                  {booking.status}
                </span>
              </td>
              <td className="px-4 py-3">
                {new Date(booking.booking_date).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 space-x-2">
                <Link href={`/admin/bookings/${booking.id}`}>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </Link>
                {booking.status !== 'confirmed' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                    disabled={updating === booking.id}
                  >
                    {updating === booking.id ? 'Updating...' : 'Confirm'}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(booking.id)}
                  disabled={deleting === booking.id}
                >
                  {deleting === booking.id ? 'Deleting...' : 'Delete'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
