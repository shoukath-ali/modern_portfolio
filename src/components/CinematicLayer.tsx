'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CinematicLayerProps {
  containerId?: string;
}

export const CinematicLayer: React.FC<CinematicLayerProps> = ({ 
  containerId = 'three-container' 
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    // Get container
    const container = document.getElementById(containerId);
    if (!container) return;

    containerRef.current = container;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 50;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create particles
    const particleCount = 150;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Position
      positions[i] = (Math.random() - 0.5) * 100; // x
      positions[i + 1] = (Math.random() - 0.5) * 100; // y
      positions[i + 2] = (Math.random() - 0.5) * 100; // z

      // Velocity
      velocities[i] = (Math.random() - 0.5) * 0.05; // x
      velocities[i + 1] = (Math.random() - 0.5) * 0.05; // y
      velocities[i + 2] = (Math.random() - 0.5) * 0.05; // z
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.userData.velocities = velocities;

    // Custom material with warm glow
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 200, 100, 1)');
      gradient.addColorStop(0.5, 'rgba(255, 157, 92, 0.8)');
      gradient.addColorStop(1, 'rgba(255, 100, 50, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.PointsMaterial({
      map: texture,
      size: 3,
      sizeAttenuation: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particlesRef.current = particles;

    // Mouse tracking for parallax
    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / width) * 2 - 1;
      mouseY = -(event.clientY / height) * 2 + 1;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Animation loop
    let time = 0;
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      time += 0.005;

      // Update particle positions with sine wave oscillation
      const positions = geometry.getAttribute('position') as THREE.BufferAttribute;
      const posArray = positions.array as Float32Array;
      const velocities = geometry.userData.velocities as Float32Array;

      for (let i = 0; i < particleCount * 3; i += 3) {
        // Apply velocity
        posArray[i] += velocities[i];
        posArray[i + 1] += velocities[i + 1];
        posArray[i + 2] += velocities[i + 2];

        // Add sine wave motion for dreamy effect
        posArray[i + 1] += Math.sin(time + posArray[i] * 0.01) * 0.01;
        posArray[i] += Math.cos(time + posArray[i + 1] * 0.01) * 0.01;

        // Wrap around boundaries
        if (Math.abs(posArray[i]) > 100) velocities[i] *= -1;
        if (Math.abs(posArray[i + 1]) > 100) velocities[i + 1] *= -1;
        if (Math.abs(posArray[i + 2]) > 100) velocities[i + 2] *= -1;
      }

      positions.needsUpdate = true;

      // Rotate particles
      particles.rotation.x += 0.0001;
      particles.rotation.y += 0.0002;

      // Camera parallax
      camera.position.x = mouseX * 3;
      camera.position.y = mouseY * 3;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);

      if (animationIdRef.current !== null) {
        cancelAnimationFrame(animationIdRef.current);
      }

      geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [containerId]);

  return null;
};

export default CinematicLayer;
