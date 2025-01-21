'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/navbar'
import ContactForm from '@/components/contact-form'
import Footer from '@/components/footer'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Mail, Zap, Shield, Users, ArrowRight, Clock, Filter, Tag } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function HomePage() {
  const [isLoggedOut, setIsLoggedOut] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('loggedOut') === 'true') {
      setIsLoggedOut(true)
      // Remove the query parameter
      router.replace('/')
    }
  }, [router])

  const features = [
    { 
      title: "AI-Powered Classification", 
      description: "Our advanced AI algorithms categorize your emails with high accuracy.",
      icon: Zap
    },
    { 
      title: "Custom Labeling", 
      description: "Create and apply custom labels that suit your specific needs.",
      icon: Tag
    },
    { 
      title: "Bulk Processing", 
      description: "Efficiently label thousands of emails in a single day.",
      icon: Filter
    },
    { 
      title: "Time-Saving", 
      description: "Spend less time organizing and more time on what matters.",
      icon: Clock
    },
  ]

  const teamMembers = [
    { name: "Om Choksi", role: " Software developer", image: "/avatars/alex.jpg" },
    { name: "Saptarshi Mukherjee", role: "UI/UX Designer", image: "/avatars/sarah.jpg" },
    { name: "Aakash Bhowmick", role: "Lead Developer", image: "/avatars/michael.jpg" },
    { name: "Supratik Pal", role: " Project Researcher", image: "/avatars/emily.jpg" },
    { name: "Subhradip Bodhak ", role: "Project Researcher", image: "/avatars/david.jpg" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      {isLoggedOut && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Success!</strong>
          <span className="block sm:inline"> You have been successfully logged out.</span>
        </div>
      )}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                Intelligent Email Labeling for Modern Inboxes
              </h1>
              <p className="text-xl mb-8 text-gray-600 dark:text-gray-300">
                Automatically categorize and label your emails. Handle 1000+ emails a day with ease.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                  <a href="#features">Explore Features</a>
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" asChild>
                  <a href="/auth/signup">Get Started</a>
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float animation-delay-2000"></div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">Powerful Email Management Features</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    <feature.icon className="h-10 w-10 text-blue-600 mb-4" />
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Labeller Section */}
        <section className="py-20 bg-blue-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">Why Choose Labeller?</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <ArrowRight className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                    <p className="text-gray-600 dark:text-gray-300">Efficiently handle 1000+ emails per day with smart categorization</p>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                    <p className="text-gray-600 dark:text-gray-300">Customizable labeling system that adapts to your workflow</p>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                    <p className="text-gray-600 dark:text-gray-300">AI-powered suggestions improve over time for better accuracy</p>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                    <p className="text-gray-600 dark:text-gray-300">Seamless integration with popular email clients and services</p>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg transform rotate-3 scale-105"></div>
                <Card className="relative z-10">
                  <CardHeader>
                    <CardTitle>Boost Your Productivity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Labeller transforms your inbox into a well-organized workspace. Say goodbye to email overwhelm and hello to effortless email management.
                    </p>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Start Labeling Now</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">Meet Our Team</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className="text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="pt-6">
                    <Avatar className="w-24 h-24 mx-auto mb-4">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-lg text-gray-800 dark:text-white">{member.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{member.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Inbox?</h2>
            <p className="text-xl mb-8">Join thousands of users who have revolutionized their email management with Labeller.</p>
          <Button size="lg" variant="outline" className="text-black border-white hover:bg-white hover:text-blue-600" asChild>
          <a href="/auth/signup">Start Your Free Trial</a>
          </Button>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">Get in Touch</h2>
              <Card>
                <CardContent className="pt-6">
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

