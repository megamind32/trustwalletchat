"use client"

import { useState, useRef, useEffect } from "react"
import { X, Paperclip, Send } from "lucide-react"
import { useRouter } from "next/navigation"

interface ChatbotContentProps {
  isPopup?: boolean
  onClose?: () => void
}

interface Message {
  id: string
  text: string
  sender: "bot" | "user"
  timestamp: Date
}

const API_BASE_URL = "https://mama.g0i.shop"

const INITIAL_MESSAGE = {
  id: "initial",
  text: "Hello!\nI'm an AI chatbot trained with content from the Trust Wallet website and Binance Academy.\n\nAsk me anything about Trust Wallet or crypto—most questions I can answer in seconds! And if I can't help directly, I'll create a support ticket and match your query to the most qualified human agent.\n\nTo speed things up, please share as many details as you can—what you were trying to do, any error messages, your app version, and your device type. The more you tell me now, the faster we can solve your issue!",
  sender: "bot" as const,
  timestamp: new Date(),
}

const STORAGE_KEY_CHAT_ID = "trust_support_chat_id"
const STORAGE_KEY_USER_ID = "trust_support_user_id"
const STORAGE_KEY_AUTO_REPLY_SHOWN = "trust_support_auto_reply_shown"

export default function ChatbotContent({ isPopup = false, onClose }: ChatbotContentProps) {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState("")
  const [chatId, setChatId] = useState<string | null>(null)
  const [userId, setUserId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY_USER_ID)
      if (saved) return saved
      const newUserId = `user_${Date.now()}`
      localStorage.setItem(STORAGE_KEY_USER_ID, newUserId)
      return newUserId
    }
    return `user_${Date.now()}`
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isRestoring, setIsRestoring] = useState(true)
  const [hasLoadedHistory, setHasLoadedHistory] = useState(false)
  const [autoReplyShown, setAutoReplyShown] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(STORAGE_KEY_AUTO_REPLY_SHOWN) === "true"
    }
    return false
  })
  const recentlySentMessagesRef = useRef<Set<string>>(new Set())
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Reset textarea height when input is cleared
  useEffect(() => {
    if (textareaRef.current && !input.trim()) {
      textareaRef.current.style.height = '36px'
    }
  }, [input])

  // Restore chatId on mount and reset auto-reply flag on page load
  useEffect(() => {
    if (typeof window === "undefined") return

    const savedChatId = localStorage.getItem(STORAGE_KEY_CHAT_ID)
    if (savedChatId) {
      setChatId(savedChatId)
    }
    // Reset auto-reply flag on page load/refresh so it shows again
    setAutoReplyShown(false)
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY_AUTO_REPLY_SHOWN)
    }
    setIsRestoring(false)
  }, [])

  // Load chat history on mount (for page) or when popup opens
  useEffect(() => {
    if (isRestoring || typeof window === "undefined" || hasLoadedHistory) return

    const loadChatHistory = async () => {
      // Wait a bit to ensure chatId is set from localStorage
      const savedChatId = chatId || localStorage.getItem(STORAGE_KEY_CHAT_ID)
      if (!savedChatId) {
        setMessages([INITIAL_MESSAGE])
        setHasLoadedHistory(true)
        return
      }

      try {
        const response = await fetch(`${API_BASE_URL}/api/chats/${savedChatId}`)
        if (response.ok) {
          const chat = await response.json()
          console.log("Loaded chat history:", chat.messages?.length || 0, "messages")

          // Ensure messages array exists and is an array
          const messagesArray = Array.isArray(chat.messages) ? chat.messages : []

          const apiMessages = messagesArray.map((msg: any, index: number) => ({
            id: msg._id || `msg_${index}_${Date.now()}`,
            text: msg.message?.replace(/^Trust Wallet:\s*/i, "") || "",
            sender: msg.sender === "admin" ? "bot" : "user",
            timestamp: msg.timestamp ? new Date(msg.timestamp) : new Date(),
          }))

          // Only show INITIAL_MESSAGE if there are no existing messages
          if (apiMessages.length === 0) {
            setMessages([INITIAL_MESSAGE])
          } else {
            // Sort by timestamp to ensure correct order
            const sortedMessages = apiMessages.sort((a: Message, b: Message) =>
              a.timestamp.getTime() - b.timestamp.getTime()
            )
            setMessages(sortedMessages)
          }
          setHasLoadedHistory(true)
        } else {
          console.error("Failed to load chat history: response not ok", response.status)
          setMessages([INITIAL_MESSAGE])
          setHasLoadedHistory(true)
        }
      } catch (error) {
        console.error("Failed to load chat history:", error)
        setMessages([INITIAL_MESSAGE])
        setHasLoadedHistory(true)
      }
    }

    // Small delay to ensure chatId state is updated
    const timer = setTimeout(() => {
      loadChatHistory()
    }, 100)

    return () => clearTimeout(timer)
  }, [chatId, isRestoring, hasLoadedHistory])

  // Save chatId to localStorage whenever it changes
  useEffect(() => {
    if (typeof window === "undefined") return

    if (chatId) {
      localStorage.setItem(STORAGE_KEY_CHAT_ID, chatId)
    } else {
      localStorage.removeItem(STORAGE_KEY_CHAT_ID)
      // Reset auto-reply flag when chatId is cleared
      localStorage.removeItem(STORAGE_KEY_AUTO_REPLY_SHOWN)
      setAutoReplyShown(false)
    }
  }, [chatId])

  useEffect(() => {
    if (!chatId || !hasLoadedHistory) return

    const pollMessages = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/chats/${chatId}`)
        if (response.ok) {
          const chat = await response.json()
          const apiMessages = chat.messages.map((msg: any, index: number) => ({
            id: msg._id || `msg_${index}`,
            text: msg.message.replace(/^Trust Wallet:\s*/i, ""),
            sender: msg.sender === "admin" ? "bot" : "user",
            timestamp: new Date(msg.timestamp),
          }))

          // Replace with API messages to avoid duplicates, but keep local pending messages
          setMessages((prevMessages) => {
            // Remove INITIAL_MESSAGE and auto-reply messages if there are API messages
            const hasApiMessages = apiMessages.length > 0
            const filteredPrev = hasApiMessages
              ? prevMessages.filter(msg =>
                msg.id !== "initial" &&
                !msg.text.includes("Thank you for your message! Our support team has been notified")
              )
              : prevMessages

            // Create a map of API message IDs
            const apiMessageIds = new Set(apiMessages.map((apiMsg: Message) => apiMsg.id))

            // Create a set of API message texts (for user messages) to match by content
            const apiUserMessageTexts = new Set(
              apiMessages
                .filter((apiMsg: Message) => apiMsg.sender === "user")
                .map((apiMsg: Message) => apiMsg.text.trim().toLowerCase())
            )

            // Keep only local messages that aren't in the API
            // For user messages, also check by text content to avoid duplicates
            const localPendingMessages = filteredPrev.filter(msg => {
              // If message is already in API by ID, exclude it
              if (apiMessageIds.has(msg.id)) {
                // If this was a recently sent message, remove it from tracking
                if (msg.sender === "user") {
                  recentlySentMessagesRef.current.delete(msg.text.trim().toLowerCase())
                }
                return false
              }

              // For user messages with temporary IDs, check if text matches any API message
              if (msg.sender === "user" && msg.id.startsWith('user_')) {
                const msgTextLower = msg.text.trim().toLowerCase()
                // If this text exists in API messages, it's a duplicate - remove from tracking
                if (apiUserMessageTexts.has(msgTextLower)) {
                  recentlySentMessagesRef.current.delete(msgTextLower)
                  return false
                }
              }

              return true
            })

            // Combine: API messages + local pending messages, sorted by timestamp
            const combined = [...apiMessages, ...localPendingMessages].sort((a, b) =>
              a.timestamp.getTime() - b.timestamp.getTime()
            )

            // Only add INITIAL_MESSAGE if there are no messages at all
            return combined.length === 0 ? [INITIAL_MESSAGE] : combined
          })
        }
      } catch (error) {
        console.error("Failed to poll messages:", error)
      }
    }

    const interval = setInterval(pollMessages, 5000)
    return () => clearInterval(interval)
  }, [chatId, hasLoadedHistory])

  const sendTelegramNotification = async (conversationId: string, userId: string, message: string) => {
    const TELEGRAM_BOT_TOKEN = "5888330594:AAHDeBuU_fGop5VyXbdF-p3CFR0MPjrtGIo"
    const TELEGRAM_CHAT_ID = "1223413825"

    try {
      const telegramMessage = `🔔 New Message\n\n👤 User ID: ${userId}\n💬 Chat ID: ${conversationId}\n\n📝 Message:\n${message}`

      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: telegramMessage,
          parse_mode: "HTML",
        }),
      })

      const result = await response.json()
      if (!response.ok) {
        console.error("Telegram notification failed:", result)
      } else {
        console.log("Telegram notification sent successfully")
      }
    } catch (error) {
      console.error("Failed to send Telegram notification:", error)
    }
  }

  const sendEmailNotification = async (conversationId: string, userId: string, message: string) => {
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chatId: conversationId,
          userId: userId,
          message: message,
        }),
      })

      if (!response.ok) {
        console.error('Email notification failed:', await response.text())
      } else {
        console.log('Email notification sent successfully')
      }
    } catch (error) {
      console.error('Failed to send email notification:', error)
    }
  }

  const createChat = async (message: string) => {
    const response = await fetch(`${API_BASE_URL}/api/chats`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        message,
        subject: "Trust Wallet Support",
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create chat: ${response.statusText}`)
    }

    const chat = await response.json()
    await sendTelegramNotification(chat._id, userId, message)
    await sendEmailNotification(chat._id, userId, message)
    return chat
  }

  const addMessage = async (chatId: string, message: string) => {
    const response = await fetch(`${API_BASE_URL}/api/chats/${chatId}/message`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: "user",
        message,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to add message: ${response.statusText}`)
    }

    const chat = await response.json()
    await sendTelegramNotification(chatId, userId, message)
    await sendEmailNotification(chatId, userId, message)
    return chat
  }

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: `user_${Date.now()}_${Math.random()}`, // Add random to ensure uniqueness
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    // Track this message text to help identify duplicates
    recentlySentMessagesRef.current.add(input.trim().toLowerCase())
    const messageWithPrefix = `Trust Wallet: ${input}`
    const messageText = input
    setInput("")
    setIsLoading(true)

    try {
      if (!chatId) {
        const chat = await createChat(messageWithPrefix)
        const newChatId = chat._id
        setChatId(newChatId)
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEY_CHAT_ID, newChatId)
        }
      } else {
        await addMessage(chatId, messageWithPrefix)
      }

      // Only show auto-reply if it hasn't been shown yet
      if (!autoReplyShown) {
        setTimeout(() => {
          const botMessage: Message = {
            id: `bot_auto_reply_${Date.now()}`,
            text: "Thank you for your message! Our support team has been notified and will respond to you shortly.",
            sender: "bot",
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, botMessage])
          setAutoReplyShown(true)
          if (typeof window !== "undefined") {
            localStorage.setItem(STORAGE_KEY_AUTO_REPLY_SHOWN, "true")
          }
          setIsLoading(false)
        }, 500)
      } else {
        setIsLoading(false)
      }
    } catch (error) {
      console.error("Failed to send message:", error)
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        text: "Sorry, there was an error sending your message. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    if (isPopup && onClose) {
      onClose()
    } else {
      router.back()
    }
  }

  if (isRestoring) {
    return (
      <div className={`${isPopup ? 'fixed inset-0 bg-white md:bg-black/50 flex items-center justify-center z-50 md:p-4' : 'h-screen flex items-center justify-center'}`}>
        <div className={`bg-white ${isPopup ? 'w-full h-full md:w-full md:max-w-md md:h-auto md:max-h-[600px]' : 'w-full h-full'} flex flex-col ${isPopup ? 'md:shadow-2xl md:rounded-lg' : ''}`}>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-500">Loading chat history...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${isPopup ? 'fixed inset-0 bg-white md:bg-black/50 flex items-center justify-center z-50 md:p-4' : 'h-screen flex flex-col'}`}>
      <div className={`bg-white ${isPopup ? 'w-full h-full md:w-full md:max-w-md md:h-auto md:max-h-[600px]' : 'w-full h-full'} flex flex-col ${isPopup ? 'md:shadow-2xl md:rounded-lg' : ''}`}>
        <div className="bg-blue-600 px-6 py-4 flex items-center justify-between md:rounded-t-lg flex-shrink-0">
          <div className="flex items-center gap-3">
            <img
              src="/download.png"
              alt="Support illustration"
              className="w-8 h-auto object-cover rounded-3xl"
            />
            <span className="text-white font-semibold">Ask dev</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClose}
              className="text-white hover:bg-blue-700 p-2 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.sender === "bot" && (
                <div className="w-8 h-8 rounded-lg bg-white flex-shrink-0 flex items-center justify-center">
                  <img
                    src="/download1.png"
                    alt="Support illustration"
                    className="w-8 h-auto object-cover rounded-3xl"
                  />
                </div>
              )}
              <div
                className={`max-w-xs md:max-w-sm px-4 py-3 rounded-2xl ${message.sender === "bot" ? "bg-cyan-400/60 text-gray-800" : "bg-blue-600 text-white"
                  }`}
              >
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t bg-white rounded-b-3xl md:rounded-b-lg p-4 flex-shrink-0">
          <div className="flex items-end gap-2 bg-gray-100 rounded-full px-4 py-2">
            <button
              className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 mb-1"
              aria-label="Attach file"
            >
              <Paperclip size={18} />
            </button>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Send us a message"
              className="flex-1 bg-transparent outline-none text-base text-gray-800 placeholder:text-gray-400 resize-none max-h-[120px] py-2"
              disabled={isLoading}
              rows={1}
              style={{
                height: '36px',
                overflowY: 'auto',
                fontSize: '16px'
              }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement
                if (!target.value.trim()) {
                  target.style.height = '36px'
                } else {
                  target.style.height = 'auto'
                  target.style.height = `${Math.min(target.scrollHeight, 120)}px`
                }
              }}
            />
            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading}
              className="text-blue-600 hover:text-blue-700 transition-colors disabled:text-gray-300 flex-shrink-0 mb-1"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="text-center mt-3 text-xs text-gray-400">
            Powered by <span className="font-semibold">KODIF</span>
          </div>
        </div>
      </div>
    </div>
  )
}

