import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "Emily Davis",
    rating: 5,
    date: "2 weeks ago",
    text: "Absolutely incredible experience! Our guide was knowledgeable and friendly, and every activity was well-planned. Highly recommend!",
    avatar: "/professional-woman-smiling.png",
  },
  {
    name: "James Wilson",
    rating: 5,
    date: "1 month ago",
    text: "Best tour I've ever taken. The attention to detail and local insights made all the difference. Worth every penny!",
    avatar: "/smiling-asian-professional.png",
  },
  {
    name: "Sophie Martinez",
    rating: 4,
    date: "2 months ago",
    text: "Great tour overall! Only minor issue was the hotel location, but everything else exceeded expectations.",
    avatar: "/british-woman-smiling-professional.jpg",
  },
]

export function TourReviews({ tourId }: { tourId: string }) {
  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Customer Reviews</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {reviews.map((review, index) => (
          <div key={index} className="border-b border-border last:border-0 pb-6 last:pb-0">
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                <AvatarFallback>
                  {review.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
                <div className="flex gap-1 mb-2">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">{review.text}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
