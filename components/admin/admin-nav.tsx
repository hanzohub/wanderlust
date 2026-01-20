'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export default function AdminNav({ user }: any) {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = getSupabaseBrowserClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/admin/dashboard" className="text-2xl font-bold">
          Travel Admin
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/admin/dashboard" className="hover:opacity-80">
            Dashboard
          </Link>
          <Link href="/admin/tours" className="hover:opacity-80">
            Tours
          </Link>
          <Link href="/admin/bookings" className="hover:opacity-80">
            Bookings
          </Link>
          <Link href="/" className="hover:opacity-80">
            View Site
          </Link>
          <Button
            onClick={handleLogout}
            variant="secondary"
            size="sm"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}
