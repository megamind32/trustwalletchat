"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import ChatbotPopup from "@/components/chatbot-popup"

interface ContactCard {
  id: number
  title: string
  description: string
  buttonText: string
  image: string
}

const contactCards: ContactCard[] = [
  {
    id: 1,
    title: "Bug Bounty",
    description: "Help us maintain security and earn rewards for vulnerability discoveries",
    buttonText: "Report Vulnerability",
    image: "/contact1.svg",
  },
  {
    id: 2,
    title: "List a Token",
    description: "Submit your token for review and potential listing on Trust Wallet",
    buttonText: "Submit Token",
    image: "/contact2.svg",
  },
  {
    id: 3,
    title: "Launchpool Listing",
    description: "Apply for featured placement in Trust Wallet's Launchpool program",
    buttonText: "Apply Now",
    image: "/contact3.svg",
  },
]

export default function ContactSection() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12">Contact us for:</h2>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {contactCards.map((card) => (
          <div
            key={card.id}
            className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center"
          >
            <img
              src={card.image || "/placeholder.svg"}
              alt={card.title}
              className="w-24 h-24 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold text-foreground mb-2">{card.title}</h3>
            <p className="text-muted-foreground text-sm mb-6">{card.description}</p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 mt-auto">
              {card.buttonText}
            </Button>
          </div>
        ))}
      </div>

      <div className="bg-blue-600 rounded-3xl p-8 md:p-12 flex items-center justify-between gap-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white">Now what you are looking for?</h3>
        <Button
          onClick={() => setIsChatbotOpen(true)}
          className="bg-white hover:bg-gray-100 text-blue-600 rounded-full px-6 font-semibold whitespace-nowrap"
        >
          Ask dev
        </Button>
      </div>

      <ChatbotPopup isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />
    </section>
  )
}
