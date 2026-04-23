'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'

// Photo slot configuration — replace src with actual photo paths
const photos = [
  { id: 1, src: '/photos/gallery-1.jpg', alt: 'Reza & Callista', span: 'row-span-2', caption: 'Pre-wedding shoot' },
  { id: 2, src: '/photos/gallery-2.jpg', alt: 'Together', span: '', caption: 'Our first date' },
  { id: 3, src: '/photos/gallery-3.jpg', alt: 'Love', span: '', caption: 'Paris, 2023' },
  { id: 4, src: '/photos/gallery-4.jpg', alt: 'Candid', span: 'col-span-2', caption: 'The proposal' },
  { id: 5, src: '/photos/gallery-5.jpg', alt: 'Portrait', span: 'row-span-2', caption: 'Engagement session' },
  { id: 6, src: '/photos/gallery-6.jpg', alt: 'Together', span: '', caption: 'Family gathering' },
  { id: 7, src: '/photos/gallery-7.jpg', alt: 'Laugh', span: '', caption: 'Spontaneous moment' },
  { id: 8, src: '/photos/gallery-8.jpg', alt: 'Beach', span: '', caption: 'Bali getaway' },
]

function GalleryImage({ photo, index, onClick }: { photo: typeof photos[0]; index: number; onClick: () => void }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${photo.span}`}
      style={{
        borderRadius: '12px',
        cursor: 'none',
        background: '#1e1a12',
        minHeight: '200px',
      }}
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 4) * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      data-cursor="pointer"
    >
      {/* Image */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${photo.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        animate={{ scale: isHovered ? 1.08 : 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />

      {/* Golden overlay on hover */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, transparent 40%, rgba(10,8,4,0.8) 100%)',
        }}
        animate={{ opacity: isHovered ? 1 : 0.6 }}
      />

      {/* Hover frame */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          border: '1px solid rgba(212,160,23,0.5)',
          borderRadius: '12px',
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      />

      {/* Caption */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '16px',
        }}
        animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '14px',
          color: '#faf5e4',
          fontStyle: 'italic',
        }}>
          {photo.caption}
        </p>
      </motion.div>

      {/* Expand icon */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.5 }}
        transition={{ duration: 0.3 }}
      >
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          border: '1px solid rgba(212,160,23,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(8px)',
          background: 'rgba(10,8,4,0.5)',
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M1,1 L6,1 M1,1 L1,6 M15,1 L10,1 M15,1 L15,6 M1,15 L6,15 M1,15 L1,10 M15,15 L10,15 M15,15 L15,10" stroke="#d4a017" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Lightbox({ photo, onClose }: { photo: typeof photos[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.95)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(20px)',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{ position: 'relative', maxWidth: '90vw', maxHeight: '85vh' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{
          width: 'min(700px, 90vw)',
          height: 'min(500px, 70vh)',
          backgroundImage: `url(${photo.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '16px',
          border: '1px solid rgba(212,160,23,0.3)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-40px',
          left: '50%',
          transform: 'translateX(-50%)',
          whiteSpace: 'nowrap',
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '16px',
            fontStyle: 'italic',
            color: 'rgba(212,160,23,0.7)',
          }}>
            {photo.caption}
          </p>
        </div>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '-16px',
            right: '-16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '1px solid rgba(212,160,23,0.4)',
            background: 'rgba(10,8,4,0.8)',
            color: '#d4a017',
            cursor: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12">
            <path d="M1,1 L11,11 M11,1 L1,11" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function GallerySection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [selectedPhoto, setSelectedPhoto] = useState<typeof photos[0] | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])

  return (
    <section id="gallery" ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(30,26,18,0.5) 0%, rgba(10,8,4,0) 70%)',
      }} />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          style={{ y: titleY }}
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
            — Our Gallery —
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(36px, 6vw, 60px)',
            fontWeight: 300,
            color: '#faf5e4',
          }}>
            Momen Berharga Kami
          </h2>
          <div style={{
            width: '60px',
            height: '1px',
            background: 'linear-gradient(to right, transparent, #d4a017, transparent)',
            margin: '20px auto 0',
          }} />
        </motion.div>

        {/* Masonry Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridAutoRows: '200px',
          gap: '12px',
        }}>
          {photos.map((photo, index) => (
            <GalleryImage
              key={photo.id}
              photo={photo}
              index={index}
              onClick={() => setSelectedPhoto(photo)}
            />
          ))}
        </div>

        {/* Photo label */}
        <motion.p
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '11px',
            letterSpacing: '0.3em',
            color: 'rgba(250,245,228,0.3)',
          }}
        >
          Klik foto untuk memperbesar
        </motion.p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
