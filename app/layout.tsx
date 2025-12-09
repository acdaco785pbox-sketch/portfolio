// app/layout.tsx
import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Arabela Claire — Portfolio',
  description: 'Portfolio of Arabela Claire, Computer Science student',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Fonts & icon kit */}
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Abril+Fatface&display=swap" rel="stylesheet" />
        <script src="https://kit.fontawesome.com/7b1b9f8c3a.js" crossOrigin="anonymous"></script>
        {/* If you prefer the CDN css for icons (optional): */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
