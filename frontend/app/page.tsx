'use client'

import { useEffect, useState } from 'react'
import ApiTest from '@/components/ApiTest'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className="container">
      <div className="header">
        <h1>🚀 Saga</h1>
        <p>Modern Web Application</p>
        <div className="tech-stack">
          <span className="tech">Next.js</span>
          <span className="tech">TypeScript</span>
          <span className="tech">Go</span>
          <span className="tech">PostgreSQL</span>
        </div>
      </div>
      
      <ApiTest />
    </main>
  )
}