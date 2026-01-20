import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Shield, Headphones, DollarSign, Users, Globe } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Expert Guides",
    description: "Professional tour guides with years of experience and local knowledge",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your safety is our priority with comprehensive travel insurance included",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer service via phone, email, and live chat",
  },
  {
    icon: DollarSign,
    title: "Best Prices",
    description: "Competitive rates with special discounts and flexible payment options",
  },
  {
    icon: Users,
    title: "Group Discounts",
    description: "Special offers for families and groups booking together",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Access to destinations worldwide with local partnerships",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide exceptional service and unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
