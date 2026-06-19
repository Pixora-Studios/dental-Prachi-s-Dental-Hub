export const siteConfig = {
  name: process.env.NEXT_PUBLIC_CLINIC_NAME || "Prachi's Dental Hub",
  tagline: "Your Smile, Our Priority",
  phone: process.env.NEXT_PUBLIC_PHONE || "+919124885806",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919124885806",
  email: process.env.NEXT_PUBLIC_DOCTOR_EMAIL || "debiduttaacharya.dev@gmail.com",
  address: process.env.NEXT_PUBLIC_ADDRESS || "Tamando Bazar, Naragoda, Bhubaneswar, Odisha 751028",
  googleMapsUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "https://maps.app.goo.gl/WTDxEC28DjADEcxk6",
  googleMapIframe: process.env.NEXT_PUBLIC_GOOGLE_MAP_IFRAME || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3743.488772289852!2d85.7497424!3d20.2385542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a99541d8a533%3A0xd03727ba00982bdc!2sPrachi's%20Dental%20Hub!5e0!3m2!1sen!2sin!4v1781898214343!5m2!1sen!2sin",
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000",
  apiSecret: process.env.NEXT_PUBLIC_API_SECRET || "SECRET_KEY_FOR_JWT",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  hours: "Mon – Sat: 10:00 AM – 8:00 PM",
  seo: {
    title: "Prachi's Dental Hub | Best Dental Clinic in Tamando, Bhubaneswar",
    description: "Prachi's Dental Hub provides quality dental care including tooth extraction, root canal, dental cleaning, cosmetic dentistry, and family dental services in Tamando, Bhubaneswar.",
    keywords: ["Dental Clinic Bhubaneswar", "Dentist Tamando", "Dental Care Odisha", "Tooth Extraction", "Root Canal Treatment", "Dental Cleaning", "Dental Clinic Near Me"],
  },
}
