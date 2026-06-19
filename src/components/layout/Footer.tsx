import Link from "next/link"
import { siteConfig } from "@/config/site"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-surface">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold text-primary">{siteConfig.name}</h3>
            <p className="mb-4 text-sm text-text-muted">{siteConfig.tagline}</p>
            <div className="flex space-x-4">
              {/* Social icons could go here */}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>
                <Link href="/about" className="hover:text-primary">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary">Our Services</Link>
              </li>
              <li>
                <Link href="/appointment" className="hover:text-primary">Book Appointment</Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-primary">Testimonials</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-text-muted">
              <li className="flex items-start space-x-3">
                <MapPin className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-primary">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">
              Working Hours
            </h4>
            <div className="flex items-start space-x-3 text-sm text-text-muted">
              <Clock className="mt-0.5 h-4 w-4 text-primary shrink-0" />
              <span>{siteConfig.hours}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-text-muted">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
