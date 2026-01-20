import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, DollarSign } from "lucide-react"
import Link from "next/link"

const tours = [
  {
    id: 1,
    title: "Tropical Paradise Escape",
    location: "Bali, Indonesia",
    duration: "7 Days",
    price: "$1,299",
    rating: 4.9,
    reviews: 256,
    image: "/beautiful-bali-beach-resort.jpg",
    badge: "Popular",
  },
  {
    id: 2,
    title: "European Heritage Tour",
    location: "Paris, Rome & Barcelona",
    duration: "12 Days",
    price: "$2,499",
    rating: 4.8,
    reviews: 189,
    image: "/eiffel-tower-paris-cityscape.jpg",
    badge: "Best Seller",
  },
  {
    id: 3,
    title: "Safari Adventure",
    location: "Serengeti, Tanzania",
    duration: "10 Days",
    price: "$3,299",
    rating: 5.0,
    reviews: 142,
    image: "/african-safari-with-elephants.jpg",
    badge: "New",
  },
  {
    id: 4,
    title: "Ancient Wonders Journey",
    location: "Egypt",
    duration: "8 Days",
    price: "$1,899",
    rating: 4.7,
    reviews: 203,
    image: "/egyptian-pyramids-at-sunset.jpg",
    badge: "Special Offer",
  },
]

export function FeaturedTours() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Tours</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked destinations and experiences for the adventure seeker in you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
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

        <div className="text-center mt-8">
          <Link href="/tours">
            <Button variant="outline" size="lg">
              View All Tours
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
