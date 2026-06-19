import Link from "next/link"
import { Button } from "@/components/ui/Button"

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-8 text-8xl">🦷</div>
      <h1 className="mb-4 text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
        404 - Page Not Found
      </h1>
      <p className="mb-8 max-w-md text-lg text-text-muted">
        Oops! It seems like this page has been "extracted". Let's get you back to
        the clinic for some proper care.
      </p>
      <Link href="/">
        <Button size="lg">Go Back Home</Button>
      </Link>
    </div>
  )
}
