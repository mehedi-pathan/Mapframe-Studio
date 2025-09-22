import { Wifi, Home, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <Wifi className="h-10 w-10 text-slate-400" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">You're Offline</h1>
            <p className="text-slate-600">
              It looks like you've lost your internet connection. Don't worry, you can still browse some content!
            </p>
          </div>

          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Go to Homepage
              </Link>
            </Button>

            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/shop">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Browse Collection
              </Link>
            </Button>
          </div>

          <div className="mt-6 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">
              <strong>Tip:</strong> Install our app for a better offline experience with cached content and faster
              loading.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
