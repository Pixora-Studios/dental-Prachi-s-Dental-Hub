"use client"

import { siteConfig } from "@/config/site"
import { Phone, MessageCircle } from "lucide-react"

export function FloatingButtons() {
  return (
    <>
      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 md:bottom-8"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
      </a>

      {/* Sticky Call Now Bar (Mobile Only) */}
      <div className="fixed bottom-0 left-0 z-40 w-full bg-white border-t p-3 md:hidden">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex w-full items-center justify-center space-x-2 rounded-full bg-primary py-3 text-center font-bold text-white shadow-lg active:bg-primary-dark"
        >
          <Phone className="h-5 w-5" />
          <span>Call Now</span>
        </a>
      </div>
    </>
  )
}
