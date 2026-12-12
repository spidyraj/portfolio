/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { playPixelClick, playPixelPowerUp, playStudioChime } from '../utils/pixelAudio'

const ThemeContext = createContext({
  theme: 'studio',
  isPixel: false,
  soundEnabled: true,
  toggleTheme: () => {},
  toggleSound: () => {},
  playSfx: () => {},
})

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'studio'
    return localStorage.getItem('portfolio-theme') || 'studio'
  })

  const [soundEnabled, setSoundEnabled] = useState(() => {
    if (typeof window === 'undefined') return true
    const saved = localStorage.getItem('portfolio-pixel-sfx')
    return saved === null ? true : saved === 'true'
  })

  const isPixel = theme === 'pixel'

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('portfolio-pixel-sfx', String(soundEnabled))
  }, [soundEnabled])

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'studio' ? 'pixel' : 'studio'
      if (next === 'pixel') {
        playPixelPowerUp(soundEnabled)
      } else {
        playStudioChime(soundEnabled)
      }
      return next
    })
  }

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev
      if (next) playPixelClick(true)
      return next
    })
  }

  const playSfx = () => {
    if (isPixel && soundEnabled) {
      playPixelClick(true)
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isPixel,
        soundEnabled,
        toggleTheme,
        toggleSound,
        playSfx,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
