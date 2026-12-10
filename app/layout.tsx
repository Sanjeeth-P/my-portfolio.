import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "S V Sanjeeth Mithra Pisupati | Mechanical & Mechatronics Design Engineer",
  description:
    "Portfolio of mechanical and mechatronics design engineering work across autonomous robotics, industrial machinery, marine recovery, and commercial electronic enclosures.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-background">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
