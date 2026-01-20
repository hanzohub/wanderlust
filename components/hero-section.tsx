import { SearchBar } from "@/components/search-bar"

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/tropical-beach-paradise.png" alt="Tropical paradise" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-background mb-4 text-balance">
          Discover Your Next Adventure
        </h1>
        <p className="text-lg md:text-xl text-background/90 mb-8 max-w-2xl mx-auto text-pretty">
          Explore breathtaking destinations, book unforgettable tours, and create memories that last a lifetime
        </p>
        <SearchBar />
      </div>
    </section>
  )
}
