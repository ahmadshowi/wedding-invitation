'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface EventCardProps {
  icon: string
  type: string
  date: string
  time: string
  venue: string
  address: string
  delay: number
}

function EventCard({ icon, type, date, time, venue, address, delay }: EventCardProps) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative glass-card hover-glow"
      style={{
        borderRadius: '20px',
        padding: '40px 32px',
        transition: 'all 0.4s ease',
        overflow: 'hidden',
      }}
    >
      {/* Corner ornaments */}
      {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos}`}
          style={{
            width: '30px',
            height: '30px',
            borderTop: i < 2 ? '1px solid rgba(212,160,23,0.4)' : 'none',
            borderBottom: i >= 2 ? '1px solid rgba(212,160,23,0.4)' : 'none',
            borderLeft: i % 2 === 0 ? '1px solid rgba(212,160,23,0.4)' : 'none',
            borderRight: i % 2 !== 0 ? '1px solid rgba(212,160,23,0.4)' : 'none',
            borderRadius: i === 0 ? '0 0 6px 0' : i === 1 ? '0 0 0 6px' : i === 2 ? '0 6px 0 0' : '6px 0 0 0',
          }}
        />
      ))}

      {/* Icon */}
      <motion.div
        className="mb-6"
        animate={{ scale: isHovered ? 1.1 : 1, rotate: isHovered ? [0, -5, 5, 0] : 0 }}
        transition={{ duration: 0.4 }}
      >
        <span style={{ fontSize: '42px' }}>{icon}</span>
      </motion.div>

      {/* Event type */}
      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '10px',
        letterSpacing: '0.5em',
        color: 'rgba(212,160,23,0.6)',
        textTransform: 'uppercase',
        marginBottom: '8px',
      }}>
        {type}
      </p>

      <h3 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '28px',
        fontWeight: 500,
        color: '#faf5e4',
        marginBottom: '20px',
      }}>
        {venue}
      </h3>

      <div style={{ height: '1px', background: 'linear-gradient(to right, rgba(212,160,23,0.4), transparent)', marginBottom: '20px' }} />

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="2" width="12" height="11" rx="2" stroke="#d4a017" strokeWidth="0.8" />
            <path d="M1,6 L13,6" stroke="#d4a017" strokeWidth="0.8" />
            <path d="M4,1 L4,3 M10,1 L10,3" stroke="#d4a017" strokeWidth="0.8" />
          </svg>
          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: 'rgba(250,245,228,0.7)', fontWeight: 300 }}>
            {date}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="#d4a017" strokeWidth="0.8" />
            <path d="M7,4 L7,7 L10,9" stroke="#d4a017" strokeWidth="0.8" strokeLinecap="round" />
          </svg>
          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: 'rgba(250,245,228,0.7)', fontWeight: 300 }}>
            {time}
          </span>
        </div>
        <div className="flex items-start gap-3">
          <svg width="14" height="16" viewBox="0 0 14 16" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
            <path d="M7,1 C4,1 1,3.5 1,7 C1,10.5 7,15 7,15 C7,15 13,10.5 13,7 C13,3.5 10,1 7,1 Z" stroke="#d4a017" strokeWidth="0.8" />
            <circle cx="7" cy="7" r="2" stroke="#d4a017" strokeWidth="0.8" />
          </svg>
          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: 'rgba(250,245,228,0.5)', fontWeight: 300, lineHeight: 1.6 }}>
            {address}
          </span>
        </div>
      </div>

      {/* Maps button */}
      <motion.a
        href="#"
        className="btn-gold mt-8 inline-flex items-center gap-2"
        style={{
          padding: '10px 24px',
          borderRadius: '100px',
          fontSize: '11px',
          letterSpacing: '0.3em',
          textDecoration: 'none',
          textTransform: 'uppercase',
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span>Lihat Lokasi</span>
      </motion.a>
    </motion.div>
  )
}

import React from 'react'

export default function EventSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="event" className="relative py-32 overflow-hidden">
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          linear-gradient(180deg, rgba(10,8,4,0) 0%, rgba(30,26,18,0.3) 50%, rgba(10,8,4,0) 100%)
        `,
      }} />

      {/* Decorative large circle */}
      <div style={{
        position: 'absolute',
        right: '-200px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        border: '1px solid rgba(212,160,23,0.05)',
        pointerEvents: 'none',
      }} />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            letterSpacing: '0.6em',
            color: 'rgba(212,160,23,0.6)',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}>
            — Rangkaian Acara —
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(36px, 6vw, 60px)',
            fontWeight: 300,
            color: '#faf5e4',
            letterSpacing: '0.05em',
          }}>
            Tandai Kalendermu
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <EventCard
            icon="💍"
            type="Akad Nikah"
            date="Sabtu, 14 Juni 2025"
            time="08.00 – 10.00 WIB"
            venue="The Mulia Hotel"
            address="Jl. Asia Afrika No. 8, Senayan, Jakarta Pusat 10270"
            delay={0}
          />
          <EventCard
            icon="🥂"
            type="Resepsi Pernikahan"
            date="Sabtu, 14 Juni 2025"
            time="18.00 – 21.00 WIB"
            venue="The Mulia Ballroom"
            address="Jl. Asia Afrika No. 8, Senayan, Jakarta Pusat 10270"
            delay={0.2}
          />
        </div>

        {/* Countdown */}
        <CountdownSection />
      </div>
    </section>
  )
}

function CountdownSection() {
  const [timeLeft, setTimeLeft] = React.useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  React.useEffect(() => {
    const target = new Date('2025-06-14T08:00:00')
    const timer = setInterval(() => {
      const now = new Date()
      const diff = target.getTime() - now.getTime()
      if (diff <= 0) { clearInterval(timer); return }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ]

  return (
    <motion.div
      className="mt-20 text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '10px',
        letterSpacing: '0.5em',
        color: 'rgba(212,160,23,0.5)',
        textTransform: 'uppercase',
        marginBottom: '28px',
      }}>
        Menghitung Hari
      </p>
      <div className="flex justify-center gap-4 md:gap-8">
        {units.map((unit, i) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex flex-col items-center glass-card hover-glow"
            style={{ padding: '20px 24px', borderRadius: '16px', minWidth: '80px' }}
          >
            <motion.span
              key={unit.value}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 300,
                color: '#d4a017',
                lineHeight: 1,
                display: 'block',
                minWidth: '48px',
                textAlign: 'center',
              }}
            >
              {String(unit.value).padStart(2, '0')}
            </motion.span>
            <span style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '9px',
              letterSpacing: '0.3em',
              color: 'rgba(250,245,228,0.4)',
              textTransform: 'uppercase',
              marginTop: '8px',
            }}>
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
