import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dan Trevor Matovu - AI Developer',
  description: 'AI Developer specializing in machine learning, intelligent automation, and multi-agent systems. Based in Kampala, Uganda.',
  keywords: 'AI Developer, Machine Learning, Python, Uganda, Kampala, Artificial Intelligence',
  authors: [{ name: 'Dan Trevor Matovu' }],
  creator: 'Dan Trevor Matovu',
  openGraph: {
    title: 'Dan Trevor Matovu - AI Developer',
    description: 'AI Developer specializing in machine learning, intelligent automation, and multi-agent systems.',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Dan Trevor Matovu Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dan Trevor Matovu - AI Developer',
    description: 'AI Developer specializing in machine learning, intelligent automation, and multi-agent systems.',
    creator: '@danteindrex',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&family=Rubik:wght@400;600&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className={`${inter.className} sougen-body`}>
        {children}
      </body>
    </html>
  )
}