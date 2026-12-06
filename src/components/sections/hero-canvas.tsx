"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const BASE_POINT_COUNT = 2200;

function fibonacciSphere(index: number, total: number) {
  const offset = 2 / total;
  const increment = Math.PI * (3 - Math.sqrt(5));
  const y = index * offset - 1 + offset / 2;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const phi = index * increment;
  return { x: Math.cos(phi) * radius, y, z: Math.sin(phi) * radius };
}

export default function HeroCanvas() {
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
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.BufferGeometry();
    const pointCount = window.innerWidth < 768 ? 1200 : BASE_POINT_COUNT;
    const positions = new Float32Array(pointCount * 3);
    const colors = new Float32Array(pointCount * 3);
    const scales = new Float32Array(pointCount);

    const colorA = new THREE.Color("#6f7bf7");
    const colorB = new THREE.Color("#c4b5fd");
    const mixed = new THREE.Color();

    const radius = 2.15;
    for (let i = 0; i < pointCount; i += 1) {
      const dir = fibonacciSphere(i, pointCount);
      const shell = radius + (Math.random() - 0.5) * 0.5;
      positions[i * 3] = dir.x * shell;
      positions[i * 3 + 1] = dir.y * shell;
      positions[i * 3 + 2] = dir.z * shell;

      mixed.lerpColors(colorA, colorB, (dir.y + 1) / 2);
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;

      scales[i] = 0.4 + Math.random() * 1.1;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: renderer.getPixelRatio() },
        uSize: { value: 9.0 },
        uOpacity: { value: 0.85 },
      },
      vertexShader: /* glsl */ `
        uniform float uPixelRatio;
        uniform float uSize;
        attribute float aScale;
        attribute vec3 aColor;
        varying vec3 vColor;
        varying float vFade;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          vColor = aColor;
          vFade = smoothstep(7.0, 2.0, -mvPosition.z);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vFade;

        void main() {
          float d = length(gl_PointCoord - 0.5);
          float alpha = smoothstep(0.5, 0.1, d);
          gl_FragColor = vec4(vColor, alpha * uOpacity * vFade);
        }
      `,
    });

    const points = new THREE.Points(geometry, material);
    group.add(points);
    group.rotation.x = -0.15;

    const detailGeometry = new THREE.IcosahedronGeometry(1.35, 1);
    const wireGeometry = new THREE.WireframeGeometry(detailGeometry);
    detailGeometry.dispose();
    const wireMaterial = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wire = new THREE.LineSegments(wireGeometry, wireMaterial);
    group.add(wire);

    const ringGeometry = new THREE.TorusGeometry(2.55, 0.005, 6, 160);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xe879f9,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI * 0.34;
    ring.rotation.y = Math.PI * 0.1;
    group.add(ring);

    const ring2Geometry = new THREE.TorusGeometry(2.85, 0.0035, 6, 160);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.x = Math.PI * 0.5;
    ring2.rotation.z = Math.PI * 0.15;
    group.add(ring2);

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
      material.uniforms.uPixelRatio.value = renderer.getPixelRatio();
      if (reduceMotion) renderFrame(0);
    };

    let frameId = 0;
    let running = false;

    const renderFrame = (time: number) => {
      const t = time * 0.001;
      if (!reduceMotion) {
        const targetX = pointer.y * 0.25;
        const targetY = pointer.x * 0.4;
        eased.x += (targetX - eased.x) * 0.04;
        eased.y += (targetY - eased.y) * 0.04;

        group.rotation.y = t * 0.08 + eased.y;
        group.rotation.x = -0.15 + Math.sin(t * 0.12) * 0.06 + eased.x;

        wire.rotation.y = -t * 0.12;
        wire.rotation.z = t * 0.04;
        ring.rotation.z = t * 0.18;
        ring2.rotation.y = -t * 0.1;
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
      geometry.dispose();
      material.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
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
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
