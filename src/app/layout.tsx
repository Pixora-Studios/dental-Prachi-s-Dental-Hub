import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { siteConfig } from "@/config/site"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FloatingButtons } from "@/components/layout/FloatingButtons"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": siteConfig.name,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.split(',').slice(0, 2).join(',').trim(),
      "addressLocality": siteConfig.address.split(',').slice(-2, -1)[0]?.trim() || "Bhubaneswar",
      "addressRegion": siteConfig.address.split(',').slice(-1)[0]?.trim().split(' ')[0] || "Odisha",
      "postalCode": siteConfig.address.match(/\d{6}/)?.[0] || "751028",
      "addressCountry": "IN"
    },
    "telephone": siteConfig.phone,
    "openingHours": "Mo-Sa 10:00-20:00",
    "url": siteConfig.siteUrl
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans text-text-main bg-white antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  )
}
