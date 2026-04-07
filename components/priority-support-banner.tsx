"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useChatbot } from "@/components/chatbot-provider"

export default function PrioritySupportBanner() {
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
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-blue-100 border border-blue-300 rounded-3xl p-8 md:p-12 flex items-center justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">Priority Support</h2>
          <p className="text-blue-600 text-sm md:text-base">for holders of 50+ $TWT</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Button 
          onClick={handleChatbotClick}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">Ask dev ⚡</Button>
          <span className="text-xs text-blue-600">Verification required</span>
        </div>
      </div>
    </section>
  )
}
