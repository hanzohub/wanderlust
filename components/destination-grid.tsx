import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const destinations = [
  {
    name: "Bali, Indonesia",
    tours: 12,
    image: "/beautiful-bali-beach-resort.jpg",
    description: "Tropical paradise with temples and beaches",
  },
  {
    name: "Paris, France",
    tours: 8,
    image: "/eiffel-tower-paris-cityscape.jpg",
    description: "The city of lights and romance",
  },
  {
    name: "Tokyo, Japan",
    tours: 10,
    image: "/mount-fuji-with-cherry-blossoms.jpg",
    description: "Modern metropolis meets ancient tradition",
  },
  {
    name: "Serengeti, Tanzania",
    tours: 6,
    image: "/african-safari-with-elephants.jpg",
    description: "Wildlife safari adventures",
  },
  {
    name: "Santorini, Greece",
    tours: 7,
    image: "/santorini-blue-dome-churches.jpg",
    description: "Stunning sunsets and white-washed villages",
  },
  {
    name: "Machu Picchu, Peru",
    tours: 5,
    image: "/machu-picchu-sunrise.jpg",
    description: "Ancient Incan ruins and mountain trails",
  },
]

export function DestinationGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {destinations.map((destination, index) => (
        <Link key={index} href="/tours">
          <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="relative h-64 overflow-hidden">
              <img
                src={destination.image || "/placeholder.svg"}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/30 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-2xl font-bold text-background mb-2">{destination.name}</h3>
                <p className="text-background/90 mb-4">{destination.description}</p>
                <Badge className="bg-accent text-accent-foreground">{destination.tours} Tours Available</Badge>
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  )
}
