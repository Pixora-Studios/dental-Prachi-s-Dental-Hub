"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"

const testimonials = [
  {
    name: "Sushree S.",
    text: "I had a very positive experience. My tooth extraction was smooth and painless. The clinic maintains excellent hygiene standards.",
    rating: 5,
  },
  {
    name: "Truptilata N.",
    text: "Dr. Prachi's professionalism, kindness, and expertise make her an outstanding dentist. Highly recommend!",
    rating: 5,
  },
  {
    name: "Laxmipriya J.",
    text: "The doctor is very professional and diligent in her work.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
            What Our Patients Say
          </h2>
          <p className="mt-4 text-text-muted">
            Hear from our satisfied patients about their experiences.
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
          className="grid gap-8 md:grid-cols-3"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Card className="h-full border-none shadow-sm relative pt-8">
                <div className="absolute -top-4 left-6 rounded-full bg-primary p-3 text-white">
                  <Quote className="h-5 w-5" />
                </div>
                <CardContent className="p-8">
                  <div className="mb-4 flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mb-6 italic text-text-muted leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="font-bold text-text-main">— {testimonial.name}</div>
                  <div className="mt-1 text-xs text-primary font-medium">Verified Patient</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
