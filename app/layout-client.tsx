"use client"

import type React from "react"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { CartSidebarProvider } from "@/components/cart-provider"
import { CartSidebar } from "@/components/cart-sidebar"
import { useCartSidebar } from "@/components/cart-provider"
import { BottomNavigation } from "@/components/bottom-navigation"
import { AppInstallPopup } from "@/components/app-install-popup"

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { isCartOpen, closeCart } = useCartSidebar()

  return (
    <>
      <Suspense fallback={null}>{children}</Suspense>
      <CartSidebar isOpen={isCartOpen} onClose={closeCart} />
      <BottomNavigation />
      <AppInstallPopup />
      <Analytics />
    </>
  )
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <CartSidebarProvider>
      <LayoutContent>{children}</LayoutContent>
    </CartSidebarProvider>
  )
}
