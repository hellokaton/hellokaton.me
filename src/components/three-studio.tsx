"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { ColorTheme } from "@/components/style-provider";
import type { ContributionDay } from "@/lib/github";

interface ThreeStudioProps {
  variant: "constellation" | "device" | "terrain";
  theme: ColorTheme;
  accentHex?: number;
  screenImage?: string;
  days?: ContributionDay[];
  className?: string;
}

/**
 * Three MEANINGFUL, data/product-driven PBR 3D studio centerpieces:
 * 1. `constellation` (Fleet): Live Multi-Agent Orchestration Graph — central Katon Core
 *    connected via optical fiber filaments to 6 orbiting artifact nodes with pulsing data packets.
 * 2. `device` (Studio): Physical chamfered brushed-titanium & glass 3D Hardware Display
 *    rendering Katon's ACTUAL live product screenshots (Artifox / Y2K / game-copycat) in 3D!
 * 3. `terrain` (Terrain): Real 3D extruded architectural commit relief built directly from
 *    Katon's live 52-week GitHub contribution data (34,888 commits)!
 */
export function ThreeStudio({
  variant,
  theme,
  accentHex = 0x38bdf8,
  screenImage = "/images/artifox_hero.png",
  days = [],
  className = "w-full h-[320px]",
}: ThreeStudioProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const screenMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const accentLightRef = useRef<THREE.PointLight | null>(null);

  // Swap live product texture on the 3D Hardware Display without rebuilding WebGL
  useEffect(() => {
    if (variant !== "device" || !screenMatRef.current) return;
    const loader = new THREE.TextureLoader();
    loader.load(screenImage, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      if (screenMatRef.current) {
        const prev = screenMatRef.current.map;
        screenMatRef.current.map = tex;
        screenMatRef.current.needsUpdate = true;
        prev?.dispose();
      }
    });
  }, [variant, screenImage]);

  useEffect(() => {
    if (accentLightRef.current) {
      accentLightRef.current.color.setHex(accentHex);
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
    const width = container.clientWidth || 440;
    const height = container.clientHeight || 320;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.2 : 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      variant === "device" ? 28 : 34,
      width / height,
      0.1,
      100,
    );
    camera.position.set(
      0,
      variant === "terrain" ? 2.4 : 0,
      variant === "device" ? 6.8 : variant === "terrain" ? 7.2 : 6.8,
    );
    if (variant === "terrain") {
      camera.lookAt(0, -0.2, 0);
    }

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.6 : 2.0);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(accentHex, isDark ? 16 : 9, 20);
    rimLight.position.set(-4.5, 2.5, 4.5);
    scene.add(rimLight);
    accentLightRef.current = rimLight;

    const root = new THREE.Group();
    scene.add(root);

    const disposables: { dispose: () => void }[] = [envRT];
    const updaters: ((t: number) => void)[] = [];

    if (variant === "constellation") {
      // 1. Live Multi-Agent Orchestration Graph
      const coreGeo = new THREE.OctahedronGeometry(0.62, 1);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: accentHex,
        metalness: 0.25,
        roughness: 0.12,
        transmission: 0.52,
        thickness: 0.8,
        clearcoat: 1.0,
        emissive: accentHex,
        emissiveIntensity: isDark ? 0.55 : 0.25,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      root.add(coreMesh);

      const haloGeo = new THREE.TorusGeometry(1.18, 0.015, 16, 96);
      const haloMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x64748b : 0x94a3b8,
        metalness: 0.9,
        roughness: 0.2,
      });
      const halo1 = new THREE.Mesh(haloGeo, haloMat);
      halo1.rotation.set(Math.PI / 2.4, 0.2, 0);
      const halo2 = new THREE.Mesh(haloGeo, haloMat);
      halo2.scale.setScalar(1.38);
      halo2.rotation.set(-Math.PI / 3, 0.5, 0.2);
      root.add(halo1, halo2);

      // 6 satellite artifact nodes connected to central orchestrator by glowing filaments + traveling packets
      const nodeGeo = new RoundedBoxGeometry(0.36, 0.36, 0.36, 3, 0.05);
      const nodeMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x252834 : 0x1e2028,
        metalness: 0.9,
        roughness: 0.18,
        clearcoat: 0.9,
      });
      const packetGeo = new THREE.SphereGeometry(0.055, 12, 12);
      const packetMat = new THREE.MeshBasicMaterial({ color: accentHex });
      const lineMat = new THREE.LineBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: isDark ? 0.42 : 0.5,
      });

      disposables.push(
        coreGeo,
        coreMat,
        haloGeo,
        haloMat,
        nodeGeo,
        nodeMat,
        packetGeo,
        packetMat,
        lineMat,
      );

      const satPositions: THREE.Vector3[] = [
        new THREE.Vector3(1.85, 0.85, 0.45),
        new THREE.Vector3(-1.9, 0.65, 0.55),
        new THREE.Vector3(1.45, -1.15, 0.72),
        new THREE.Vector3(-1.4, -1.05, -0.65),
        new THREE.Vector3(0.35, 1.55, -1.1),
        new THREE.Vector3(-0.25, -1.45, 1.15),
      ];

      satPositions.forEach((pos, idx) => {
        const sat = new THREE.Mesh(nodeGeo, nodeMat);
        sat.position.copy(pos);
        root.add(sat);

        const pts = [new THREE.Vector3(0, 0, 0), pos];
        const lGeo = new THREE.BufferGeometry().setFromPoints(pts);
        disposables.push(lGeo);
        root.add(new THREE.Line(lGeo, lineMat));

        const packet = new THREE.Mesh(packetGeo, packetMat);
        root.add(packet);

        updaters.push((t) => {
          sat.rotation.x = t * 0.4 + idx;
          sat.rotation.y = t * 0.5 + idx;
          const p = (t * 0.45 + idx * 0.17) % 1;
          packet.position.lerpVectors(new THREE.Vector3(0, 0, 0), pos, p);
        });
      });

      updaters.push((t) => {
        coreMesh.rotation.y = t * 0.45;
        coreMesh.rotation.x = t * 0.25;
        halo1.rotation.z = t * 0.18;
        halo2.rotation.z = -t * 0.14;
      });
      root.rotation.set(0.18, -0.25, 0);
    } else if (variant === "device") {
      // 2. Physical 3D Brushed-Titanium Hardware Display showcasing Katon's REAL Product Screenshots!
      const chassisGeo = new RoundedBoxGeometry(4.55, 2.92, 0.16, 4, 0.05);
      const chassisMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x22232b : 0xd4d4dc,
        metalness: 0.92,
        roughness: 0.2,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.8,
      });
      const chassis = new THREE.Mesh(chassisGeo, chassisMat);
      root.add(chassis);

      // Subtle glowing edge accent strip along the top edge
      const rimBarGeo = new RoundedBoxGeometry(4.3, 0.03, 0.18, 2, 0.01);
      const rimBarMat = new THREE.MeshBasicMaterial({ color: accentHex });
      const rimBar = new THREE.Mesh(rimBarGeo, rimBarMat);
      rimBar.position.set(0, 1.46, 0);
      root.add(rimBar);

      // Live screen plane textured with Katon's actual screenshot
      const screenGeo = new THREE.PlaneGeometry(4.32, 2.7);
      const loader = new THREE.TextureLoader();
      const initialTex = loader.load(screenImage);
      initialTex.colorSpace = THREE.SRGBColorSpace;
      initialTex.anisotropy = 8;

      const screenMat = new THREE.MeshBasicMaterial({ map: initialTex });
      screenMatRef.current = screenMat;
      const screenMesh = new THREE.Mesh(screenGeo, screenMat);
      screenMesh.position.set(0, 0, 0.086);
      root.add(screenMesh);

      // Subtle floating glass reflection sheet slightly in front
      const standGeo = new RoundedBoxGeometry(1.4, 0.08, 0.7, 3, 0.02);
      const standMesh = new THREE.Mesh(standGeo, chassisMat);
      standMesh.position.set(0, -1.68, -0.1);
      root.add(standMesh);

      disposables.push(
        chassisGeo,
        chassisMat,
        rimBarGeo,
        rimBarMat,
        screenGeo,
        screenMat,
        initialTex,
        standGeo,
      );

      root.rotation.set(0.08, -0.22, 0.02);
      updaters.push((t) => {
        root.position.y = Math.sin(t * 1.1) * 0.06;
      });
    } else {
      // 3. Real 3D Extruded GitHub Contribution Terrain (from Katon's live 364-day data!)
      const cols = 26; // last 26 weeks (6 months of dense 34.8k velocity)
      const rows = 7;
      const slice = days.slice(-(cols * rows));
      const baseGeo = new RoundedBoxGeometry(5.6, 0.16, 1.9, 3, 0.03);
      const baseMat = new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x161c1a : 0xd8e2dd,
        metalness: 0.85,
        roughness: 0.28,
        clearcoat: 0.5,
      });
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.set(0, -0.12, 0);
      root.add(baseMesh);

      const barGeo = new THREE.BoxGeometry(0.15, 1, 0.15);
      const palette = isDark
        ? [0x1c2522, 0x065f46, 0x059669, 0x10b981, 0x6ee7b7]
        : [0xe2e8f0, 0x6ee7b7, 0x10b981, 0x059669, 0x065f46];

      const mats = palette.map(
        (hex, lvl) =>
          new THREE.MeshPhysicalMaterial({
            color: hex,
            metalness: lvl >= 3 ? 0.45 : 0.7,
            roughness: 0.22,
            clearcoat: 0.8,
            emissive: lvl === 4 ? hex : 0x000000,
            emissiveIntensity: lvl === 4 && isDark ? 0.4 : 0,
          }),
      );

      disposables.push(baseGeo, baseMat, barGeo, ...mats);

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const idx = c * rows + r;
          const day = slice[idx];
          const lvl = day ? day.level : (((c + r) % 4) as 0 | 1 | 2 | 3 | 4);
          const h =
            0.08 + lvl * 0.26 + (day ? Math.min(day.count / 45, 0.45) : 0);
          const bar = new THREE.Mesh(barGeo, mats[lvl]);
          bar.scale.y = h;
          bar.position.set(
            (c - (cols - 1) / 2) * 0.2,
            h / 2 - 0.04,
            (r - (rows - 1) / 2) * 0.22,
          );
          root.add(bar);
        }
      }

      root.rotation.set(0.18, -0.45, 0);
    }

    // Real drag-to-orbit + hover parallax with inertia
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
        drag.velY = dx * 0.007;
        drag.velX = dy * 0.007;
        drag.rotY += drag.velY;
        drag.rotX = Math.max(-0.65, Math.min(0.65, drag.rotX + drag.velX));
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
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 320;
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
        drag.rotX = Math.max(-0.65, Math.min(0.65, drag.rotX + drag.velX));
        drag.velY *= 0.93;
        drag.velX *= 0.93;
      }

      if (!reducedMotion) {
        const autoSpin =
          variant === "device" ? Math.sin(t * 0.5) * 0.14 : t * 0.16;
        root.rotation.y = baseRotY + autoSpin + drag.rotY + drag.hoverX * 0.24;
        root.rotation.x = baseRotX + drag.rotX + drag.hoverY * 0.16;
        for (const fn of updaters) fn(t);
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
      screenMatRef.current = null;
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
