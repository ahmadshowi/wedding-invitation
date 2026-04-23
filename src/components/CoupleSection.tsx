'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface ProfileCardProps {
  name: string
  fullName: string
  parents: string
  photo: string
  side: 'left' | 'right'
  delay?: number
}

function ProfileCard({ name, fullName, parents, photo, side, delay = 0 }: ProfileCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientY - rect.top - rect.height / 2) / rect.height * -20
    const y = (e.clientX - rect.left - rect.width / 2) / rect.width * 20
    setRotate({ x, y })
  }

  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: side === 'left' ? -80 : 80, y: 40 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col items-center"
    >
      <motion.div
        ref={cardRef}
        className="relative"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setRotate({ x: 0, y: 0 }); setIsHovered(false) }}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
          scale: isHovered ? 1.03 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      >
        {/* Glow behind photo */}
        <motion.div
          style={{
            position: 'absolute',
            inset: '-15px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,160,23,0.2) 0%, transparent 70%)',
          }}
          animate={{ opacity: isHovered ? 1 : 0.4 }}
        />

        {/* Photo container */}
        <div
          style={{
            width: '220px',
            height: '280px',
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            overflow: 'hidden',
            border: '1px solid rgba(212,160,23,0.3)',
            position: 'relative',
            background: '#1e1a12',
          }}
        >
          {/* Photo */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${photo})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center top',
              opacity: 0.9,
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.5s ease',
            }}
          />

          {/* Photo overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 50%, rgba(10,8,4,0.6) 100%)',
          }} />

          {/* Shimmer on hover */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)',
              backgroundSize: '200% 200%',
            }}
            animate={isHovered ? { backgroundPosition: ['0% 0%', '100% 100%'] } : {}}
            transition={{ duration: 0.6 }}
          />
        </div>

        {/* Floating name badge */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '-16px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(10,8,4,0.9)',
            border: '1px solid rgba(212,160,23,0.4)',
            borderRadius: '100px',
            padding: '6px 20px',
            whiteSpace: 'nowrap',
            backdropFilter: 'blur(10px)',
          }}
          animate={{ y: isHovered ? -4 : 0 }}
        >
          <span style={{ fontFamily: "'Cormorant Garamond', serif", color: '#d4a017', fontSize: '16px', fontStyle: 'italic' }}>
            {name}
          </span>
        </motion.div>
      </motion.div>

      {/* Text info */}
      <motion.div
        className="text-center mt-10 px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: delay + 0.3 }}
      >
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '22px',
          fontWeight: 500,
          color: '#faf5e4',
          letterSpacing: '0.05em',
          marginBottom: '8px',
        }}>
          {fullName}
        </p>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '12px',
          fontWeight: 300,
          letterSpacing: '0.2em',
          color: 'rgba(250,245,228,0.45)',
          lineHeight: 1.8,
        }}>
          {parents}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function CoupleSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="couple" className="relative py-32 overflow-hidden">
      {/* Background pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(212,160,23,0.04) 0%, transparent 50%),
          radial-gradient(circle at 80% 50%, rgba(139,58,82,0.04) 0%, transparent 50%)
        `,
      }} />

      {/* Large faded monogram BG */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: "'Great Vibes', cursive",
        fontSize: '40vw',
        color: 'rgba(212,160,23,0.02)',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
        lineHeight: 1,
      }}>R&C</div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={ref}
          className="text-center mb-24"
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
            — Meet the Couple —
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(36px, 6vw, 60px)',
            fontWeight: 300,
            color: '#faf5e4',
            letterSpacing: '0.05em',
            lineHeight: 1.1,
          }}>
            Dua Jiwa, Satu Takdir
          </h2>
          <div className="ornament mt-6" style={{ maxWidth: '400px', margin: '24px auto 0' }}>
            <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '28px', color: '#d4a017', padding: '0 12px' }}>
              Together
            </span>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-10 items-start">
          <ProfileCard
            name="Reza"
            fullName="Muhammad Reza Pratama"
            parents={"Putra Pertama dari\nBpk. Ahmad Fauzi & Ibu Sri Wahyuni"}
            photo="/photos/groom.jpg"
            side="left"
            delay={0}
          />
          <ProfileCard
            name="Callista"
            fullName="Callista Amara Dewi"
            parents={"Putri Pertama dari\nBpk. Hendro Susanto & Ibu Dewi Kartika"}
            photo="/photos/bride.jpg"
            side="right"
            delay={0.2}
          />
        </div>

        {/* Love quote */}
        <motion.div
          className="text-center mt-28"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <svg className="mx-auto mb-6 opacity-30" width="50" height="40" viewBox="0 0 50 40">
            <path d="M0,20 Q0,0 20,0 Q15,10 15,20 Q15,30 5,30 Q0,30 0,20 Z" fill="#d4a017" />
            <path d="M25,20 Q25,0 45,0 Q40,10 40,20 Q40,30 30,30 Q25,30 25,20 Z" fill="#d4a017" />
          </svg>
          <blockquote style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(16px, 3vw, 22px)',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'rgba(250,245,228,0.7)',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.8,
          }}>
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya."
          </blockquote>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '0.3em', color: 'rgba(212,160,23,0.5)', marginTop: '16px' }}>
            QS. Ar-Rum: 21
          </p>
        </motion.div>
      </div>
    </section>
  )
}
