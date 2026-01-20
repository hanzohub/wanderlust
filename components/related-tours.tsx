import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, DollarSign } from "lucide-react"
import Link from "next/link"

const relatedTours = [
  {
    id: 5,
    title: "Tokyo to Kyoto Express",
    location: "Japan",
    duration: "6 Days",
    price: "$2,199",
    rating: 4.9,
    reviews: 178,
    image: "/mount-fuji-with-cherry-blossoms.jpg",
    badge: "Popular",
  },
  {
    id: 7,
    title: "Machu Picchu Trek",
    location: "Peru",
    duration: "5 Days",
    price: "$1,599",
    rating: 4.8,
    reviews: 267,
    image: "/machu-picchu-sunrise.jpg",
    badge: "Adventure",
  },
  {
    id: 8,
    title: "Greek Islands Cruise",
    location: "Greece",
    duration: "11 Days",
    price: "$2,899",
    rating: 4.7,
    reviews: 195,
    image: "/santorini-blue-dome-churches.jpg",
    badge: "Luxury",
  },
]

export function RelatedTours({ tourId }: { tourId: string }) {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-foreground mb-8">You Might Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img src={tour.image || "/placeholder.svg"} alt={tour.title} className="w-full h-48 object-cover" />
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">{tour.badge}</Badge>
              </div>
              <CardHeader className="pb-3">
                <h3 className="font-bold text-lg text-foreground text-balance">{tour.title}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{tour.location}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">{tour.rating}</span>
                    <span className="text-muted-foreground">({tour.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{tour.duration}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <span className="text-2xl font-bold text-primary">{tour.price}</span>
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
      </div>
    </section>
  )
}
