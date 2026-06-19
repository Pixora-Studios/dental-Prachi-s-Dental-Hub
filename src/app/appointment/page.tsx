"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { AppointmentForm } from "@/components/forms/AppointmentForm"

export default function AppointmentPage() {
  return (
    <div className="pb-20">
      <section className="bg-surface py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl"
          >
            Book Your Appointment
          </motion.h1>
          <p className="mt-4 text-text-muted">
            Fill in the form below and we'll confirm your slot shortly.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </div>
  )
}
