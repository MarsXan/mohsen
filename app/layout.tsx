import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono, Sora } from "next/font/google"
import "./globals.css"

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const display = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })

export const metadata: Metadata = {
  title: "Mohsen Mokhtari - Senior Software Engineer & Technical Lead",
  description:
    "Portfolio of Mohsen Mokhtari, a senior software engineer and technical lead with 10+ years building products across backend, web, and mobile, now focused on applied AI.",
  generator: "Mohsen Mokhtari",
}

export const viewport: Viewport = {
  themeColor: "#f4f6fb",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
