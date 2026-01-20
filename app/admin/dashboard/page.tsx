'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import AdminNav from '@/components/admin/admin-nav'
import AdminStats from '@/components/admin/admin-stats'

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = getSupabaseBrowserClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/admin/login')
        return
      }

      // Check if user has admin role
      const { data: profile } = await supabase
        .from('profiles')
        .select('role, full_name')
        .eq('id', user.id)
        .single()

      if (!profile || (profile.role !== 'admin' && profile.role !== 'agent')) {
        router.push('/admin/login')
        return
      }

      setUser({ ...user, profile })
      setLoading(false)
    }

    checkAuth()
  }, [router])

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user.profile.full_name}</h1>
          <p className="text-muted-foreground">
            Manage tours, bookings, and customers from here
          </p>
        </div>

        <AdminStats />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/admin/tours">
                <Button className="w-full bg-transparent" variant="outline">
                  Manage Tours
                </Button>
              </Link>
              <Link href="/admin/bookings">
                <Button className="w-full bg-transparent" variant="outline">
                  View Bookings
                </Button>
              </Link>
              <Link href="/admin/tours/new">
                <Button className="w-full">Create New Tour</Button>
              </Link>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <p className="text-muted-foreground">
              Recent bookings and tour updates will appear here
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
