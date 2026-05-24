# Modern Cinematic Portfolio - Development Guide

## Project Overview

A premium Next.js portfolio with cinematic hero section featuring video background, Three.js particle effects, and GSAP animations.

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- React
- Three.js (3D particles)
- GSAP (animations)
- CSS Modules
- Tailwind CSS

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page with hero + portfolio
├── components/
│   ├── VideoIntro.tsx       # Video hero component
│   ├── VideoIntro.module.css # Hero styling
│   ├── CinematicLayer.tsx   # Three.js particles
│   ├── PortfolioSection.tsx # Portfolio grid
│   ├── PortfolioSection.module.css
│   └── index.ts             # Component exports
public/
└── hero-video.mp4           # Hero video (user must add)
```

## Key Features

### VideoIntro Component
- Fullscreen video hero with play/pause controls
- Mute/unmute functionality with glassmorphic buttons
- Animated sound badge that auto-hides
- GSAP fade-in animations
- Scroll indicator with smooth navigation

**Customization Points**:
- Video source: `src/components/VideoIntro.tsx` line ~60
- Hero text: `src/components/VideoIntro.tsx` lines ~110-118
- Styling: `src/components/VideoIntro.module.css`

### CinematicLayer Component
- Three.js particle system with warm orange glow
- Mouse parallax camera movement
- Sine-wave floating motion
- Optimized rendering with proper cleanup
- Responsive canvas sizing

**Customization Points**:
- Particle count: `src/components/CinematicLayer.tsx` line ~34
- Particle colors: `src/components/CinematicLayer.tsx` lines ~50-58
- Mouse sensitivity: `src/components/CinematicLayer.tsx` line ~115
- Particle size: `src/components/CinematicLayer.tsx` line ~68

### PortfolioSection Component
- Responsive grid of project cards
- Hover effects with glassmorphism
- Technology tags with styling
- Smooth animations

**Customization Points**:
- Projects data: `src/components/PortfolioSection.tsx` lines ~13-31
- Grid columns: `src/components/PortfolioSection.module.css` line ~34
- Card styling: `src/components/PortfolioSection.module.css` lines ~42+

## Development Workflow

### Start Development Server
```bash
npm run dev
```

### Make Changes
- Edit components in `src/components/`
- Update styles in `.module.css` files
- Hot reload will reflect changes automatically

### Build for Production
```bash
npm run build
npm start
```

### Run Linter
```bash
npm run lint
```

## Common Customizations

### 1. Update Hero Text
File: `src/components/VideoIntro.tsx`

```typescript
<span className={styles.firstName}>Your First Name</span>
<span className={styles.lastName}>Your Last Name</span>
<p className={styles.subtitle}>Your role / subtitle</p>
```

### 2. Add More Portfolio Projects
File: `src/components/PortfolioSection.tsx`

```typescript
const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'Project Name',
    description: 'Description',
    tags: ['Tech1', 'Tech2'],
  },
  // Add more...
];
```

### 3. Change Color Theme
File: `src/app/globals.css`

```css
:root {
  --primary-orange: #ff9d5c;  /* Change this */
  --primary-blue: #64c8ff;    /* Change this */
}
```

### 4. Adjust Particle Effect
File: `src/components/CinematicLayer.tsx`

```typescript
const particleCount = 150;  // More particles = more intensive
// Modify gradients for different colors:
gradient.addColorStop(0, 'rgba(255, 200, 100, 1)');  // Start color
gradient.addColorStop(1, 'rgba(255, 100, 50, 0)');   // End color
```

## Important Notes

### Video File
- Must be placed at: `public/hero-video.mp4`
- Format: MP4 (H.264 codec)
- Size: 1-2 MB recommended
- Duration: 5-15 seconds
- Aspect ratio: 16:9

### Performance Optimization
- Three.js uses requestAnimationFrame for smooth rendering
- Resources are properly disposed to prevent memory leaks
- CSS Modules prevent style conflicts
- Video is preloaded for smooth playback

### Browser Support
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS Safari 12+, Chrome Android

## Troubleshooting

### Video doesn't play
1. Check file is at `public/hero-video.mp4`
2. Verify video codec is H.264
3. Check browser console for errors

### Three.js particles not visible
1. Open browser DevTools console
2. Check for WebGL errors
3. Ensure hardware acceleration enabled
4. Try different browser

### Build errors
1. Clear cache: `rm -rf .next`
2. Reinstall: `rm -rf node_modules && npm install`
3. Rebuild: `npm run build`

## Component API Reference

### VideoIntro Props
```typescript
interface VideoIntroProps {
  onScrollClick?: () => void;  // Callback for scroll indicator
}
```

### CinematicLayer Props
```typescript
interface CinematicLayerProps {
  containerId?: string;  // Default: 'three-container'
}
```

### PortfolioSection Props
```typescript
interface PortfolioSectionProps {
  projects?: Project[];
}

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;  // Optional
}
```

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Auto-deploys on push

### Other Platforms
```bash
npm run build
npm start
```

## Adding New Features

### Add Social Links
Edit footer in `src/app/page.tsx` lines ~32-39

### Add About Section
1. Create `src/components/AboutSection.tsx`
2. Import in `src/app/page.tsx`
3. Add between hero and portfolio

### Add Contact Form
1. Create `src/components/ContactForm.tsx`
2. Add form validation
3. Integrate email service

## Performance Tips

- Compress video to < 2MB
- Use WebP for images
- Lazy load portfolio images
- Optimize Three.js particle count for target devices
- Monitor Chrome DevTools performance tab

## Version Control

- Keep `.next` and `node_modules` in `.gitignore`
- Commit component changes regularly
- Document breaking changes
- Use semantic versioning

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Three.js Docs](https://threejs.org/docs)
- [GSAP Docs](https://gsap.com/docs)
- [React Docs](https://react.dev)

---

**Last Updated**: May 2026
**Maintainer**: Development Team
