'use client'

import React from "react"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import AdminNav from '@/components/admin/admin-nav'

export default function CreateTourPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    destination: '',
    category: 'beach',
    price_per_person: '',
    duration_days: '',
    max_participants: '',
    image_url: '',
    start_date: '',
    end_date: '',
    amenities: '',
  })

  const handleCreateTour = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const supabase = getSupabaseBrowserClient()
      const { data: userData } = await supabase.auth.getUser()

      if (!userData.user) {
        router.push('/admin/login')
        return
      }

      const amenitiesArray = formData.amenities
        .split(',')
        .map((a) => a.trim())
        .filter((a) => a)

      const { data, error } = await supabase
        .from('tours')
        .insert([
          {
            title: formData.title,
            description: formData.description,
            destination: formData.destination,
            category: formData.category,
            price_per_person: parseFloat(formData.price_per_person),
            duration_days: parseInt(formData.duration_days),
            max_participants: parseInt(formData.max_participants),
            image_url: formData.image_url,
            start_date: formData.start_date,
            end_date: formData.end_date,
            amenities: amenitiesArray,
            itinerary: [],
            created_by: userData.user.id,
          },
        ])
        .select()

      if (error) {
        setError(error.message)
        return
      }

      router.push('/admin/tours')
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNav user={user} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Create New Tour</h1>

        <Card className="p-8">
          <form onSubmit={handleCreateTour} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <Input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Tour title"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Destination</label>
                <Input
                  type="text"
                  value={formData.destination}
                  onChange={(e) =>
                    setFormData({ ...formData, destination: e.target.value })
                  }
                  placeholder="Destination"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Tour description"
                required
                disabled={loading}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground h-24 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  disabled={loading}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                >
                  <option value="beach">Beach</option>
                  <option value="mountain">Mountain</option>
                  <option value="cultural">Cultural</option>
                  <option value="adventure">Adventure</option>
                  <option value="city">City</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Price Per Person ($)
                </label>
                <Input
                  type="number"
                  value={formData.price_per_person}
                  onChange={(e) =>
                    setFormData({ ...formData, price_per_person: e.target.value })
                  }
                  placeholder="999"
                  required
                  disabled={loading}
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Duration (Days)
                </label>
                <Input
                  type="number"
                  value={formData.duration_days}
                  onChange={(e) =>
                    setFormData({ ...formData, duration_days: e.target.value })
                  }
                  placeholder="5"
                  required
                  disabled={loading}
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Max Participants</label>
                <Input
                  type="number"
                  value={formData.max_participants}
                  onChange={(e) =>
                    setFormData({ ...formData, max_participants: e.target.value })
                  }
                  placeholder="20"
                  required
                  disabled={loading}
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Image URL</label>
                <Input
                  type="text"
                  value={formData.image_url}
                  onChange={(e) =>
                    setFormData({ ...formData, image_url: e.target.value })
                  }
                  placeholder="/image.jpg"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Start Date</label>
                <Input
                  type="date"
                  value={formData.start_date}
                  onChange={(e) =>
                    setFormData({ ...formData, start_date: e.target.value })
                  }
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">End Date</label>
                <Input
                  type="date"
                  value={formData.end_date}
                  onChange={(e) =>
                    setFormData({ ...formData, end_date: e.target.value })
                  }
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Amenities (comma separated)
              </label>
              <textarea
                value={formData.amenities}
                onChange={(e) =>
                  setFormData({ ...formData, amenities: e.target.value })
                }
                placeholder="Beach Access, Spa, Restaurant"
                disabled={loading}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground h-20 resize-none"
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? 'Creating...' : 'Create Tour'}
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => router.back()}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}
