import type React from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { profile } from "@/lib/content"
import "./globals.css"

const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", variable: "--font-inter", weight: "100 900" })
const grotesk = localFont({ src: "./fonts/space-grotesk-latin-wght-normal.woff2", variable: "--font-grotesk", weight: "300 700" })

const title = "Aman Kumar Sah | Full-Stack Developer, Data Science & ML"
const description =
  "Portfolio of Aman Kumar Sah, a final-year Computer Science student in Kathmandu building full-stack, machine learning and data visualization projects."

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  authors: [{ name: profile.name, url: profile.site }],
  openGraph: { type: "website", url: profile.site, siteName: profile.name, title, description, images: [profile.photo] },
  twitter: { card: "summary", title, description, images: [profile.photo] },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = { width: "device-width", initialScale: 1 }

// Runs before first paint: applies the saved or system theme and enables scroll animations.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('theme')}catch(e){}if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')})()`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
