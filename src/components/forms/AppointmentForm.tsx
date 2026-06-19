"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion } from "framer-motion"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { siteConfig } from "@/config/site"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"

const formSchema = z.object({
  patientName: z.string().min(2, "Name must be at least 2 characters"),
  patientPhone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  reason: z.string().min(5, "Please provide a reason for your visit"),
})

type FormValues = z.infer<typeof formSchema>

export function AppointmentForm() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientName: "",
      patientPhone: "",
      email: "",
      date: "",
      time: "",
      reason: "",
    },
  })

  const timeSlots = []
  for (let hour = 10; hour < 20; hour++) {
    const period = hour >= 12 ? "PM" : "AM"
    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour)
    timeSlots.push(`${displayHour}:00 ${period}`)
    timeSlots.push(`${displayHour}:30 ${period}`)
  }

  const onSubmit = async (data: FormValues) => {
    setStatus("loading")
    try {
      const res = await fetch(`${siteConfig.backendUrl}/api/trigger-appointment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiSecret: siteConfig.apiSecret,
          clinicName: siteConfig.name,
          doctorEmail: siteConfig.email,
          patientName: data.patientName,
          patientPhone: data.patientPhone,
          date: data.date,
          time: data.time,
          reason: data.reason,
        }),
      })

      if (res.ok) {
        setStatus("success")
        reset()
      } else {
        setStatus("error")
      }
    } catch (error) {
      setStatus("error")
    }
  }

  const today = new Date().toISOString().split("T")[0]

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="border-green-100 bg-green-50 text-center">
          <CardContent className="pt-8">
            <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-500" />
            <h2 className="mb-2 text-2xl font-bold text-green-800">Request Sent!</h2>
            <p className="mb-6 text-green-700">
              Appointment request sent! The clinic will contact you shortly to confirm.
            </p>
            <Button
              onClick={() => setStatus("idle")}
              className="bg-green-600 hover:bg-green-700"
            >
              Book Another Appointment
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <Card>
      <CardContent className="pt-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Patient Name*</label>
              <Input
                placeholder="Your full name"
                {...register("patientName")}
                className={errors.patientName ? "border-red-500" : ""}
              />
              {errors.patientName && (
                <p className="text-xs text-red-500">{errors.patientName.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number*</label>
              <Input
                placeholder="10-digit number"
                type="tel"
                {...register("patientPhone")}
                className={errors.patientPhone ? "border-red-500" : ""}
              />
              {errors.patientPhone && (
                <p className="text-xs text-red-500">{errors.patientPhone.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email (Optional)</label>
            <Input
              placeholder="your@email.com"
              type="email"
              {...register("email")}
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Preferred Date*</label>
              <Input
                type="date"
                min={today}
                {...register("date")}
                className={errors.date ? "border-red-500" : ""}
              />
              {errors.date && (
                <p className="text-xs text-red-500">{errors.date.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Preferred Time*</label>
              <select
                className={`flex h-12 w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.time ? "border-red-500 ring-red-500" : ""
                }`}
                {...register("time")}
              >
                <option value="">Select a time</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p className="text-xs text-red-500">{errors.time.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Reason for Visit*</label>
            <Textarea
              placeholder="E.g., Checkup, Tooth pain, Cleaning..."
              {...register("reason")}
              className={errors.reason ? "border-red-500" : ""}
            />
            {errors.reason && (
              <p className="text-xs text-red-500">{errors.reason.message}</p>
            )}
          </div>

          {status === "error" && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-xl">
              <AlertCircle className="h-5 w-5" />
              <span className="text-sm">
                Something went wrong. Please call us directly at {siteConfig.phone}
              </span>
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={status === "loading"}
            size="lg"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Confirm Appointment Request"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
