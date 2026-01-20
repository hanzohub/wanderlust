'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, DollarSign, Users, Tag } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

export function BookingCard({ tourId }: { tourId: string }) {
  const [guests, setGuests] = useState('1')
  const [date, setDate] = useState('')
  const [specialRequests, setSpecialRequests] = useState('')
  const [tour, setTour] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [discountCode, setDiscountCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [finalPrice, setFinalPrice] = useState(0)
  const { toast } = useToast()
  const router = useRouter()

  const basePrice = tour?.price_per_person || 0
  const totalPrice = Number.parseInt(guests) * basePrice

  useEffect(() => {
    const fetchTour = async () => {
      const supabase = getSupabaseBrowserClient()

      // Check if user is logged in
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      // Fetch tour
      const { data, error } = await supabase
        .from('tours')
        .select('*')
        .eq('id', tourId)
        .single()

      if (error || !data) {
        toast({
          title: 'Error',
          description: 'Could not load tour details',
          variant: 'destructive',
        })
        return
      }

      setTour(data)
      setLoading(false)
    }

    fetchTour()
  }, [tourId, toast])

  useEffect(() => {
    let calculatedDiscount = 0

    if (discountCode === "TRAVEL10") {
      calculatedDiscount = totalPrice * 0.1
    }

    setDiscount(calculatedDiscount)
    setFinalPrice(totalPrice - calculatedDiscount)
  }, [guests, tour, discountCode])

  const handleBooking = async () => {
    if (!user) {
      toast({
        title: 'Please Sign In',
        description: 'You need to sign in to make a booking',
        variant: 'destructive',
      })
      router.push('/auth/login')
      return
    }

    if (!date) {
      toast({
        title: 'Date Required',
        description: 'Please select a travel date to continue booking.',
        variant: 'destructive',
      })
      return
    }

    setBooking(true)
    const supabase = getSupabaseBrowserClient()

    try {
      const { data, error } = await supabase.from('bookings').insert([
        {
          tour_id: tourId,
          user_id: user.id,
          num_travelers: Number.parseInt(guests),
          total_price: finalPrice,
          special_requests: specialRequests,
          discount_code: discountCode,
          status: 'pending',
          booking_date: new Date(),
        },
      ]).select()

      if (error) throw error

      toast({
        title: 'Booking Submitted!',
        description: 'Your booking has been created. Our team will contact you shortly to confirm.',
      })

      // Reset form
      setDate('')
      setGuests('1')
      setSpecialRequests('')
      setDiscountCode('')
    } catch (error: any) {
      toast({
        title: 'Booking Failed',
        description: error.message,
        variant: 'destructive',
      })
    } finally {
      setBooking(false)
    }
  }

  if (loading) {
    return <Card className="sticky top-24 p-4">Loading...</Card>
  }

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Book This Tour</span>
          <div className="flex items-center gap-1 text-primary">
            <DollarSign className="h-6 w-6" />
            <span className="text-2xl font-bold">${basePrice}</span>
            <span className="text-sm font-normal text-muted-foreground">/person</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="date" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Travel Date
          </Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={booking}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="guests" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Number of Travelers
          </Label>
          <Select value={guests} onValueChange={setGuests} disabled={booking}>
            <SelectTrigger id="guests">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? 'Traveler' : 'Travelers'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="requests" className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Special Requests (Optional)
          </Label>
          <textarea
            id="requests"
            placeholder="Any special requests or preferences?"
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            disabled={booking}
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground h-20 resize-none"
          />
        </div>

        <div className="border-t border-border pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Base price × {guests}</span>
            <span className="text-foreground">${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold">
            <span className="text-foreground">Total</span>
            <span className="text-primary">${finalPrice.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          className="w-full"
          size="lg"
          onClick={handleBooking}
          disabled={booking || !tour}
        >
          {booking ? 'Processing...' : 'Book Now'}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          Free cancellation up to 48 hours before departure
        </p>
      </CardFooter>
    </Card>
  )
}
