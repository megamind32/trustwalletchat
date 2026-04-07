"use client"

import ChatbotContent from "./chatbot-content"

interface ChatbotPopupProps {
  isOpen: boolean
  onClose: () => void
}

export default function ChatbotPopup({ isOpen, onClose }: ChatbotPopupProps) {
  if (!isOpen) return null

  return <ChatbotContent isPopup={true} onClose={onClose} />
}
