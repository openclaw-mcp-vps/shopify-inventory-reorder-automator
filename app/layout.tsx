import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify Inventory Reorder Automator — Auto-reorder before stockouts happen',
  description: 'Connects to Shopify to track sales velocity and automatically creates purchase orders with suppliers when inventory hits calculated reorder points.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6cc95f3c-514e-46b9-a758-03134bd00cda"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
