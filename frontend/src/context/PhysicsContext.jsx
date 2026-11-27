import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';

const PhysicsContext = createContext(null);

export const PhysicsProvider = ({ children }) => {
  const [isZeroG, setIsZeroG] = useState(false);
  const [forceMode, setForceMode] = useState('repulsor'); // 'repulsor' | 'attractor'
  const [impulseCount, setImpulseCount] = useState(0);

  // References to registered DOM nodes and their dynamic physical states
  const elementsRef = useRef(new Map());
  // Store mouse coordinates
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const animFrameRef = useRef(null);
  const isReducedMotion = useRef(false);

  useEffect(() => {
    // Check user preference for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    isReducedMotion.current = mediaQuery.matches;
    const handleChange = (e) => {
      isReducedMotion.current = e.matches;
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Track mouse coordinates across the document
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Register an element into the physics simulation
  const registerElement = useCallback((id, domNode, options = {}) => {
    if (!domNode) {
      elementsRef.current.delete(id);
      return;
    }

    const rect = domNode.getBoundingClientRect();
    elementsRef.current.set(id, {
      id,
      node: domNode,
      x: 0,
      y: 0,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      rotation: 0,
      vRot: (Math.random() - 0.5) * 0.4,
      seed: Math.random() * 100,
      mass: options.mass || 1,
      floatAmp: options.floatAmp || (8 + Math.random() * 8),
      floatSpeed: options.floatSpeed || (0.0015 + Math.random() * 0.001),
      maxDistance: options.maxDistance || 120, // max boundary offset in px
      initialRect: rect,
    });
  }, []);

  const unregisterElement = useCallback((id) => {
    elementsRef.current.delete(id);
  }, []);

  // Trigger upward impulse to all floating elements
  const triggerImpulse = useCallback(() => {
    setImpulseCount((prev) => prev + 1);
    elementsRef.current.forEach((item) => {
      item.vy -= (6 + Math.random() * 5) / item.mass;
      item.vx += (Math.random() - 0.5) * 4;
      item.vRot += (Math.random() - 0.5) * 3;
    });
  }, []);

  // Smoothly reset layout back to resting state
  const resetLayout = useCallback(() => {
    setIsZeroG(false);
    elementsRef.current.forEach((item) => {
      item.vx = 0;
      item.vy = 0;
      item.x = 0;
      item.y = 0;
      item.rotation = 0;
      item.vRot = 0;
      if (item.node) {
        item.node.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        item.node.style.transform = 'translate3d(0px, 0px, 0px) rotate(0deg)';
        setTimeout(() => {
          if (item.node) {
            item.node.style.transition = '';
          }
        }, 650);
      }
    });
  }, []);

  // Main Animation Loop using requestAnimationFrame
  useEffect(() => {
    if (!isZeroG || isReducedMotion.current) {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      return;
    }

    let lastTime = performance.now();

    const loop = (currentTime) => {
      const dt = Math.min((currentTime - lastTime) / 16.666, 2.5); // normalized delta time
      lastTime = currentTime;

      const mouse = mouseRef.current;
      const isAttract = forceMode === 'attractor';

      elementsRef.current.forEach((item) => {
        if (!item.node) return;

        // 1. Natural sinusoidal buoyancy
        const floatSin = Math.sin(currentTime * item.floatSpeed + item.seed);
        const floatCos = Math.cos(currentTime * item.floatSpeed * 0.8 + item.seed);
        const targetBuoyancyY = floatSin * item.floatAmp;
        const targetBuoyancyX = floatCos * (item.floatAmp * 0.4);

        // 2. Cursor force field (Repulsor / Attractor)
        if (mouse.active) {
          const rect = item.node.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          const dx = mouse.x - centerX;
          const dy = mouse.y - centerY;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq);

          const radius = 220; // force field radius
          if (dist < radius && dist > 2) {
            // Radial force with smooth quadratic falloff
            const force = (1 - dist / radius) * 0.8;
            const normX = dx / dist;
            const normY = dy / dist;

            if (isAttract) {
              // Gentle attraction toward mouse
              item.vx += normX * force * 1.2 * dt;
              item.vy += normY * force * 1.2 * dt;
              item.vRot += (normX * 0.4) * dt;
            } else {
              // Smooth repulsor pushing away from mouse
              item.vx -= normX * force * 2.2 * dt;
              item.vy -= normY * force * 2.2 * dt;
              item.vRot -= (normX * 0.8) * dt;
            }
          }
        }

        // 3. Gentle centering spring force to keep within max bounding radius
        const maxDist = item.maxDistance;
        const distFromCenter = Math.sqrt(item.x * item.x + item.y * item.y);
        if (distFromCenter > maxDist) {
          const springK = 0.04;
          const excess = distFromCenter - maxDist;
          item.vx -= (item.x / distFromCenter) * excess * springK;
          item.vy -= (item.y / distFromCenter) * excess * springK;
        }

        // Apply buoyancy pull toward target
        item.vx += (targetBuoyancyX - item.x) * 0.015 * dt;
        item.vy += (targetBuoyancyY - item.y) * 0.015 * dt;

        // 4. Velocity damping / friction (air resistance)
        const damping = 0.94;
        item.vx *= damping;
        item.vy *= damping;
        item.vRot *= 0.92;

        // Clamp extreme velocities
        item.vx = Math.max(-12, Math.min(12, item.vx));
        item.vy = Math.max(-12, Math.min(12, item.vy));

        // 5. Update positions & clamp
        item.x += item.vx * dt;
        item.y += item.vy * dt;
        item.rotation += item.vRot * dt;

        // Apply directly to DOM without triggering React render thrashing
        item.node.style.transform = `translate3d(${item.x.toFixed(2)}px, ${item.y.toFixed(2)}px, 0px) rotate(${item.rotation.toFixed(2)}deg)`;
      });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isZeroG, forceMode, impulseCount]);

  const toggleZeroG = useCallback(() => {
    setIsZeroG((prev) => {
      const next = !prev;
      if (!next) {
        // Turning OFF: smoothly return
        resetLayout();
      }
      return next;
    });
  }, [resetLayout]);

  const value = {
    isZeroG,
    toggleZeroG,
    forceMode,
    setForceMode,
    triggerImpulse,
    resetLayout,
    registerElement,
    unregisterElement,
  };

  return (
    <PhysicsContext.Provider value={value}>
      {children}
    </PhysicsContext.Provider>
  );
};

export const usePhysics = () => {
  const context = useContext(PhysicsContext);
  if (!context) {
    throw new Error('usePhysics must be used within a PhysicsProvider');
  }
  return context;
};
