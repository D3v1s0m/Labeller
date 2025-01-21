'use client'

import { useState, useEffect } from 'react'
import { Shield, AlertTriangle, Smartphone, Mail } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"

type MFAStatus = 'disabled' | 'enabled'
type MFAMethod = 'app' | 'sms' | 'email'

export default function MFAPage() {
  const [mfaStatus, setMfaStatus] = useState<MFAStatus>('disabled')
  const [mfaMethod, setMfaMethod] = useState<MFAMethod>('app')
  const [step, setStep] = useState(1)
  const [verificationCode, setVerificationCode] = useState('')

  useEffect(() => {
    // Fetch MFA status from backend
    const fetchMFAStatus = async () => {
      // Simulated API call
      const response = await new Promise<MFAStatus>((resolve) =>
        setTimeout(() => resolve('disabled'), 1000)
      )
      setMfaStatus(response)
    }
    fetchMFAStatus()
  }, [])

  const handleEnableMFA = () => {
    setStep(2)
  }

  const handleVerifyAndEnable = async () => {
    // Simulated API call to verify and enable MFA
    await new Promise(resolve => setTimeout(resolve, 1000))
    setMfaStatus('enabled')
    setStep(1)
    toast({
      title: "MFA Enabled",
      description: "Multi-factor authentication has been successfully enabled.",
    })
  }

  const handleDisableMFA = async () => {
    // Simulated API call to disable MFA
    await new Promise(resolve => setTimeout(resolve, 1000))
    setMfaStatus('disabled')
    toast({
      title: "MFA Disabled",
      description: "Multi-factor authentication has been disabled.",
    })
  }

  return (
    <div className="space-y-6 pt-10 px-6"> {/* Add top padding and horizontal padding */}
      <h1 className="text-3xl font-bold">Multi-Factor Authentication</h1>
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>MFA Status</CardTitle>
            <CardDescription>Manage your account's multi-factor authentication settings.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              {mfaStatus === 'enabled' ? (
                <>
                  <Shield className="h-5 w-5 text-green-500" />
                  <span>MFA is enabled. Your account is secured.</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  <span>MFA is disabled. Enable MFA to enhance account security.</span>
                </>
              )}
            </div>
          </CardContent>
          <CardFooter>
            {mfaStatus === 'disabled' ? (
              <Button onClick={handleEnableMFA}>Enable MFA</Button>
            ) : (
              <Button variant="destructive" onClick={handleDisableMFA}>Disable MFA</Button>
            )}
          </CardFooter>
        </Card>
      )}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Enable MFA</CardTitle>
            <CardDescription>Choose your preferred MFA method.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={mfaMethod} onValueChange={(value: MFAMethod) => setMfaMethod(value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="app" id="app" />
                <Label htmlFor="app">Authenticator App</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sms" id="sms" />
                <Label htmlFor="sms">SMS</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="email" id="email" />
                <Label htmlFor="email">Email</Label>
              </div>
            </RadioGroup>
            {mfaMethod === 'app' && (
              <div className="space-y-2">
                <div className="bg-muted aspect-square w-48 flex items-center justify-center">
                  QR Code Placeholder
                </div>
                <Input
                  type="text"
                  placeholder="Enter verification code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                />
              </div>
            )}
            {(mfaMethod === 'sms' || mfaMethod === 'email') && (
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="Enter verification code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                />
                <Button variant="outline">Resend Code</Button>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={handleVerifyAndEnable}>Verify and Enable MFA</Button>
          </CardFooter>
        </Card>
      )}
    </div>
  )
}
