'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import AdminNav from '@/components/admin/admin-nav'
import BookingTable from '@/components/admin/booking-table'

export default function AdminBookingsPage() {
  const [user, setUser] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuthAndFetchBookings = async () => {
      const supabase = getSupabaseBrowserClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/admin/login')
        return
      }

      // Check role
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (!profile || (profile.role !== 'admin' && profile.role !== 'agent')) {
        router.push('/admin/login')
        return
      }

      setUser(user)

      // Fetch bookings with related data
      const { data } = await supabase
        .from('bookings')
        .select(`
          *,
          tours(title, destination, price_per_person),
          profiles(full_name, email)
        `)
        .order('booking_date', { ascending: false })

      setBookings(data || [])
      setLoading(false)
    }

    checkAuthAndFetchBookings()
  }, [router])

  const handleRefresh = () => {
    setLoading(true)
    const checkAuthAndFetchBookings = async () => {
      const supabase = getSupabaseBrowserClient()
      const { data } = await supabase
        .from('bookings')
        .select(`
          *,
          tours(title, destination, price_per_person),
          profiles(full_name, email)
        `)
        .order('booking_date', { ascending: false })

      setBookings(data || [])
      setLoading(false)
    }
    checkAuthAndFetchBookings()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNav user={user} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Manage Bookings</h1>
          <Button onClick={handleRefresh} variant="outline">
            Refresh
          </Button>
        </div>

        <Card className="p-6">
          {bookings.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No bookings found.
            </p>
          ) : (
            <BookingTable bookings={bookings} onRefresh={handleRefresh} />
          )}
        </Card>
      </main>
    </div>
  )
}
