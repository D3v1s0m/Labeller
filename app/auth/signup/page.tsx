import AuthForm from '@/components/auth-form'
import BubbleBackground from '@/components/bubble-background'
import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '@/config/site'

export default function SignupPage() {
  return (
    <>
      <BubbleBackground />
      <div className="flex items-center gap-2 p-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={siteConfig.logo}
            alt={siteConfig.name}
            width={32}
            height={32}
            className="rounded-sm"
          />
          <span className="text-lg font-bold text-gray-800 dark:text-white">{siteConfig.name}</span>
        </Link>
        
      </div>
      <AuthForm type="signup" />
    </>
  )
}