import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * HeroFabric3D — Lightweight Three.js flowing textile wireframe + ambient particles
 * in monochrome stone tones that gently react to cursor movement.
 * Pauses automatically when off-screen or tab is hidden for 60fps efficiency.
 */
export default function HeroFabric3D() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let scene;
    let camera;
    let frameId = null;
    let isVisible = true;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Gracefully degrade if WebGL is unavailable
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 600;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.15, 7.2);
    camera.lookAt(0, 0, 0);

    // Flowing architectural fabric mesh
    const cols = 42;
    const rows = 26;
    const planeGeo = new THREE.PlaneGeometry(18, 11, cols, rows);
    const basePositions = new Float32Array(planeGeo.attributes.position.array);

    const meshMat = new THREE.MeshBasicMaterial({
      color: 0xa6a59e,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });

    const fabricMesh = new THREE.Mesh(planeGeo, meshMat);
    fabricMesh.rotation.x = -0.72;
    fabricMesh.rotation.z = 0.14;
    fabricMesh.position.set(0.8, -0.35, -0.8);
    scene.add(fabricMesh);

    // Subtle secondary dark hairline threads
    const accentGeo = new THREE.PlaneGeometry(18, 11, 14, 9);
    const accentBase = new Float32Array(accentGeo.attributes.position.array);
    const accentMat = new THREE.MeshBasicMaterial({
      color: 0x111111,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const accentMesh = new THREE.Mesh(accentGeo, accentMat);
    accentMesh.rotation.copy(fabricMesh.rotation);
    accentMesh.position.set(0.8, -0.32, -0.76);
    scene.add(accentMesh);

    // Minimal monochrome dust particles
    const particleCount = 72;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 14;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8a8a84,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Damped pointer tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onPointerMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    if (!prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const applyWave = (geometry, base, time, mX, mY, amp) => {
      const pos = geometry.attributes.position;
      const arr = pos.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = base[i];
        const by = base[i + 1];
        const wave1 = Math.sin(bx * 0.45 + time * 0.75 + mX * 0.8) * 0.42;
        const wave2 = Math.cos(by * 0.55 + time * 0.55 - mY * 0.7) * 0.34;
        const ripple = Math.sin((bx + by) * 0.32 - time * 0.45) * 0.18;
        arr[i + 2] = (wave1 + wave2 + ripple) * amp;
      }
      pos.needsUpdate = true;
    };

    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = prefersReduced ? 0.5 : clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.045;
      mouseY += (targetMouseY - mouseY) * 0.045;

      applyWave(planeGeo, basePositions, t, mouseX, mouseY, 1);
      applyWave(accentGeo, accentBase, t, mouseX, mouseY, 1.04);

      fabricMesh.rotation.z = 0.14 + mouseX * 0.08;
      fabricMesh.rotation.x = -0.72 + mouseY * 0.06;
      accentMesh.rotation.copy(fabricMesh.rotation);

      particles.rotation.y = t * 0.03 + mouseX * 0.06;
      particles.rotation.x = mouseY * 0.04;

      camera.position.x = mouseX * 0.35;
      camera.position.y = 1.15 - mouseY * 0.22;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (!prefersReduced && isVisible && document.visibilityState === 'visible') {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    // Initial render + loop
    renderFrame();

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReduced) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          if (!prefersReduced && !frameId) {
            clock.getDelta();
            frameId = window.requestAnimationFrame(renderFrame);
          }
        } else if (!nextVisible) {
          isVisible = false;
          if (frameId) {
            window.cancelAnimationFrame(frameId);
            frameId = null;
          }
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isVisible && !prefersReduced && !frameId) {
        clock.getDelta();
        frameId = window.requestAnimationFrame(renderFrame);
      } else if (document.visibilityState !== 'visible' && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      planeGeo.dispose();
      meshMat.dispose();
      accentGeo.dispose();
      accentMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
    />
  );
}
