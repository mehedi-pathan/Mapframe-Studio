import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
  showCategory?: boolean
}

export function ProductCard({ product, showCategory = true }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden rounded-t-lg relative">
          <img
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.featured && <Badge className="absolute top-3 left-3">Featured</Badge>}
        </div>
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground line-clamp-1">{product.name}</h3>
            <p className="text-muted-foreground text-sm">
              {product.continent} • {product.style}
            </p>
            {showCategory && (
              <Badge variant="secondary" className="mt-2">
                {product.category}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{product.description}</p>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xl font-bold text-foreground">${product.price}</span>
              <p className="text-xs text-muted-foreground">Starting price</p>
            </div>
            <Link href={`/product/${product.id}`}>
              <Button size="sm">View Details</Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
