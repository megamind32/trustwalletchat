"use client"

import { useState } from "react"
import ChatbotPopup from "@/components/chatbot-popup"

interface BenefitItem {
  icon: string
  title: string
  description: string
}

const benefits: BenefitItem[] = [
  {
    icon: "🎫",
    title: "Priority Support",
    description: "Tickets prioritized above standard support",
  },
  {
    icon: "🤖",
    title: "AI Transaction Checker",
    description: "Check transactions with premium chatbot",
  },
  {
    icon: "✨",
    title: "More Tools Coming Soon",
    description: "New features for easier crypto experience",
  },
]

export default function PremiumSupportCTA() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 md:p-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="inline-block bg-blue-800 rounded-full px-4 py-1 text-white text-sm mb-6">
              Only For TWT Holders
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Unlock Premium Support with TWT</h2>
            <p className="text-blue-100 mb-8">Priority support, AI tools, and Premium features with 50+ TWT</p>
            <button 
            onClick={() => setIsChatbotOpen(true)}
            className="bg-white hover:bg-gray-100 text-blue-600 font-semibold px-6 py-3 rounded-full transition">
              Ask dev ⚡
            </button>
          </div>

          <div className="space-y-4">
            <div className="text-white mb-6">
              <span className="inline-block bg-pink-500 rounded-full px-3 py-1 text-sm font-semibold">
                50+ TWT Required
              </span>
            </div>
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-blue-800 bg-opacity-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{benefit.icon}</span>
                  <div>
                    <h3 className="text-white font-semibold">{benefit.title}</h3>
                    <p className="text-blue-100 text-sm">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ChatbotPopup isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />
    </section>
  )
}
