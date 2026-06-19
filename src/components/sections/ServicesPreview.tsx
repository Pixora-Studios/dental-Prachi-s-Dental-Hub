"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { ArrowRight } from "lucide-react"

const services = [
  {
    name: "General Dentistry",
    description: "Comprehensive oral health checkups and treatments for a healthy smile.",
    icon: "🦷",
  },
  {
    name: "Root Canal Treatment",
    description: "Painless procedures to save your natural teeth from infection.",
    icon: "🔬",
  },
  {
    name: "Tooth Extraction",
    description: "Safe and comfortable removal of damaged or problematic teeth.",
    icon: "🏥",
  },
  {
    name: "Teeth Cleaning",
    description: "Professional scaling and polishing to keep your gums healthy.",
    icon: "✨",
  },
  {
    name: "Dental Fillings",
    description: "Restoring decayed teeth with durable and aesthetic materials.",
    icon: "💎",
  },
  {
    name: "Teeth Whitening",
    description: "Brighten your smile with our professional whitening services.",
    icon: "🌟",
  },
]

export function ServicesPreview() {
  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-4 text-text-muted">
              Expert dental care tailored to your specific needs.
            </p>
          </div>
          <Link href="/services">
            <Button variant="outline">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Card className="h-full border-none shadow-sm transition-transform hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 text-4xl">{service.icon}</div>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                  <CardDescription className="pt-2">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
