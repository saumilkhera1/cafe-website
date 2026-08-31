/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 10;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Ambient Ambiance Particles (Coffee Steam / Dust)
    const particleCount = 12;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const opacities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Spread across screen
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      speeds[i] = 0.005 + Math.random() * 0.01;
      opacities[i] = 0.2 + Math.random() * 0.4;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Custom glowing warm amber color texture for particles
    const pMaterial = new THREE.PointsMaterial({
      color: 0xd9a05b, // soft warm caramel/amber
      size: 0.12,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const pointCloud = new THREE.Points(particleGeometry, pMaterial);
    scene.add(pointCloud);

    // 4. Floating Coffee Beans (Decorative Elongated Spheres)
    const beanCount = 3;
    const beans: THREE.Mesh[] = [];
    const beanSpeeds: { y: number; rotX: number; rotY: number; amplitude: number; frequency: number; startX: number }[] = [];

    // Create a bean-like geometry (flattened, stretched sphere)
    const beanGeometry = new THREE.SphereGeometry(0.35, 12, 12);
    beanGeometry.scale(1.4, 0.8, 0.8); // Make it coffee bean shaped

    // Deep rich roasted coffee color with subtle gloss
    const beanMaterial = new THREE.MeshPhongMaterial({
      color: 0x3d2314, // dark espresso brown
      shininess: 40,
      specular: 0x221108,
      flatShading: true,
    });

    for (let i = 0; i < beanCount; i++) {
      const bean = new THREE.Mesh(beanGeometry, beanMaterial);
      
      // Random placement
      bean.position.x = (Math.random() - 0.5) * 16;
      bean.position.y = (Math.random() - 0.5) * 16;
      bean.position.z = (Math.random() - 0.5) * 6;

      // Random scale variation
      const randomScale = 0.6 + Math.random() * 0.8;
      bean.scale.set(randomScale, randomScale, randomScale);

      scene.add(bean);
      beans.push(bean);

      beanSpeeds.push({
        y: 0.005 + Math.random() * 0.01,
        rotX: (Math.random() - 0.5) * 0.015,
        rotY: (Math.random() - 0.5) * 0.015,
        amplitude: 0.2 + Math.random() * 0.5,
        frequency: 0.5 + Math.random() * 1.5,
        startX: bean.position.x,
      });
    }

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffaa44, 2, 50);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x7d4b26, 3, 30);
    pointLight2.position.set(-5, -5, 2);
    scene.add(pointLight2);

    // 6. Interactive Mouse Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 7. Responsive Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // 8. Animation Loop
    let clock = new THREE.Clock();
    let animationId: number;
    let isTabVisible = true;
    let isElementVisible = true;

    const animate = () => {
      if (!isTabVisible || !isElementVisible) return;
      animationId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow (easing)
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Parallax effect on camera
      camera.position.x = targetX * 1.5;
      camera.position.y = -targetY * 1.5;
      camera.lookAt(0, 0, 0);

      // Animate Ambiance Steam Particles (drifting slowly upwards)
      const positionsAttr = particleGeometry.attributes.position as THREE.BufferAttribute;
      const array = positionsAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        // Move y up
        array[i * 3 + 1] += speeds[i];
        
        // Sway x slightly based on sine wave
        array[i * 3] += Math.sin(elapsedTime * 0.8 + i) * 0.002;

        // Reset if out of bounds
        if (array[i * 3 + 1] > 10) {
          array[i * 3 + 1] = -10;
          array[i * 3] = (Math.random() - 0.5) * 20;
        }
      }
      positionsAttr.needsUpdate = true;

      // Animate Coffee Beans (gently floating, rotating, and swaying)
      beans.forEach((bean, i) => {
        const speed = beanSpeeds[i];
        
        // Vertical drift
        bean.position.y += speed.y;

        // Sideways sway
        bean.position.x = speed.startX + Math.sin(elapsedTime * speed.frequency) * speed.amplitude;

        // Rotation
        bean.rotation.x += speed.rotX;
        bean.rotation.y += speed.rotY;

        // Reset when out of view
        if (bean.position.y > 10) {
          bean.position.y = -10;
          bean.position.x = (Math.random() - 0.5) * 16;
          speed.startX = bean.position.x;
        }
      });

      renderer.render(scene, camera);
    };

    // Pause animation when tab is not active or element is offscreen
    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible && isElementVisible) {
        clock.getDelta(); // reset clock delta to avoid jumps
        animate();
      } else {
        cancelAnimationFrame(animationId);
      }
    };

    const elementObserver = new IntersectionObserver(
      ([entry]) => {
        isElementVisible = entry.isIntersecting;
        if (isElementVisible && isTabVisible) {
          clock.getDelta(); // reset clock delta to avoid jumps
          animate();
        } else {
          cancelAnimationFrame(animationId);
        }
      },
      { threshold: 0.01 }
    );
    elementObserver.observe(container);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      elementObserver.disconnect();
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      beanGeometry.dispose();
      beanMaterial.dispose();
      particleGeometry.dispose();
      pMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-10 overflow-hidden opacity-85"
      id="three-3d-canvas-container"
    />
  );
}
