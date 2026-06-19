"use client"

import { siteConfig } from "@/config/site"
import { MapPin } from "lucide-react"

export function MapSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-main">
            Find Us
          </h2>
          <p className="mt-4 text-text-muted">
            Visit our clinic at Tamando Bazar, Bhubaneswar.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
          <div className="aspect-[16/9] w-full">
            <iframe
              src={siteConfig.googleMapIframe}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            />
          </div>
          <div className="flex flex-col items-center justify-center p-8 text-center md:flex-row md:gap-4">
            <MapPin className="mb-2 h-6 w-6 text-primary md:mb-0" />
            <span className="text-lg font-medium text-text-main">
              {siteConfig.address}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
