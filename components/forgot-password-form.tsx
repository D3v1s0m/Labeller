'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useSearchParams } from 'next/navigation'

export default function ForgotPasswordForm() {
  const searchParams = useSearchParams()
  
  const [email, setEmail] = useState(searchParams.get('email') || '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Add your password reset logic here
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-start">
          <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-primary">
            ← Back to sign in
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-semibold text-center mb-8">
            Forgot password?
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Your Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Reset password
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

