"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { siteConfig } from "@/config/site"
import { Card, CardContent } from "@/components/ui/Card"

export default function AboutPage() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-surface py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl"
          >
            About {siteConfig.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-text-muted"
          >
            Dedicated to providing the highest quality dental care in Bhubaneswar.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-3xl font-bold text-text-main">Our Story</h2>
              <p className="mb-4 text-lg leading-relaxed text-text-muted">
                {siteConfig.name} was founded with a simple mission: to make quality dental
                care accessible, comfortable, and personalized for every resident of
                Bhubaneswar.
              </p>
              <p className="text-lg leading-relaxed text-text-muted">
                We understand that visiting the dentist can be stressful for many. That's why
                we've designed our clinic to be a welcoming space where patients are treated
                with compassion and respect.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid gap-6 sm:grid-cols-2"
            >
              <Card className="bg-primary/5 border-none">
                <CardContent className="p-6">
                  <h3 className="mb-2 font-bold text-primary">Our Mission</h3>
                  <p className="text-sm text-text-muted">
                    Providing affordable, quality dental care with compassion.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-accent/5 border-none">
                <CardContent className="p-6">
                  <h3 className="mb-2 font-bold text-accent">Our Vision</h3>
                  <p className="text-sm text-text-muted">
                    To be the most trusted dental clinic in Bhubaneswar.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="bg-surface py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Patient-First", desc: "Your comfort and needs are our top priority in every treatment plan." },
              { title: "Hygiene Standards", desc: "We follow international protocols for sterilization and clinic cleanliness." },
              { title: "Modern Equipment", desc: "Utilizing latest dental technology for precise and painless procedures." },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-bold text-primary shadow-sm">
                  {i + 1}
                </div>
                <h3 className="mb-2 font-bold text-text-main">{pillar.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Card */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border bg-white shadow-sm lg:flex">
            <div className="relative h-64 w-full lg:h-auto lg:w-1/3">
              <Image
                src="/doctor-placeholder.jpg"
                alt="Dr. Prachi"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8 lg:w-2/3 lg:p-12">
              <h2 className="mb-2 text-3xl font-bold text-text-main">Dr. Prachi</h2>
              <p className="mb-6 font-medium text-primary uppercase tracking-wider">Lead Dentist</p>
              <p className="mb-6 text-lg text-text-muted leading-relaxed">
                Dr. Prachi is a highly skilled dental surgeon with a focus on family
                dentistry and patient education. Her approach combines clinical excellence
                with a gentle chairside manner, ensuring even the most anxious patients
                feel at ease.
              </p>
              <div className="grid gap-4 sm:grid-cols-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span>Expert in Painless Extractions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span>Certified in Cosmetic Dentistry</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span>Pediatric Specialist</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span>10+ Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
