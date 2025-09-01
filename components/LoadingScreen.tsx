'use client'

import { useState, useEffect } from 'react'
import SougenLogo from './SougenLogo'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsVisible(false), 500)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(interval)
  }, [])

  if (!isVisible) return null

  return (
    <div 
      className={`sc-df9972ce-0 ethdOb fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${progress >= 100 ? 'opacity-0' : 'opacity-100'}`}>
      <div className="sc-df9972ce-1 bWZVvJ">
        <SougenLogo />
      </div>
      <div className="sc-df9972ce-2 csldHG loadProgBar">
        <div 
          className="sc-df9972ce-3 eccpQd"
          style={{ transform: `scaleX(${progress / 100}) translateZ(0)` }}
        />
      </div>
    </div>
  )
}
