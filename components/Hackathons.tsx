'use client'

import { useState } from 'react'
import { hackathons } from '@/lib/data'

export default function Hackathons() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="hackathons" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Hackathons</h2>
        
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-text-muted/20" />
          
          <div className="space-y-12">
            {hackathons.map((hackathon) => (
              <div
                key={hackathon.id}
                className="relative pl-20"
                onMouseEnter={() => setHoveredId(hackathon.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className={`
                  absolute left-6 w-4 h-4 rounded-full border-2 border-ember bg-bg-dark
                  transition-all duration-300 ease-out
                  ${hoveredId === hackathon.id ? 'shadow-glow-orange scale-150' : ''}
                `} />
                
                <div className="bg-bg-card p-6 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{hackathon.name}</h3>
                    <span className="text-text-muted text-sm">{hackathon.year}</span>
                  </div>
                  <p className="text-text-muted mb-2">{hackathon.role}</p>
                  <span className={`
                    inline-block px-3 py-1 text-sm rounded
                    ${hackathon.result === 'Winner' ? 'bg-ember/20 text-ember' : ''}
                    ${hackathon.result === 'Finalist' ? 'bg-amber/20 text-amber' : ''}
                    ${hackathon.result === 'Participant' ? 'bg-text-muted/20 text-text-muted' : ''}
                  `}>
                    {hackathon.result}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
          <a
            href="https://drive.google.com/drive/folders/1f6vJAg0ZHeHh2ro2N4qJqLjjWFSv_h2F?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-ember text-bg-dark hover:bg-amber transition-all duration-300 ease-out hover:shadow-glow-orange"
          >
            View Hackathon Certificates
          </a>
        </div>
      </div>
    </section>
  )
}
