"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function OrbitCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = reduceQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75)
    );
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    const group = new THREE.Group();
    scene.add(group);

    const shellGeometry = new THREE.IcosahedronGeometry(1.05, 1);
    const edgeGeometry = new THREE.EdgesGeometry(shellGeometry);
    shellGeometry.dispose();
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shell = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    group.add(shell);

    const coreGeometry = new THREE.OctahedronGeometry(0.5, 0);
    const coreEdges = new THREE.EdgesGeometry(coreGeometry);
    coreGeometry.dispose();
    const coreMaterial = new THREE.LineBasicMaterial({
      color: 0xf0abfc,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const core = new THREE.LineSegments(coreEdges, coreMaterial);
    group.add(core);

    const ringGeometry = new THREE.TorusGeometry(1.65, 0.0035, 6, 160);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI * 0.42;
    group.add(ring);

    const ring2Geometry = new THREE.TorusGeometry(1.88, 0.0025, 6, 160);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: 0xe879f9,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.x = Math.PI * 0.12;
    ring2.rotation.z = Math.PI * 0.28;
    group.add(ring2);

    const particleCount = window.innerWidth < 768 ? 90 : 160;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1.35 + Math.random() * 0.65;
      particlePositions[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
      particlePositions[i * 3 + 1] = Math.cos(phi) * radius;
      particlePositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xf5d0fe,
      size: 0.035,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const handlePointerMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const resize = () => {
      const { clientWidth, clientHeight } = host;
      if (clientWidth === 0 || clientHeight === 0) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      if (reduceMotion) renderFrame(0);
    };

    let frameId = 0;
    let running = false;

    const renderFrame = (time: number) => {
      const t = time * 0.001;
      if (!reduceMotion) {
        const targetX = pointer.y * 0.18;
        const targetY = pointer.x * 0.24;
        eased.x += (targetX - eased.x) * 0.04;
        eased.y += (targetY - eased.y) * 0.04;

        group.rotation.y = t * 0.28 + eased.y;
        group.rotation.x = Math.sin(t * 0.35) * 0.18 + eased.x;

        core.rotation.y = -t * 0.55;
        core.rotation.z = t * 0.35;
        ring.rotation.z = t * 0.22;
        ring2.rotation.y = -t * 0.16;
        particles.rotation.y = t * 0.1;
      }
      renderer.render(scene, camera);
    };

    const loop = (time: number) => {
      if (!running) return;
      frameId = requestAnimationFrame(loop);
      renderFrame(time);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      frameId = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    resize();
    renderFrame(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    observer.observe(host);

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const handleMotionChange = () => {
      reduceMotion = reduceQuery.matches;
      if (reduceMotion) {
        stop();
        renderFrame(0);
      } else {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    reduceQuery.addEventListener("change", handleMotionChange);

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      reduceQuery.removeEventListener("change", handleMotionChange);
      edgeGeometry.dispose();
      edgeMaterial.dispose();
      coreEdges.dispose();
      coreMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    />
  );
}
