"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/Button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-sky-50 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left"
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-text-main sm:text-5xl lg:text-6xl">
              Healthy Smiles <span className="text-primary">Start Here</span>
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-text-muted md:text-xl">
              Professional, caring, and hygienic dental care for your entire family in Bhubaneswar.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Link href="/appointment">
                <Button size="lg" className="w-full sm:w-auto">
                  Book Appointment
                </Button>
              </Link>
              <a href={`tel:${siteConfig.phone}`}>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Call Now
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mx-auto max-w-[500px] lg:max-w-none"
          >
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full fill-primary/10"
            >
              <path
                d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,76.4,-44.7C83.7,-31.3,87.1,-15.7,86.2,-0.5C85.3,14.7,80.1,29.3,71.5,42.1C62.8,54.8,50.7,65.6,36.8,72.4C22.9,79.2,7.2,82,-8.1,80.6C-23.4,79.2,-38.3,73.6,-51.2,64.2C-64.1,54.8,-75,41.6,-80.4,26.7C-85.8,11.8,-85.7,-4.8,-80.9,-20.1C-76.1,-35.4,-66.6,-49.4,-53.9,-56.9C-41.2,-64.4,-25.3,-65.4,-10.3,-72.6C4.7,-79.8,19.4,-93.2,34.7,-88.4C44.7,-85.2,44.7,-76.4,44.7,-76.4Z"
                transform="translate(100 100)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                width="200"
                height="200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-48 w-48 text-primary"
              >
                <path d="M7 12c.5 0 1-.5 1-1V8c0-.5-.5-1-1-1s-1 .5-1 1v3c0 .5.5 1 1 1Z" />
                <path d="M17 12c.5 0 1-.5 1-1V8c0-.5-.5-1-1-1s-1 .5-1 1v3c0 .5.5 1 1 1Z" />
                <path d="M4.5 15c.5 1.5 2.5 3 7.5 3s7-1.5 7.5-3" />
                <path d="M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10-4.5 10-10 10Z" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
