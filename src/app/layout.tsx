import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tenzin Rinchen - ML Engineer",
  description: "Machine Learning Engineer specializing in NLP and Computer Vision",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* ❌ REMOVE ANY NAVBAR HERE - it's now in page.tsx */}
        {children}
      </body>
    </html>
  )
}