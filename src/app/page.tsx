'use client';

import { useRef } from 'react';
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

export default function Home() {
  const portfolioRef = useRef<HTMLDivElement>(null);

  const handleScrollToPortfolio = () => {
    portfolioRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-black">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="text-white font-bold text-lg sm:text-xl flex-shrink-0">Shoukath</div>
          <div className="flex gap-4 sm:gap-8 flex-shrink-0">
            <a href="#about" className="text-xs sm:text-sm text-gray-400 hover:text-white transition">About</a>
            <a href="#portfolio" className="text-xs sm:text-sm text-gray-400 hover:text-white transition">Portfolio</a>
            <a href="#contact" className="text-xs sm:text-sm text-gray-400 hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section with Video and Cinematic Layer */}
      <div className="relative w-full pt-16">
        <VideoIntro onScrollClick={handleScrollToPortfolio} />
        <CinematicLayer containerId="three-container" />
      </div>

      {/* About Section */}
      <AboutSection />

      {/* Portfolio Section */}
      <div ref={portfolioRef}>
        <PortfolioSection />
      </div>

      {/* Skills Section */}
      <SkillsSection />

      {/* Experience Section */}
      <ExperienceSection />

      {/* Certifications Section */}
      <CertificationsSection />

      {/* Blog Section */}
      <BlogSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="relative w-full bg-black border-t border-white/5 py-8 sm:py-12 px-4 sm:px-6">
        <div className="w-full flex flex-col items-center">
          <p className="text-xs sm:text-sm text-gray-400 mb-6 sm:mb-8 text-center px-2">
            © {new Date().getFullYear()} Created with <span className="text-red-500">❤️</span> by{' '}
            <span className="text-red-500 font-semibold">Shoukath Ali</span>
          </p>
          <div className="flex justify-center items-center gap-3 sm:gap-4 flex-wrap">
            <a href="https://github.com/shoukath-ali" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition text-xs sm:text-sm inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/shoukath-ali-b6650576" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition text-xs sm:text-sm inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.437-.103.25-.129.599-.129.948v5.42h-3.554s.045-8.789 0-9.707h3.554v1.375c.427-.659 1.191-1.599 2.897-1.599 2.117 0 3.704 1.384 3.704 4.362v5.569zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.96-1.71 1.188 0 1.914.755 1.939 1.71 0 .951-.751 1.71-1.984 1.71zm1.6 11.597H3.738V9.045h3.199v11.407zM22.224 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.224 0z"/>
              </svg>
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a href="https://medium.com/@heyshoukath" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition text-xs sm:text-sm inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42c1.87 0 3.38 2.88 3.38 6.42M24 12c0 2.98-.46 5.4-1.03 5.4-.57 0-1.04-2.42-1.04-5.4s.47-5.4 1.04-5.4c.57 0 1.03 2.42 1.03 5.4z"/>
              </svg>
              <span className="hidden sm:inline">Medium</span>
            </a>
            <a href="mailto:heyshoukath@gmail.com" className="text-gray-400 hover:text-red-500 transition text-xs sm:text-sm inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span className="hidden sm:inline">Email</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
