# 💍 Wedding Invitation — Luxury Dark Romance

> Built with **Next.js 14 · Framer Motion · TypeScript · Tailwind CSS**

---

## ✨ Features

- **Cinematic loading screen** with monogram, rings, progress bar
- **Custom cursor** with magnetic trail effect
- **Falling petals** particle system (rose + gold)
- **Parallax hero** with multi-layer depth scroll
- **3D card tilt** on couple profiles (mouse-tracking)
- **Masonry photo gallery** with lightbox
- **Animated timeline** for love story
- **Live countdown** to wedding day
- **Flip card** bank transfer / angpao
- **RSVP form** with animated success state
- **Floating music player** with equalizer bars
- **Smooth scroll navigation** with active indicator

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build && npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🖼️ Photo Setup

Place your photos inside `/public/photos/`:

| Filename | Usage | Recommended Size |
|---|---|---|
| `hero-bg.jpg` | Hero background (parallax) | 1920×1080 or larger |
| `groom.jpg` | Groom profile card | 600×800 (portrait) |
| `bride.jpg` | Bride profile card | 600×800 (portrait) |
| `story-1.jpg` | Timeline — First meeting | 800×500 |
| `story-2.jpg` | Timeline — First date | 800×500 |
| `story-3.jpg` | Timeline — Adventures | 800×500 |
| `story-4.jpg` | Timeline — Proposal | 800×500 |
| `story-5.jpg` | Timeline — Toward the wedding | 800×500 |
| `gallery-1.jpg` | Gallery (tall, row-span-2) | 600×900 |
| `gallery-2.jpg` | Gallery | 600×500 |
| `gallery-3.jpg` | Gallery | 600×500 |
| `gallery-4.jpg` | Gallery (wide, col-span-2) | 1200×500 |
| `gallery-5.jpg` | Gallery (tall, row-span-2) | 600×900 |
| `gallery-6.jpg` | Gallery | 600×500 |
| `gallery-7.jpg` | Gallery | 600×500 |
| `gallery-8.jpg` | Gallery | 600×500 |

> **Tips:** Use consistent warm tones. Add a slight sepia/warm grade in Lightroom for cohesion. WebP format preferred for performance.

---

## 🎵 Music Setup

Place your wedding song at:
```
/public/music/wedding-song.mp3
```

Recommended: Ed Sheeran — Perfect, or instrumental version. Keep file under 5MB.

---

## 🎨 Customization

### Ganti Nama & Tanggal
Edit `src/components/HeroSection.tsx`:
```tsx
// Line ~90: Change names
<h1>Reza</h1>
<h1>Callista</h1>

// Line ~115: Change date & venue
Sabtu, 14 Juni 2025
The Mulia Hotel, Jakarta
```

### Ganti Data Event
Edit `src/components/EventSection.tsx` — the two `<EventCard>` props.

### Ganti Countdown Target
```tsx
const target = new Date('2025-06-14T08:00:00')
```

### Ganti Love Story
Edit `src/components/StorySection.tsx` — the `stories` array.

### Ganti Rekening Bank
Edit `src/components/GiftSection.tsx` — the `accounts` array.

### Warna / Tema
Edit `src/app/globals.css` `:root` variables:
```css
--gold: #d4a017;
--ivory: #faf5e4;
--dark: #0a0804;
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css        # Theme, animations, utilities
│   ├── layout.tsx         # Root layout + Google Fonts
│   └── page.tsx           # Main page, assembles all sections
│
└── components/
    ├── LoadingScreen.tsx   # Intro animation (monogram + progress)
    ├── CustomCursor.tsx    # Magnetic cursor + trail
    ├── FallingPetals.tsx   # Animated petal particles
    ├── Navigation.tsx      # Sticky nav, mobile hamburger
    ├── MusicPlayer.tsx     # Floating player + equalizer
    ├── HeroSection.tsx     # Parallax hero with names
    ├── CoupleSection.tsx   # 3D card tilt couple profiles
    ├── StorySection.tsx    # Animated timeline
    ├── EventSection.tsx    # Event cards + countdown
    ├── GallerySection.tsx  # Masonry gallery + lightbox
    ├── RSVPSection.tsx     # RSVP form with success state
    ├── GiftSection.tsx     # Flip card bank transfer
    └── Footer.tsx          # Closing footer

public/
├── photos/                # ← All wedding photos here
└── music/                 # ← Wedding song here
```

---

## 🌐 Deploy

### Vercel (Recommended — Free)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload /out folder or connect GitHub repo
```

---

## 💡 Pro Tips (for selling)

1. **Demo site** — Deploy ke Vercel dengan foto placeholder, tunjukkan ke klien
2. **Package harga** — Bisa dijual Rp 500K–2jt tergantung kustomisasi
3. **Upsell** — Tawarkan domain khusus (reza-callista.com), hosting 1 tahun
4. **Delivery** — ZIP project + video tutorial ganti foto/nama = nilai tambah besar

---

*Made with 💛 by a developer who cares about details.*
