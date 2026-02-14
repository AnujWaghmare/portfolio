'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { profiles } from '@/lib/data'

export default function ProfileCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % profiles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Profile</h2>
        
        <div className="flex justify-center">
          <div className="relative w-64 h-64 rounded-full ring-4 ring-ember shadow-glow-orange-lg">
            {profiles.map((profile, index) => (
              <div
                key={profile.id}
                className={`absolute inset-0 rounded-full overflow-hidden transition-opacity duration-1000 ${
                  index === currentIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Image
                  src={profile.image}
                  alt={`Profile ${profile.id}`}
                  fill
                  className="object-cover"
                  sizes="256px"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
