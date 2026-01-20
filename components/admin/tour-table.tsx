'use client'

import { useState } from 'react'
import Link from 'next/link'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export default function TourTable({ tours, onRefresh }: any) {
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this tour?')) return

    setDeleting(id)
    const supabase = getSupabaseBrowserClient()

    try {
      const { error } = await supabase.from('tours').delete().eq('id', id)

      if (error) throw error

      onRefresh()
    } catch (error) {
      console.error('Error deleting tour:', error)
      alert('Failed to delete tour')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b bg-muted">
          <tr>
            <th className="text-left px-4 py-2">Title</th>
            <th className="text-left px-4 py-2">Destination</th>
            <th className="text-left px-4 py-2">Price</th>
            <th className="text-left px-4 py-2">Duration</th>
            <th className="text-left px-4 py-2">Capacity</th>
            <th className="text-left px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tours.map((tour: any) => (
            <tr key={tour.id} className="border-b hover:bg-muted/50">
              <td className="px-4 py-3">{tour.title}</td>
              <td className="px-4 py-3">{tour.destination}</td>
              <td className="px-4 py-3">${tour.price_per_person}</td>
              <td className="px-4 py-3">{tour.duration_days} days</td>
              <td className="px-4 py-3">{tour.max_participants}</td>
              <td className="px-4 py-3 space-x-2">
                <Link href={`/admin/tours/${tour.id}/edit`}>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                </Link>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(tour.id)}
                  disabled={deleting === tour.id}
                >
                  {deleting === tour.id ? 'Deleting...' : 'Delete'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
