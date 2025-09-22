import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-muted py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4 mb-6">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
            <div className="text-center space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">Terms & Conditions</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Please read these terms and conditions carefully before using our service.
              </p>
            </div>
          </div>
        </section>

        {/* Terms Content */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>1. Acceptance of Terms</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    By accessing and using MapFrame Studio's website and services, you accept and agree to be bound by
                    the terms and provision of this agreement. If you do not agree to abide by the above, please do not
                    use this service.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Product Information</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    All map frame designs featured on our website are original artistic interpretations or licensed
                    works. We strive to provide accurate product descriptions, images, and pricing information. However,
                    we do not warrant that product descriptions or other content is accurate, complete, reliable,
                    current, or error-free.
                  </p>
                  <p>
                    Colors may vary slightly from those shown on your monitor due to display settings and printing
                    processes. Custom sizing options are available as specified for each product.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Orders and Payment</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any
                    order for any reason. Payment must be received in full before order processing begins.
                  </p>
                  <p>
                    Prices are subject to change without notice. The price charged will be the price in effect at the
                    time the order is placed, provided payment is received.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>4. Shipping and Delivery</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    We offer free shipping on all orders. Estimated delivery times are 5-7 business days for domestic
                    orders. International shipping times may vary.
                  </p>
                  <p>
                    Risk of loss and title for items purchased pass to you upon delivery to the carrier. We are not
                    responsible for delays caused by shipping carriers or customs processing.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>5. Returns and Exchanges</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    We want you to be completely satisfied with your purchase. If you are not satisfied, you may return
                    items within 30 days of delivery for a full refund, provided they are in original condition.
                  </p>
                  <p>
                    Custom-sized items and personalized products cannot be returned unless there is a manufacturing
                    defect. Return shipping costs are the responsibility of the customer unless the return is due to our
                    error.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>6. Intellectual Property</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    All designs, artwork, and content on this website are protected by copyright and other intellectual
                    property laws. All designs are copyright protected. Unauthorized use or reproduction may result in
                    legal action.
                  </p>
                  <p>
                    You may not reproduce, distribute, display, or create derivative works from any content on this
                    website without express written permission from MapFrame Studio.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>7. Limitation of Liability</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    MapFrame Studio shall not be liable for any direct, indirect, incidental, special, or consequential
                    damages resulting from the use or inability to use our products or services, even if we have been
                    advised of the possibility of such damages.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>8. Changes to Terms</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    We reserve the right to modify these terms and conditions at any time. Changes will be effective
                    immediately upon posting on our website. Your continued use of our services after changes are posted
                    constitutes acceptance of the modified terms.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>9. Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    If you have any questions about these Terms & Conditions, please contact us at:
                    <br />
                    Email: legal@mapframestudio.com
                    <br />
                    Phone: 1-800-MAP-FRAME
                  </p>
                </CardContent>
              </Card>

              <div className="text-center text-sm text-muted-foreground pt-8 border-t">
                <p>Last updated: January 2025</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
