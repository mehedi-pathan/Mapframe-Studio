"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, CreditCard, Lock, Truck, MessageCircle, Phone } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { clearCart } from "@/lib/cart"

interface CheckoutForm {
  // Personal Information
  firstName: string
  lastName: string
  email: string
  phone: string

  // Shipping Address
  address: string
  city: string
  state: string
  zipCode: string
  country: string

  // Payment Method
  paymentMethod: "whatsapp" | "card"

  // Card Information (if selected)
  cardNumber: string
  expiryDate: string
  cvv: string
  cardName: string

  // Options
  saveInfo: boolean
  newsletter: boolean
}

const STEPS = [
  { id: 1, title: "Information", description: "Personal & shipping details" },
  { id: 2, title: "Payment", description: "Choose payment method" },
  { id: 3, title: "Review", description: "Confirm your order" },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, refreshCart } = useCart()
  const [currentStep, setCurrentStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [formData, setFormData] = useState<CheckoutForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
    paymentMethod: "whatsapp",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
    saveInfo: false,
    newsletter: false,
  })

  useEffect(() => {
    const initializeCheckout = async () => {
      await refreshCart()
      setIsLoading(false)
    }

    initializeCheckout()
  }, []) // Empty dependency array to run only once

  useEffect(() => {
    if (!isLoading && cart.items.length === 0) {
      console.log("Cart is empty, redirecting to cart page")
      router.push("/cart")
    }
  }, [isLoading, cart.items.length, router])

  const handleInputChange = (field: keyof CheckoutForm, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(
          formData.firstName &&
          formData.lastName &&
          formData.email &&
          formData.phone &&
          formData.address &&
          formData.city &&
          formData.state &&
          formData.zipCode
        )
      case 2:
        if (formData.paymentMethod === "whatsapp") return true
        return !!(formData.cardNumber && formData.expiryDate && formData.cvv && formData.cardName)
      default:
        return true
    }
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length))
    }
  }

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const generateWhatsAppMessage = () => {
    const orderDetails = `
🛍️ *New Order from MapFrame Studio*

👤 *Customer Information:*
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}

📍 *Shipping Address:*
${formData.address}
${formData.city}, ${formData.state} ${formData.zipCode}
${formData.country}

🖼️ *Order Items:*
${cart.items
  .map(
    (item, index) =>
      `${index + 1}. ${item.name}
   Size: ${item.customization.size}
   Frame: ${item.customization.frameColor}
   Qty: ${item.quantity}
   Price: $${(item.price * item.quantity).toFixed(2)}`,
  )
  .join("\n\n")}

💰 *Order Summary:*
Subtotal: $${cart.total.toFixed(2)}
Tax: $${(cart.total * 0.08).toFixed(2)}
Shipping: FREE
*Total: $${(cart.total + cart.total * 0.08).toFixed(2)}*

💳 *Payment Method:* ${formData.paymentMethod === "whatsapp" ? "WhatsApp Order (Pay on Delivery)" : "Credit Card"}

Order ID: MF-${Date.now()}
Date: ${new Date().toLocaleDateString()}

Please confirm this order and provide payment instructions. Thank you! 🙏
    `.trim()

    return encodeURIComponent(orderDetails)
  }

  const handleSubmit = async () => {
    setIsProcessing(true)

    if (!validateStep(3)) {
      console.log("Form validation failed")
      setIsProcessing(false)
      return
    }

    try {
      // Simulate processing time
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Create order record
      const order = {
        id: `MF-${Date.now()}`,
        items: cart.items,
        total: cart.total + cart.total * 0.08, // Include tax
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
        },
        shipping: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
        payment: {
          method: formData.paymentMethod === "whatsapp" ? "WhatsApp Order" : "Credit Card",
          ...(formData.paymentMethod === "card" && { last4: formData.cardNumber.slice(-4) }),
        },
        status: formData.paymentMethod === "whatsapp" ? "pending" : "confirmed",
        createdAt: new Date().toISOString(),
      }

      // Save order to localStorage
      const existingOrders = JSON.parse(localStorage.getItem("mapframe-orders") || "[]")
      existingOrders.push(order)
      localStorage.setItem("mapframe-orders", JSON.stringify(existingOrders))
      console.log("Order created successfully:", order.id)

      if (formData.paymentMethod === "whatsapp") {
        // Generate WhatsApp message and open WhatsApp
        const message = generateWhatsAppMessage()
        const whatsappUrl = `https://wa.me/1234567890?text=${message}`

        // Clear cart
        clearCart()
        refreshCart()

        // Open WhatsApp in new tab
        window.open(whatsappUrl, "_blank")

        // Redirect to confirmation
        router.push(`/order-confirmation?orderId=${order.id}&method=whatsapp`)
      } else {
        // Clear cart
        clearCart()
        refreshCart()

        // Redirect to confirmation
        router.push(`/order-confirmation?orderId=${order.id}&method=card`)
      }
    } catch (error) {
      console.error("Error processing order:", error)
      setIsProcessing(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Loading checkout...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Redirecting to cart...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const subtotal = cart.total
  const shipping = 0 // Free shipping
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header with Progress */}
        <section className="bg-muted py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4 mb-6">
              <Link href="/cart">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Cart
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
                <p className="text-muted-foreground">Complete your order in {STEPS.length} easy steps</p>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center space-x-4">
              {STEPS.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`
                        w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
                        ${
                          currentStep > step.id
                            ? "bg-primary text-primary-foreground"
                            : currentStep === step.id
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                        }
                      `}
                    >
                      {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
                    </div>
                    <div className="hidden sm:block">
                      <p className="font-medium text-sm">{step.title}</p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  {index < STEPS.length - 1 && <div className="w-12 h-px bg-border mx-4" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Checkout Content */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Form Content */}
              <div className="lg:col-span-2">
                {/* Step 1: Information */}
                {currentStep === 1 && (
                  <div className="space-y-8">
                    {/* Personal Information */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">First Name *</Label>
                            <Input
                              id="firstName"
                              value={formData.firstName}
                              onChange={(e) => handleInputChange("firstName", e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name *</Label>
                            <Input
                              id="lastName"
                              value={formData.lastName}
                              onChange={(e) => handleInputChange("lastName", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            required
                          />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Shipping Address */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Shipping Address</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="address">Street Address *</Label>
                          <Input
                            id="address"
                            value={formData.address}
                            onChange={(e) => handleInputChange("address", e.target.value)}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="city">City *</Label>
                            <Input
                              id="city"
                              value={formData.city}
                              onChange={(e) => handleInputChange("city", e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="state">State/Province *</Label>
                            <Input
                              id="state"
                              value={formData.state}
                              onChange={(e) => handleInputChange("state", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="zipCode">ZIP/Postal Code *</Label>
                            <Input
                              id="zipCode"
                              value={formData.zipCode}
                              onChange={(e) => handleInputChange("zipCode", e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="country">Country *</Label>
                            <Select
                              value={formData.country}
                              onValueChange={(value) => handleInputChange("country", value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="United States">United States</SelectItem>
                                <SelectItem value="Canada">Canada</SelectItem>
                                <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                                <SelectItem value="Australia">Australia</SelectItem>
                                <SelectItem value="Germany">Germany</SelectItem>
                                <SelectItem value="France">France</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Step 2: Payment */}
                {currentStep === 2 && (
                  <div className="space-y-8">
                    <Card>
                      <CardHeader>
                        <CardTitle>Payment Method</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Payment Method Selection */}
                        <div className="space-y-4">
                          {/* WhatsApp Payment Option */}
                          <div
                            className={`
                              border rounded-lg p-4 cursor-pointer transition-colors
                              ${
                                formData.paymentMethod === "whatsapp"
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/50"
                              }
                            `}
                            onClick={() => handleInputChange("paymentMethod", "whatsapp")}
                          >
                            <div className="flex items-center space-x-3">
                              <input
                                type="radio"
                                name="paymentMethod"
                                value="whatsapp"
                                checked={formData.paymentMethod === "whatsapp"}
                                onChange={() => handleInputChange("paymentMethod", "whatsapp")}
                                className="text-primary"
                              />
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                  <MessageCircle className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <h3 className="font-medium">WhatsApp Order</h3>
                                  <p className="text-sm text-muted-foreground">
                                    Complete your order via WhatsApp • Pay on delivery
                                  </p>
                                </div>
                              </div>
                              <Badge variant="secondary" className="ml-auto">
                                Recommended
                              </Badge>
                            </div>
                          </div>

                          {/* Credit Card Option */}
                          <div
                            className={`
                              border rounded-lg p-4 cursor-pointer transition-colors
                              ${
                                formData.paymentMethod === "card"
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/50"
                              }
                            `}
                            onClick={() => handleInputChange("paymentMethod", "card")}
                          >
                            <div className="flex items-center space-x-3">
                              <input
                                type="radio"
                                name="paymentMethod"
                                value="card"
                                checked={formData.paymentMethod === "card"}
                                onChange={() => handleInputChange("paymentMethod", "card")}
                                className="text-primary"
                              />
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                                  <CreditCard className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <h3 className="font-medium">Credit Card</h3>
                                  <p className="text-sm text-muted-foreground">Pay securely with your credit card</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Credit Card Form (if selected) */}
                        {formData.paymentMethod === "card" && (
                          <div className="space-y-4 pt-4 border-t">
                            <div className="space-y-2">
                              <Label htmlFor="cardName">Name on Card *</Label>
                              <Input
                                id="cardName"
                                value={formData.cardName}
                                onChange={(e) => handleInputChange("cardName", e.target.value)}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cardNumber">Card Number *</Label>
                              <div className="relative">
                                <Input
                                  id="cardNumber"
                                  placeholder="1234 5678 9012 3456"
                                  value={formData.cardNumber}
                                  onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                                  required
                                />
                                <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="expiryDate">Expiry Date *</Label>
                                <Input
                                  id="expiryDate"
                                  placeholder="MM/YY"
                                  value={formData.expiryDate}
                                  onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="cvv">CVV *</Label>
                                <Input
                                  id="cvv"
                                  placeholder="123"
                                  value={formData.cvv}
                                  onChange={(e) => handleInputChange("cvv", e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* WhatsApp Instructions (if selected) */}
                        {formData.paymentMethod === "whatsapp" && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-start space-x-3">
                              <Phone className="h-5 w-5 text-green-600 mt-0.5" />
                              <div>
                                <h4 className="font-medium text-green-900">How WhatsApp ordering works:</h4>
                                <ul className="text-sm text-green-800 mt-2 space-y-1">
                                  <li>• Click "Complete Order" to send your order details via WhatsApp</li>
                                  <li>• We'll confirm your order and provide payment instructions</li>
                                  <li>• Pay securely on delivery or via bank transfer</li>
                                  <li>• Track your order status through WhatsApp messages</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Step 3: Review */}
                {currentStep === 3 && (
                  <div className="space-y-8">
                    <Card>
                      <CardHeader>
                        <CardTitle>Order Review</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Customer Information */}
                        <div>
                          <h4 className="font-medium mb-2">Customer Information</h4>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <p>
                              {formData.firstName} {formData.lastName}
                            </p>
                            <p>{formData.email}</p>
                            <p>{formData.phone}</p>
                          </div>
                        </div>

                        <Separator />

                        {/* Shipping Address */}
                        <div>
                          <h4 className="font-medium mb-2">Shipping Address</h4>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <p>{formData.address}</p>
                            <p>
                              {formData.city}, {formData.state} {formData.zipCode}
                            </p>
                            <p>{formData.country}</p>
                          </div>
                        </div>

                        <Separator />

                        {/* Payment Method */}
                        <div>
                          <h4 className="font-medium mb-2">Payment Method</h4>
                          <div className="flex items-center space-x-2">
                            {formData.paymentMethod === "whatsapp" ? (
                              <>
                                <MessageCircle className="h-4 w-4 text-green-600" />
                                <span className="text-sm">WhatsApp Order (Pay on Delivery)</span>
                              </>
                            ) : (
                              <>
                                <CreditCard className="h-4 w-4 text-blue-600" />
                                <span className="text-sm">Credit Card ending in {formData.cardNumber.slice(-4)}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Options */}
                    <Card>
                      <CardContent className="pt-6 space-y-4">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="saveInfo"
                            checked={formData.saveInfo}
                            onCheckedChange={(checked) => handleInputChange("saveInfo", checked as boolean)}
                          />
                          <Label htmlFor="saveInfo" className="text-sm">
                            Save my information for faster checkout next time
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="newsletter"
                            checked={formData.newsletter}
                            onCheckedChange={(checked) => handleInputChange("newsletter", checked as boolean)}
                          />
                          <Label htmlFor="newsletter" className="text-sm">
                            Subscribe to our newsletter for design inspiration and exclusive offers
                          </Label>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-8">
                  <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Previous
                  </Button>

                  {currentStep < STEPS.length ? (
                    <Button onClick={handleNext} disabled={!validateStep(currentStep)}>
                      Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} disabled={isProcessing} size="lg">
                      {isProcessing
                        ? "Processing..."
                        : formData.paymentMethod === "whatsapp"
                          ? "Complete Order via WhatsApp"
                          : `Place Order - $${total.toFixed(2)}`}
                    </Button>
                  )}
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Order Items */}
                    <div className="space-y-4">
                      {cart.items.map((item, index) => (
                        <div key={`${item.id}-${JSON.stringify(item.customization)}-${index}`} className="flex gap-4">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1 space-y-1">
                            <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                            <p className="text-xs text-muted-foreground">
                              {item.customization.size} • {item.customization.frameColor}
                            </p>
                            <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Pricing Breakdown */}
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
                        <span className="font-bold text-lg">${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Info */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Truck className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">Free Shipping</h4>
                        <p className="text-xs text-muted-foreground">Estimated delivery: 5-7 business days</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Security Notice */}
                <div className="text-center text-xs text-muted-foreground">
                  <Lock className="h-3 w-3 inline mr-1" />
                  Your information is encrypted and secure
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
