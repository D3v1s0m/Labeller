'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'

export default function LogoutPage() {
  const router = useRouter()
  const [time, setTime] = useState(3)

  useEffect(() => {
    async function logout() {
      await signOut({ redirect: false })
    }

    logout()

    const intervalId = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime > 0) {
          return prevTime - 1
        } else {
          clearInterval(intervalId)
          router.push('/')
          return 0
        }
      })
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <p className="text-xl text-gray-800 dark:text-white">Logging out...</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">Redirecting to home page in {time} seconds</p>
    </div>
  )
}

