import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ChatbotProvider } from '@/components/chatbot-provider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: 'Trust Wallet Support',
  description: 'Get instant help with Trust Wallet and crypto. Our AI chatbot answers questions about wallets, transactions, and security in seconds.',
  generator: 'v0.app',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Trust Wallet Support - Instant Help & AI Chatbot',
    description: 'Get instant help with Trust Wallet and crypto. Our AI chatbot answers questions about wallets, transactions, and security in seconds.',
    url: 'https://trustwallet.com/support',
    siteName: 'Trust Wallet',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Trust Wallet Support',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trust Wallet Support - Instant Help & AI Chatbot',
    description: 'Get instant help with Trust Wallet and crypto. Our AI chatbot answers questions about wallets, transactions, and security in seconds.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ChatbotProvider>
          {children}
        </ChatbotProvider>
        <Analytics />
      </body>
    </html>
  )
}
