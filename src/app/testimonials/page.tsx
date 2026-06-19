"use client"

import { motion } from "framer-motion"
import { Star, Quote, CheckCircle2 } from "lucide-react"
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
  {
    name: "Rahul M.",
    text: "Extremely happy with the root canal treatment. Dr. Prachi explains everything clearly and makes you feel very comfortable.",
    rating: 5,
  },
  {
    name: "Priyanka S.",
    text: "Best dental clinic in Tamando. The staff is friendly and the clinic is super clean. My whitening results are amazing!",
    rating: 5,
  },
  {
    name: "Amit K.",
    text: "Very affordable pricing without compromising on quality. Dr. Prachi is patient and answers all your queries.",
    rating: 5,
  },
]

export default function TestimonialsPage() {
  return (
    <div className="pb-20">
      <section className="bg-surface py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl"
          >
            Patient Stories
          </motion.h1>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            We are proud to have helped many patients achieve their dream smiles. Here is what they have to say about their experience.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 3) * 0.1 }}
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
                    <div className="flex items-center justify-between border-t pt-4">
                      <div className="font-bold text-text-main">{testimonial.name}</div>
                      <div className="flex items-center space-x-1 text-xs text-primary font-medium">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Verified Patient</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
