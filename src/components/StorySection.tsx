'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stories = [
  {
    year: '2019',
    title: 'Pertemuan Pertama',
    desc: 'Kami bertemu di sebuah seminar desain di Jakarta. Mata kami saling bertatap, dan entah mengapa waktu terasa berhenti sejenak.',
    photo: '/photos/story-1.jpg',
    icon: '✨',
  },
  {
    year: '2020',
    title: 'Kencan Pertama',
    desc: 'Setahun setelah pertemuan kami, pemberanian itu datang. Secangkir kopi, ribuan kata, dan perasaan yang tak lagi bisa disembunyikan.',
    photo: '/photos/story-2.jpg',
    icon: '☕',
  },
  {
    year: '2022',
    title: 'Petualangan Bersama',
    desc: 'Bali, Paris, dan banyak kota lainnya. Setiap perjalanan menjadi bab baru dalam cerita kita berdua.',
    photo: '/photos/story-3.jpg',
    icon: '✈️',
  },
  {
    year: '2024',
    title: 'Lamaran',
    desc: 'Di bawah bintang dan deburan ombak Santorini, Reza berlutut dengan cincin di tangan. Air mata kebahagiaan tak bisa dibendung.',
    photo: '/photos/story-4.jpg',
    icon: '💍',
  },
  {
    year: '2025',
    title: 'Menuju Halal',
    desc: 'Dan kini, dengan restu keluarga dan izin-Nya, kami siap melangkah ke babak paling indah — menjadi sepasang suami istri.',
    photo: '/photos/story-5.jpg',
    icon: '🕌',
  },
]

function TimelineItem({ story, index }: { story: typeof stories[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const isEven = index % 2 === 0

  return (
    <div ref={ref} className="relative grid grid-cols-[1fr,auto,1fr] gap-6 items-start">
      {/* Left content */}
      <motion.div
        className={`${isEven ? 'text-right' : ''} ${!isEven ? 'col-start-3' : ''}`}
        style={{ gridColumn: isEven ? 1 : 3 }}
        initial={{ opacity: 0, x: isEven ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Photo */}
        <div style={{
          width: '100%',
          height: '200px',
          borderRadius: '12px',
          overflow: 'hidden',
          marginBottom: '16px',
          background: '#1e1a12',
          border: '1px solid rgba(212,160,23,0.15)',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${story.photo})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.8,
          }} />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: isEven
              ? 'linear-gradient(to left, rgba(10,8,4,0.4), transparent)'
              : 'linear-gradient(to right, rgba(10,8,4,0.4), transparent)',
          }} />
        </div>

        <div className={isEven ? 'text-right' : 'text-left'}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            letterSpacing: '0.4em',
            color: 'rgba(212,160,23,0.6)',
            marginBottom: '8px',
          }}>
            {story.year}
          </p>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '24px',
            fontWeight: 500,
            color: '#faf5e4',
            marginBottom: '10px',
          }}>
            {story.title}
          </h3>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '13px',
            fontWeight: 300,
            color: 'rgba(250,245,228,0.55)',
            lineHeight: 1.8,
            maxWidth: '320px',
            marginLeft: isEven ? 'auto' : '0',
          }}>
            {story.desc}
          </p>
        </div>
      </motion.div>

      {/* Center timeline */}
      <div style={{ gridColumn: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '16px' }}>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(10,8,4,0.9)',
            border: '1px solid rgba(212,160,23,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            flexShrink: 0,
            boxShadow: '0 0 20px rgba(212,160,23,0.2)',
            zIndex: 2,
          }}
        >
          {story.icon}
        </motion.div>

        {index < stories.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              width: '1px',
              height: '80px',
              background: 'linear-gradient(to bottom, rgba(212,160,23,0.4), rgba(212,160,23,0.1))',
              transformOrigin: 'top',
              marginTop: '8px',
            }}
          />
        )}
      </div>

      {/* Spacer for other side */}
      <div style={{ gridColumn: isEven ? 3 : 1 }} />
    </div>
  )
}

export default function StorySection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="story" className="relative py-32 overflow-hidden">
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '200px',
        bottom: '200px',
        width: '1px',
        background: 'linear-gradient(to bottom, transparent, rgba(212,160,23,0.08), transparent)',
        transform: 'translateX(-50%)',
      }} />

      <div className="max-w-4xl mx-auto px-6">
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
            — Kisah Kita —
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(36px, 6vw, 60px)',
            fontWeight: 300,
            color: '#faf5e4',
          }}>
            Love Story
          </h2>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '18px',
            fontStyle: 'italic',
            color: 'rgba(250,245,228,0.45)',
            marginTop: '12px',
          }}>
            Perjalanan menuju cinta sejati
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {stories.map((story, index) => (
            <TimelineItem key={story.year} story={story} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
