"use client"

import { useEffect } from "react"

export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator && window.workbox !== undefined) {
      const wb = window.workbox

      // Add event listeners to handle PWA lifecycle
      wb.addEventListener("controlling", () => {
        window.location.reload()
      })

      wb.addEventListener("waiting", () => {
        // Show update available notification
        console.log("[PWA] Update available, please refresh the page")
      })

      wb.register()
    } else if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      // Fallback registration for manual service worker
      navigator.serviceWorker
        .register("/sw.js", {
          scope: "/",
        })
        .then((registration) => {
          console.log("[PWA] Service Worker registered successfully:", registration.scope)

          // Check for updates
          registration.addEventListener("updatefound", () => {
            const newWorker = registration.installing
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                  console.log("[PWA] New content available, please refresh")
                }
              })
            }
          })
        })
        .catch((error) => {
          console.error("[PWA] Service Worker registration failed:", error)
        })
    }
  }, [])

  return null
}

// Extend window type for workbox
declare global {
  interface Window {
    workbox: any
  }
}
