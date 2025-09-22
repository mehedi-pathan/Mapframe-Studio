"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, ShoppingBag, Heart, User, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { useCartSidebar } from "./cart-provider"
import { SearchModal } from "./search-modal"

export function BottomNavigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const pathname = usePathname()
  const { itemCount } = useCart()
  const { toggleCart } = useCartSidebar()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const navItems = [
    {
      href: "/",
      icon: Home,
      label: "Home",
      isActive: pathname === "/",
    },
    {
      href: "/shop",
      icon: ShoppingBag,
      label: "Shop",
      isActive: pathname === "/shop",
    },
    {
      href: "#search",
      icon: Search,
      label: "Search",
      isActive: false,
      onClick: () => setIsSearchOpen(true),
    },
    {
      href: "/favorites",
      icon: Heart,
      label: "Favorites",
      isActive: pathname === "/favorites",
    },
    {
      href: "/account",
      icon: User,
      label: "Account",
      isActive: pathname === "/account",
    },
  ]

  return (
    <>
      <nav
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background/95 backdrop-blur-xl border-t border-border/40 transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-around px-2 py-2 safe-area-pb">
          {navItems.map((item) => {
            const Icon = item.icon

            if (item.onClick) {
              return (
                <Button
                  key={item.label}
                  variant="ghost"
                  size="sm"
                  onClick={item.onClick}
                  className="flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 h-auto gap-1 hover:bg-accent/10 transition-all duration-300"
                >
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
                </Button>
              )
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 gap-1 rounded-lg transition-all duration-300 ${
                  item.isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.label}</span>
                {item.isActive && <div className="w-1 h-1 bg-primary rounded-full" />}
              </Link>
            )
          })}
        </div>

        {/* Floating Cart Button */}
        <Button
          onClick={toggleCart}
          className="absolute -top-6 right-4 h-12 w-12 rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          size="icon"
        >
          <ShoppingBag className="h-5 w-5" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-medium animate-pulse">
              {itemCount > 9 ? "9+" : itemCount}
            </span>
          )}
        </Button>
      </nav>

      <SearchModal open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  )
}
