import ForgotPasswordForm from '@/components/forgot-password-form'
import BubbleBackground from '@/components/bubble-background'
import { siteConfig } from "@/config/site";
import Link from 'next/link'
import Image from 'next/image'

export default function ForgotPasswordPage() {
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
      <ForgotPasswordForm />
    </>
  )
}