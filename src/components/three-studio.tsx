"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { ColorTheme } from "@/components/style-provider";

interface ThreeStudioProps {
  theme: ColorTheme;
  screenImage?: string;
  className?: string;
  onReady?: () => void;
}

const CHAMPAGNE_GOLD = 0xd4a359;

/**
 * Physical PBR 3D brushed-titanium hardware display showcasing Katon's live product screenshots.
 * - Framed with full headroom so the top light bar & bottom aluminum stand never clip.
 * - Supports pointer drag-to-orbit with smooth spring damping.
 * - Pauses automatically when scrolled out of view via IntersectionObserver.
 */
export default function ThreeStudio({
  theme,
  screenImage = "/images/artifox_hero.webp",
  className = "w-full h-[250px] sm:h-[310px]",
  onReady,
}: ThreeStudioProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const screenMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  // Hot-swap screen texture without rebuilding WebGL context
  useEffect(() => {
    if (!screenMatRef.current) return;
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
  }, [screenImage]);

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
    const width = container.clientWidth || 460;
    const height = container.clientHeight || 310;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.18 : 1.04;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Framed comfortably so both top light bar (+1.68) and stand foot (-1.62) have breathing room
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
    const updateCameraDistance = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      // Pull camera slightly further back on narrow mobile aspect ratios so horizontal edges never clip
      const z = aspect < 1.35 ? 8.85 : 7.85;
      camera.aspect = aspect;
      camera.position.set(0, -0.02, z);
      camera.updateProjectionMatrix();
    };
    updateCameraDistance(width, height);

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.5 : 1.9);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(CHAMPAGNE_GOLD, isDark ? 14 : 8, 20);
    rimLight.position.set(-4.5, 2.5, 4.5);
    scene.add(rimLight);

    const root = new THREE.Group();
    // Center the combined monitor + stand vertically inside the frustum
    root.position.set(0, 0.22, 0);
    root.rotation.set(0.05, -0.2, 0);
    scene.add(root);

    // 1. Chamfered brushed-titanium chassis
    const chassisGeo = new RoundedBoxGeometry(4.5, 2.86, 0.16, 4, 0.045);
    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x22201e : 0xd8d5ce,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.7,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    root.add(chassis);

    // 2. Champagne gold top edge light bar
    const rimBarGeo = new RoundedBoxGeometry(4.24, 0.028, 0.18, 2, 0.01);
    const rimBarMat = new THREE.MeshBasicMaterial({ color: CHAMPAGNE_GOLD });
    const rimBar = new THREE.Mesh(rimBarGeo, rimBarMat);
    rimBar.position.set(0, 1.43, 0);
    root.add(rimBar);

    // 3. Live screen plane
    const screenGeo = new THREE.PlaneGeometry(4.28, 2.66);
    const loader = new THREE.TextureLoader();
    const initialTex = loader.load(screenImage, () => {
      renderer.render(scene, camera);
      onReadyRef.current?.();
    });
    initialTex.colorSpace = THREE.SRGBColorSpace;
    initialTex.anisotropy = 8;
    const screenMat = new THREE.MeshBasicMaterial({ map: initialTex });
    screenMatRef.current = screenMat;
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0, 0.085);
    root.add(screenMesh);

    // 4. Machined aluminum stand neck & base
    const standMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x8f8a82 : 0xbab6ae,
      metalness: 0.94,
      roughness: 0.18,
    });
    const neckGeo = new RoundedBoxGeometry(0.42, 0.44, 0.07, 2, 0.015);
    const neck = new THREE.Mesh(neckGeo, standMat);
    neck.position.set(0, -1.61, -0.06);
    root.add(neck);

    const baseGeo = new RoundedBoxGeometry(1.48, 0.055, 0.56, 3, 0.02);
    const base = new THREE.Mesh(baseGeo, standMat);
    base.position.set(0, -1.82, 0.04);
    root.add(base);

    const disposables: { dispose: () => void }[] = [
      envRT,
      chassisGeo,
      chassisMat,
      rimBarGeo,
      rimBarMat,
      screenGeo,
      screenMat,
      standMat,
      neckGeo,
      baseGeo,
    ];

    // Interactive drag-to-orbit + gentle idle float
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.05;
    let targetRotY = -0.2;
    const pointer = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      if (dragging) {
        targetRotY += (e.clientX - lastX) * 0.009;
        targetRotX = Math.max(
          -0.45,
          Math.min(0.45, targetRotX + (e.clientY - lastY) * 0.007),
        );
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {}
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, Math.floor(entry.contentRect.width));
        const h = Math.max(1, Math.floor(entry.contentRect.height));
        renderer.setSize(w, h);
        updateCameraDistance(w, h);
      }
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(container);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();

      if (!dragging && !reducedMotion) {
        root.position.y = 0.22 + Math.sin(t * 1.1) * 0.04;
      }

      const desiredX = targetRotX + (dragging ? 0 : pointer.y * 0.08);
      const desiredY =
        targetRotY +
        (dragging ? 0 : pointer.x * 0.12 + Math.sin(t * 0.5) * 0.04);
      root.rotation.x += (desiredX - root.rotation.x) * 0.08;
      root.rotation.y += (desiredY - root.rotation.y) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      screenMatRef.current?.map?.dispose();
      screenMatRef.current = null;
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Interactive 3D hardware display showcasing Katon's live products — drag to orbit"
      className={`relative select-none touch-pan-y cursor-grab active:cursor-grabbing ${className}`}
    />
  );
}
