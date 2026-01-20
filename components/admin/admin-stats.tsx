'use client'

import { useEffect, useState } from 'react'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/card'

export default function AdminStats() {
  const [stats, setStats] = useState({
    totalTours: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = getSupabaseBrowserClient()

      try {
        // Get total tours
        const { count: toursCount } = await supabase
          .from('tours')
          .select('*', { count: 'exact', head: true })

        // Get total bookings
        const { count: bookingsCount } = await supabase
          .from('bookings')
          .select('*', { count: 'exact', head: true })

        // Get pending bookings
        const { count: pendingCount } = await supabase
          .from('bookings')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'pending')

        // Get confirmed bookings
        const { count: confirmedCount } = await supabase
          .from('bookings')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'confirmed')

        setStats({
          totalTours: toursCount || 0,
          totalBookings: bookingsCount || 0,
          pendingBookings: pendingCount || 0,
          confirmedBookings: confirmedCount || 0,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statItems = [
    { label: 'Total Tours', value: stats.totalTours, color: 'bg-blue-50' },
    { label: 'Total Bookings', value: stats.totalBookings, color: 'bg-green-50' },
    { label: 'Pending Bookings', value: stats.pendingBookings, color: 'bg-yellow-50' },
    { label: 'Confirmed Bookings', value: stats.confirmedBookings, color: 'bg-emerald-50' },
  ]

  if (loading) {
    return <div>Loading stats...</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {statItems.map((item) => (
        <Card key={item.label} className={`p-6 ${item.color}`}>
          <p className="text-muted-foreground text-sm">{item.label}</p>
          <p className="text-3xl font-bold mt-2">{item.value}</p>
        </Card>
      ))}
    </div>
  )
}
