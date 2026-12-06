"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const DESKTOP_COUNT = 3600;
const MOBILE_COUNT = 1800;

function fibonacciSphere(index: number, total: number) {
  const offset = 2 / total;
  const increment = Math.PI * (3 - Math.sqrt(5));
  const y = index * offset - 1 + offset / 2;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const phi = index * increment;
  return { x: Math.cos(phi) * radius, y, z: Math.sin(phi) * radius };
}

type PlaygroundCanvasProps = { mode: number };

export default function PlaygroundCanvas({ mode }: PlaygroundCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef(mode);
  const reduceRef = useRef(false);
  const renderStaticRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
    if (reduceRef.current) renderStaticRef.current?.();
  }, [mode]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceRef.current = reduceQuery.matches;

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
    const mobile = window.innerWidth < 768;
    camera.position.set(0, 0, mobile ? 7.4 : 6.4);

    const group = new THREE.Group();
    scene.add(group);

    const count = mobile ? MOBILE_COUNT : DESKTOP_COUNT;
    const sphere = new Float32Array(count * 3);
    const knot = new Float32Array(count * 3);
    const galaxy = new Float32Array(count * 3);
    const helix = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    const colorA = new THREE.Color("#7c6cf6");
    const colorB = new THREE.Color("#e879f9");
    const colorC = new THREE.Color("#22d3ee");
    const mixed = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      const dir = fibonacciSphere(i, count);
      const radius = 2.05 + (Math.random() - 0.5) * 0.1;
      sphere[i * 3] = dir.x * radius;
      sphere[i * 3 + 1] = dir.y * radius;
      sphere[i * 3 + 2] = dir.z * radius;

      mixed.lerpColors(colorA, colorB, (dir.y + 1) / 2);
      if (i % 17 === 0) mixed.lerp(colorC, 0.65);
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;

      scales[i] = 0.35 + Math.random() * 1.05;

      const kt = (i / count) * Math.PI * 2;
      const kR = 1.35 + 0.5 * Math.cos(3 * kt);
      knot[i * 3] = kR * Math.cos(2 * kt) + (Math.random() - 0.5) * 0.14;
      knot[i * 3 + 1] = kR * Math.sin(2 * kt) + (Math.random() - 0.5) * 0.14;
      knot[i * 3 + 2] = 0.8 * Math.sin(3 * kt) + (Math.random() - 0.5) * 0.14;

      const gt = i / count;
      const arm = i % 3;
      const angle = gt * Math.PI * 7 + (arm * Math.PI * 2) / 3;
      const spiralRadius = 0.3 + gt * 2.35;
      galaxy[i * 3] = Math.cos(angle) * spiralRadius;
      galaxy[i * 3 + 1] = (Math.random() - 0.5) * 0.45 * (1 - gt * 0.55);
      galaxy[i * 3 + 2] = Math.sin(angle) * spiralRadius;

      const ht = (i / count) * Math.PI * 12;
      const strand = i % 2;
      helix[i * 3] =
        Math.cos(ht + strand * Math.PI) * 1.1 + (Math.random() - 0.5) * 0.08;
      helix[i * 3 + 1] =
        (i / count - 0.5) * 4.4 + (Math.random() - 0.5) * 0.08;
      helix[i * 3 + 2] =
        Math.sin(ht + strand * Math.PI) * 1.1 + (Math.random() - 0.5) * 0.08;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(sphere, 3));
    geometry.setAttribute("aKnot", new THREE.BufferAttribute(knot, 3));
    geometry.setAttribute("aGalaxy", new THREE.BufferAttribute(galaxy, 3));
    geometry.setAttribute("aHelix", new THREE.BufferAttribute(helix, 3));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: renderer.getPixelRatio() },
        uSize: { value: 7.4 },
        uOpacity: { value: 0.9 },
        uTime: { value: 0 },
        uMorph: { value: modeRef.current },
        uPulse: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uPixelRatio;
        uniform float uSize;
        uniform float uTime;
        uniform float uMorph;
        uniform float uPulse;

        attribute vec3 aKnot;
        attribute vec3 aGalaxy;
        attribute vec3 aHelix;
        attribute float aScale;
        attribute vec3 aColor;

        varying vec3 vColor;
        varying float vFade;

        void main() {
          float m = clamp(uMorph, 0.0, 3.0);
          vec3 p;

          if (m < 1.0) {
            p = mix(position, aKnot, smoothstep(0.0, 1.0, m));
          } else if (m < 2.0) {
            p = mix(aKnot, aGalaxy, smoothstep(0.0, 1.0, m - 1.0));
          } else {
            p = mix(aGalaxy, aHelix, smoothstep(0.0, 1.0, m - 2.0));
          }

          float dist = length(p);
          p *= 1.0 + uPulse * 0.5 * smoothstep(0.0, 2.8, dist);
          p += normalize(p + 0.0001) * sin(uTime * 0.9 + dist * 1.6) * 0.035;

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;

          vColor = aColor;
          vFade = smoothstep(9.0, 2.5, -mvPosition.z);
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
    points.frustumCulled = false;
    group.add(points);

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const handlePointerMove = (event: PointerEvent) => {
      if (reduceRef.current) return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const handlePointerDown = () => {
      material.uniforms.uPulse.value = 1;
    };

    const resize = () => {
      const { clientWidth, clientHeight } = host;
      if (clientWidth === 0 || clientHeight === 0) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      material.uniforms.uPixelRatio.value = renderer.getPixelRatio();
      if (reduceRef.current) renderStaticRef.current?.();
    };

    let frameId = 0;
    let running = false;

    const renderFrame = (time: number) => {
      const t = time * 0.001;
      material.uniforms.uTime.value = t;

      const target = THREE.MathUtils.clamp(modeRef.current, 0, 3);
      material.uniforms.uMorph.value +=
        (target - material.uniforms.uMorph.value) * 0.05;
      material.uniforms.uPulse.value *= 0.93;

      if (!reduceRef.current) {
        const targetX = pointer.y * 0.25;
        const targetY = pointer.x * 0.35;
        eased.x += (targetX - eased.x) * 0.04;
        eased.y += (targetY - eased.y) * 0.04;

        group.rotation.y = t * 0.1 + eased.y;
        group.rotation.x = -0.08 + Math.sin(t * 0.15) * 0.06 + eased.x;
        group.scale.setScalar(1 + Math.sin(t * 0.6) * 0.008);
      }

      renderer.render(scene, camera);
    };

    const renderStatic = () => {
      material.uniforms.uMorph.value = modeRef.current;
      material.uniforms.uTime.value = 0;
      renderer.render(scene, camera);
    };
    renderStaticRef.current = renderStatic;

    const loop = (time: number) => {
      if (!running) return;
      frameId = requestAnimationFrame(loop);
      renderFrame(time);
    };

    const start = () => {
      if (running || reduceRef.current) return;
      running = true;
      frameId = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    resize();
    renderStatic();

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
      reduceRef.current = reduceQuery.matches;
      if (reduceRef.current) {
        stop();
        renderStatic();
      } else {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("visibilitychange", handleVisibility);
    reduceQuery.addEventListener("change", handleMotionChange);

    return () => {
      stop();
      renderStaticRef.current = null;
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("visibilitychange", handleVisibility);
      reduceQuery.removeEventListener("change", handleMotionChange);
      geometry.dispose();
      material.dispose();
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
      className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
    />
  );
}
