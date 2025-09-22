import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Globe, Palette, Users, Award, Heart, Truck } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background to-muted py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                    About
                    <span className="text-primary"> MapFrame Studio</span>
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                    We're passionate about bringing the beauty of cartographic art into your home. Every map tells a
                    story, and we're here to help you tell yours.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/shop">
                    <Button size="lg">
                      Shop Collection
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/showcase">
                    <Button variant="outline" size="lg" className="bg-transparent">
                      View Showcase
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/placeholder.svg?height=600&width=600"
                  alt="MapFrame Studio Workspace"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">Our Story</h2>
                <p className="text-xl text-muted-foreground text-pretty">
                  Founded on a love for travel, art, and the stories that maps can tell.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    MapFrame Studio was born from a simple idea: maps are more than just navigation tools—they're
                    windows to adventure, memories of journeys taken, and inspiration for dreams yet to be realized.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our founders, avid travelers and art enthusiasts, noticed that while people collected maps from
                    their travels, they often ended up tucked away in drawers rather than displayed as the beautiful art
                    pieces they truly are.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Today, we work with talented artists and cartographers from around the world to create unique,
                    high-quality map frames that celebrate the beauty of our planet while adding sophistication to any
                    space.
                  </p>
                </div>
                <div className="relative">
                  <img
                    src="/placeholder.svg?height=400&width=400"
                    alt="Our founders"
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">Our Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                The principles that guide everything we do at MapFrame Studio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Palette className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Artistic Excellence</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We collaborate with talented artists to create unique, high-quality designs that celebrate the art
                    of cartography.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Globe className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Global Perspective</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our collection spans the entire world, celebrating the diversity and beauty of every continent and
                    culture.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Premium Quality</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every frame is crafted with attention to detail using high-quality materials that ensure lasting
                    beauty.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Customer Focus</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your satisfaction is our priority. We're here to help you find the perfect map for your space and
                    story.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Passion Driven</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We're not just selling products—we're sharing our love for travel, art, and the stories that connect
                    us all.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Truck className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Reliable Service</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    From order to delivery, we ensure a smooth experience with free shipping and careful packaging.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">How We Create</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                From concept to your wall, every map frame follows our meticulous creation process.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold text-foreground">Research & Design</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our artists research geographical accuracy and cultural significance to create authentic, beautiful
                  designs.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold text-foreground">Quality Review</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Every design undergoes rigorous quality checks for accuracy, aesthetics, and print readiness.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold text-foreground">Premium Printing</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We use high-quality materials and printing techniques to ensure vibrant colors and lasting durability.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold text-foreground">Careful Packaging</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Each frame is carefully packaged to arrive in perfect condition, ready to transform your space.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Start Your Journey?</h2>
                <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
                  Discover our collection of artistic map frames and find the perfect piece to tell your story.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/shop">
                  <Button size="lg" variant="secondary">
                    Explore Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/showcase">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                  >
                    View Showcase
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
