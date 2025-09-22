import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import ClientLayout from "./layout-client"
import "./globals.css"

export const metadata: Metadata = {
  title: "MapFrame Studio - Premium Artistic Map Frames",
  description:
    "Discover beautiful, customizable map frames featuring worldwide designs. Transform your space with premium cartographic art.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MapFrame Studio",
    startupImage: [
      {
        url: "/icons/icon-512x512.png",
        media: "(device-width: 768px) and (device-height: 1024px)",
      },
    ],
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: "MapFrame Studio",
    title: "MapFrame Studio - Premium Artistic Map Frames",
    description: "Transform your memories into artistry with personalized map frames",
  },
  twitter: {
    card: "summary",
    title: "MapFrame Studio - Premium Artistic Map Frames",
    description: "Transform your memories into artistry with personalized map frames",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="application-name" content="MapFrame Studio" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MapFrame Studio" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/icons/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#22c55e" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#22c55e" />

        <link rel="apple-touch-icon" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192x192.png" />

        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#22c55e" />
        <link rel="shortcut icon" href="/favicon.ico" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:url" content="https://mapframe.studio" />
        <meta name="twitter:title" content="MapFrame Studio" />
        <meta name="twitter:description" content="Transform your memories into artistry with personalized map frames" />
        <meta name="twitter:image" content="/icons/icon-192x192.png" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="MapFrame Studio" />
        <meta property="og:description" content="Transform your memories into artistry with personalized map frames" />
        <meta property="og:site_name" content="MapFrame Studio" />
        <meta property="og:url" content="https://mapframe.studio" />
        <meta property="og:image" content="/icons/icon-512x512.png" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
