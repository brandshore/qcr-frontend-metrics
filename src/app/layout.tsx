import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { QueryProvider } from "@/providers/query-provider"
import { FloatingActions } from "@/components/floating-actions"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "QCR Metrics Dashboard",
  description: "Quantum Computing Research Metrics and Analytics Platform",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "QCR Metrics Dashboard",
    description: "Quantum Computing Research Metrics and Analytics Platform",
    images: ["/qcr-logo.png"],
    siteName: "QC Repository",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <QueryProvider>
          <div className="min-h-screen bg-background">
            <Navigation />
            <main>{children}</main>
            <FloatingActions />
          </div>
        </QueryProvider>
      </body>
    </html>
  )
}
