'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function RSVPSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [formState, setFormState] = useState({ name: '', attendance: '', guests: '1', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputStyle = (field: string) => ({
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: `1px solid ${focused === field ? 'rgba(212,160,23,0.7)' : 'rgba(250,245,228,0.15)'}`,
    color: '#faf5e4',
    fontFamily: "'Jost', sans-serif",
    fontSize: '14px',
    fontWeight: 300,
    padding: '12px 0',
    outline: 'none',
    letterSpacing: '0.05em',
    transition: 'border-color 0.3s ease',
  } as React.CSSProperties)

  const labelStyle = (field: string) => ({
    fontFamily: "'Jost', sans-serif",
    fontSize: '10px',
    letterSpacing: '0.4em',
    color: focused === field || formState[field as keyof typeof formState]
      ? 'rgba(212,160,23,0.7)'
      : 'rgba(250,245,228,0.35)',
    textTransform: 'uppercase' as const,
    transition: 'color 0.3s ease',
    display: 'block',
    marginBottom: '6px',
  })

  return (
    <section id="rsvp" className="relative py-32 overflow-hidden">
      {/* Ambient BG */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(139,58,82,0.06) 0%, transparent 60%)',
      }} />

      <div className="max-w-xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px', letterSpacing: '0.6em', color: 'rgba(212,160,23,0.6)', textTransform: 'uppercase', marginBottom: '12px' }}>
            — Konfirmasi Kehadiran —
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(36px, 6vw, 60px)', fontWeight: 300, color: '#faf5e4' }}>
            RSVP
          </h2>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', fontWeight: 300, color: 'rgba(250,245,228,0.45)', marginTop: '12px', lineHeight: 1.8 }}>
            Mohon konfirmasi kehadiran Anda<br />
            paling lambat <span style={{ color: 'rgba(212,160,23,0.7)' }}>1 Juni 2025</span>
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card"
              style={{ borderRadius: '24px', padding: '48px 40px', position: 'relative', overflow: 'hidden' }}
            >
              {/* Corner accents */}
              {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
                <div key={i} className={`absolute ${pos}`} style={{
                  width: '24px', height: '24px',
                  borderTop: i < 2 ? '1px solid rgba(212,160,23,0.4)' : 'none',
                  borderBottom: i >= 2 ? '1px solid rgba(212,160,23,0.4)' : 'none',
                  borderLeft: i % 2 === 0 ? '1px solid rgba(212,160,23,0.4)' : 'none',
                  borderRight: i % 2 !== 0 ? '1px solid rgba(212,160,23,0.4)' : 'none',
                }} />
              ))}

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  {/* Name */}
                  <div>
                    <label style={labelStyle('name')}>Nama Lengkap</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={e => setFormState(p => ({ ...p, name: e.target.value }))}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('name')}
                      placeholder="Masukkan nama Anda"
                      required
                    />
                  </div>

                  {/* Attendance */}
                  <div>
                    <label style={labelStyle('attendance')}>Kehadiran</label>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                      {[
                        { value: 'hadir', label: '✓ Saya Hadir' },
                        { value: 'tidak', label: '✗ Tidak Hadir' },
                      ].map(opt => (
                        <motion.button
                          key={opt.value}
                          type="button"
                          onClick={() => setFormState(p => ({ ...p, attendance: opt.value }))}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          style={{
                            flex: 1,
                            padding: '12px',
                            borderRadius: '12px',
                            border: formState.attendance === opt.value
                              ? '1px solid rgba(212,160,23,0.6)'
                              : '1px solid rgba(250,245,228,0.1)',
                            background: formState.attendance === opt.value
                              ? 'rgba(212,160,23,0.1)'
                              : 'transparent',
                            color: formState.attendance === opt.value ? '#d4a017' : 'rgba(250,245,228,0.4)',
                            fontFamily: "'Jost', sans-serif",
                            fontSize: '12px',
                            letterSpacing: '0.15em',
                            cursor: 'none',
                            transition: 'all 0.3s ease',
                          }}
                        >
                          {opt.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Guests */}
                  <AnimatePresence>
                    {formState.attendance === 'hadir' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label style={labelStyle('guests')}>Jumlah Tamu</label>
                        <select
                          value={formState.guests}
                          onChange={e => setFormState(p => ({ ...p, guests: e.target.value }))}
                          onFocus={() => setFocused('guests')}
                          onBlur={() => setFocused(null)}
                          style={{ ...inputStyle('guests'), cursor: 'none' }}
                        >
                          {[1, 2, 3, 4, 5].map(n => (
                            <option key={n} value={n} style={{ background: '#1e1a12', color: '#faf5e4' }}>
                              {n} Orang
                            </option>
                          ))}
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Message */}
                  <div>
                    <label style={labelStyle('message')}>Ucapan & Doa</label>
                    <textarea
                      value={formState.message}
                      onChange={e => setFormState(p => ({ ...p, message: e.target.value }))}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      rows={3}
                      style={{ ...inputStyle('message'), resize: 'none' }}
                      placeholder="Tulis ucapan dan doa terbaik Anda..."
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    className="btn-gold"
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      letterSpacing: '0.4em',
                      textTransform: 'uppercase',
                      width: '100%',
                      cursor: 'none',
                      marginTop: '8px',
                    }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Kirim Konfirmasi</span>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="glass-card text-center"
              style={{ borderRadius: '24px', padding: '64px 40px' }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6 }}
                style={{ fontSize: '60px', marginBottom: '24px' }}
              >
                💌
              </motion.div>
              <h3 style={{ fontFamily: "'Great Vibes', cursive", fontSize: '48px', color: '#d4a017', marginBottom: '16px' }}>
                Terima Kasih!
              </h3>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '14px', fontWeight: 300, color: 'rgba(250,245,228,0.6)', lineHeight: 1.8 }}>
                Konfirmasi Anda telah kami terima.<br />
                Kami sangat menantikan kehadiran Anda.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
