import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sanjeevani Homoeo Clinic',
  description:
    'Professional homeopathy clinic for migraine, allergy, asthma, thyroid and chronic diseases.',
  keywords: [
    'Homeopathy Clinic',
    'Homeopathy Doctor',
    'Migraine Treatment',
    'Allergy Specialist',
    'Asthma Treatment',
    'Hair Fall Treatment'
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}