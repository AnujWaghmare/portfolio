'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function FloatingAlien() {
  const [position, setPosition] = useState({ x: 20, y: 20 })

  useEffect(() => {
    const moveAlien = () => {
      const newX = Math.random() * 80 + 10
      const newY = Math.random() * 80 + 10
      setPosition({ x: newX, y: newY })
    }

    const interval = setInterval(moveAlien, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="fixed pointer-events-none z-10 transition-all duration-[8000ms] ease-in-out hidden md:block"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
    >
      <Image
        src="/alien/alien.png"
        alt="Floating Alien"
        width={80}
        height={80}
        className="opacity-70 animate-pulse"
      />
    </div>
  )
}
