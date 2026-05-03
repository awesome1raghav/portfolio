
"use client"

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview A high-performance Three.js Particle Background.
 * Creates a subtle "stardust" effect that responds to mouse movement.
 * Re-engineered for slow, cinematic floating motion.
 */
export default function Particles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Create particles geometry
    const particlesGeometry = new THREE.BufferGeometry();
    const count = 1800;
    
    const positions = new Float32Array(count * 3);

    for(let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 12;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Premium glowing point material
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.012,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.35,
        color: 0x739072, // Matches Primary Accent
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    camera.position.z = 3;

    // Interactive mouse tracking
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (event: MouseEvent) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
        requestAnimationFrame(animate);
        
        // Slow, cinematic rotation
        particles.rotation.y += 0.00015;
        particles.rotation.x += 0.00005;
        
        // Fluid inertia-based mouse follow
        particles.position.x += (mouse.x * 0.1 - particles.position.x) * 0.02;
        particles.position.y += (mouse.y * 0.1 - particles.position.y) * 0.02;

        renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('resize', handleResize);
        if (containerRef.current && renderer.domElement) {
            containerRef.current.removeChild(renderer.domElement);
        }
        scene.clear();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 pointer-events-none opacity-40 z-[1]" />;
}
