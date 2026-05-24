# Quick Reference - Cinematic Portfolio

## ⚡ Quick Start (5 minutes)

```bash
# 1. Place your video
cp your-video.mp4 public/hero-video.mp4

# 2. Start dev server
npm run dev

# 3. Open browser
# → http://localhost:3000
```

## 🎯 Common Customizations

### Change Your Name
**File**: `src/components/VideoIntro.tsx` (~line 109)
```typescript
<span className={styles.firstName}>First Name</span>
<span className={styles.lastName}>Last Name</span>
```

### Add Projects
**File**: `src/components/PortfolioSection.tsx` (~line 13)
```typescript
{
  id: '1',
  title: 'Project Title',
  description: 'Description',
  tags: ['React', 'Next.js'],
}
```

### Change Colors
**File**: `src/app/globals.css` (~line 6)
```css
--primary-orange: #ff9d5c;
--primary-blue: #64c8ff;
```

### Adjust Particles
**File**: `src/components/CinematicLayer.tsx` (~line 34)
```typescript
const particleCount = 150;  // More = slower
```

## 📁 File Locations

| What | Where |
|------|-------|
| Hero component | `src/components/VideoIntro.tsx` |
| Hero styles | `src/components/VideoIntro.module.css` |
| Particles | `src/components/CinematicLayer.tsx` |
| Portfolio | `src/components/PortfolioSection.tsx` |
| Global styles | `src/app/globals.css` |
| Main page | `src/app/page.tsx` |
| Your video | `public/hero-video.mp4` |

## 🎨 Color Variables

Located in `src/app/globals.css`:
- `--primary-orange` - Main accent (#ff9d5c)
- `--primary-blue` - Secondary accent (#64c8ff)
- `--background` - Dark background (#0a0a0a)
- `--foreground` - Text color (#ededed)

## 📱 Breakpoints

- Mobile: < 480px
- Tablet: 768px - 1199px
- Desktop: 1200px+

## 🔧 Commands

```bash
npm run dev     # Development
npm run build   # Production build
npm start       # Run production
npm run lint    # Check code
```

## 🎬 Component Props

### VideoIntro
```typescript
<VideoIntro onScrollClick={() => scrollTo()} />
```

### CinematicLayer
```typescript
<CinematicLayer containerId="three-container" />
```

### PortfolioSection
```typescript
<PortfolioSection projects={customProjects} />
```

## 💻 VS Code Tasks

Press `Ctrl+Shift+B` (or `Cmd+Shift+B` on Mac) to run the default dev task.

Available tasks:
- Start Development Server
- Build for Production
- Run Linter

## 📺 Video Requirements

- Format: MP4 (H.264)
- Size: 1-2 MB
- Duration: 5-15 seconds
- Aspect Ratio: 16:9

## 🐛 Common Issues

| Problem | Solution |
|---------|----------|
| Video won't play | Check file at `public/hero-video.mp4` |
| Particles missing | Check browser console for WebGL errors |
| Build fails | Run `rm -rf .next && npm install` |
| Port 3000 in use | Change in `next.config.ts` |

## 📚 Documentation

- **SETUP_GUIDE.md** - Complete setup instructions
- **README.md** - Project overview
- **.github/copilot-instructions.md** - Development guide

## 🚀 Deployment Checklist

- [ ] Add your video to `public/hero-video.mp4`
- [ ] Update hero text in `VideoIntro.tsx`
- [ ] Add your projects in `PortfolioSection.tsx`
- [ ] Customize colors in `globals.css`
- [ ] Test on mobile devices
- [ ] Build: `npm run build`
- [ ] Deploy to Vercel or your platform

## 🎯 Performance Tips

- Compress video to < 2MB
- Use WebP images where possible
- Lazy load portfolio images
- Monitor bundle size: `npm run build`
- Test on actual devices

---

For detailed information, see **SETUP_GUIDE.md** or **.github/copilot-instructions.md**
