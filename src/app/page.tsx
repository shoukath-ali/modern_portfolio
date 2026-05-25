'use client';

import { useCallback, useState, useEffect } from 'react';
import {
  VideoIntro,
  CinematicLayer,
  AboutSection,
  PortfolioSection,
  SkillsSection,
  ExperienceSection,
  CertificationsSection,
  BlogSection,
  ContactSection
} from '@/components';
import { useSlideshow, useSwipeNavigation } from '@/utils/hooks';
import { SlideshowNav } from '@/components/SlideshowNav';
import { personalInfo } from '@/data/personal';

const linkedInUrl = personalInfo.socials.find(s => s.name === 'LinkedIn')?.url ?? 'https://linkedin.com/in/shoukath777';
const mediumUrl = personalInfo.socials.find(s => s.name === 'Medium')?.url ?? 'https://medium.com/@heyshoukath';
const githubUrl = personalInfo.socials.find(s => s.name === 'GitHub')?.url ?? 'https://github.com/shoukath-ali';

const TOTAL_SLIDES = 8;

export default function Home() {
  const [showHelpText, setShowHelpText] = useState(true);

  const handleSlideChange = useCallback((index: number) => {
    console.log('Navigated to slide:', index);
    // Hide help text when leaving hero
    if (index !== 0) {
      setShowHelpText(false);
    }
  }, []);

  const { currentSlide, nextSlide, prevSlide, goToSlide, isTransitioning } = useSlideshow({
    totalSlides: TOTAL_SLIDES,
    onSlideChange: handleSlideChange,
  });

  // Hide help text after 5 seconds on hero
  useEffect(() => {
    if (currentSlide === 0 && showHelpText) {
      const timer = setTimeout(() => {
        setShowHelpText(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [currentSlide, showHelpText]);

  // Handle swipe navigation (left/right and up/down for slides)
  useSwipeNavigation(
    nextSlide,  // swipe left = next
    prevSlide,  // swipe right = previous
    nextSlide,  // swipe up = next
    prevSlide   // swipe down = previous
  );

  return (
    <div className="w-full bg-black overflow-hidden">
      {/* Transition overlay — flashes black between slides */}
      {isTransitioning && <div className="slide-transition-overlay" />}

      {/* Full-screen Slideshow Navigation */}
      <SlideshowNav
        onNext={nextSlide}
        onPrev={prevSlide}
        onGoToSlide={goToSlide}
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        showHelpText={showHelpText && currentSlide === 0}
      />

      {/* Slide 0: Hero */}
      <section 
        data-slide="0"
        className={`relative w-screen h-screen flex items-center justify-center overflow-hidden ${currentSlide === 0 ? 'active' : ''}`}
      >
        <VideoIntro isActive={currentSlide === 0} />
        <CinematicLayer containerId="three-container" />
      </section>

      {/* Slide 1: About */}
      <section 
        data-slide="1" 
        id="about"
        className={`relative w-screen min-h-screen flex flex-col items-start justify-start overflow-y-auto pt-28 sm:pt-32 md:pt-36 pb-40 sm:pb-48 md:pb-56 px-6 sm:px-8 md:px-10 lg:px-16 ${currentSlide === 1 ? 'active' : ''}`}
      >
        <AboutSection />
      </section>

      {/* Slide 2: Portfolio */}
      <section 
        data-slide="2" 
        id="portfolio"
        className={`relative w-screen min-h-screen flex flex-col items-start justify-start overflow-y-auto pt-28 sm:pt-32 md:pt-36 pb-40 sm:pb-48 md:pb-56 px-6 sm:px-8 md:px-10 lg:px-16 ${currentSlide === 2 ? 'active' : ''}`}
      >
        <PortfolioSection />
      </section>

      {/* Slide 3: Skills */}
      <section 
        data-slide="3" 
        id="skills"
        className={`relative w-screen min-h-screen flex flex-col items-start justify-start overflow-y-auto pt-28 sm:pt-32 md:pt-36 pb-40 sm:pb-48 md:pb-56 px-6 sm:px-8 md:px-10 lg:px-16 ${currentSlide === 3 ? 'active' : ''}`}
      >
        <SkillsSection />
      </section>

      {/* Slide 4: Experience */}
      <section 
        data-slide="4" 
        id="experience"
        className={`relative w-screen min-h-screen flex flex-col items-start justify-start overflow-y-auto pt-28 sm:pt-32 md:pt-36 pb-40 sm:pb-48 md:pb-56 px-6 sm:px-8 md:px-10 lg:px-16 ${currentSlide === 4 ? 'active' : ''}`}
      >
        <ExperienceSection />
      </section>

      {/* Slide 5: Certifications */}
      <section 
        data-slide="5" 
        id="certifications"
        className={`relative w-screen min-h-screen flex flex-col items-start justify-start overflow-y-auto pt-28 sm:pt-32 md:pt-36 pb-40 sm:pb-48 md:pb-56 px-6 sm:px-8 md:px-10 lg:px-16 ${currentSlide === 5 ? 'active' : ''}`}
      >
        <CertificationsSection />
      </section>

      {/* Slide 6: Blogs */}
      <section 
        data-slide="6" 
        id="blogs"
        className={`relative w-screen min-h-screen flex flex-col items-start justify-start overflow-y-auto pt-28 sm:pt-32 md:pt-36 pb-40 sm:pb-48 md:pb-56 px-6 sm:px-8 md:px-10 lg:px-16 ${currentSlide === 6 ? 'active' : ''}`}
      >
        <BlogSection />
      </section>

      {/* Slide 7: Contact */}
      <section 
        data-slide="7" 
        id="contact"
        className={`relative w-screen min-h-screen flex flex-col items-start justify-start overflow-y-auto pt-28 sm:pt-32 md:pt-36 pb-40 sm:pb-48 md:pb-56 px-6 sm:px-8 md:px-10 lg:px-16 ${currentSlide === 7 ? 'active' : ''}`}
      >
        <ContactSection />
      </section>

      {/* Fixed Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-sm border-t border-white/10 z-40">
        <div className="w-full px-6 py-3 flex items-center justify-center gap-6">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} <span className="text-red-500/80 font-medium">{personalInfo.firstName}</span>
          </p>
          <span className="w-px h-3.5 bg-white/10" />
          <div className="flex items-center gap-5">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" title="GitHub"
              className="text-gray-400 hover:text-white transition-colors duration-200">
              <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" title="LinkedIn"
              className="text-gray-400 hover:text-white transition-colors duration-200">
              <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.437-.103.25-.129.599-.129.948v5.42h-3.554s.045-8.789 0-9.707h3.554v1.375c.427-.659 1.191-1.599 2.897-1.599 2.117 0 3.704 1.384 3.704 4.362v5.569zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.96-1.71 1.188 0 1.914.755 1.939 1.71 0 .951-.751 1.71-1.984 1.71zm1.6 11.597H3.738V9.045h3.199v11.407zM22.224 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.224 0z"/>
              </svg>
            </a>
            <a href={mediumUrl} target="_blank" rel="noopener noreferrer" title="Medium"
              className="text-gray-400 hover:text-white transition-colors duration-200">
              <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42c1.87 0 3.38 2.88 3.38 6.42M24 12c0 2.98-.46 5.4-1.03 5.4-.57 0-1.04-2.42-1.04-5.4s.47-5.4 1.04-5.4c.57 0 1.03 2.42 1.03 5.4z"/>
              </svg>
            </a>
            <a href={`mailto:${personalInfo.email}`} title="Email"
              className="text-gray-400 hover:text-white transition-colors duration-200">
              <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
