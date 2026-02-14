'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { profiles } from '@/lib/data'

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % profiles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen flex items-center justify-center px-6">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 bg-ember/5 rounded-full blur-3xl" />
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-6xl"
      >
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full ring-4 ring-ember shadow-glow-orange-lg flex-shrink-0">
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

        <div className="text-left md:text-left text-center">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 tracking-tight">
            Anuj Waghmare
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-text-muted mb-6">
            Web Developer & Digital Artist
          </p>
          <p className="text-base sm:text-lg text-text-muted mb-8 md:mb-12 max-w-2xl">
            Building systems with clarity. Creating art with intention.
          </p>
          
          <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
            <button
              onClick={() => scrollToSection('artworks')}
              className="px-6 md:px-8 py-2 md:py-3 text-sm md:text-base bg-transparent border border-ember text-ember hover:bg-ember hover:text-bg-dark transition-all duration-300 ease-out hover:shadow-glow-orange"
            >
              View Artwork
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 md:px-8 py-2 md:py-3 text-sm md:text-base bg-ember text-bg-dark hover:bg-amber transition-all duration-300 ease-out hover:shadow-glow-orange"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 md:px-8 py-2 md:py-3 text-sm md:text-base bg-transparent border border-ember text-ember hover:bg-ember hover:text-bg-dark transition-all duration-300 ease-out hover:shadow-glow-orange"
            >
              Contact
            </button>
            <a
              href="https://drive.google.com/uc?export=download&id=1xXgk_Bubs_Yiyi6K9TiUFTWQSNP0USp1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 md:px-8 py-2 md:py-3 text-sm md:text-base bg-ember text-bg-dark hover:bg-amber transition-all duration-300 ease-out hover:shadow-glow-orange inline-block"
            >
              Resume
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
