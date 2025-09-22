"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Download } from "lucide-react"
import { AnimatedLogo } from "./animated-logo"
import { Button } from "@/components/ui/button"
import { usePWAInstall } from "@/hooks/use-pwa-install"

export function Footer() {
  const { isInstallable, installApp } = usePWAInstall()

  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <AnimatedLogo />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Transform your space with premium artistic map frames featuring worldwide designs.
            </p>
            {isInstallable && (
              <Button onClick={installApp} variant="outline" size="sm" className="w-full sm:w-auto bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Download App
              </Button>
            )}
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Shop All
              </Link>
              <Link href="/showcase" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Showcase
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                About Us
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Customer Service</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/shipping" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Shipping Info
              </Link>
              <Link href="/returns" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Returns
              </Link>
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-muted-foreground text-sm">Follow us for design inspiration and new releases.</p>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center space-y-2">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} MapFrame Studio. All Rights Reserved. All designs are copyright protected.
            Unauthorized use or reproduction may result in legal action.
          </p>
          <p className="text-muted-foreground text-xs">
            Developed by{" "}
            <a
              href="https://mehedipathan.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Mehedi Pathan
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
