"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface CartSidebarContextType {
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
}

const CartSidebarContext = createContext<CartSidebarContextType | undefined>(undefined)

export function useCartSidebar() {
  const context = useContext(CartSidebarContext)
  if (!context) {
    throw new Error("useCartSidebar must be used within a CartSidebarProvider")
  }
  return context
}

interface CartSidebarProviderProps {
  children: ReactNode
}

export function CartSidebarProvider({ children }: CartSidebarProviderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false)

  const openCart = () => setIsCartOpen(true)
  const closeCart = () => setIsCartOpen(false)
  const toggleCart = () => setIsCartOpen(!isCartOpen)

  return (
    <CartSidebarContext.Provider value={{ isCartOpen, openCart, closeCart, toggleCart }}>
      {children}
    </CartSidebarContext.Provider>
  )
}
