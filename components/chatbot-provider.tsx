"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import ChatbotPopup from "@/components/chatbot-popup"

interface ChatbotContextType {
  isOpen: boolean
  openChatbot: () => void
  closeChatbot: () => void
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined)

export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ChatbotContext.Provider
      value={{
        isOpen,
        openChatbot: () => setIsOpen(true),
        closeChatbot: () => setIsOpen(false),
      }}
    >
      {children}
      <ChatbotPopup isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </ChatbotContext.Provider>
  )
}

export function useChatbot() {
  const context = useContext(ChatbotContext)
  if (context === undefined) {
    throw new Error("useChatbot must be used within a ChatbotProvider")
  }
  return context
}

