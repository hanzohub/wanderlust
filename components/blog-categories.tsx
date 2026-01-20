import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const categories = [
  { name: "Travel Tips", count: 24 },
  { name: "Destination Guides", count: 18 },
  { name: "Cultural Experiences", count: 15 },
  { name: "Adventure Travel", count: 12 },
  { name: "Food & Cuisine", count: 10 },
  { name: "Budget Travel", count: 8 },
]

export function BlogCategories() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Categories</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {categories.map((category, index) => (
            <li key={index}>
              <button className="w-full flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary transition-colors text-left">
                <span className="text-sm text-foreground">{category.name}</span>
                <Badge variant="secondary">{category.count}</Badge>
              </button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
