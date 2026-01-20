import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TourDetailHero } from "@/components/tour-detail-hero"
import { TourDetailContent } from "@/components/tour-detail-content"
import { BookingCard } from "@/components/booking-card"
import { TourReviews } from "@/components/tour-reviews"
import { RelatedTours } from "@/components/related-tours"

export default function TourDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <TourDetailHero tourId={params.id} />
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <TourDetailContent tourId={params.id} />
                <TourReviews tourId={params.id} />
              </div>
              <div className="lg:col-span-1">
                <BookingCard tourId={params.id} />
              </div>
            </div>
          </div>
        </section>
        <RelatedTours tourId={params.id} />
      </main>
      <Footer />
    </div>
  )
}
