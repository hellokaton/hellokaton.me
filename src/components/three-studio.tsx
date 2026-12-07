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

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Generates a high-DPI die-cut vinyl IP sticker texture from Katon's avatar (/hi.webp)
 * with matte ivory vinyl margin, Champagne Gold inner ring, and crisp typographic stamp.
 */
function createAvatarStickerTexture(
  avatarUrl: string,
  onLoaded: (tex: THREE.CanvasTexture) => void,
) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const W = 512;
    const H = 608;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 1. Die-cut matte ivory vinyl outer backing with soft drop shadow
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    roundedRectPath(ctx, 22, 18, W - 44, H - 42, 44);
    ctx.fillStyle = "#f5efe6";
    ctx.fill();
    ctx.restore();

    // Subtle crisp inner contour line
    roundedRectPath(ctx, 30, 26, W - 60, H - 58, 36);
    ctx.strokeStyle = "rgba(20, 18, 16, 0.10)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 2. Avatar artwork frame (clipped rounded square)
    const pad = 48;
    const artSize = W - pad * 2;
    ctx.save();
    roundedRectPath(ctx, pad, 44, artSize, artSize, 26);
    ctx.clip();
    ctx.drawImage(img, pad, 44, artSize, artSize);
    ctx.restore();

    // Champagne Gold hairline border around avatar
    roundedRectPath(ctx, pad, 44, artSize, artSize, 26);
    ctx.strokeStyle = "#d4a359";
    ctx.lineWidth = 4;
    ctx.stroke();

    // 3. Typographic IP label on lower vinyl chin
    ctx.fillStyle = "#171410";
    ctx.font =
      '700 34px "Geist", -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("KATON", pad + 4, 44 + artSize + 44);

    ctx.fillStyle = "#9c681c";
    ctx.font = '600 20px "Geist Mono", ui-monospace, monospace';
    ctx.textAlign = "left";
    ctx.fillText("@HELLOKATON · 2026", pad + 4, 44 + artSize + 80);

    // Corner gold emblem badge
    ctx.save();
    roundedRectPath(ctx, W - pad - 88, 44 + artSize + 30, 84, 34, 6);
    ctx.fillStyle = "#171410";
    ctx.fill();
    ctx.fillStyle = "#d4a359";
    ctx.font = '600 16px "Geist Mono", ui-monospace, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("IP // 01", W - pad - 46, 44 + artSize + 48);
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    onLoaded(tex);
  };
  img.src = avatarUrl;
}

/** Small secondary die-cut Champagne Gold studio tag sticker */
function createTagStickerTexture(): THREE.CanvasTexture | null {
  const W = 420;
  const H = 128;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  roundedRectPath(ctx, 14, 14, W - 28, H - 28, 22);
  ctx.fillStyle = "#d4a359";
  ctx.fill();
  ctx.restore();

  roundedRectPath(ctx, 22, 22, W - 44, H - 44, 15);
  ctx.strokeStyle = "rgba(9,8,7,0.35)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = "#090807";
  ctx.font = '700 26px "Geist Mono", ui-monospace, monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BUILT WITH TASTE", W / 2, H / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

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

    // 5. Backplate Die-Cut Vinyl IP Stickers (Easter egg when orbiting 180° to the back!)
    const stickerGeo = new THREE.PlaneGeometry(1.18, 1.4);
    const stickerMat = new THREE.MeshPhysicalMaterial({
      transparent: true,
      opacity: 0,
      roughness: 0.62,
      metalness: 0.02,
      clearcoat: 0.22,
      clearcoatRoughness: 0.35,
      envMapIntensity: 0.5,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const stickerMesh = new THREE.Mesh(stickerGeo, stickerMat);
    stickerMesh.position.set(0.18, 0.12, -0.084);
    stickerMesh.rotation.set(0, Math.PI, -0.085);
    root.add(stickerMesh);

    let disposed = false;
    let stickerTex: THREE.CanvasTexture | null = null;
    createAvatarStickerTexture("/hi.webp", (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      stickerTex = tex;
      stickerMat.map = tex;
      stickerMat.opacity = 1;
      stickerMat.needsUpdate = true;
    });

    const tagGeo = new THREE.PlaneGeometry(0.92, 0.28);
    const tagTex = createTagStickerTexture();
    const tagMat = new THREE.MeshPhysicalMaterial({
      map: tagTex,
      transparent: true,
      roughness: 0.58,
      metalness: 0.06,
      clearcoat: 0.22,
      envMapIntensity: 0.55,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const tagMesh = new THREE.Mesh(tagGeo, tagMat);
    tagMesh.position.set(-1.18, -0.78, -0.084);
    tagMesh.rotation.set(0, Math.PI, 0.09);
    root.add(tagMesh);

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
      stickerGeo,
      stickerMat,
      tagGeo,
      tagMat,
      ...(tagTex ? [tagTex] : []),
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
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      screenMatRef.current?.map?.dispose();
      screenMatRef.current = null;
      stickerTex?.dispose();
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
