'use server'

import { createClient } from '@/lib/supabase/server'

export async function getTours(filters?: {
  destination?: string
  category?: string
  maxPrice?: number
}) {
  const supabase = await createClient()

  let query = supabase.from('tours').select('*')

  if (filters?.destination) {
    query = query.ilike('destination', `%${filters.destination}%`)
  }

  if (filters?.category) {
    query = query.eq('category', filters.category)
  }

  if (filters?.maxPrice) {
    query = query.lte('price_per_person', filters.maxPrice)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching tours:', error)
    return []
  }

  return data || []
}

export async function getTourById(id: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('tours')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching tour:', error)
    return null
  }

  return data
}

export async function createTour(tourData: {
  title: string
  description: string
  destination: string
  category: string
  price_per_person: number
  duration_days: number
  max_participants: number
  image_url: string
  start_date: string
  end_date: string
  amenities: string[]
  itinerary: Array<{ day: number; activity: string }>
}) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { data, error } = await supabase.from('tours').insert([
    {
      ...tourData,
      amenities: tourData.amenities,
      itinerary: tourData.itinerary,
      created_by: userData.user.id,
    },
  ]).select()

  if (error) {
    console.error('Error creating tour:', error)
    throw error
  }

  return data[0]
}

export async function updateTour(
  id: string,
  tourData: Partial<{
    title: string
    description: string
    destination: string
    category: string
    price_per_person: number
    duration_days: number
    max_participants: number
    image_url: string
    start_date: string
    end_date: string
    amenities: string[]
    itinerary: Array<{ day: number; activity: string }>
  }>
) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('tours')
    .update(tourData)
    .eq('id', id)
    .select()

  if (error) {
    console.error('Error updating tour:', error)
    throw error
  }

  return data[0]
}

export async function deleteTour(id: string) {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error('Unauthorized')

  const { error } = await supabase.from('tours').delete().eq('id', id)

  if (error) {
    console.error('Error deleting tour:', error)
    throw error
  }

  return true
}

export async function searchTours(query: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('tours')
    .select('*')
    .or(`title.ilike.%${query}%,description.ilike.%${query}%,destination.ilike.%${query}%`)

  if (error) {
    console.error('Error searching tours:', error)
    return []
  }

  return data || []
}
