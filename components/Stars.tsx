'use client'

import { useEffect, useState } from 'react'

interface Star {
  id: number
  left: string
  animationDuration: string
  animationDelay: string
  size: number
}

export default function Stars() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = []
      for (let i = 0; i < 50; i++) {
        newStars.push({
          id: i,
          left: `${Math.random() * 100}%`,
          animationDuration: `${15 + Math.random() * 20}s`,
          animationDelay: `${Math.random() * 10}s`,
          size: i < 2 ? Math.random() * 3 + 2 : Math.random() * 2 + 1,
        })
      }
      setStars(newStars)
    }
    generateStars()
  }, [])

  const isLight = typeof document !== 'undefined' && document.documentElement.classList.contains('light')

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute animate-fall"
          style={{
            left: star.left,
            top: '-10px',
            animationDuration: star.animationDuration,
            animationDelay: star.animationDelay,
          }}
        >
          <div
            className={`star-bg rounded-full animate-twinkle ${
              star.id < 2 ? 'opacity-100' : 'opacity-80'
            }`}
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: star.id < 2 
                ? `0 0 ${star.size * 4}px rgba(55, 65, 81, 0.8), 0 0 ${star.size * 6}px rgba(55, 65, 81, 0.5)`
                : `0 0 ${star.size * 2}px rgba(55, 65, 81, 0.6)`,
            }}
          />
        </div>
      ))}
    </div>
  )
}
