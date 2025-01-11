import AuthForm from '@/components/auth-form'
import BubbleBackground from '@/components/bubble-background'
import Navbar from '@/components/navbar'

export default function SignupPage() {
  return (
    <>
      <BubbleBackground />
      <Navbar />
      <AuthForm type="signup" />
    </>
  )
}

