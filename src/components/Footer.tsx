'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Footer() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <footer className="relative py-32 overflow-hidden">
      {/* Gradient top fade */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '200px',
        background: 'linear-gradient(to bottom, rgba(10,8,4,0), rgba(10,8,4,1))',
        pointerEvents: 'none',
      }} />

      {/* Large BG monogram */}
      <div style={{
        position: 'absolute',
        bottom: '-80px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: "'Great Vibes', cursive",
        fontSize: '50vw',
        color: 'rgba(212,160,23,0.015)',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
        lineHeight: 1,
      }}>
        R&C
      </div>

      <div ref={ref} className="max-w-2xl mx-auto px-6 text-center relative z-10">
        {/* Top ornament */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1 }}
          style={{
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.4), transparent)',
            marginBottom: '48px',
          }}
        />

        {/* Script names */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(52px, 10vw, 80px)',
            color: '#d4a017',
            filter: 'drop-shadow(0 0 40px rgba(212,160,23,0.3))',
            lineHeight: 1.1,
          }}
        >
          Reza & Callista
        </motion.h2>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '11px',
            letterSpacing: '0.5em',
            color: 'rgba(212,160,23,0.5)',
            textTransform: 'uppercase',
            marginTop: '16px',
          }}
        >
          14 · 06 · 2025
        </motion.p>

        {/* Closing message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '18px',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'rgba(250,245,228,0.5)',
            lineHeight: 1.8,
            maxWidth: '480px',
            margin: '32px auto 0',
          }}
        >
          "Terima kasih telah menjadi bagian dari momen paling indah dalam hidup kami."
        </motion.p>

        {/* Divider */}
        <motion.div
          className="flex items-center justify-center gap-4 my-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.3))' }} />
          <svg width="20" height="20" viewBox="0 0 20 20">
            <path d="M10,2 C10,2 15,6 18,10 C15,14 10,18 10,18 C10,18 5,14 2,10 C5,6 10,2 10,2 Z"
              fill="none" stroke="rgba(212,160,23,0.4)" strokeWidth="0.6" />
            <circle cx="10" cy="10" r="3" fill="rgba(212,160,23,0.2)" />
          </svg>
          <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to left, transparent, rgba(212,160,23,0.3))' }} />
        </motion.div>

        {/* Credit */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            letterSpacing: '0.3em',
            color: 'rgba(250,245,228,0.15)',
            textTransform: 'uppercase',
          }}>
            Made with 💛 · Wedding Invitation © 2025
          </p>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '9px',
            letterSpacing: '0.2em',
            color: 'rgba(212,160,23,0.2)',
            marginTop: '6px',
          }}>
            Designed & Built with Next.js + Framer Motion
          </p>
        </motion.div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.9 }}
          style={{
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.2), transparent)',
            marginTop: '48px',
          }}
        />
      </div>
    </footer>
  )
}
