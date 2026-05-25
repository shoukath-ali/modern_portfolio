'use client';

import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import styles from './VideoIntro.module.css';
import { personalInfo } from '@/data/personal';

interface VideoIntroProps {
  onScrollClick?: () => void;
  isActive?: boolean;
  onSlideChange?: (isActive: boolean) => void;
}

export const VideoIntro: React.FC<VideoIntroProps> = ({ onScrollClick, isActive = true, onSlideChange }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const soundBadgeRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSoundBadge, setShowSoundBadge] = useState(true);
  const [volume, setVolume] = useState(1);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
  };

  useEffect(() => {
    // Auto-hide sound badge after 5 seconds
    const timer = setTimeout(() => {
      setShowSoundBadge(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Stop audio when leaving hero section
  useEffect(() => {
    if (!isActive && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    } else if (isActive && videoRef.current && !videoRef.current.paused === false) {
      // Resume when coming back to hero
      videoRef.current.play().catch(err => {
        console.warn('Audio playback resume error:', err);
      });
    }
  }, [isActive]);

  useEffect(() => {
    // Fade in animation on mount
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      );
    }

    // Animate sound badge
    if (soundBadgeRef.current && showSoundBadge) {
      gsap.fromTo(
        soundBadgeRef.current,
        { opacity: 0, y: 10 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: 'power2.out',
          delay: 0.5
        }
      );

      // Pulse animation
      gsap.to(soundBadgeRef.current, {
        scale: 1.05,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }
  }, [showSoundBadge]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      const newMutedState = !isMuted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
      setShowSoundBadge(false);
      
      // Ensure video is playing when unmuting
      if (!newMutedState && videoRef.current.paused) {
        videoRef.current.play().catch(err => {
          console.warn('Audio playback error:', err);
        });
      }
      
      console.log('Audio toggled:', { muted: newMutedState, paused: videoRef.current.paused });
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Background blurred video layer */}
      <video
        ref={videoRef}
        className={styles.backgroundVideo}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Blurred duplicate layer */}
      <div className={styles.blurredOverlay}>
        <video
          className={styles.blurredVideo}
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Cinematic gradient overlays */}
      <div className={styles.gradientOverlay}></div>
      <div className={styles.vignette}></div>

      {/* Three.js canvas layer will be injected here */}
      <div id="three-container" className={styles.threeContainer}></div>

      {/* Content overlay */}
      <div ref={contentRef} className={styles.content}>
        <div className={styles.tagline}>{personalInfo.title.toUpperCase()}</div>

        <h1 className={styles.name}>
          <span className={styles.firstName}>{personalInfo.firstName}</span>
          {personalInfo.lastName && <span className={styles.lastName}>{personalInfo.lastName}</span>}
        </h1>

        <p className={styles.subtitle}>
          {personalInfo.subtitle}
        </p>
      </div>

      {/* Sound badge */}
      {showSoundBadge && (
        <div ref={soundBadgeRef} className={styles.soundBadge}>
          <div className={styles.soundIcon}>♪</div>
          <span>Click speaker icon for sound</span>
        </div>
      )}

      {/* Controls */}
      <div className={styles.controls}>
        <button
          className={styles.controlButton}
          onClick={handlePlayPause}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        
        <button
          className={styles.controlButton}
          onClick={handleMuteToggle}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
          className={styles.volumeSlider}
          aria-label="Volume"
          title={`Volume: ${Math.round(volume * 100)}%`}
        />
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} onClick={onScrollClick}>
        <div className={styles.scrollLine}></div>
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </div>
  );
};

export default VideoIntro;
