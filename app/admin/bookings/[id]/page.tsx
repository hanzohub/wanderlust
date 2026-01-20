'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import AdminNav from '@/components/admin/admin-nav'

export default function BookingDetailPage() {
  const [user, setUser] = useState<any>(null)
  const [booking, setBooking] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const router = useRouter()
  const params = useParams()
  const bookingId = params.id

  useEffect(() => {
    const fetchBooking = async () => {
      const supabase = getSupabaseBrowserClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/admin/login')
        return
      }

      setUser(user)

      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          tours(title, destination, price_per_person, duration_days),
          profiles(full_name, email)
        `)
        .eq('id', bookingId)
        .single()

      if (error || !data) {
        setLoading(false)
        return
      }

      setBooking(data)
      setLoading(false)
    }

    fetchBooking()
  }, [bookingId, router])

  const handleStatusUpdate = async (status: string) => {
    setUpdating(true)
    const supabase = getSupabaseBrowserClient()

    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status, updated_at: new Date() })
        .eq('id', bookingId)

      if (error) throw error

      setBooking({ ...booking, status })
    } catch (error) {
      console.error('Error updating booking:', error)
      alert('Failed to update booking')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    )
  }

  if (!user || !booking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Booking not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNav user={user} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            onClick={() => router.back()}
          >
            ← Back
          </Button>
          <h1 className="text-3xl font-bold">Booking Details</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Tour Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Tour</p>
                <p className="font-semibold">{booking.tours?.title}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Destination</p>
                <p className="font-semibold">{booking.tours?.destination}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-semibold">{booking.tours?.duration_days} days</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Price per Person</p>
                <p className="font-semibold">${booking.tours?.price_per_person}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Customer Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-semibold">{booking.profiles?.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold">{booking.profiles?.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Number of Travelers</p>
                <p className="font-semibold">{booking.num_travelers}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Booking Date</p>
                <p className="font-semibold">
                  {new Date(booking.booking_date).toLocaleDateString()}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Booking Details</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Booking ID</p>
                <p className="font-semibold text-sm">{booking.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Price</p>
                <p className="font-semibold text-lg text-primary">${booking.total_price}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className={`font-semibold px-3 py-1 rounded-full w-fit text-sm ${
                  booking.status === 'confirmed'
                    ? 'bg-green-100 text-green-800'
                    : booking.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {booking.status}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Actions</h2>
            <div className="space-y-2">
              {booking.status !== 'confirmed' && (
                <Button
                  className="w-full"
                  onClick={() => handleStatusUpdate('confirmed')}
                  disabled={updating}
                >
                  {updating ? 'Updating...' : 'Confirm Booking'}
                </Button>
              )}
              {booking.status !== 'cancelled' && (
                <Button
                  className="w-full"
                  variant="destructive"
                  onClick={() => handleStatusUpdate('cancelled')}
                  disabled={updating}
                >
                  {updating ? 'Updating...' : 'Cancel Booking'}
                </Button>
              )}
            </div>
          </Card>
        </div>

        {booking.special_requests && (
          <Card className="p-6 mt-6">
            <h2 className="text-xl font-bold mb-4">Special Requests</h2>
            <p className="text-muted-foreground">{booking.special_requests}</p>
          </Card>
        )}
      </main>
    </div>
  )
}
