'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'couple', label: 'Couple' },
  { id: 'story', label: 'Story' },
  { id: 'event', label: 'Acara' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'rsvp', label: 'RSVP' },
]

export default function Navigation() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)

      const sections = navItems.map(item => ({
        id: item.id,
        el: document.getElementById(item.id),
      }))

      const current = sections.find(s => {
        if (!s.el) return false
        const rect = s.el.getBoundingClientRect()
        return rect.top <= 200 && rect.bottom >= 200
      })
      if (current) setActive(current.id)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      {/* Desktop nav */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 hidden md:flex"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.div
          className="mx-auto mt-5"
          style={{
            background: scrolled ? 'rgba(10,8,4,0.85)' : 'transparent',
            backdropFilter: scrolled ? 'blur(20px)' : 'none',
            border: scrolled ? '1px solid rgba(212,160,23,0.15)' : '1px solid transparent',
            borderRadius: '100px',
            padding: '10px 32px',
            display: 'flex',
            gap: '4px',
            transition: 'all 0.4s ease',
          }}
        >
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                position: 'relative',
                padding: '8px 16px',
                background: 'transparent',
                border: 'none',
                cursor: 'none',
                fontFamily: "'Jost', sans-serif",
                fontSize: '10px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: active === item.id ? '#d4a017' : 'rgba(250,245,228,0.4)',
                transition: 'color 0.3s ease',
              }}
            >
              {active === item.id && (
                <motion.div
                  layoutId="nav-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '100px',
                    background: 'rgba(212,160,23,0.08)',
                    border: '1px solid rgba(212,160,23,0.2)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
            </button>
          ))}
        </motion.div>
      </motion.nav>

      {/* Mobile nav */}
      <motion.button
        className="fixed top-5 right-5 z-50 md:hidden glass-card"
        style={{
          width: '44px', height: '44px',
          borderRadius: '12px',
          border: '1px solid rgba(212,160,23,0.2)',
          cursor: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(10,8,4,0.8)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              style={{ width: '18px', height: '1px', background: '#d4a017', borderRadius: '1px' }}
              animate={{
                rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
                y: menuOpen && i === 0 ? 6 : menuOpen && i === 2 ? -6 : 0,
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </motion.button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0,
              width: '240px',
              background: 'rgba(10,8,4,0.97)',
              backdropFilter: 'blur(20px)',
              borderLeft: '1px solid rgba(212,160,23,0.15)',
              zIndex: 45,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '40px',
              gap: '8px',
            }}
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => scrollTo(item.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'none',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '24px',
                  fontWeight: 300,
                  color: active === item.id ? '#d4a017' : 'rgba(250,245,228,0.5)',
                  textAlign: 'left',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(212,160,23,0.08)',
                  letterSpacing: '0.05em',
                  fontStyle: 'italic',
                  transition: 'color 0.3s ease',
                }}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
