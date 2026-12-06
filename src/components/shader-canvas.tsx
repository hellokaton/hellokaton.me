"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Single-pass GPU fluid obsidian + molten gold interference field (locked 60fps, 1 draw call)
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uRes;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes.xy;
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);

    vec2 m = (uMouse - 0.5) * 0.7;
    float t = uTime * 0.16;

    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t, -t * 0.6) + m * 0.45),
      fbm(p * 1.45 + vec2(-t * 0.5, t * 0.8) - m * 0.35)
    );

    float f = fbm(p * 1.7 + q * 2.1 + vec2(t * 0.4, -t * 0.25));
    float ridge = pow(clamp(1.0 - abs(f - 0.52) * 3.2, 0.0, 1.0), 3.0);

    vec3 obsidian = vec3(0.027, 0.028, 0.036);
    vec3 deepSlate = vec3(0.075, 0.082, 0.115);
    vec3 moltenGold = vec3(0.898, 0.667, 0.235);
    vec3 warmPearl = vec3(0.95, 0.89, 0.74);

    vec3 col = mix(obsidian, deepSlate, smoothstep(0.25, 0.82, f));
    col += moltenGold * ridge * 0.42;
    col += warmPearl * pow(ridge, 3.0) * 0.22;

    // Soft vignette so foreground typography always holds high contrast
    float vig = smoothstep(1.35, 0.22, length(p * vec2(0.85, 1.05)));
    col = mix(obsidian, col, 0.45 + 0.55 * vig);

    // Bottom fade seamlessly into page ground
    col = mix(obsidian, col, smoothstep(0.0, 0.32, uv.y));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ShaderCanvas() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: {
        value: new THREE.Vector2(
          el.clientWidth * dpr,
          Math.max(el.clientHeight * dpr, 1),
        ),
      },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });
    scene.add(new THREE.Mesh(geo, mat));

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      targetMouse.set(
        (e.clientX - rect.left) / Math.max(rect.width, 1),
        1 - (e.clientY - rect.top) / Math.max(rect.height, 1),
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = Math.max(el.clientHeight, 1);
      renderer.setSize(w, h);
      uniforms.uRes.value.set(w * dpr, h * dpr);
    });
    ro.observe(el);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      if (visible) {
        if (!reduced) uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uMouse.value.lerp(targetMouse, 0.05);
        renderer.render(scene, camera);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
