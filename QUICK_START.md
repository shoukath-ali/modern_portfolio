# 🚀 Quick Start Guide - Using the Refactored Code

## Import Patterns

### Importing Data
```typescript
// Import all projects
import { projects } from '@/data/projects'

// Import personal info
import { personalInfo, navigationLinks, socialLinks } from '@/data/personal'

// Import skills
import { skills, skillsArray } from '@/data/skills'

// Import experiences
import { experiences } from '@/data/experience'

// Import certifications
import { certifications } from '@/data/certifications'

// Import blog posts
import { blogPosts } from '@/data/blog'

// One-line import (barrel export)
import { projects, skills, personalInfo } from '@/data'
```

### Importing Types
```typescript
import type { 
  Project, 
  Skills, 
  Experience, 
  Certification, 
  BlogPost, 
  PersonalInfo 
} from '@/types'
```

### Importing Shared Components
```typescript
import { Section, SectionHeader, Card, SVGIcon } from '@/components/shared'
```

### Importing Utilities
```typescript
// Helper functions
import { 
  debounce, 
  throttle, 
  groupBy, 
  capitalize,
  formatYearRange,
  smoothScrollToElement 
} from '@/utils/helpers'

// Constants
import { COLORS, BREAKPOINTS, SITE_CONFIG } from '@/utils/constants'
```

---

## Common Component Patterns

### 1. Basic Section Component
```typescript
'use client';
import React from 'react';
import { Section, SectionHeader, Card } from '@/components/shared';
import styles from './MySection.module.css';

export const MySection: React.FC = () => {
  return (
    <Section id="my-section">
      <SectionHeader 
        title="My Section Title" 
        icon="🎯"
        subtitle="Subtitle here"
      />
      <div className={styles.content}>
        <Card variant="default">
          <h3>Card Title</h3>
          <p>Card content</p>
        </Card>
      </div>
    </Section>
  );
};
```

### 2. List Component with Data
```typescript
'use client';
import React from 'react';
import { projects } from '@/data/projects';
import type { Project } from '@/types';
import { Card, Section, SectionHeader } from '@/components/shared';

export const ProjectList: React.FC = () => {
  return (
    <Section id="projects">
      <SectionHeader title="Projects" icon="📦" />
      <div className={styles.grid}>
        {projects.map((project) => (
          <Card key={project.id} variant="elevated">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};
```

### 3. Component with State and Filtering
```typescript
'use client';
import React, { useState, useMemo } from 'react';
import { projects } from '@/data/projects';
import { Section, SectionHeader, Card } from '@/components/shared';
import styles from './FilteredProjects.module.css';

export const FilteredProjects: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <Section id="filtered">
      <SectionHeader title="Filtered Projects" icon="🔍" />
      
      <div className={styles.filters}>
        <button 
          onClick={() => setFilter('all')}
          className={filter === 'all' ? styles.active : ''}
        >
          All
        </button>
        {/* More filter buttons */}
      </div>

      <div className={styles.grid}>
        {filtered.map((project) => (
          <Card key={project.id}>
            <h3>{project.title}</h3>
          </Card>
        ))}
      </div>
    </Section>
  );
};
```

### 4. Using SVG Icons
```typescript
import { SVGIcon } from '@/components/shared';

// Individual icon
<SVGIcon name="github" size={24} />

// In a link
<a href="https://github.com/shoukathali">
  <SVGIcon name="github" size={28} className="social-icon" />
</a>

// Social icons loop
{socialLinks.map((link) => (
  <a key={link.name} href={link.url}>
    <SVGIcon name={link.icon as any} size={24} />
  </a>
))}
```

### 5. Using Helper Functions
```typescript
import { debounce, capitalize, formatYearRange } from '@/utils/helpers';

// Debounced handler
const handleScroll = debounce(() => {
  console.log('Scrolled!');
}, 300);

// Capitalize
const title = capitalize('hello world'); // 'Hello World'

// Format year range
const period = formatYearRange('2022', '2024'); // '2022 - 2024'
```

### 6. Creating New Data
```typescript
// Add to src/data/new-feature.ts
import type { MyType } from '@/types';

export const myData: MyType[] = [
  {
    id: '1',
    // ... data
  },
];

// Export from src/data/index.ts
export { myData } from './new-feature';

// Use in component
import { myData } from '@/data';
```

---

## CSS Module Best Practices

### Container & Content Layout
```typescript
// MyComponent.tsx
<div className={styles.container}>
  <div className={styles.content}>
    <h2>Title</h2>
  </div>
</div>
```

```css
/* MyComponent.module.css */
.container {
  width: 100%;
  max-width: 100%;
  padding: 2rem 1rem;
}

.content {
  max-width: 1280px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .container {
    padding: 1.5rem 0.75rem;
  }
}
```

### Responsive Fonts with Clamp
```css
.title {
  font-size: clamp(32px, 8vw, 48px);
  /* Min: 32px | Preferred: 8vw | Max: 48px */
}

.subtitle {
  font-size: clamp(14px, 2vw, 20px);
}
```

### Grid Layouts
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
  }
}
```

---

## TypeScript Tips

### Strong Typing for Components
```typescript
interface MyComponentProps {
  title: string;
  items: Project[];
  onFilter?: (category: string) => void;
  variant?: 'default' | 'elevated';
}

export const MyComponent: React.FC<MyComponentProps> = ({
  title,
  items,
  onFilter,
  variant = 'default',
}) => {
  // Component logic
};
```

### Generic Types
```typescript
function groupBy<T, K extends string | number | symbol>(
  items: T[],
  keyGetter: (item: T) => K
): Record<K, T[]> {
  return items.reduce((groups, item) => {
    const key = keyGetter(item);
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {} as Record<K, T[]>);
}

// Use it
const projectsByCategory = groupBy(projects, (p) => p.category);
```

### Type Inference
```typescript
// Don't do this:
const projects: Array<Project> = [...]

// Do this instead:
const projects = [...] as const satisfies Project[];
// or
const projects: Project[] = [...]

// Let TypeScript infer:
const { projects } = await fetch('/api/projects').then(r => r.json());
```

---

## Performance Tips

### 1. Memoize Components
```typescript
import React from 'react';

interface CardProps {
  project: Project;
}

const ProjectCard: React.FC<CardProps> = ({ project }) => (
  <Card>
    <h3>{project.title}</h3>
  </Card>
);

export default React.memo(ProjectCard);
```

### 2. Use useMemo for Expensive Calculations
```typescript
const filtered = useMemo(() => {
  return projects.filter((p) => {
    // Expensive calculation
    return p.category === filter;
  });
}, [filter]);
```

### 3. Use useCallback for Event Handlers
```typescript
const handleClick = useCallback((id: string) => {
  // Handle click
}, []);
```

### 4. Code Splitting with Dynamic Imports
```typescript
const HeavyComponent = dynamic(
  () => import('@/components/HeavyComponent'),
  { loading: () => <div>Loading...</div> }
);

export const MyPage = () => (
  <HeavyComponent />
);
```

---

## Testing Your Components

### Unit Test Example
```typescript
import { render, screen } from '@testing-library/react';
import { Card } from '@/components/shared';

describe('Card', () => {
  it('renders children correctly', () => {
    render(<Card>Test Content</Card>);
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('applies correct variant class', () => {
    render(<Card variant="elevated">Test</Card>);
    expect(screen.getByRole('button')).toHaveClass('elevated');
  });
});
```

### Integration Test Example
```typescript
import { render, screen } from '@testing-library/react';
import { PortfolioSection } from '@/components/PortfolioSection';

describe('PortfolioSection', () => {
  it('displays all projects initially', () => {
    render(<PortfolioSection />);
    expect(screen.getAllByRole('link')).toHaveLength(12);
  });
});
```

---

## Deployment Checklist

- [x] Build compiles without errors: `npm run build`
- [x] TypeScript passes: `npm run check`
- [x] Linter passes: `npm run lint`
- [x] No console errors in browser
- [x] Responsive design tested (mobile/tablet/desktop)
- [x] All links working
- [x] Contact form working
- [x] Accessibility tested
- [x] Performance optimized
- [x] `.gitignore` configured correctly
- [x] Environment variables set (if needed)
- [x] README updated

---

## Common Tasks

### Add a New Project
1. Edit `src/data/projects.ts`
2. Add object to `projects` array
3. No component changes needed ✅

### Change Colors
1. Edit `src/app/globals.css`
2. Update CSS custom properties
3. All components update automatically ✅

### Update Personal Info
1. Edit `src/data/personal.ts`
2. Update `personalInfo` object
3. Changes propagate automatically ✅

### Add a Skill
1. Edit `src/data/skills.ts`
2. Add to appropriate category
3. Done ✅

### Change Button Styling
1. Edit `src/components/shared/Card.module.css`
2. All cards update automatically ✅

---

## Helpful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm start                # Start production server
npm run lint             # Run ESLint
npm run type-check       # Check TypeScript

# Scripts are in package.json
```

---

## File Organization Quick Reference

```
Need to update...?     → Go to...
─────────────────────────────────────────
Personal info          → src/data/personal.ts
Projects               → src/data/projects.ts
Skills                 → src/data/skills.ts
Work experience        → src/data/experience.ts
Certifications         → src/data/certifications.ts
Blog posts             → src/data/blog.ts
─────────────────────────────────────────
Card styling           → src/components/shared/Card.module.css
Section styling        → src/components/shared/Section.module.css
Global styles          → src/app/globals.css
─────────────────────────────────────────
Helper functions       → src/utils/helpers.ts
App constants          → src/utils/constants.ts
TypeScript types       → src/types/index.ts
─────────────────────────────────────────
Main page content      → src/app/page.tsx
```

---

## Getting Help

- 📖 See `REFACTORING.md` for architecture overview
- 💡 See `CODE_EXAMPLES.md` for before/after comparisons
- 🎯 See `/src/types/index.ts` for all available types
- 📦 See `/src/data/index.ts` for all available data
- 🛠️ See `/src/utils/helpers.ts` for utility functions

---

**Happy coding! 🚀**
