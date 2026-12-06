"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { ColorTheme } from "@/components/style-provider";

interface ThreeStudioProps {
  variant: "cubes" | "gyro" | "monolith";
  theme: ColorTheme;
  accentHex?: number;
  className?: string;
}

function createBrushedTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const v = 118 + Math.floor(Math.sin(y * 1.7) * 14 + (y % 5) * 4);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Studio-lit PBR 3D sculptures for all 3 DevTool Editions:
 * - cubes (Obsidian Grid): 7 chamfered brushed-titanium cubes + refractive glass hero cube
 * - gyro (Solaris): concentric brushed-titanium orbital rings + glowing amber-copper core
 * - monolith (Blueprint): architectural titanium & smoked glass slabs + emerald/terracotta axis
 */
export function ThreeStudio({
  variant,
  theme,
  accentHex = 0x38bdf8,
  className = "w-full h-[300px]",
}: ThreeStudioProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const accentRef = useRef<{
    glass?: THREE.MeshPhysicalMaterial;
    rim?: THREE.PointLight;
  }>({});

  useEffect(() => {
    if (accentRef.current.glass) {
      accentRef.current.glass.color.setHex(accentHex);
      accentRef.current.glass.emissive.setHex(accentHex);
    }
    if (accentRef.current.rim) {
      accentRef.current.rim.color.setHex(accentHex);
    }
  }, [accentHex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const isDark = theme === "dark";
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 310;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.28 : 1.06;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(
      0,
      0,
      variant === "monolith" ? 6.4 : variant === "gyro" ? 6.6 : 7.3,
    );

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.8 : 2.1);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimA = new THREE.PointLight(accentHex, isDark ? 18 : 10, 18);
    rimA.position.set(-4, -2.5, 4);
    scene.add(rimA);

    const rimB = new THREE.PointLight(
      variant === "gyro" ? 0xf97316 : 0xf59e0b,
      isDark ? 11 : 5,
      16,
    );
    rimB.position.set(4.5, 3.5, 2.5);
    scene.add(rimB);

    const brushedTex = createBrushedTexture();
    const root = new THREE.Group();
    scene.add(root);

    const disposables: { dispose: () => void }[] = [brushedTex, envRT];
    const animParts: {
      obj: THREE.Object3D;
      baseY: number;
      phase: number;
      amp: number;
      spin?: [number, number, number];
    }[] = [];

    if (variant === "cubes") {
      const geo = new RoundedBoxGeometry(0.94, 0.94, 0.94, 5, 0.085);
      disposables.push(geo);

      const darkMetal = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x262832 : 0xd4d4dc,
        metalness: 0.9,
        roughness: 0.2,
        roughnessMap: brushedTex,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        envMapIntensity: isDark ? 1.9 : 1.35,
      });

      const chromeMetal = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x3f495e : 0x22242c,
        metalness: 0.95,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: isDark ? 0x0c243a : 0x091624,
        emissiveIntensity: isDark ? 0.45 : 0.16,
        envMapIntensity: 2.1,
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: accentHex,
        metalness: 0.15,
        roughness: 0.08,
        transmission: 0.62,
        thickness: 0.8,
        ior: 1.5,
        clearcoat: 1.0,
        emissive: accentHex,
        emissiveIntensity: isDark ? 0.28 : 0.12,
      });

      accentRef.current = { glass: glassMat, rim: rimA };
      disposables.push(darkMetal, chromeMetal, glassMat);

      const layout: [number, number, number, "dark" | "chrome" | "glass"][] = [
        [-1.08, 0.72, 0.1, "dark"],
        [0.02, 0.96, -0.32, "chrome"],
        [1.1, 0.44, 0.22, "dark"],
        [-0.78, -0.68, 0.34, "dark"],
        [0.24, -0.14, 0.76, "glass"],
        [1.02, -0.82, -0.2, "chrome"],
        [-0.14, -1.04, -0.58, "dark"],
      ];

      layout.forEach(([x, y, z, kind], i) => {
        const mat =
          kind === "glass"
            ? glassMat
            : kind === "chrome"
              ? chromeMetal
              : darkMetal;
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        root.add(mesh);
        animParts.push({ obj: mesh, baseY: y, phase: i * 0.85, amp: 0.075 });
      });

      root.rotation.set(0.42, -0.58, 0.16);
    } else if (variant === "gyro") {
      // Solaris — precision brushed-titanium orbital gyro rings + floating amber solar core
      const outerRingGeo = new THREE.TorusGeometry(1.55, 0.065, 28, 96);
      const midRingGeo = new THREE.TorusGeometry(1.12, 0.055, 24, 84);
      const innerRingGeo = new THREE.TorusGeometry(0.76, 0.04, 20, 72);
      const coreGeo = new RoundedBoxGeometry(0.68, 0.68, 0.68, 5, 0.1);
      disposables.push(outerRingGeo, midRingGeo, innerRingGeo, coreGeo);

      const titaniumMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x3b3840 : 0x262429,
        metalness: 0.94,
        roughness: 0.18,
        roughnessMap: brushedTex,
        clearcoat: 0.9,
        envMapIntensity: 1.9,
      });

      const copperMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0xd4d0cc : 0x9ca3af,
        metalness: 0.92,
        roughness: 0.14,
        clearcoat: 1.0,
        envMapIntensity: 2.0,
      });

      const solarCoreMat = new THREE.MeshPhysicalMaterial({
        color: 0xf97316,
        metalness: 0.25,
        roughness: 0.1,
        transmission: 0.42,
        thickness: 0.9,
        clearcoat: 1.0,
        emissive: 0xea580c,
        emissiveIntensity: isDark ? 0.55 : 0.22,
      });

      accentRef.current = { glass: solarCoreMat, rim: rimA };
      disposables.push(titaniumMat, copperMat, solarCoreMat);

      const r1 = new THREE.Mesh(outerRingGeo, titaniumMat);
      r1.rotation.set(0.7, 0.3, 0);
      const r2 = new THREE.Mesh(midRingGeo, copperMat);
      r2.rotation.set(-0.6, 0.8, 0.3);
      const r3 = new THREE.Mesh(innerRingGeo, titaniumMat);
      r3.rotation.set(0.9, -0.4, 0.5);
      const core = new THREE.Mesh(coreGeo, solarCoreMat);

      root.add(r1, r2, r3, core);
      animParts.push(
        { obj: r1, baseY: 0, phase: 0, amp: 0, spin: [0.16, 0.24, 0.08] },
        { obj: r2, baseY: 0, phase: 1, amp: 0, spin: [-0.28, 0.18, -0.1] },
        { obj: r3, baseY: 0, phase: 2, amp: 0, spin: [0.22, -0.32, 0.14] },
        {
          obj: core,
          baseY: 0,
          phase: 0.5,
          amp: 0.06,
          spin: [0.35, 0.45, 0.12],
        },
      );

      root.rotation.set(0.24, -0.42, 0.08);
    } else {
      // Blueprint — architectural titanium + smoked optical glass + emerald laser axis
      const slabWide = new RoundedBoxGeometry(2.35, 0.22, 1.5, 4, 0.035);
      const slabTall = new RoundedBoxGeometry(0.95, 1.85, 0.24, 4, 0.035);
      const glassPane = new RoundedBoxGeometry(1.45, 1.15, 0.12, 4, 0.025);
      const accentBar = new RoundedBoxGeometry(0.08, 1.65, 0.08, 2, 0.015);
      disposables.push(slabWide, slabTall, glassPane, accentBar);

      const titaniumMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x353742 : 0xd4d4d8,
        metalness: 0.88,
        roughness: 0.22,
        roughnessMap: brushedTex,
        clearcoat: 0.55,
        envMapIntensity: isDark ? 1.8 : 1.3,
      });

      const obsidianMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x22242c : 0x18181b,
        metalness: 0.78,
        roughness: 0.18,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.7,
      });

      const frostedGlass = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x71717a : 0x94a3b8,
        metalness: 0.12,
        roughness: 0.22,
        transmission: 0.48,
        thickness: 0.5,
        ior: 1.48,
        clearcoat: 1.0,
      });

      const barMat = new THREE.MeshPhysicalMaterial({
        color: 0x10b981,
        metalness: 0.35,
        roughness: 0.2,
        emissive: 0x059669,
        emissiveIntensity: isDark ? 0.55 : 0.24,
      });

      accentRef.current = { glass: barMat, rim: rimA };
      disposables.push(titaniumMat, obsidianMat, frostedGlass, barMat);

      const m1 = new THREE.Mesh(slabWide, titaniumMat);
      m1.position.set(0, -0.62, 0);
      const m2 = new THREE.Mesh(slabTall, obsidianMat);
      m2.position.set(-0.48, 0.25, -0.22);
      const m3 = new THREE.Mesh(glassPane, frostedGlass);
      m3.position.set(0.42, 0.32, 0.34);
      const m4 = new THREE.Mesh(accentBar, barMat);
      m4.position.set(-0.98, 0.22, -0.22);

      root.add(m1, m2, m3, m4);
      animParts.push(
        { obj: m1, baseY: -0.62, phase: 0, amp: 0.035 },
        { obj: m2, baseY: 0.25, phase: 1.4, amp: 0.06 },
        { obj: m3, baseY: 0.32, phase: 2.8, amp: 0.08 },
        { obj: m4, baseY: 0.22, phase: 1.4, amp: 0.06 },
      );

      root.rotation.set(0.32, -0.62, 0.06);
    }

    const drag = {
      active: false,
      lastX: 0,
      lastY: 0,
      rotY: 0,
      rotX: 0,
      velY: 0,
      velX: 0,
      hoverX: 0,
      hoverY: 0,
    };

    const onPointerDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      drag.hoverX = Math.max(-1, Math.min(1, nx));
      drag.hoverY = Math.max(-1, Math.min(1, ny));

      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        drag.velY = dx * 0.008;
        drag.velX = dy * 0.008;
        drag.rotY += drag.velY;
        drag.rotX = Math.max(-0.9, Math.min(0.9, drag.rotX + drag.velX));
      }
    };

    const onPointerUp = () => {
      drag.active = false;
    };

    const onPointerLeave = () => {
      drag.active = false;
      drag.hoverX = 0;
      drag.hoverY = 0;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 310;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    const start = performance.now();
    const baseRotY = root.rotation.y;
    const baseRotX = root.rotation.x;

    const tick = (now: number) => {
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
      if (!visible) return;

      const t = (now - start) * 0.001;
      if (!drag.active) {
        drag.rotY += drag.velY;
        drag.rotX = Math.max(-0.9, Math.min(0.9, drag.rotX + drag.velX));
        drag.velY *= 0.94;
        drag.velX *= 0.94;
      }

      if (!reducedMotion) {
        root.rotation.y = baseRotY + t * 0.2 + drag.rotY + drag.hoverX * 0.26;
        root.rotation.x =
          baseRotX + Math.sin(t * 0.5) * 0.06 + drag.rotX + drag.hoverY * 0.2;
        for (const p of animParts) {
          if (p.amp > 0) {
            p.obj.position.y = p.baseY + Math.sin(t * 1.1 + p.phase) * p.amp;
          }
          if (p.spin) {
            p.obj.rotation.x = p.spin[0] * t + p.phase;
            p.obj.rotation.y = p.spin[1] * t + p.phase;
            p.obj.rotation.z = p.spin[2] * t;
          }
        }
      }

      renderer.render(scene, camera);
    };

    tick(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant, theme]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`relative cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    />
  );
}
