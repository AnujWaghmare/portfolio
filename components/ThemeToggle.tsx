'use client'

import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
    }
  }, [isDark])

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="fixed top-6 right-6 z-50 p-4 transition-all duration-300"
      aria-label="Toggle theme"
    >
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
      >
        {/* Bulb glass */}
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z"
          fill={isDark ? '#4a4a4a' : '#fbbf24'}
          className="transition-colors duration-300"
        />
        {/* Bulb base */}
        <path
          d="M9 18h6v1H9v-1zm0 2h6v1c0 .55-.45 1-1 1h-4c-.55 0-1-.45-1-1v-1z"
          fill={isDark ? '#2a2a2a' : '#92400e'}
          className="transition-colors duration-300"
        />
        {/* Glow effect when light mode */}
        {!isDark && (
          <>
            <circle cx="12" cy="9" r="9" fill="#fbbf24" opacity="0.2" />
            <circle cx="12" cy="9" r="11" fill="#fbbf24" opacity="0.1" />
          </>
        )}
      </svg>
    </button>
  )
}
