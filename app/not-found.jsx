import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { ChevronLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Link href="/dashboard">
          <Image
            src="/placeholder.svg?height=400&width=400"
            width={400}
            height={400}
            alt="404 Not Found"
            className="mx-auto mb-8"
          />
        </Link>
        <h1 className="text-4xl font-bold mb-4">
          Page not <span className="text-primary">found</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Oops! Looks like you followed a bad link. If you think this is a
          problem with us, please tell us.
        </p>
        <Button asChild>
          <Link href="/dashboard" className="inline-flex items-center">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Go back home
          </Link>
        </Button>
      </div>
    </main>
  )
}

