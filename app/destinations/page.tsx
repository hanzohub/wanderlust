import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DestinationGrid } from "@/components/destination-grid"

export default function DestinationsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-12 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Popular Destinations</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore the world's most incredible destinations and find your next adventure
            </p>
          </div>
        </section>
        <section className="py-12">
          <div className="container mx-auto px-4">
            <DestinationGrid />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
