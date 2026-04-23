'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'reveal' | 'done'>('loading')

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timer)
          setTimeout(() => setPhase('reveal'), 300)
          setTimeout(() => {
            setPhase('done')
            setTimeout(onComplete, 800)
          }, 2200)
          return 100
        }
        return p + Math.random() * 8
      })
    }, 80)
    return () => clearInterval(timer)
  }, [onComplete])

  const rings = [160, 200, 240, 280]

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: '#0a0804' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Ambient glow */}
          <div
            style={{
              position: 'absolute',
              width: '600px',
              height: '600px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* Animated rings */}
          {rings.map((size, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: size,
                height: size,
                borderRadius: '50%',
                border: '1px solid rgba(212,160,23,0.15)',
                top: '50%',
                left: '50%',
                marginTop: -size / 2,
                marginLeft: -size / 2,
              }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360, scale: [1, 1.05, 1] }}
              transition={{ duration: 10 + i * 3, repeat: Infinity, ease: 'linear' }}
            />
          ))}

          {/* Center monogram */}
          <motion.div
            className="relative flex flex-col items-center z-10"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Diamond ornament top */}
            <motion.div
              animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ marginBottom: '12px' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="#d4a017" strokeWidth="0.8" />
                <polygon points="12,6 18,12 12,18 6,12" fill="rgba(212,160,23,0.2)" stroke="#d4a017" strokeWidth="0.5" />
              </svg>
            </motion.div>

            {/* Main script */}
            <motion.h1
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: 'clamp(52px, 10vw, 86px)',
                color: '#d4a017',
                letterSpacing: '0.02em',
                lineHeight: 1,
                filter: 'drop-shadow(0 0 30px rgba(212,160,23,0.5))',
              }}
              animate={{
                filter: [
                  'drop-shadow(0 0 20px rgba(212,160,23,0.4))',
                  'drop-shadow(0 0 50px rgba(212,160,23,0.8))',
                  'drop-shadow(0 0 20px rgba(212,160,23,0.4))',
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              R & C
            </motion.h1>

            <motion.p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '10px',
                letterSpacing: '0.5em',
                color: 'rgba(212,160,23,0.6)',
                marginTop: '8px',
                textTransform: 'uppercase',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Wedding Invitation
            </motion.p>
          </motion.div>

          {/* Progress bar */}
          <div style={{ position: 'absolute', bottom: '60px', width: '200px' }}>
            <div style={{ width: '100%', height: '1px', background: 'rgba(212,160,23,0.15)', borderRadius: '1px' }}>
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(to right, transparent, #d4a017, #f0d48a)',
                  borderRadius: '1px',
                }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <motion.p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '9px',
                letterSpacing: '0.3em',
                color: 'rgba(212,160,23,0.4)',
                textAlign: 'center',
                marginTop: '10px',
              }}
            >
              {Math.min(Math.round(progress), 100)}%
            </motion.p>
          </div>

          {/* Corner ornaments */}
          {['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'].map((pos, i) => (
            <motion.div
              key={i}
              className={`absolute ${pos}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <svg width="40" height="40" viewBox="0 0 40 40" style={{ transform: `rotate(${i * 90}deg)` }}>
                <path d="M2,2 L2,14 M2,2 L14,2" stroke="#d4a017" strokeWidth="0.8" fill="none" />
                <circle cx="2" cy="2" r="1.5" fill="#d4a017" opacity="0.6" />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
