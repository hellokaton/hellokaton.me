"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { ColorTheme } from "@/components/style-provider";

interface ThreeStudioProps {
  variant: "cubes" | "monolith" | "totem";
  theme: ColorTheme;
  className?: string;
}

/** Generate subtle procedural brushed-metal roughness & micro-grain map */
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
 * Studio-lit PBR 3D hardware sculptures using PMREM RoomEnvironment,
 * chamfered RoundedBoxGeometry, brushed anodized metal & physical glass.
 * Automatically adapts lighting & materials for both Light and Dark mode.
 */
export function ThreeStudio({
  variant,
  theme,
  className = "w-full h-[300px]",
}: ThreeStudioProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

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
    const width = container.clientWidth || 340;
    const height = container.clientHeight || 300;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.25 : 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Real studio softbox reflections via PMREM RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const fov = variant === "totem" ? 30 : 32;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 100);
    camera.position.set(
      0,
      0,
      variant === "totem" ? 4.4 : variant === "monolith" ? 6.6 : 7.4,
    );

    // Sculpted studio lights
    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.8 : 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const accentColor =
      variant === "totem"
        ? 0xe04600
        : variant === "monolith"
          ? isDark
            ? 0x94a3b8
            : 0x3b82f6
          : 0x38bdf8;

    const rimA = new THREE.PointLight(accentColor, isDark ? 18 : 9, 18);
    rimA.position.set(-4, -2.5, 4);
    scene.add(rimA);

    const rimB = new THREE.PointLight(
      variant === "cubes" ? 0xa855f7 : 0xf59e0b,
      isDark ? 12 : 5,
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
    }[] = [];

    if (variant === "cubes") {
      // 7 chamfered precision cubes — brushed anodized titanium/obsidian + optical glass hero cubes
      const geo = new RoundedBoxGeometry(0.94, 0.94, 0.94, 5, 0.085);
      disposables.push(geo);

      const darkMetal = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x1c1d24 : 0xd4d4dc,
        metalness: 0.92,
        roughness: 0.2,
        roughnessMap: brushedTex,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        envMapIntensity: isDark ? 1.8 : 1.35,
      });

      const chromeMetal = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x3a4256 : 0x22242c,
        metalness: 0.96,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: isDark ? 0x0c3454 : 0x091a2e,
        emissiveIntensity: isDark ? 0.55 : 0.2,
        envMapIntensity: 2.1,
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x38bdf8 : 0x0284c7,
        metalness: 0.15,
        roughness: 0.08,
        transmission: 0.65,
        thickness: 0.8,
        ior: 1.5,
        clearcoat: 1.0,
        emissive: isDark ? 0x0ea5e9 : 0x0369a1,
        emissiveIntensity: isDark ? 0.32 : 0.12,
      });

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
        animParts.push({ obj: mesh, baseY: y, phase: i * 0.85, amp: 0.08 });
      });

      root.rotation.set(0.42, -0.58, 0.16);
    } else if (variant === "monolith") {
      // Architectural precision slabs — brushed titanium, matte graphite, frosted optical glass
      const slabWide = new RoundedBoxGeometry(2.3, 0.22, 1.5, 4, 0.04);
      const slabTall = new RoundedBoxGeometry(0.95, 1.85, 0.22, 4, 0.04);
      const glassPane = new RoundedBoxGeometry(1.45, 1.15, 0.1, 4, 0.025);
      disposables.push(slabWide, slabTall, glassPane);

      const titaniumMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x2c2d35 : 0xe4e4e7,
        metalness: 0.88,
        roughness: 0.22,
        roughnessMap: brushedTex,
        clearcoat: 0.5,
        envMapIntensity: isDark ? 1.7 : 1.25,
      });

      const obsidianMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x111216 : 0x18181b,
        metalness: 0.75,
        roughness: 0.18,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.6,
      });

      const frostedGlass = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0xd4d4d8 : 0xffffff,
        metalness: 0.05,
        roughness: 0.14,
        transmission: 0.78,
        thickness: 0.5,
        ior: 1.48,
        clearcoat: 1.0,
      });

      disposables.push(titaniumMat, obsidianMat, frostedGlass);

      const m1 = new THREE.Mesh(slabWide, titaniumMat);
      m1.position.set(0, -0.62, 0);
      const m2 = new THREE.Mesh(slabTall, obsidianMat);
      m2.position.set(-0.48, 0.25, -0.22);
      const m3 = new THREE.Mesh(glassPane, frostedGlass);
      m3.position.set(0.42, 0.32, 0.34);

      root.add(m1, m2, m3);
      animParts.push(
        { obj: m1, baseY: -0.62, phase: 0, amp: 0.04 },
        { obj: m2, baseY: 0.25, phase: 1.4, amp: 0.07 },
        { obj: m3, baseY: 0.32, phase: 2.8, amp: 0.09 },
      );

      root.rotation.set(0.32, -0.62, 0.06);
    } else {
      // Minimalist Totem — chamfered optical crystal cube enclosing a floating terracotta precision core
      const outerGeo = new RoundedBoxGeometry(1.45, 1.45, 1.45, 5, 0.12);
      const innerGeo = new RoundedBoxGeometry(0.68, 0.68, 0.68, 4, 0.06);
      disposables.push(outerGeo, innerGeo);

      const shellMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x27272a : 0x71717a,
        metalness: isDark ? 0.1 : 0.18,
        roughness: 0.08,
        transmission: isDark ? 0.82 : 0.62,
        thickness: 1.1,
        ior: 1.52,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      });

      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0xe04600,
        metalness: 0.45,
        roughness: 0.22,
        clearcoat: 0.9,
        emissive: 0x9a2c00,
        emissiveIntensity: isDark ? 0.45 : 0.18,
      });

      disposables.push(shellMat, coreMat);

      const outer = new THREE.Mesh(outerGeo, shellMat);
      const inner = new THREE.Mesh(innerGeo, coreMat);
      inner.rotation.set(0.5, 0.7, 0.2);
      root.add(outer, inner);

      animParts.push(
        { obj: outer, baseY: 0, phase: 0, amp: 0.05 },
        { obj: inner, baseY: 0, phase: 1.6, amp: 0.08 },
      );

      root.rotation.set(0.38, -0.52, 0.12);
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave, { passive: true });

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 340;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    const start = performance.now();
    const baseRotY = root.rotation.y;
    const baseRotX = root.rotation.x;

    const tick = (now: number) => {
      const t = (now - start) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (!reducedMotion) {
        root.rotation.y = baseRotY + t * 0.26 + pointer.x * 0.48;
        root.rotation.x =
          baseRotX + Math.sin(t * 0.55) * 0.07 + pointer.y * 0.36;
        for (const p of animParts) {
          p.obj.position.y = p.baseY + Math.sin(t * 1.15 + p.phase) * p.amp;
          if (variant === "totem" && p.phase > 0) {
            p.obj.rotation.y = t * 0.6;
            p.obj.rotation.x = t * 0.45;
          }
        }
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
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
      className={`relative cursor-grab active:cursor-grabbing select-none ${className}`}
    />
  );
}
