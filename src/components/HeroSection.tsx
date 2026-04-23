'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])

  const springScale = useSpring(scale, { stiffness: 100, damping: 30 })

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
    },
  }

  return (
    <section ref={ref} id="hero" className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* Deep background */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 30% 20%, rgba(139,58,82,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(212,160,23,0.08) 0%, transparent 60%)',
          scale: springScale,
        }}
      />

      {/* Background photo layer */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: y1, scale: springScale }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '-20%',
            backgroundImage: 'url(/photos/hero-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.25,
            filter: 'sepia(30%) brightness(0.6)',
          }}
        />
        {/* Dark vignette */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 20%, rgba(10,8,4,0.8) 100%)',
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,8,4,0.3) 0%, transparent 30%, transparent 70%, rgba(10,8,4,0.9) 100%)',
        }} />
      </motion.div>

      {/* Floating orbs */}
      <motion.div
        style={{
          position: 'absolute', width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,160,23,0.06) 0%, transparent 70%)',
          top: '10%', left: '5%',
          y: y2,
        }}
      />
      <motion.div
        style={{
          position: 'absolute', width: 300, height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,58,82,0.08) 0%, transparent 70%)',
          bottom: '10%', right: '5%',
          y: y3,
        }}
      />

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-[15%] left-[8%] opacity-30"
        variants={floatingVariants}
        animate="animate"
        style={{ y: y2 }}
      >
        <svg width="80" height="80" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#d4a017" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="#d4a017" strokeWidth="0.3" strokeDasharray="3 5" />
          <path d="M50,5 L95,50 L50,95 L5,50 Z" fill="none" stroke="#d4a017" strokeWidth="0.4" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] right-[8%] opacity-25"
        animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ y: y3 }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <path d="M50,10 C50,10 70,30 90,50 C70,70 50,90 50,90 C50,90 30,70 10,50 C30,30 50,10 50,10" fill="none" stroke="#d4a017" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="8" fill="none" stroke="#d4a017" strokeWidth="0.5" />
        </svg>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-20 flex flex-col items-center text-center px-4"
        style={{ y: textY, opacity }}
      >
        {/* Occasion label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center gap-4 mb-8"
        >
          <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to right, transparent, #d4a017)' }} />
          <span style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            letterSpacing: '0.5em',
            color: 'rgba(212,160,23,0.7)',
            textTransform: 'uppercase',
          }}>
            The Wedding of
          </span>
          <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to left, transparent, #d4a017)' }} />
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <h1
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(60px, 12vw, 120px)',
              color: '#d4a017',
              lineHeight: 1,
              filter: 'drop-shadow(0 4px 40px rgba(212,160,23,0.4))',
            }}
          >
            Reza
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center gap-6 my-2"
        >
          <div style={{ height: '1px', width: '80px', background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.4))' }} />
          <svg width="30" height="30" viewBox="0 0 30 30">
            <path d="M15,2 C15,2 22,8 28,15 C22,22 15,28 15,28 C15,28 8,22 2,15 C8,8 15,2 15,2 Z" fill="none" stroke="#d4a017" strokeWidth="0.8" />
            <circle cx="15" cy="15" r="4" fill="rgba(212,160,23,0.4)" />
          </svg>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', color: 'rgba(212,160,23,0.8)', fontStyle: 'italic' }}>&amp;</span>
          <svg width="30" height="30" viewBox="0 0 30 30" style={{ transform: 'rotate(180deg)' }}>
            <path d="M15,2 C15,2 22,8 28,15 C22,22 15,28 15,28 C15,28 8,22 2,15 C8,8 15,2 15,2 Z" fill="none" stroke="#d4a017" strokeWidth="0.8" />
            <circle cx="15" cy="15" r="4" fill="rgba(212,160,23,0.4)" />
          </svg>
          <div style={{ height: '1px', width: '80px', background: 'linear-gradient(to left, transparent, rgba(212,160,23,0.4))' }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <h1
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(60px, 12vw, 120px)',
              color: '#d4a017',
              lineHeight: 1,
              filter: 'drop-shadow(0 4px 40px rgba(212,160,23,0.4))',
            }}
          >
            Callista
          </h1>
        </motion.div>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '13px',
            letterSpacing: '0.4em',
            color: 'rgba(250,245,228,0.6)',
            textTransform: 'uppercase',
          }}>
            Sabtu, 14 Juni 2025
          </p>
          <div style={{ height: '1px', width: '200px', background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.5), transparent)' }} />
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: '15px',
            letterSpacing: '0.2em',
            color: 'rgba(212,160,23,0.7)',
            fontStyle: 'italic',
          }}>
            The Mulia Hotel, Jakarta
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-[-180px] flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '9px',
              letterSpacing: '0.4em',
              color: 'rgba(212,160,23,0.4)',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}>Scroll</p>
            <svg width="14" height="24" viewBox="0 0 14 24" style={{ margin: '0 auto', display: 'block' }}>
              <rect x="1" y="1" width="12" height="22" rx="6" fill="none" stroke="rgba(212,160,23,0.3)" strokeWidth="1" />
              <motion.circle
                cx="7" cy="6" r="2.5" fill="#d4a017"
                animate={{ cy: [6, 16, 6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
