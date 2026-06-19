"use client"

import { Accordion } from "@/components/ui/Accordion"

const faqs = [
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring any previous dental records, a list of medications you are currently taking, and a valid ID.",
  },
  {
    question: "Do you offer emergency dental services?",
    answer: "Yes, we prioritize dental emergencies. Please call us immediately if you are experiencing severe pain or a dental injury.",
  },
  {
    question: "How often should I visit the dentist?",
    answer: "For most patients, we recommend a checkup and cleaning every six months to maintain optimal oral health.",
  },
  {
    question: "Are root canal treatments painful?",
    answer: "Modern root canal procedures are very similar to getting a deep filling and are typically painless thanks to local anesthesia.",
  },
  {
    question: "How long does a teeth whitening treatment take?",
    answer: "In-office teeth whitening usually takes about 60 to 90 minutes and provides immediate results.",
  },
  {
    question: "Is there an age limit for pediatric dentistry?",
    answer: "We treat children of all ages, starting from their first tooth or first birthday, as recommended by dental associations.",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-text-muted">
            Find answers to common questions about our services and procedures.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  )
}
