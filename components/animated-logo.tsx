"use client"

import { Map, Frame } from "lucide-react"
import Link from "next/link"

export function AnimatedLogo() {
  return (
    <Link href="/" className="flex items-center space-x-3 group">
      <div className="relative">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center logo-float logo-glow group-hover:scale-110 transition-transform duration-300">
          <div className="relative">
            <Map className="h-5 w-5 text-primary-foreground absolute inset-0 group-hover:rotate-12 transition-transform duration-300" />
            <Frame className="h-5 w-5 text-primary-foreground opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-xl text-foreground group-hover:text-primary transition-colors duration-300">
          MapFrame
        </span>
        <span className="text-xs text-muted-foreground -mt-1 group-hover:text-secondary transition-colors duration-300">
          Studio
        </span>
      </div>
    </Link>
  )
}
