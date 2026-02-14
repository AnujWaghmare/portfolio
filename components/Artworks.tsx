'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Modal from './Modal'
import { artworks } from '@/lib/data'

export default function Artworks() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showQR, setShowQR] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % artworks.length
        if (scrollRef.current) {
          const scrollAmount = next * (300 + 32)
          scrollRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' })
        }
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="artworks" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Artworks</h2>
        
        <div ref={scrollRef} className="relative overflow-x-auto scroll-snap-x scrollbar-hide pb-8">
          <div className="flex gap-8 px-4">
            {artworks.map((art, index) => (
              <div
                key={art.id}
                className="scroll-snap-center flex-shrink-0 w-[300px] relative group"
              >
                <div 
                  onClick={() => setShowQR(true)}
                  className={`
                  relative bg-bg-card rounded-lg overflow-hidden cursor-pointer
                  transition-all duration-700 ease-out
                  ring-2 shadow-glow-orange-lg
                  ${
                    index === currentIndex
                      ? 'ring-ember opacity-100 scale-105'
                      : 'ring-ember/30 opacity-70'
                  }
                `}>
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                  </div>
                  
                  <div className={`
                    absolute inset-0 bg-gradient-to-t from-bg-dark/90 to-transparent
                    flex items-end p-4
                    transition-opacity duration-300
                    ${
                      index === currentIndex ? 'opacity-100' : 'opacity-0'
                    }
                  `}>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{art.title}</h3>
                      <p className="text-text-muted text-sm">{art.year}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <p className="text-center text-text-muted mt-8">Scroll to explore →</p>
      </div>

      <Modal isOpen={showQR} onClose={() => setShowQR(false)}>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-6">Follow on Instagram</h2>
          <div className="relative w-64 h-64 mx-auto mb-6">
            <Image
              src="/instagram/qr-code.png"
              alt="Instagram QR Code"
              fill
              className="object-contain"
            />
          </div>
          <a
            href="https://www.instagram.com/anuj_w04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-ember text-bg-dark hover:bg-amber transition-all duration-300"
          >
            Instagram Handle
          </a>
        </div>
      </Modal>
    </section>
  )
}
