'use server'

import { createClient } from '@/lib/supabase/server'

export async function createBooking(bookingData: {
  tour_id: string
  num_travelers: number
  total_price: number
  special_requests?: string
}) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('bookings')
    .insert([
      {
        ...bookingData,
        user_id: userData.user.id,
        status: 'pending',
        booking_date: new Date(),
      },
    ])
    .select()

  if (error) {
    console.error('Error creating booking:', error)
    throw error
  }

  return data[0]
}

export async function getBookings(userId?: string) {
  const supabase = await createClient()

  let query = supabase
    .from('bookings')
    .select('*, tours(*), profiles(*)')
    .order('booking_date', { ascending: false })

  if (userId) {
    query = query.eq('user_id', userId)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching bookings:', error)
    return []
  }

  return data || []
}

export async function getBookingById(id: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('bookings')
    .select('*, tours(*), profiles(*)')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching booking:', error)
    return null
  }

  return data
}

export async function updateBooking(
  id: string,
  bookingData: Partial<{
    status: string
    num_travelers: number
    total_price: number
    special_requests: string
  }>
) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('bookings')
    .update({
      ...bookingData,
      updated_at: new Date(),
    })
    .eq('id', id)
    .select()

  if (error) {
    console.error('Error updating booking:', error)
    throw error
  }

  return data[0]
}

export async function deleteBooking(id: string) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { error } = await supabase.from('bookings').delete().eq('id', id)

  if (error) {
    console.error('Error deleting booking:', error)
    throw error
  }

  return true
}

export async function confirmBooking(id: string) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('bookings')
    .update({
      status: 'confirmed',
      updated_at: new Date(),
    })
    .eq('id', id)
    .select()

  if (error) {
    console.error('Error confirming booking:', error)
    throw error
  }

  return data[0]
}

export async function cancelBooking(id: string) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('bookings')
    .update({
      status: 'cancelled',
      updated_at: new Date(),
    })
    .eq('id', id)
    .select()

  if (error) {
    console.error('Error cancelling booking:', error)
    throw error
  }

  return data[0]
}
