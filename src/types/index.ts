export interface Service {
  id: string
  name: string
  description: string
  benefits: string[]
  faq: {
    question: string
    answer: string
  }
  icon?: string
}

export interface Testimonial {
  id: string
  name: string
  text: string
  rating: number
  isVerified: boolean
}

export interface FAQ {
  question: string
  answer: string
}
