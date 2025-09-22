"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Search, X } from "lucide-react"
import { searchProducts, type Product } from "@/lib/products"

interface SearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Product[]>([])
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    if (query.trim().length > 0) {
      setIsSearching(true)
      const searchResults = searchProducts(query)
      setResults(searchResults)
      setIsSearching(false)
    } else {
      setResults([])
    }
  }, [query])

  const handleClose = () => {
    setQuery("")
    setResults([])
    onOpenChange(false)
  }

  const handleProductClick = () => {
    handleClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Maps
          </DialogTitle>
        </DialogHeader>

        <div className="px-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search for maps, continents, styles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-10"
              autoFocus
            />
            {query && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                onClick={() => setQuery("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-6">
          {query.trim().length === 0 ? (
            <div className="text-center py-12">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Search Our Collection</h3>
              <p className="text-muted-foreground">
                Find the perfect map frame by searching for continents, styles, or specific designs.
              </p>
            </div>
          ) : isSearching ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Searching...</p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold text-foreground mb-2">No Results Found</h3>
              <p className="text-muted-foreground mb-4">
                We couldn't find any maps matching "{query}". Try different keywords.
              </p>
              <Link href="/shop" onClick={handleClose}>
                <Button variant="outline" className="bg-transparent">
                  Browse All Maps
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {results.length} result{results.length !== 1 ? "s" : ""} for "{query}"
                </p>
                <Link href={`/shop?search=${encodeURIComponent(query)}`} onClick={handleClose}>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    View All Results
                  </Button>
                </Link>
              </div>

              <div className="grid gap-4">
                {results.slice(0, 6).map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    onClick={handleProductClick}
                    className="flex gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <img
                      src={product.images[0] || "/placeholder.svg"}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 space-y-2">
                      <div>
                        <h4 className="font-semibold line-clamp-1">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {product.continent} • {product.style}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                        {product.featured && <Badge className="text-xs">Featured</Badge>}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${product.price}</p>
                    </div>
                  </Link>
                ))}
              </div>

              {results.length > 6 && (
                <div className="text-center pt-4">
                  <Link href={`/shop?search=${encodeURIComponent(query)}`} onClick={handleClose}>
                    <Button className="bg-transparent" variant="outline">
                      View All {results.length} Results
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
