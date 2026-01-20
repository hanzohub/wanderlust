"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search, Users } from "lucide-react"
import { Card } from "@/components/ui/card"

export function SearchBar() {
  return (
    <Card className="w-full max-w-5xl mx-auto p-6 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-background">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          <Input placeholder="Where to?" className="border-0 p-0 focus-visible:ring-0 focus-visible:ring-offset-0" />
        </div>

        <div className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-background">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          <Input type="date" className="border-0 p-0 focus-visible:ring-0 focus-visible:ring-offset-0" />
        </div>

        <div className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-background">
          <Users className="h-5 w-5 text-muted-foreground" />
          <Input
            type="number"
            placeholder="Guests"
            min="1"
            className="border-0 p-0 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </div>

        <Button className="w-full h-full" size="lg">
          <Search className="h-5 w-5 mr-2" />
          Search Tours
        </Button>
      </div>
    </Card>
  )
}
