import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import type React from "react"
import ClientLayout from "./client-layout"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Emergency Alert System",
  description: "Demonstration of crime reporting and simulated emergency alerts",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        <div role="note" className="bg-amber-950 px-4 py-3 text-center text-sm text-amber-100">Demo only — alerts are simulated and do not contact emergency services. Do not enter real personal information. In an emergency, contact your local emergency services directly.</div>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
