'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Petal {
  id: number
  x: number
  delay: number
  duration: number
  size: number
  rotation: number
  opacity: number
  type: 'circle' | 'oval' | 'diamond'
}

function PetalSVG({ type, size, color }: { type: string; size: number; color: string }) {
  if (type === 'oval') {
    return (
      <svg width={size} height={size * 1.5} viewBox="0 0 20 30">
        <ellipse cx="10" cy="15" rx="8" ry="13" fill={color} opacity="0.7" />
      </svg>
    )
  }
  if (type === 'diamond') {
    return (
      <svg width={size} height={size} viewBox="0 0 20 20">
        <polygon points="10,1 19,10 10,19 1,10" fill={color} opacity="0.6" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="8" fill={color} opacity="0.5" />
    </svg>
  )
}

export default function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 10,
      size: 6 + Math.random() * 12,
      rotation: Math.random() * 360,
      opacity: 0.3 + Math.random() * 0.5,
      type: ['circle', 'oval', 'diamond'][Math.floor(Math.random() * 3)] as 'circle' | 'oval' | 'diamond',
    }))
    setPetals(generated)
  }, [])

  const colors = ['#e8b4b8', '#d4a017', '#f0d48a', '#c9a0a4', '#f7d4b5']

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          style={{
            position: 'absolute',
            left: `${petal.x}%`,
            top: '-60px',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(petal.id) * 120, Math.cos(petal.id) * 80, 60],
            rotate: [petal.rotation, petal.rotation + 540],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <PetalSVG
            type={petal.type}
            size={petal.size}
            color={colors[petal.id % colors.length]}
          />
        </motion.div>
      ))}
    </div>
  )
}
