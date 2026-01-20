import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User } from "lucide-react"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "10 Essential Travel Tips for First-Time International Travelers",
    excerpt:
      "Planning your first international trip? These essential tips will help you navigate airports, customs, and foreign destinations with confidence.",
    category: "Travel Tips",
    author: "Sarah Johnson",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    image: "/travel-planning-passport-map.jpg",
  },
  {
    id: 2,
    title: "Exploring Bali: A Complete Guide to Indonesia's Island Paradise",
    excerpt:
      "From pristine beaches to ancient temples, discover everything you need to know about visiting Bali, including the best time to go and must-see attractions.",
    category: "Destination Guides",
    author: "Michael Chen",
    date: "Dec 12, 2024",
    readTime: "8 min read",
    image: "/beautiful-bali-beach-resort.jpg",
  },
  {
    id: 3,
    title: "The Ultimate European Food Tour: 7 Cities, 7 Cuisines",
    excerpt:
      "Join us on a culinary journey through Europe's most delicious destinations, from pasta in Rome to tapas in Barcelona.",
    category: "Food & Cuisine",
    author: "Emma Williams",
    date: "Dec 10, 2024",
    readTime: "6 min read",
    image: "/european-food-spread.jpg",
  },
  {
    id: 4,
    title: "Budget Travel: How to See the World Without Breaking the Bank",
    excerpt:
      "Discover proven strategies for traveling on a budget, including accommodation hacks, transportation tips, and ways to save on food and activities.",
    category: "Budget Travel",
    author: "James Wilson",
    date: "Dec 8, 2024",
    readTime: "7 min read",
    image: "/backpacker-budget-travel.jpg",
  },
  {
    id: 5,
    title: "African Safari Adventure: Wildlife Photography Tips",
    excerpt:
      "Learn how to capture stunning wildlife photos on your African safari with these expert photography tips and camera settings.",
    category: "Adventure Travel",
    author: "Sophie Martinez",
    date: "Dec 5, 2024",
    readTime: "5 min read",
    image: "/african-safari-with-elephants.jpg",
  },
  {
    id: 6,
    title: "Cultural Immersion: Living Like a Local in Japan",
    excerpt:
      "Experience authentic Japanese culture beyond the tourist attractions. Tips for homestays, local festivals, and traditional customs.",
    category: "Cultural Experiences",
    author: "David Kim",
    date: "Dec 3, 2024",
    readTime: "6 min read",
    image: "/mount-fuji-with-cherry-blossoms.jpg",
  },
]

export function BlogGrid() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogPosts.map((post) => (
          <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
            <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
            <CardHeader className="pb-3">
              <Badge className="w-fit mb-2 bg-primary/10 text-primary hover:bg-primary/20">{post.category}</Badge>
              <h3 className="font-bold text-lg text-foreground text-balance leading-relaxed">{post.title}</h3>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground text-sm leading-relaxed">{post.excerpt}</p>
            </CardContent>
            <CardFooter className="flex-col gap-3">
              <div className="flex items-center justify-between w-full text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
              <Link href={`/blog/${post.id}`} className="w-full">
                <Button variant="outline" className="w-full bg-transparent">
                  Read More
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
