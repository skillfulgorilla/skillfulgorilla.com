import { type Metadata } from 'next'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - SkillfulGorilla',
    default: 'SkillfulGorilla - Useful software, built with AI',
  },
  description: 'A boutique AI-native studio shipping practical products that solve real-world problems.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-neutral-950 text-base antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
