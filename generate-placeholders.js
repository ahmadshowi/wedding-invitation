#!/usr/bin/env node
/**
 * generate-placeholders.js
 * Run: node generate-placeholders.js
 * Creates placeholder images in public/photos so the site renders without real photos.
 * Replace them with actual wedding photos before delivery.
 */

const fs = require('fs')
const path = require('path')

const photosDir = path.join(__dirname, 'public', 'photos')
const musicDir = path.join(__dirname, 'public', 'music')

if (!fs.existsSync(photosDir)) fs.mkdirSync(photosDir, { recursive: true })
if (!fs.existsSync(musicDir)) fs.mkdirSync(musicDir, { recursive: true })

// Create an SVG placeholder
function makeSVG(label, w, h, bg1, bg2) {
  return `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${bg1}"/>
      <stop offset="100%" style="stop-color:${bg2}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <text x="50%" y="50%" font-family="Georgia, serif" font-size="18" fill="rgba(255,255,255,0.4)"
    text-anchor="middle" dominant-baseline="middle">${label}</text>
  <rect x="2" y="2" width="${w-4}" height="${h-4}" fill="none" stroke="rgba(212,160,23,0.3)" stroke-width="1"/>
</svg>`
}

const files = [
  { name: 'hero-bg.jpg',    label: 'Hero Background',  w: 1920, h: 1080, bg1: '#2a1f0e', bg2: '#1a0f06' },
  { name: 'groom.jpg',      label: 'Groom Photo',       w: 600,  h: 800,  bg1: '#1e1510', bg2: '#2d2015' },
  { name: 'bride.jpg',      label: 'Bride Photo',       w: 600,  h: 800,  bg1: '#2d1520', bg2: '#1e1015' },
  { name: 'story-1.jpg',    label: 'First Meeting',     w: 800,  h: 500,  bg1: '#1a1208', bg2: '#2a1e0e' },
  { name: 'story-2.jpg',    label: 'First Date',        w: 800,  h: 500,  bg1: '#201510', bg2: '#2d1e12' },
  { name: 'story-3.jpg',    label: 'Adventures',        w: 800,  h: 500,  bg1: '#0e1820', bg2: '#12202d' },
  { name: 'story-4.jpg',    label: 'Proposal',          w: 800,  h: 500,  bg1: '#201020', bg2: '#2d1530' },
  { name: 'story-5.jpg',    label: 'Wedding Prep',      w: 800,  h: 500,  bg1: '#1a1508', bg2: '#282010' },
  { name: 'gallery-1.jpg',  label: 'Gallery 1 (Tall)',  w: 600,  h: 900,  bg1: '#1e1a0e', bg2: '#2d2812' },
  { name: 'gallery-2.jpg',  label: 'Gallery 2',         w: 600,  h: 500,  bg1: '#201510', bg2: '#2d2015' },
  { name: 'gallery-3.jpg',  label: 'Gallery 3',         w: 600,  h: 500,  bg1: '#1e1520', bg2: '#2a1e2d' },
  { name: 'gallery-4.jpg',  label: 'Gallery 4 (Wide)',  w: 1200, h: 500,  bg1: '#1a1208', bg2: '#2d2010' },
  { name: 'gallery-5.jpg',  label: 'Gallery 5 (Tall)',  w: 600,  h: 900,  bg1: '#20100e', bg2: '#2d1812' },
  { name: 'gallery-6.jpg',  label: 'Gallery 6',         w: 600,  h: 500,  bg1: '#0e1820', bg2: '#122028' },
  { name: 'gallery-7.jpg',  label: 'Gallery 7',         w: 600,  h: 500,  bg1: '#20180e', bg2: '#2d2412' },
  { name: 'gallery-8.jpg',  label: 'Gallery 8',         w: 600,  h: 500,  bg1: '#1e1010', bg2: '#2d1818' },
]

files.forEach(f => {
  const filepath = path.join(photosDir, f.name)
  // Write as .svg but with jpg extension — browsers will still render it fine for dev
  fs.writeFileSync(filepath, makeSVG(f.label, f.w, f.h, f.bg1, f.bg2))
  console.log(`✓ Created ${f.name}`)
})

// Stub music file
const musicPath = path.join(musicDir, 'wedding-song.mp3')
if (!fs.existsSync(musicPath)) {
  fs.writeFileSync(musicPath, '')
  console.log('✓ Created music/wedding-song.mp3 (stub — replace with real MP3)')
}

console.log('\n✅ All placeholders created.')
console.log('👉 Replace files in public/photos/ with actual wedding photos.')
console.log('👉 Replace public/music/wedding-song.mp3 with the real song.\n')
