"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react"
import { getCart, updateQuantity, removeFromCart, clearCart, type Cart, type CartItem } from "@/lib/cart"

export default function CartPage() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load cart from localStorage
    const loadedCart = getCart()
    setCart(loadedCart)
    setIsLoading(false)
  }, [])

  const handleUpdateQuantity = (item: CartItem, newQuantity: number) => {
    const updatedCart = updateQuantity(item.id, item.customization, newQuantity)
    setCart(updatedCart)
  }

  const handleRemoveItem = (item: CartItem) => {
    const updatedCart = removeFromCart(item.id, item.customization)
    setCart(updatedCart)
  }

  const handleClearCart = () => {
    const updatedCart = clearCart()
    setCart(updatedCart)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Loading cart...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-muted py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">Shopping Cart</h1>
              <p className="text-xl text-muted-foreground">
                {cart.items.length === 0
                  ? "Your cart is empty"
                  : `${cart.items.length} item${cart.items.length !== 1 ? "s" : ""} in your cart`}
              </p>
            </div>
          </div>
        </section>

        {/* Cart Content */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {cart.items.length === 0 ? (
              // Empty Cart
              <div className="text-center py-16 space-y-8">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-foreground">Your cart is empty</h2>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Looks like you haven't added any map frames to your cart yet. Start exploring our collection!
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/shop">
                    <Button size="lg">
                      <ArrowLeft className="mr-2 h-5 w-5" />
                      Continue Shopping
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button variant="outline" size="lg" className="bg-transparent">
                      Back to Home
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              // Cart with Items
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-foreground">Cart Items</h2>
                    <Button variant="outline" size="sm" onClick={handleClearCart} className="bg-transparent">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Clear Cart
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {cart.items.map((item, index) => (
                      <Card key={`${item.id}-${JSON.stringify(item.customization)}-${index}`}>
                        <CardContent className="p-6">
                          <div className="flex flex-col sm:flex-row gap-6">
                            {/* Product Image */}
                            <div className="w-full sm:w-32 h-32 flex-shrink-0">
                              <img
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            </div>

                            {/* Product Details */}
                            <div className="flex-1 space-y-4">
                              <div>
                                <h3 className="text-lg font-semibold text-foreground">{item.name}</h3>
                                <div className="text-sm text-muted-foreground space-y-1">
                                  <p>Size: {item.customization.size}</p>
                                  <p>Frame: {item.customization.frameColor}</p>
                                  <p>Orientation: {item.customization.orientation}</p>
                                </div>
                              </div>

                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                {/* Quantity Controls */}
                                <div className="flex items-center space-x-3">
                                  <span className="text-sm font-medium text-foreground">Quantity:</span>
                                  <div className="flex items-center border rounded-lg">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleUpdateQuantity(item, item.quantity - 1)}
                                      disabled={item.quantity <= 1}
                                      className="h-8 w-8 p-0"
                                    >
                                      <Minus className="h-4 w-4" />
                                    </Button>
                                    <Input
                                      type="number"
                                      value={item.quantity}
                                      onChange={(e) => {
                                        const newQuantity = Number.parseInt(e.target.value) || 1
                                        handleUpdateQuantity(item, newQuantity)
                                      }}
                                      className="w-16 text-center border-0 focus-visible:ring-0"
                                      min="1"
                                    />
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleUpdateQuantity(item, item.quantity + 1)}
                                      className="h-8 w-8 p-0"
                                    >
                                      <Plus className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>

                                {/* Price and Remove */}
                                <div className="flex items-center justify-between sm:justify-end gap-4">
                                  <div className="text-right">
                                    <p className="text-lg font-bold text-foreground">
                                      ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                    <p className="text-sm text-muted-foreground">${item.price} each</p>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleRemoveItem(item)}
                                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6 space-y-6">
                      <h3 className="text-xl font-bold text-foreground">Order Summary</h3>

                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Subtotal ({cart.items.reduce((sum, item) => sum + item.quantity, 0)} items)
                          </span>
                          <span className="font-medium text-foreground">${cart.total.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Shipping</span>
                          <span className="font-medium text-foreground">Free</span>
                        </div>

                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Tax</span>
                          <span className="font-medium text-foreground">Calculated at checkout</span>
                        </div>

                        <div className="border-t pt-4">
                          <div className="flex justify-between">
                            <span className="text-lg font-bold text-foreground">Total</span>
                            <span className="text-lg font-bold text-foreground">${cart.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Link href="/checkout" className="block">
                          <Button size="lg" className="w-full">
                            Proceed to Checkout
                          </Button>
                        </Link>
                        <Link href="/shop" className="block">
                          <Button variant="outline" size="lg" className="w-full bg-transparent">
                            Continue Shopping
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Security Notice */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center space-y-2">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                          <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 15v2m-6 4h12a2 2 0 002-2v-9a2 2 0 00-2-2H6a2 2 0 00-2 2v9a2 2 0 002 2zm10-12V7a4 4 0 00-8 0v4h8z"
                            />
                          </svg>
                        </div>
                        <h4 className="font-semibold text-foreground">Secure Checkout</h4>
                        <p className="text-sm text-muted-foreground">
                          Your payment information is encrypted and secure.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
