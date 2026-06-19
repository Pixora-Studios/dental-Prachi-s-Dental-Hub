"use client"

import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Accordion } from "@/components/ui/Accordion"

const services = [
  {
    id: "1",
    name: "General Dentistry",
    description: "Our general dentistry services are designed to maintain your overall oral health and prevent future dental issues.",
    benefits: ["Comprehensive Exams", "Oral Cancer Screenings", "Digital X-rays"],
    icon: "🦷",
    faq: {
      question: "How often should I have a general checkup?",
      answer: "We recommend a comprehensive exam every six months to catch potential issues early."
    }
  },
  {
    id: "2",
    name: "Dental Checkups & X-rays",
    description: "Detailed examinations using low-radiation digital X-rays to get a complete picture of your dental health.",
    benefits: ["Early detection of cavities", "Assessment of jaw health", "Precise diagnosis"],
    icon: "📸",
    faq: {
      question: "Are dental X-rays safe?",
      answer: "Yes, we use digital X-rays which emit significantly less radiation than traditional film X-rays."
    }
  },
  {
    id: "3",
    name: "Tooth Extraction",
    description: "Safe and gentle removal of teeth that are severely decayed, damaged, or causing overcrowding.",
    benefits: ["Pain relief", "Prevention of infection spread", "Quick recovery"],
    icon: "🏥",
    faq: {
      question: "Is tooth extraction painful?",
      answer: "We use local anesthesia to ensure the procedure is painless. You'll only feel some pressure."
    }
  },
  {
    id: "4",
    name: "Root Canal Treatment",
    description: "Saving your natural teeth by removing infected pulp and sealing the canal to prevent further damage.",
    benefits: ["Saves natural tooth", "Eliminates toothache", "Restores biting force"],
    icon: "🔬",
    faq: {
      question: "How many sittings are required for a root canal?",
      answer: "Most root canals can be completed in 1-2 sittings depending on the complexity of the infection."
    }
  },
  {
    id: "5",
    name: "Teeth Cleaning & Scaling",
    description: "Professional cleaning to remove plaque and tartar buildup that regular brushing cannot reach.",
    benefits: ["Prevents gum disease", "Removes stains", "Freshens breath"],
    icon: "✨",
    faq: {
      question: "Does scaling make teeth loose?",
      answer: "No, scaling removes tartar that causes gum disease. It actually helps strengthen the support of your teeth."
    }
  },
  {
    id: "6",
    name: "Dental Fillings",
    description: "Repairing cavities with tooth-colored composite materials for a natural look and durable protection.",
    benefits: ["Restores tooth structure", "Prevents further decay", "Natural appearance"],
    icon: "💎",
    faq: {
      question: "How long do composite fillings last?",
      answer: "With good oral hygiene, composite fillings typically last 7-10 years or more."
    }
  },
  {
    id: "7",
    name: "Teeth Whitening",
    description: "Safe, professional whitening treatments to brighten your smile and remove stubborn stains.",
    benefits: ["Immediate results", "Long-lasting brightness", "Boosts confidence"],
    icon: "🌟",
    faq: {
      question: "Does whitening damage tooth enamel?",
      answer: "Professional whitening under a dentist's supervision is safe and does not damage enamel."
    }
  },
  {
    id: "8",
    name: "Cosmetic Dentistry",
    description: "Enhancing the appearance of your smile through various aesthetic procedures and treatments.",
    benefits: ["Corrects alignment", "Fixes chips/gaps", "Personalized smile design"],
    icon: "🎭",
    faq: {
      question: "What is a smile makeover?",
      answer: "A smile makeover is a customized plan combining multiple cosmetic procedures to achieve your ideal smile."
    }
  },
  {
    id: "9",
    name: "Pediatric Dentistry",
    description: "Specialized dental care for children in a friendly, fun, and non-threatening environment.",
    benefits: ["Child-friendly approach", "Habit counseling", "Preventive treatments"],
    icon: "👶",
    faq: {
      question: "When should a child's first dental visit be?",
      answer: "By their first birthday or when their first tooth appears, whichever comes first."
    }
  },
  {
    id: "10",
    name: "Preventive Dental Care",
    description: "Proactive treatments like sealants and fluoride to protect teeth before problems occur.",
    benefits: ["Reduces risk of cavities", "Saves future costs", "Promotes lifelong health"],
    icon: "🛡️",
    faq: {
      question: "What are dental sealants?",
      answer: "Sealants are thin coatings applied to the chewing surfaces of back teeth to prevent decay."
    }
  },
]

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="bg-surface py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl"
          >
            Our Dental Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-text-muted"
          >
            We offer a comprehensive range of dental treatments using the latest technology and techniques.
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 2) * 0.1 }}
              >
                <Card className="h-full flex flex-col">
                  <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                    <span className="text-4xl">{service.icon}</span>
                    <CardTitle>{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="mb-6 text-text-muted">{service.description}</p>
                    <div className="mb-6">
                      <h4 className="mb-3 font-bold text-sm uppercase tracking-wider text-primary">Benefits:</h4>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center text-sm text-text-muted">
                            <span className="mr-2 text-primary">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-auto border-t pt-4">
                      <Accordion items={[service.faq]} />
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
