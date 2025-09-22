"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Eye, Heart } from "lucide-react"
import { getProducts } from "@/lib/products"

export default function ShowcasePage() {
  const products = getProducts()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background to-muted py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                  Gallery of
                  <span className="text-primary"> Artistic Maps</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
                  Explore our complete collection of premium map frames. Each design is carefully crafted to showcase
                  the beauty of cartographic art and inspire wanderlust in your space.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/shop">
                  <Button size="lg">
                    Shop Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="bg-transparent">
                  <Eye className="mr-2 h-5 w-5" />
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Gallery */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">Featured Designs</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Our most popular and distinctive map frame designs, showcasing diverse styles and regions.
              </p>
            </div>

            {/* Large Featured Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {products
                .filter((p) => p.featured)
                .map((product, index) => (
                  <Card
                    key={product.id}
                    className={`group hover:shadow-xl transition-all duration-300 ${
                      index === 0 ? "md:col-span-2 md:row-span-2" : ""
                    }`}
                  >
                    <CardContent className="p-0">
                      <div
                        className={`overflow-hidden rounded-t-lg relative ${
                          index === 0 ? "aspect-[4/3]" : "aspect-square"
                        }`}
                      >
                        <img
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                          <div className="flex items-center justify-between">
                            <div>
                              <Badge className="mb-2">Featured</Badge>
                              <h3 className="text-white font-bold text-lg">{product.name}</h3>
                              <p className="text-white/80 text-sm">
                                {product.continent} • {product.style}
                              </p>
                            </div>
                            <Button size="sm" variant="secondary">
                              <Heart className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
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
                          <span className="text-2xl font-bold text-foreground">${product.price}</span>
                          <Link href={`/product/${product.id}`}>
                            <Button>View Details</Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </section>

        {/* All Designs Gallery */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">Complete Collection</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Browse our entire range of artistic map frames, from vintage classics to modern minimalist designs.
              </p>
            </div>

            {/* Masonry-style Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
              {products.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-shadow break-inside-avoid">
                  <CardContent className="p-0">
                    <div className="aspect-square overflow-hidden rounded-t-lg relative">
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.featured && <Badge className="absolute top-3 left-3">Featured</Badge>}
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold text-foreground line-clamp-1">{product.name}</h3>
                        <p className="text-muted-foreground text-sm">
                          {product.continent} • {product.style}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-foreground">${product.price}</span>
                        <Link href={`/product/${product.id}`}>
                          <Button size="sm">View</Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-16">
              <Link href="/shop">
                <Button size="lg" variant="outline" className="bg-transparent">
                  Shop All Maps
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Transform Your Space?</h2>
                <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
                  Choose from our curated collection of artistic map frames and bring the world to your walls.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/shop">
                  <Button size="lg" variant="secondary">
                    Start Shopping
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
