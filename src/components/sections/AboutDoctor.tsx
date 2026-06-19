"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import Link from "next/link"

export function AboutDoctor() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-surface relative">
               <div className="absolute inset-0 flex items-center justify-center text-primary/20 italic">
                 <Image
                   src="/doctor-placeholder.jpg"
                   alt="Dr. Prachi"
                   fill
                   className="object-cover"
                   placeholder="blur"
                   blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/+F9PQAI8AKpT8680AAAAABJRU5ErkJggg=="
                 />
               </div>
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-primary/10 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              Meet Dr. Prachi
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-text-muted">
              With a commitment to excellence and a passion for dental health, Dr. Prachi leads
              our clinic with a patient-first philosophy. She believes that every patient
              deserves personalized care in a comfortable and stress-free environment.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-text-muted">
              Dr. Prachi's expertise spans from preventive care to complex restorative
              procedures, always ensuring that the latest technology and highest hygiene
              standards are maintained.
            </p>
            <Link href="/about">
              <Button>Learn More About Our Clinic</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
