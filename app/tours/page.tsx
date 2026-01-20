"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TourFilters } from "@/components/tour-filters"
import { TourGrid } from "@/components/tour-grid"
import { useState } from "react"

export default function ToursPage() {
  const [filters, setFilters] = useState({
    search: "",
    destination: "all",
    priceRange: "all",
    duration: "all",
    rating: "all",
  })

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-8 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-2">Explore Our Tours</h1>
            <p className="text-lg text-muted-foreground">Find your perfect adventure from our curated selection</p>
          </div>
        </section>
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <aside className="lg:col-span-1">
                <TourFilters filters={filters} setFilters={setFilters} />
              </aside>
              <div className="lg:col-span-3">
                <TourGrid filters={filters} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
