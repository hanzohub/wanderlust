import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, MapPin } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function TourDetailContent({ tourId }: { tourId: string }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
          <TabsTrigger value="included">Included</TabsTrigger>
          <TabsTrigger value="map">Map</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About This Tour</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Experience the ultimate tropical getaway in the stunning paradise of Bali. This carefully curated 7-day
                tour takes you through pristine beaches, ancient temples, lush rice terraces, and vibrant cultural
                experiences that will leave you with memories to last a lifetime.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our expert local guides will show you both the famous landmarks and hidden gems that most tourists never
                see. From sunrise at Mount Batur to sunset beach dinners, every moment is designed to immerse you in the
                magic of Bali.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Visit ancient temples including Tanah Lot and Uluwatu",
                  "Sunrise trek to Mount Batur volcano",
                  "Traditional Balinese cooking class",
                  "Rice terrace walk in Tegallalang",
                  "Snorkeling at Blue Lagoon Beach",
                  "Traditional dance performance",
                  "Spa and wellness treatments",
                  "Local market tours and shopping",
                ].map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="itinerary" className="space-y-4">
          {[
            { day: 1, title: "Arrival & Beach Welcome", description: "Airport pickup, hotel check-in, welcome dinner" },
            { day: 2, title: "Temple Tour", description: "Visit Tanah Lot and Uluwatu temples, sunset viewing" },
            {
              day: 3,
              title: "Mount Batur Sunrise",
              description: "Early morning volcano trek, hot springs relaxation",
            },
            { day: 4, title: "Rice Terraces & Culture", description: "Tegallalang rice terraces, cooking class" },
            { day: 5, title: "Beach & Water Activities", description: "Snorkeling, beach time, water sports" },
            { day: 6, title: "Wellness & Relaxation", description: "Spa treatments, yoga session, free time" },
            { day: 7, title: "Departure", description: "Last-minute shopping, airport transfer" },
          ].map((day) => (
            <Card key={day.day}>
              <CardHeader>
                <CardTitle className="text-lg">
                  Day {day.day}: {day.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{day.description}</p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="included">
          <Card>
            <CardHeader>
              <CardTitle>What's Included</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  "6 nights accommodation in 4-star hotels",
                  "All breakfasts and 4 dinners",
                  "Airport transfers and transportation",
                  "Professional English-speaking guide",
                  "All entrance fees and activities",
                  "Travel insurance coverage",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>What's Not Included</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  "International flights",
                  "Visa fees (if applicable)",
                  "Personal expenses and souvenirs",
                  "Lunches and some dinners",
                  "Optional activities and upgrades",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="h-5 w-5 flex items-center justify-center text-muted-foreground mt-0.5 flex-shrink-0">
                      ×
                    </span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="map">
          <Card>
            <CardHeader>
              <CardTitle>Tour Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Interactive map view</p>
                  <p className="text-sm text-muted-foreground">Bali, Indonesia</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Meeting Point:</strong> Ngurah Rai International Airport (DPS)
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Tour Area:</strong> Seminyak, Ubud, Kuta, Uluwatu
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
