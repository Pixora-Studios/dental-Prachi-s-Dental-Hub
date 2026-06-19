"use client"

import { motion } from "framer-motion"
import { Shield, Award, Sparkles, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"

const reasons = [
  {
    icon: Award,
    title: "Experienced Doctor",
    description: "Dr. Prachi provides expert care with years of specialized experience.",
  },
  {
    icon: Shield,
    title: "Painless Treatment",
    description: "Modern techniques and gentle care to ensure your comfort throughout.",
  },
  {
    icon: Sparkles,
    title: "Hygienic Equipment",
    description: "We follow strict sterilization protocols for your safety and health.",
  },
  {
    icon: Heart,
    title: "Family Friendly",
    description: "A welcoming environment for patients of all ages, from kids to seniors.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mt-4 text-text-muted">
            We are dedicated to providing the best dental experience for our patients.
          </p>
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
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Card className="h-full transition-shadow hover:shadow-md border-none bg-surface">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <reason.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-text-main">{reason.title}</h3>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {reason.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
