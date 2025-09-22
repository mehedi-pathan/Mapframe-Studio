"use client"

import { useState, useEffect } from "react"
import { getCart, type Cart } from "@/lib/cart"

export function useCart() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadCart = () => {
      const loadedCart = getCart()
      setCart(loadedCart)
      setIsLoading(false)
    }

    loadCart()

    // Listen for cart updates from localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "mapframe-cart") {
        loadCart()
      }
    }

    // Listen for custom cart update events
    const handleCartUpdate = () => {
      loadCart()
    }

    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("cartUpdated", handleCartUpdate)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("cartUpdated", handleCartUpdate)
    }
  }, [])

  const refreshCart = () => {
    const loadedCart = getCart()
    setCart(loadedCart)
  }

  return {
    cart,
    isLoading,
    refreshCart,
    itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0),
  }
}
