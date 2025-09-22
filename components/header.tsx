"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Menu, X, Search, MapPin, Download } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { SearchModal } from "./search-modal"
import { useCartSidebar } from "./cart-provider"
import { AnimatedLogo } from "./animated-logo"
import { usePWAInstall } from "@/hooks/use-pwa-install"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { itemCount } = useCart()
  const { toggleCart } = useCartSidebar()
  const { isInstallable, installApp } = usePWAInstall()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.body.style.overflow = "unset"
    }
  }, [isMenuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <AnimatedLogo />

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/shop"
                className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group"
              >
                Shop
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/showcase"
                className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group"
              >
                Showcase
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/about"
                className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                className="hover:bg-accent/10 hover:text-accent transition-all duration-300"
              >
                <Search className="h-5 w-5" />
              </Button>
              {isInstallable && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={installApp}
                  className="hover:bg-accent/10 hover:text-accent transition-all duration-300"
                  title="Install App"
                >
                  <Download className="h-5 w-5" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-accent/10 hover:text-accent transition-all duration-300"
                onClick={toggleCart}
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-medium animate-pulse">
                    {itemCount > 99 ? "99+" : itemCount}
                  </span>
                )}
              </Button>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center space-x-1 md:hidden">
              {isInstallable && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={installApp}
                  className="hover:bg-accent/10 hover:text-accent transition-all duration-300"
                  title="Install App"
                >
                  <Download className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-accent/10 hover:text-accent transition-all duration-300"
                onClick={toggleCart}
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-medium animate-pulse">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="hover:bg-accent/10 hover:text-accent transition-all duration-300"
              >
                <div className="relative w-5 h-5">
                  <Menu
                    className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${isMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`}
                  />
                  <X
                    className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${isMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`}
                  />
                </div>
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Mobile Menu */}
        <div
          className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${isMenuOpen ? "visible" : "invisible"}`}
        >
          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
          />

          {/* Menu Panel */}
          <div
            ref={menuRef}
            className={`absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/40 shadow-xl transition-all duration-300 ${isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`}
          >
            <nav className="flex flex-col p-6 space-y-1">
              <Link
                href="/"
                className="flex items-center space-x-3 text-foreground hover:text-primary hover:bg-accent/5 transition-all duration-300 py-3 px-4 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <MapPin className="h-4 w-4" />
                <span>Home</span>
              </Link>
              <Link
                href="/shop"
                className="flex items-center space-x-3 text-foreground hover:text-primary hover:bg-accent/5 transition-all duration-300 py-3 px-4 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Shop</span>
              </Link>
              <Link
                href="/showcase"
                className="flex items-center space-x-3 text-foreground hover:text-primary hover:bg-accent/5 transition-all duration-300 py-3 px-4 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <MapPin className="h-4 w-4" />
                <span>Showcase</span>
              </Link>
              <Link
                href="/about"
                className="flex items-center space-x-3 text-foreground hover:text-primary hover:bg-accent/5 transition-all duration-300 py-3 px-4 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <MapPin className="h-4 w-4" />
                <span>About</span>
              </Link>

              <div className="pt-4 mt-4 border-t border-border/40 space-y-1">
                <Button
                  variant="ghost"
                  className="w-full justify-start hover:bg-accent/10 hover:text-accent transition-all duration-300 py-3 h-auto"
                  onClick={() => {
                    setIsSearchOpen(true)
                    setIsMenuOpen(false)
                  }}
                >
                  <Search className="mr-3 h-4 w-4" />
                  <span className="font-medium">Search Products</span>
                </Button>
                {isInstallable && (
                  <Button
                    variant="ghost"
                    className="w-full justify-start hover:bg-accent/10 hover:text-accent transition-all duration-300 py-3 h-auto"
                    onClick={() => {
                      installApp()
                      setIsMenuOpen(false)
                    }}
                  >
                    <Download className="mr-3 h-4 w-4" />
                    <span className="font-medium">Install App</span>
                  </Button>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>

      <SearchModal open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  )
}
