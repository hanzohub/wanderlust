'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import AdminNav from '@/components/admin/admin-nav'
import TourTable from '@/components/admin/tour-table'

export default function AdminToursPage() {
  const [user, setUser] = useState<any>(null)
  const [tours, setTours] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuthAndFetchTours = async () => {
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

      // Fetch tours
      const { data } = await supabase
        .from('tours')
        .select('*')
        .order('created_at', { ascending: false })

      setTours(data || [])
      setLoading(false)
    }

    checkAuthAndFetchTours()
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
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Manage Tours</h1>
          <Link href="/admin/tours/new">
            <Button>+ Create New Tour</Button>
          </Link>
        </div>

        <Card className="p-6">
          {tours.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No tours found. Create one to get started.
            </p>
          ) : (
            <TourTable tours={tours} onRefresh={() => window.location.reload()} />
          )}
        </Card>
      </main>
    </div>
  )
}
