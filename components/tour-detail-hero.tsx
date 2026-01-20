import { MapPin, Star, Clock, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const tourData: Record<string, any> = {
  "1": {
    title: "Tropical Paradise Escape",
    location: "Bali, Indonesia",
    rating: 4.9,
    reviews: 256,
    duration: "7 Days",
    maxGuests: 12,
    image: "/beautiful-bali-beach-resort.jpg",
    badge: "Popular",
  },
  "2": {
    title: "European Heritage Tour",
    location: "Paris, Rome & Barcelona",
    rating: 4.8,
    reviews: 189,
    duration: "12 Days",
    maxGuests: 20,
    image: "/eiffel-tower-paris-cityscape.jpg",
    badge: "Best Seller",
  },
}

export function TourDetailHero({ tourId }: { tourId: string }) {
  const tour = tourData[tourId] || tourData["1"]

  return (
    <section className="relative h-[400px] overflow-hidden">
      <img src={tour.image || "/placeholder.svg"} alt={tour.title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="absolute inset-0 flex items-end">
        <div className="container mx-auto px-4 pb-8">
          <Badge className="mb-4 bg-accent text-accent-foreground">{tour.badge}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-background mb-4 text-balance">{tour.title}</h1>
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-background">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span className="font-medium">{tour.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-accent text-accent" />
              <span className="font-medium">
                {tour.rating} ({tour.reviews} reviews)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span className="font-medium">{tour.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="font-medium">Max {tour.maxGuests} guests</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
