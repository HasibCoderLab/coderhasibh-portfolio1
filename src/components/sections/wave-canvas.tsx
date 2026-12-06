"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const DESKTOP_COLS = 72;
const DESKTOP_ROWS = 30;

export default function WaveCanvas() {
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
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.4 : 1.7)
    );
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.set(0, 2.3, 5.5);
    camera.lookAt(0, -0.2, 0);

    const group = new THREE.Group();
    group.rotation.x = -0.12;
    scene.add(group);

    const mobile = window.innerWidth < 768;
    const cols = mobile ? 48 : DESKTOP_COLS;
    const rows = mobile ? 22 : DESKTOP_ROWS;
    const count = cols * rows;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    const colorA = new THREE.Color("#6f7bf7");
    const colorB = new THREE.Color("#e879f9");
    const colorC = new THREE.Color("#22d3ee");
    const mixed = new THREE.Color();

    const spanX = 4.4;
    const spanZ = 2.9;
    const startX = -spanX / 2;
    const startZ = -spanZ / 2;
    const stepX = spanX / (cols - 1);
    const stepZ = spanZ / (rows - 1);

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const i = r * cols + c;
        const x = startX + c * stepX;
        const z = startZ + r * stepZ;

        positions[i * 3] = x;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = z;

        const t = (x + spanX / 2) / spanX;
        if (t < 0.5) mixed.lerpColors(colorA, colorB, t * 2);
        else mixed.lerpColors(colorB, colorC, (t - 0.5) * 2);

        colors[i * 3] = mixed.r;
        colors[i * 3 + 1] = mixed.g;
        colors[i * 3 + 2] = mixed.b;

        scales[i] = 0.45 + Math.random() * 1.05;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: renderer.getPixelRatio() },
        uSize: { value: 7.0 },
        uOpacity: { value: 0.8 },
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uPixelRatio;
        uniform float uSize;
        uniform float uTime;
        attribute float aScale;
        attribute vec3 aColor;
        varying vec3 vColor;
        varying float vFade;

        void main() {
          vec3 p = position;
          float wave = sin(p.x * 0.85 + uTime * 0.9) * 0.24
                     + cos(p.z * 1.25 + uTime * 0.65) * 0.18;
          p.y += wave;

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;

          vColor = aColor;
          vFade = smoothstep(9.0, 3.0, -mvPosition.z);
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
      material.uniforms.uTime.value = reduceMotion ? 0 : t;

      if (!reduceMotion) {
        const targetX = pointer.x * 0.16;
        const targetY = pointer.y * 0.07;
        eased.x += (targetX - eased.x) * 0.04;
        eased.y += (targetY - eased.y) * 0.04;
        group.rotation.y = eased.x;
        group.rotation.x = -0.12 + eased.y;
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
