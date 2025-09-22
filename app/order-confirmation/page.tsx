"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { CheckCircle, Package, Truck, Mail, Download, MessageCircle, CreditCard, Clock, Phone } from "lucide-react"

interface Order {
  id: string
  items: Array<{
    id: string
    name: string
    price: number
    image: string
    quantity: number
    customization: {
      size: string
      frameColor: string
      orientation: string
    }
  }>
  total: number
  customer: {
    name: string
    email: string
    phone: string
  }
  shipping: {
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  payment: {
    method: string
    last4: string
  }
  status: string
  createdAt: string
}

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")
  const paymentMethod = searchParams.get("method") || "card"
  const [order, setOrder] = useState<Order | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (orderId) {
      try {
        const orders = JSON.parse(localStorage.getItem("mapframe-orders") || "[]")
        const foundOrder = orders.find((o: Order) => o.id === orderId)
        setOrder(foundOrder || null)
      } catch (error) {
        console.error("Error loading order:", error)
      }
    }
    setIsLoading(false)
  }, [orderId])

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Loading order details...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Order Not Found</h1>
            <p className="text-muted-foreground">The order you're looking for doesn't exist.</p>
            <Link href="/shop">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const tax = order.total * 0.08
  const subtotal = order.total - tax

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Success Header */}
        <section className={`py-16 ${paymentMethod === "whatsapp" ? "bg-green-50" : "bg-primary/5"}`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto ${
                  paymentMethod === "whatsapp" ? "bg-green-500 text-white" : "bg-primary text-primary-foreground"
                }`}
              >
                {paymentMethod === "whatsapp" ? (
                  <MessageCircle className="h-10 w-10" />
                ) : (
                  <CheckCircle className="h-10 w-10" />
                )}
              </div>
              <div className="space-y-2">
                {paymentMethod === "whatsapp" ? (
                  <>
                    <h1 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">Order Sent!</h1>
                    <p className="text-xl text-muted-foreground">
                      Your order has been sent via WhatsApp. We'll confirm it shortly.
                    </p>
                  </>
                ) : (
                  <>
                    <h1 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">Order Confirmed!</h1>
                    <p className="text-xl text-muted-foreground">
                      Thank you for your purchase. Your order has been successfully placed.
                    </p>
                  </>
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Badge variant="secondary" className="text-sm px-4 py-2">
                  Order #{order.id}
                </Badge>
                <Badge variant="outline" className="text-sm px-4 py-2">
                  {new Date(order.createdAt).toLocaleDateString()}
                </Badge>
                {paymentMethod === "whatsapp" && (
                  <Badge variant="outline" className="text-sm px-4 py-2 border-orange-200 text-orange-700">
                    <Clock className="h-3 w-3 mr-1" />
                    Pending Confirmation
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* WhatsApp-specific instructions section */}
        {paymentMethod === "whatsapp" && (
          <section className="py-8 bg-green-100 border-y border-green-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-green-900">Next Steps for WhatsApp Order</h3>
                      <div className="space-y-2 text-sm text-green-800">
                        <p>✅ Your order details have been sent to our WhatsApp</p>
                        <p>📱 We'll message you within 30 minutes to confirm your order</p>
                        <p>💳 Payment instructions will be provided via WhatsApp</p>
                        <p>📦 Once payment is confirmed, we'll process and ship your order</p>
                      </div>
                      <div className="pt-2">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => window.open("https://wa.me/1234567890", "_blank")}
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Open WhatsApp Chat
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* Order Details */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Order Items & Details */}
              <div className="lg:col-span-2 space-y-8">
                {/* Order Items */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Order Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {order.items.map((item, index) => (
                      <div
                        key={`${item.id}-${JSON.stringify(item.customization)}-${index}`}
                        className="flex gap-4 p-4 border rounded-lg"
                      >
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1 space-y-2">
                          <h4 className="font-semibold">{item.name}</h4>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <p>Size: {item.customization.size}</p>
                            <p>Frame: {item.customization.frameColor}</p>
                            <p>Orientation: {item.customization.orientation}</p>
                            <p>Quantity: {item.quantity}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">${item.price} each</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Shipping Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="h-5 w-5" />
                      Shipping Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Delivery Address</h4>
                      <div className="text-muted-foreground space-y-1">
                        <p>{order.customer.name}</p>
                        <p>{order.shipping.address}</p>
                        <p>
                          {order.shipping.city}, {order.shipping.state} {order.shipping.zipCode}
                        </p>
                        <p>{order.shipping.country}</p>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-medium mb-2">Estimated Delivery</h4>
                      <p className="text-muted-foreground">
                        {paymentMethod === "whatsapp"
                          ? "5-7 business days (after payment confirmation)"
                          : "5-7 business days"}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="h-5 w-5" />
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p>
                        <span className="font-medium">Email:</span> {order.customer.email}
                      </p>
                      {order.customer.phone && (
                        <p>
                          <span className="font-medium">Phone:</span> {order.customer.phone}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary & Actions */}
              <div className="space-y-6">
                {/* Order Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="font-medium text-primary">Free</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tax</span>
                        <span className="font-medium">${tax.toFixed(2)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="font-bold">Total</span>
                        <span className="font-bold text-lg">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded flex items-center justify-center ${
                          paymentMethod === "whatsapp" ? "bg-green-100" : "bg-muted"
                        }`}
                      >
                        {paymentMethod === "whatsapp" ? (
                          <MessageCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <CreditCard className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{order.payment.method}</p>
                        {paymentMethod === "whatsapp" ? (
                          <p className="text-sm text-muted-foreground">Payment pending via WhatsApp</p>
                        ) : (
                          <p className="text-sm text-muted-foreground">**** **** **** {order.payment.last4}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <div className="space-y-3">
                  {paymentMethod === "whatsapp" ? (
                    <Button
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={() => window.open("https://wa.me/1234567890", "_blank")}
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Continue on WhatsApp
                    </Button>
                  ) : (
                    <Button className="w-full bg-transparent" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Download Receipt
                    </Button>
                  )}
                  <Link href="/shop" className="block">
                    <Button className="w-full">Continue Shopping</Button>
                  </Link>
                  <Link href="/" className="block">
                    <Button variant="outline" className="w-full bg-transparent">
                      Back to Home
                    </Button>
                  </Link>
                </div>

                {/* Next Steps */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">What's Next?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    {paymentMethod === "whatsapp" ? (
                      <>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            1
                          </div>
                          <div>
                            <p className="font-medium">WhatsApp Confirmation</p>
                            <p className="text-muted-foreground">We'll message you to confirm your order details.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            2
                          </div>
                          <div>
                            <p className="font-medium">Payment Instructions</p>
                            <p className="text-muted-foreground">Receive secure payment options via WhatsApp.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            3
                          </div>
                          <div>
                            <p className="font-medium">Order Processing</p>
                            <p className="text-muted-foreground">After payment, we'll prepare your custom frames.</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            1
                          </div>
                          <div>
                            <p className="font-medium">Order Processing</p>
                            <p className="text-muted-foreground">We'll prepare your custom map frames with care.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            2
                          </div>
                          <div>
                            <p className="font-medium">Shipping Notification</p>
                            <p className="text-muted-foreground">You'll receive tracking information via email.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            3
                          </div>
                          <div>
                            <p className="font-medium">Delivery</p>
                            <p className="text-muted-foreground">Your beautiful map frames arrive at your door.</p>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
