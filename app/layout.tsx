import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "FAIRFLIP – Provably Fair Randomness",
  description: "On-chain coin-flip dApp powered by Pyth Entropy",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground font-mono antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
