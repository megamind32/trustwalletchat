"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useChatbot } from "@/components/chatbot-provider"

export default function Header() {
  const { openChatbot } = useChatbot()
  const router = useRouter()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleChatbotClick = () => {
    if (isMobile) {
      router.push('/chat')
    } else {
      openChatbot()
    }
  }

  return (
    
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/trust.svg"
            alt="Support illustration"
            className="w-28 h-auto object-cover rounded-3xl"
          />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#" className="text-foreground hover:text-blue-600 transition">
            About
          </Link>
          <Link href="#" className="text-foreground hover:text-blue-600 transition">
            Articles
          </Link>
          <Link href="#" className="text-foreground hover:text-blue-600 transition">
            Topics
          </Link>
          <Link href="#" className="text-foreground hover:text-blue-600 transition">
            Blog
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            Message chatbot to access Priority Support →
          </span>
          <Button
          onClick={handleChatbotClick}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">Ask dev ⚡</Button>
        </div>
      </div>
    </header>
  )
}
