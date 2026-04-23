'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'

import LoadingScreen from '@/components/LoadingScreen'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import CoupleSection from '@/components/CoupleSection'
import StorySection from '@/components/StorySection'
import EventSection from '@/components/EventSection'
import GallerySection from '@/components/GallerySection'
import RSVPSection from '@/components/RSVPSection'
import GiftSection from '@/components/GiftSection'
import Footer from '@/components/Footer'
import MusicPlayer from '@/components/MusicPlayer'
import FallingPetals from '@/components/FallingPetals'

// SSR-safe cursor
const CustomCursor = dynamic(() => import('@/components/CustomCursor'), { ssr: false })

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  return (
    <>
      {/* Loading intro */}
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {/* Custom cursor (desktop only) */}
      {!isMobile && <CustomCursor />}

      {/* Falling petals background */}
      <FallingPetals />

      {/* Music player */}
      <MusicPlayer />

      {/* Main content */}
      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navigation />

            <main>
              <HeroSection />
              <CoupleSection />
              <StorySection />
              <EventSection />
              <GallerySection />
              <RSVPSection />
              <GiftSection />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
