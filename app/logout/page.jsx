'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LogoutPage() {
  const router = useRouter()

  useEffect(() => {
    // Perform logout actions here (e.g., clear local storage, cookies, etc.)
    localStorage.removeItem('token') // Example: remove auth token

    // Redirect to home page after logout
    router.push('/')
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <p className="text-xl text-gray-800 dark:text-white">Logging out...</p>
    </div>
  )
}

