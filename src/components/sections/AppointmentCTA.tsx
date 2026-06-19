"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"

export function AppointmentCTA() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-white md:px-16 md:py-24"
        >
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">
              Ready to Book Your Visit?
            </h2>
            <p className="mb-10 text-lg text-white/90 md:text-xl">
              Take the first step towards a healthier, brighter smile today.
              Our team is ready to provide you with the best dental care.
            </p>
            <Link href="/appointment">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Book Your Appointment Now
              </Button>
            </Link>
          </div>

          {/* Decorative shapes */}
          <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-white/10" />
        </motion.div>
      </div>
    </section>
  )
}
