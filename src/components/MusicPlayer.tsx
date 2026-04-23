'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Auto-play attempt on first interaction
  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  const bars = [4, 7, 5, 9, 6, 8, 4, 7]

  return (
    <>
      {/* Hidden audio */}
      <audio ref={audioRef} loop>
        <source src="/music/wedding-song.mp3" type="audio/mpeg" />
      </audio>

      {/* Player widget */}
      <motion.div
        className="fixed bottom-8 right-8 z-50"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 3, type: 'spring', stiffness: 200, damping: 20 }}
      >
        <motion.div
          className="glass-card hover-glow"
          style={{
            borderRadius: '100px',
            padding: expanded ? '14px 24px' : '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            cursor: 'none',
            overflow: 'hidden',
            transition: 'padding 0.3s ease',
          }}
          onClick={() => { toggle(); setExpanded(true) }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {/* Play/pause button */}
          <motion.div
            style={{
              width: '36px', height: '36px',
              borderRadius: '50%',
              border: '1px solid rgba(212,160,23,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}
            animate={{ borderColor: playing ? 'rgba(212,160,23,0.8)' : 'rgba(212,160,23,0.3)' }}
          >
            <AnimatePresence mode="wait">
              {playing ? (
                <motion.svg key="pause" width="12" height="12" viewBox="0 0 12 12"
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <rect x="1" y="1" width="3.5" height="10" fill="#d4a017" rx="1" />
                  <rect x="7.5" y="1" width="3.5" height="10" fill="#d4a017" rx="1" />
                </motion.svg>
              ) : (
                <motion.svg key="play" width="12" height="12" viewBox="0 0 12 12"
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <path d="M2,1 L11,6 L2,11 Z" fill="#d4a017" />
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Animated bars + title */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                {/* Equalizer bars */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '20px' }}>
                  {bars.map((h, i) => (
                    <motion.div
                      key={i}
                      style={{
                        width: '2.5px',
                        background: '#d4a017',
                        borderRadius: '1px',
                        opacity: playing ? 1 : 0.3,
                      }}
                      animate={playing ? {
                        height: [`${h}px`, `${h * 2}px`, `${h}px`],
                      } : { height: '4px' }}
                      transition={{
                        duration: 0.5 + i * 0.07,
                        repeat: playing ? Infinity : 0,
                        ease: 'easeInOut',
                        delay: i * 0.05,
                      }}
                    />
                  ))}
                </div>

                <div>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '13px', color: '#faf5e4', fontStyle: 'italic', whiteSpace: 'nowrap' }}>
                    Perfect — Ed Sheeran
                  </p>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '9px', letterSpacing: '0.2em', color: 'rgba(212,160,23,0.5)', marginTop: '2px' }}>
                    {playing ? 'Now Playing' : 'Paused'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Pulse ring when playing */}
        <AnimatePresence>
          {playing && (
            <motion.div
              style={{
                position: 'absolute', inset: '-8px',
                borderRadius: '100px',
                border: '1px solid rgba(212,160,23,0.2)',
                pointerEvents: 'none',
              }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
