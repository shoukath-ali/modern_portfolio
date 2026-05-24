# Modern Cinematic Portfolio

A premium, immersive developer portfolio featuring a cinematic hero section with video background, Three.js particle effects, and smooth GSAP animations. Built with Next.js, React, and cutting-edge web technologies.

## 🎬 Features

### Hero Section
- **Video Background**: Fullscreen sticky hero with talking-head video as foreground
- **Blurred Ambient Layer**: Dual-layer video system for depth and atmosphere
- **Cinematic Overlays**: Dark gradient overlays for improved text readability
- **Video Controls**: Play/pause and mute/unmute with glassmorphic buttons
- **Sound Badge**: Animated "Tap for sound" indicator that auto-hides
- **Smooth Animations**: GSAP-powered fade-in effects on page load
- **Scroll Indicator**: Animated pulse line with smooth scroll navigation

### Three.js Cinematic Layer
- **Warm Particle System**: Orange + white glowing particles with additive blending
- **Soft Bokeh Effect**: Blurred, dreamy atmosphere with depth
- **Mouse Parallax**: Camera movement based on mouse position
- **Sine-Wave Oscillation**: Floating motion for immersive feel
- **Optimized Rendering**: GPU-accelerated with proper resource disposal
- **Fully Responsive**: Adapts seamlessly to all screen sizes

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **UI Framework**: React
- **3D Graphics**: Three.js
- **Animations**: GSAP
- **Styling**: CSS Modules + Tailwind CSS

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17 or later

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Add Your Video

Place your hero video at `public/hero-video.mp4` (MP4 format, 1-2 MB recommended).

## 📝 Customization

### Update Hero Text

Edit `src/components/VideoIntro.tsx`:
```typescript
<span className={styles.firstName}>Your Name</span>
<span className={styles.lastName}>Your Title</span>
```

### Update Portfolio Projects

Edit `src/components/PortfolioSection.tsx` and modify the `defaultProjects` array.

## 📱 Responsive Design

Fully responsive across all devices with CSS Module styling.

## 🔧 Build & Deploy

```bash
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📄 License

Personal portfolio project.

---

**Add your video to `public/hero-video.mp4` to get started!**
