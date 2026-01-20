'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MapPin, Star, Clock, DollarSign } from 'lucide-react'
import Link from 'next/link'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

interface TourGridProps {
  filters: {
    search: string
    destination: string
    priceRange: string
    duration: string
    rating: string
  }
}

export function TourGrid({ filters }: TourGridProps) {
  const [tours, setTours] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTours = async () => {
      const supabase = getSupabaseBrowserClient()
      const { data, error } = await supabase
        .from('tours')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error && data) {
        setTours(data)
      }
      setLoading(false)
    }

    fetchTours()
  }, [])

  const filteredTours = tours.filter((tour) => {
    // Search filter
    if (
      filters.search &&
      !tour.title.toLowerCase().includes(filters.search.toLowerCase()) &&
      !tour.destination.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false
    }

    // Destination filter
    if (filters.destination !== 'all' && !tour.destination.toLowerCase().includes(filters.destination.toLowerCase())) {
      return false
    }

    // Price filter
    if (filters.priceRange === 'budget' && tour.price_per_person >= 1000) return false
    if (filters.priceRange === 'moderate' && (tour.price_per_person < 1000 || tour.price_per_person > 2500)) return false
    if (filters.priceRange === 'luxury' && tour.price_per_person < 2500) return false

    // Duration filter
    if (filters.duration === 'short' && tour.duration_days > 5) return false
    if (filters.duration === 'medium' && (tour.duration_days < 6 || tour.duration_days > 10)) return false
    if (filters.duration === 'long' && tour.duration_days < 11) return false

    return true
  })

  if (loading) {
    return <div className="text-center py-12">Loading tours...</div>
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">
          Showing {filteredTours.length} {filteredTours.length === 1 ? 'tour' : 'tours'}
        </p>
      </div>

      {filteredTours.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-lg text-muted-foreground">No tours found matching your criteria.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters to see more results.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={tour.image_url || '/placeholder.svg'}
                  alt={tour.title}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                  {tour.category}
                </Badge>
              </div>
              <CardHeader className="pb-3">
                <h3 className="font-bold text-lg text-foreground text-balance">{tour.title}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{tour.destination}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{tour.duration_days} days</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <span className="text-2xl font-bold text-primary">${tour.price_per_person}</span>
                    <span className="text-sm text-muted-foreground">/person</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/tours/${tour.id}`} className="w-full">
                  <Button className="w-full">View Details</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
