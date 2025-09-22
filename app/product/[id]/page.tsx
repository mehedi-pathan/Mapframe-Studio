"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, ShoppingCart, Heart, Share2 } from "lucide-react"
import { getProduct, type Product } from "@/lib/products"
import { addToCart, type CartItem } from "@/lib/cart"
import { useCart } from "@/hooks/use-cart"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const { refreshCart } = useCart()

  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const [selectedFrameColor, setSelectedFrameColor] = useState("")
  const [selectedOrientation, setSelectedOrientation] = useState("")
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  useEffect(() => {
    const foundProduct = getProduct(productId)
    if (foundProduct) {
      setProduct(foundProduct)
      // Set default selections
      setSelectedSize(foundProduct.customization.sizes[0]?.name || "")
      setSelectedFrameColor(foundProduct.customization.frameColors[0] || "")
      setSelectedOrientation(foundProduct.customization.orientations[0] || "")
    }
  }, [productId])

  const handleAddToCart = () => {
    if (!product) return

    setIsAddingToCart(true)

    const selectedSizeOption = product.customization.sizes.find((s) => s.name === selectedSize)
    const totalPrice = product.price + (selectedSizeOption?.price || 0)

    const cartItem: Omit<CartItem, "quantity"> = {
      id: product.id,
      name: product.name,
      price: totalPrice,
      image: product.images[0],
      customization: {
        size: selectedSize,
        frameColor: selectedFrameColor,
        orientation: selectedOrientation,
      },
    }

    addToCart(cartItem)
    refreshCart()

    setTimeout(() => {
      setIsAddingToCart(false)
      // In a real app, you might show a toast notification here
      console.log("[MapFrame] Added to cart:", cartItem)
    }, 500)
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Product Not Found</h1>
            <p className="text-muted-foreground">The product you're looking for doesn't exist.</p>
            <Link href="/shop">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Shop
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const selectedSizeOption = product.customization.sizes.find((s) => s.name === selectedSize)
  const totalPrice = product.price + (selectedSizeOption?.price || 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <section className="py-4 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-2 text-sm">
              <Link href="/" className="text-muted-foreground hover:text-primary">
                Home
              </Link>
              <span className="text-muted-foreground">/</span>
              <Link href="/shop" className="text-muted-foreground hover:text-primary">
                Shop
              </Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground">{product.name}</span>
            </div>
          </div>
        </section>

        {/* Product Details */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Product Images */}
              <div className="space-y-4">
                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                  <img
                    src={product.images[selectedImage] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-4">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
                          selectedImage === index ? "border-primary" : "border-border"
                        }`}
                      >
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`${product.name} view ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{product.category}</Badge>
                    {product.featured && <Badge>Featured</Badge>}
                  </div>

                  <h1 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">{product.name}</h1>

                  <p className="text-muted-foreground text-lg">
                    {product.continent} • {product.style}
                  </p>

                  <div className="text-3xl font-bold text-foreground">
                    ${totalPrice.toFixed(2)}
                    {selectedSizeOption?.price > 0 && (
                      <span className="text-lg text-muted-foreground ml-2">
                        (Base: ${product.price} + Size: ${selectedSizeOption.price})
                      </span>
                    )}
                  </div>
                </div>

                <div className="prose prose-gray max-w-none">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>

                {/* Customization Options */}
                <Card>
                  <CardContent className="p-6 space-y-6">
                    <h3 className="text-lg font-semibold text-foreground">Customize Your Map</h3>

                    {/* Size Selection */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Size</label>
                      <Select value={selectedSize} onValueChange={setSelectedSize}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {product.customization.sizes.map((size) => (
                            <SelectItem key={size.name} value={size.name}>
                              {size.name} {size.price > 0 && `(+$${size.price})`}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Frame Color Selection */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Frame Color</label>
                      <Select value={selectedFrameColor} onValueChange={setSelectedFrameColor}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {product.customization.frameColors.map((color) => (
                            <SelectItem key={color} value={color}>
                              {color}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Orientation Selection */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Orientation</label>
                      <Select value={selectedOrientation} onValueChange={setSelectedOrientation}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {product.customization.orientations.map((orientation) => (
                            <SelectItem key={orientation} value={orientation}>
                              {orientation}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <div className="space-y-4">
                  <Button size="lg" className="w-full" onClick={handleAddToCart} disabled={isAddingToCart}>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    {isAddingToCart ? "Adding to Cart..." : "Add to Cart"}
                  </Button>

                  <div className="flex gap-4">
                    <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                      <Heart className="mr-2 h-4 w-4" />
                      Save to Wishlist
                    </Button>
                    <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="space-y-4 pt-8 border-t">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-foreground">Category:</span>
                      <span className="text-muted-foreground ml-2">{product.category}</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">Region:</span>
                      <span className="text-muted-foreground ml-2">{product.continent}</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">Style:</span>
                      <span className="text-muted-foreground ml-2">{product.style}</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">SKU:</span>
                      <span className="text-muted-foreground ml-2">MF-{product.id}</span>
                    </div>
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
