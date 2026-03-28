"use client"
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Progress bar fills over 6.2s
    const start = performance.now()
    const duration = 6200

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min((elapsed / duration) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        requestAnimationFrame(tick)
      }
    }
    requestAnimationFrame(tick)

    // Fade out at 6.5s, unmount at 7s
    const fadeTimer = setTimeout(() => setFadeOut(true), 6500)
    const doneTimer = setTimeout(() => onComplete(), 7000)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <div className={`loader-wrapper ${fadeOut ? 'loader-fadeout' : ''}`}>
      {/* Particle dots */}
      {[...Array(20)].map((_, i) => (
        <span key={i} className="loader-particle" style={{
          '--x': `${Math.random() * 100}%`,
          '--y': `${Math.random() * 100}%`,
          '--d': `${(Math.random() * 4 + 1).toFixed(2)}s`,
          '--s': `${(Math.random() * 6 + 3).toFixed(1)}px`,
        }} />
      ))}

      {/* Outer spinning rings */}
      <div className="loader-ring loader-ring-1" />
      <div className="loader-ring loader-ring-2" />
      <div className="loader-ring loader-ring-3" />

      {/* Center content */}
      <div className="loader-center">
        <div className="loader-logo-wrap">
          <Image src="/logo.png" alt="Logo" width={100} height={100} className="loader-logo" priority />
          <div className="loader-logo-glow" />
        </div>
        <p className="loader-name">Stephen Onucheyo</p>
        <p className="loader-sub">Software Engineer</p>
      </div>

      {/* Progress bar */}
      <div className="loader-bar-track">
        <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
        <div className="loader-bar-glow" style={{ left: `${progress}%` }} />
      </div>
      <p className="loader-pct">{Math.round(progress)}%</p>
    </div>
  )
}
