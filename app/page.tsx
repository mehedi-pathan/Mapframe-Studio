import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Globe, Palette, Shield, Star, Award, Users } from "lucide-react"
import { getFeaturedProducts } from "@/lib/products"

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background with improved overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/luxury-map-frames-gallery-with-vintage-and-modern-.jpg"
              alt="MapFrame Studio Gallery"
              className="w-full h-full object-cover"
            />
            {/* Enhanced gradient overlay for better text contrast */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/60"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          </div>

          {/* Subtle animated background elements */}
          <div className="absolute inset-0 z-5">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
            <div
              className="absolute top-3/4 right-1/3 w-1 h-1 bg-accent/40 rounded-full animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-primary/20 rounded-full animate-pulse"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>

          {/* Hero Content with improved layout */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              {/* Main heading with better typography */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/90 text-sm font-medium mb-6">
                  <Star className="h-4 w-4 text-accent fill-current" />
                  Premium Quality • Worldwide Shipping
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  Transform Your
                  <span className="block mt-2 text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-clip-text animate-gradient-x">
                    Memories into Art
                  </span>
                </h1>

                <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed font-light">
                  Discover our curated collection of premium map frames featuring worldwide designs, crafted with luxury
                  materials and meticulous attention to detail.
                </p>
              </div>

              {/* CTA buttons with improved spacing */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/shop">
                  <Button
                    size="lg"
                    className="text-lg px-8 py-4 bg-primary hover:bg-primary/90 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 min-w-[200px]"
                  >
                    Shop Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/showcase">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-4 bg-white/5 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105 min-w-[200px]"
                  >
                    View Showcase
                  </Button>
                </Link>
              </div>

              {/* Trust indicators with better visual hierarchy */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 max-w-2xl mx-auto">
                <div className="flex flex-col items-center gap-2 text-white/90">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-accent fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-medium">4.9/5 Rating</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-white/90">
                  <Users className="h-6 w-6 text-accent" />
                  <span className="text-sm font-medium">10,000+ Customers</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-white/90">
                  <Award className="h-6 w-6 text-accent" />
                  <span className="text-sm font-medium">Premium Quality</span>
                </div>
              </div>
            </div>
          </div>

          {/* Improved scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center backdrop-blur-sm">
              <div className="w-1 h-3 bg-white/80 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">What Our Customers Say</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Join thousands of satisfied customers who have transformed their spaces with our premium map frames.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">
                    "The quality is exceptional! The map of our honeymoon destination looks absolutely stunning in our
                    living room."
                  </p>
                  <div className="pt-4">
                    <p className="font-semibold text-foreground">Sarah & Michael</p>
                    <p className="text-sm text-muted-foreground">New York, NY</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">
                    "Perfect gift for my travel-loving parents. The craftsmanship and attention to detail is
                    remarkable."
                  </p>
                  <div className="pt-4">
                    <p className="font-semibold text-foreground">Jennifer L.</p>
                    <p className="text-sm text-muted-foreground">Los Angeles, CA</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">
                    "Fast shipping, beautiful packaging, and the map frame exceeded all expectations. Highly recommend!"
                  </p>
                  <div className="pt-4">
                    <p className="font-semibold text-foreground">David Chen</p>
                    <p className="text-sm text-muted-foreground">Chicago, IL</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
                Why Choose MapFrame Studio?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                We combine artistic excellence with premium quality to create map frames that inspire and delight.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Globe className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Worldwide Designs</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Explore maps from every continent, featuring both classic and contemporary cartographic styles.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Palette className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Custom Options</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Personalize your map with various sizes, frame colors, and orientations to match your space
                    perfectly.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Premium Quality</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Each frame is crafted with high-quality materials and attention to detail for lasting beauty.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">Featured Collection</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Discover our most popular map frames, carefully selected for their exceptional design and appeal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="p-0">
                    <div className="aspect-square overflow-hidden rounded-t-lg">
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{product.name}</h3>
                        <p className="text-muted-foreground text-sm">
                          {product.continent} • {product.style}
                        </p>
                      </div>
                      <p className="text-muted-foreground leading-relaxed line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">${product.price}</span>
                        <Link href={`/product/${product.id}`}>
                          <Button className="bg-primary hover:bg-primary/90">View Details</Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/shop">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                >
                  View All Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
                    Crafted with Excellence
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                    Every MapFrame Studio piece is meticulously crafted using premium materials and traditional
                    techniques, ensuring your map frame becomes a treasured heirloom.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Premium Materials</h3>
                      <p className="text-muted-foreground">
                        We use only the finest wood, metal, and glass materials sourced from trusted suppliers.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Palette className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Artisan Craftsmanship</h3>
                      <p className="text-muted-foreground">
                        Each frame is hand-finished by skilled artisans with decades of experience in fine framing.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Lifetime Quality</h3>
                      <p className="text-muted-foreground">
                        Built to last generations with our comprehensive quality guarantee and lifetime support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img
                  src="/artisan-crafting-premium-map-frame-with-tools-and-.jpg"
                  alt="Artisan Craftsmanship"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-lg shadow-xl">
                  <div className="text-center">
                    <div className="text-3xl font-bold">25+</div>
                    <div className="text-sm">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
