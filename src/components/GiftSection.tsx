'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const accounts = [
  { bank: 'BCA', number: '1234567890', name: 'Muhammad Reza Pratama', logo: '🏦' },
  { bank: 'Mandiri', number: '0987654321', name: 'Callista Amara Dewi', logo: '🏛️' },
]

function BankCard({ account, delay }: { account: typeof accounts[0]; delay: number }) {
  const [copied, setCopied] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const handleCopy = () => {
    navigator.clipboard.writeText(account.number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformStyle: 'preserve-3d', position: 'relative', height: '180px' }}
        onHoverStart={() => setFlipped(true)}
        onHoverEnd={() => setFlipped(false)}
      >
        {/* Front */}
        <div
          className="glass-card"
          style={{
            position: 'absolute', inset: 0,
            borderRadius: '20px',
            padding: '28px',
            backfaceVisibility: 'hidden',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: '-30px', right: '-30px',
            width: '120px', height: '120px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,160,23,0.06) 0%, transparent 70%)',
          }} />
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px', letterSpacing: '0.4em', color: 'rgba(212,160,23,0.6)', textTransform: 'uppercase', marginBottom: '12px' }}>
            {account.bank}
          </p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', fontWeight: 300, color: '#faf5e4', letterSpacing: '0.1em', marginBottom: '8px' }}>
            {account.number}
          </p>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: 'rgba(250,245,228,0.45)', fontWeight: 300 }}>
            a.n. {account.name}
          </p>
          <p style={{ position: 'absolute', bottom: '16px', right: '20px', fontFamily: "'Jost', sans-serif", fontSize: '10px', color: 'rgba(212,160,23,0.3)', letterSpacing: '0.2em' }}>
            Hover to copy →
          </p>
        </div>

        {/* Back */}
        <div
          className="glass-card"
          style={{
            position: 'absolute', inset: 0,
            borderRadius: '20px',
            padding: '28px',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(212,160,23,0.05)',
            borderColor: 'rgba(212,160,23,0.3)',
          }}
        >
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-gold"
            style={{
              padding: '14px 32px',
              borderRadius: '100px',
              fontSize: '11px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              cursor: 'none',
            }}
          >
            <span>{copied ? '✓ Tersalin!' : 'Salin Nomor'}</span>
          </motion.button>
          <p style={{ marginTop: '12px', fontFamily: "'Jost', sans-serif", fontSize: '11px', color: 'rgba(250,245,228,0.3)', fontWeight: 300 }}>
            {account.number}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function GiftSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [showGift, setShowGift] = useState(false)

  return (
    <section id="gift" className="relative py-32 overflow-hidden">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 100%, rgba(212,160,23,0.04) 0%, transparent 60%)' }} />

      <div className="max-w-xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px', letterSpacing: '0.6em', color: 'rgba(212,160,23,0.6)', textTransform: 'uppercase', marginBottom: '12px' }}>
            — Wedding Gift —
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(36px, 6vw, 60px)', fontWeight: 300, color: '#faf5e4' }}>
            Hadiah Pernikahan
          </h2>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', fontWeight: 300, color: 'rgba(250,245,228,0.45)', marginTop: '16px', lineHeight: 1.8 }}>
            Doa restu Anda adalah hadiah terindah bagi kami.<br />
            Namun jika ingin memberikan tanda kasih,<br />
            Anda dapat mengirimkan melalui:
          </p>
        </motion.div>

        {/* Toggle button */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            onClick={() => setShowGift(!showGift)}
            className="btn-gold"
            style={{
              padding: '14px 40px',
              borderRadius: '100px',
              fontSize: '11px',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              cursor: 'none',
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>{showGift ? '↑ Sembunyikan' : '↓ Lihat Info Transfer'}</span>
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {showGift && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {accounts.map((account, i) => (
                  <BankCard key={account.bank} account={account} delay={i * 0.15} />
                ))}
              </div>

              {/* Physical address */}
              <motion.div
                className="glass-card text-center mt-6"
                style={{ borderRadius: '20px', padding: '28px' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px', letterSpacing: '0.4em', color: 'rgba(212,160,23,0.6)', textTransform: 'uppercase', marginBottom: '12px' }}>
                  Atau Kirim Ke Alamat
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', color: 'rgba(250,245,228,0.8)', lineHeight: 1.8 }}>
                  Jl. Mawar Indah No. 12<br />
                  Pondok Indah, Jakarta Selatan<br />
                  <span style={{ fontSize: '13px', color: 'rgba(250,245,228,0.4)' }}>Senin – Jumat, 09.00 – 17.00 WIB</span>
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
