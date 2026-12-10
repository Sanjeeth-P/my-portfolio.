import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sanjeeth Pisupati - Mechanical Design Engineer Portfolio",
  description:
    "Professional portfolio showcasing mechanical design engineering projects, CAD modeling, and robotics systems integration",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <style>{`
html {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

/* Improve touch targets for mobile */
@media (max-width: 768px) {
  button, a {
    min-height: 44px;
    min-width: 44px;
  }
}

/* Ensure videos are properly sized */
video {
  max-width: 100%;
  height: auto;
}
        `}</style>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
