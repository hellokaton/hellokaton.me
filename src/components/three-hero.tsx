"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  type RenderMode,
  useVisualStyle,
  type VisualStyle,
} from "@/components/style-provider";
import { playTick } from "@/lib/sound";

interface ThreeHeroProps {
  dragHint: string;
  modeLabels: Record<RenderMode, string>;
  heightClass?: string;
}

export function ThreeHero({
  dragHint,
  modeLabels,
  heightClass = "h-[280px] sm:h-[320px]",
}: ThreeHeroProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const { style, renderMode, cycleRenderMode, soundEnabled } = useVisualStyle();
  const { resolvedTheme } = useTheme();
  const [hud, setHud] = useState({
    fps: 60,
    verts: 2562,
    rotX: 0.3,
    rotY: 0.6,
  });
  const [shanghaiTime, setShanghaiTime] = useState("14:00:00");
  const [webglOk, setWebglOk] = useState(true);

  const styleRef = useRef<VisualStyle>(style);
  const modeRef = useRef<RenderMode>(renderMode);
  const darkRef = useRef<boolean>(resolvedTheme !== "light");

  useEffect(() => {
    styleRef.current = style;
  }, [style]);

  useEffect(() => {
    modeRef.current = renderMode;
  }, [renderMode]);

  useEffect(() => {
    darkRef.current = resolvedTheme !== "light";
  }, [resolvedTheme]);

  // Live ticking Shanghai clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Shanghai",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setShanghaiTime(fmt.format(new Date()));
      } catch {
        setShanghaiTime("UTC+8");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Real Three.js WebGL interactive scene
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
      setWebglOk(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 0.25, 5.4);

    // Lighting for solid/hybrid modes
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x9bb0ff, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xd4a858, 1.5);
    rimLight.position.set(-5, -3, 2);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    // Build 3 distinct hero geometries (one per VisualStyle!)
    // 1. ARCHITECT: Geodesic Icosahedron + Inner Rotating Gold Cube + Orbital Telemetry Rings
    const archGroup = new THREE.Group();
    const icoGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const icoWireMat = new THREE.MeshBasicMaterial({
      color: 0x7b8cff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const icoWire = new THREE.Mesh(icoGeo, icoWireMat);
    const icoSolidMat = new THREE.MeshStandardMaterial({
      color: 0x161b2c,
      metalness: 0.75,
      roughness: 0.28,
      transparent: true,
      opacity: 0.55,
      flatShading: true,
    });
    const icoSolid = new THREE.Mesh(icoGeo, icoSolidMat);
    const icoPointsMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.036,
      transparent: true,
      opacity: 0.85,
    });
    const icoPoints = new THREE.Points(icoGeo, icoPointsMat);

    const coreGeo = new THREE.BoxGeometry(0.92, 0.92, 0.92);
    const coreEdges = new THREE.EdgesGeometry(coreGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: 0xd4a858,
      transparent: true,
      opacity: 0.95,
    });
    const coreCube = new THREE.LineSegments(coreEdges, coreMat);

    const ringGeo = new THREE.TorusGeometry(2.35, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x7b8cff,
      transparent: true,
      opacity: 0.35,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI / 2.6;
    orbitRing.rotation.y = 0.25;

    archGroup.add(icoSolid, icoWire, icoPoints, coreCube, orbitRing);

    // 2. MONOLITH GOLD: Luxury TorusKnot Sculpture + Brushed Gold Particle Aura
    const monoGroup = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(1.12, 0.32, 160, 24, 2, 3);
    const knotSolidMat = new THREE.MeshStandardMaterial({
      color: 0x1c1710,
      metalness: 0.92,
      roughness: 0.22,
      transparent: true,
      opacity: 0.78,
    });
    const knotSolid = new THREE.Mesh(knotGeo, knotSolidMat);
    const knotWireMat = new THREE.MeshBasicMaterial({
      color: 0xd4a858,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const knotWire = new THREE.Mesh(knotGeo, knotWireMat);
    const knotPointsMat = new THREE.PointsMaterial({
      color: 0xf1d392,
      size: 0.025,
      transparent: true,
      opacity: 0.78,
    });
    const knotPoints = new THREE.Points(knotGeo, knotPointsMat);
    monoGroup.add(knotSolid, knotWire, knotPoints);

    // 3. KINETIC STUDIO: Interactive 3D Wave Terrain + Floating Wireframe Cube
    const kineticGroup = new THREE.Group();
    const planeGeo = new THREE.PlaneGeometry(6.8, 3.8, 42, 24);
    const baseZ = new Float32Array(planeGeo.attributes.position.count);
    for (let i = 0; i < baseZ.length; i++) {
      baseZ[i] = planeGeo.attributes.position.getZ(i);
    }
    const planeWireMat = new THREE.MeshBasicMaterial({
      color: 0xff5a36,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const planeWire = new THREE.Mesh(planeGeo, planeWireMat);
    planeWire.rotation.x = -Math.PI / 2.45;
    planeWire.position.y = -0.35;

    const planePtsMat = new THREE.PointsMaterial({
      color: 0xff8a6e,
      size: 0.036,
      transparent: true,
      opacity: 0.88,
    });
    const planePts = new THREE.Points(planeGeo, planePtsMat);
    planePts.rotation.copy(planeWire.rotation);
    planePts.position.copy(planeWire.position);

    const floatGeo = new THREE.OctahedronGeometry(0.75, 0);
    const floatEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(floatGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, opacity: 0.9 }),
    );
    floatEdges.position.y = 0.55;
    kineticGroup.add(planeWire, planePts, floatEdges);

    // Ambient starfield / data nodes
    const starCount = 160;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 2.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi) * 0.65;
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starsMat = new THREE.PointsMaterial({
      color: 0x8b95b5,
      size: 0.03,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starsGeo, starsMat);

    root.add(archGroup, monoGroup, kineticGroup, stars);

    // Interactive orbit drag + mouse gravity + shockwave pulse
    let targetRotX = 0.25;
    let targetRotY = 0.5;
    let curRotX = 0.25;
    let curRotY = 0.5;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pulseScale = 1;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      pulseScale = 1.07;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      targetRotY += dx * 0.011;
      targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX + dy * 0.011));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let frames = 0;
    let lastHudUpdate = performance.now();
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const activeStyle = styleRef.current;
      const activeMode = modeRef.current;
      const isDark = darkRef.current;

      // Toggle visible style geometry
      archGroup.visible = activeStyle === "architect";
      monoGroup.visible = activeStyle === "monolith";
      kineticGroup.visible = activeStyle === "kinetic";

      // Update light/dark material colors
      icoWireMat.color.setHex(isDark ? 0x7b8cff : 0x2f54eb);
      icoSolidMat.color.setHex(isDark ? 0x131829 : 0xdde3f8);
      icoPointsMat.color.setHex(isDark ? 0xffffff : 0x11131a);
      coreMat.color.setHex(isDark ? 0xd4a858 : 0x9a6b16);
      ringMat.color.setHex(isDark ? 0x7b8cff : 0x2f54eb);

      knotWireMat.color.setHex(isDark ? 0xd4a858 : 0x9a6b16);
      knotSolidMat.color.setHex(isDark ? 0x1a150e : 0xe8decb);
      knotPointsMat.color.setHex(isDark ? 0xf5d999 : 0x6e4a0c);

      planeWireMat.color.setHex(isDark ? 0xff5a36 : 0xd93f1e);
      planePtsMat.color.setHex(isDark ? 0xffa088 : 0x11131a);
      (floatEdges.material as THREE.LineBasicMaterial).color.setHex(
        isDark ? 0xffffff : 0x11131a,
      );
      starsMat.color.setHex(isDark ? 0x8b95b5 : 0x545b6e);

      // Apply render mode (hybrid / wireframe / points)
      icoSolid.visible = activeMode === "hybrid";
      icoWire.visible = activeMode !== "points";
      icoPoints.visible = activeMode !== "wireframe";

      knotSolid.visible = activeMode === "hybrid";
      knotWire.visible = activeMode !== "points";
      knotPoints.visible = activeMode !== "wireframe";

      planeWire.visible = activeMode !== "points";
      planePts.visible = activeMode !== "wireframe";

      if (!dragging && !reducedMotion) {
        targetRotY += 0.0042;
      }

      // Smooth inertial damping + cursor parallax
      curRotX += (targetRotX + pointerY * 0.14 - curRotX) * 0.07;
      curRotY += (targetRotY + pointerX * 0.2 - curRotY) * 0.07;
      pulseScale += (1 - pulseScale) * 0.08;

      root.rotation.x = curRotX;
      root.rotation.y = curRotY;
      root.scale.setScalar(pulseScale);

      if (!reducedMotion) {
        coreCube.rotation.x = -t * 0.7;
        coreCube.rotation.y = t * 0.9;
        orbitRing.rotation.z = t * 0.25;
        floatEdges.rotation.y = t * 0.8;
        floatEdges.rotation.x = Math.sin(t * 0.9) * 0.35;
        floatEdges.position.y = 0.55 + Math.sin(t * 1.6) * 0.12;

        if (activeStyle === "kinetic") {
          const pos = planeGeo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const wave =
              Math.sin(x * 1.15 + t * 1.8) * 0.24 +
              Math.cos(y * 1.35 + t * 1.4) * 0.22;
            pos.setZ(i, baseZ[i] + wave);
          }
          pos.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
      frames += 1;
      const now = performance.now();
      if (now - lastHudUpdate > 420) {
        const fps = Math.min(
          120,
          Math.round((frames * 1000) / Math.max(now - lastHudUpdate, 1)),
        );
        const verts =
          activeStyle === "architect"
            ? icoGeo.attributes.position.count + starCount
            : activeStyle === "monolith"
              ? knotGeo.attributes.position.count + starCount
              : planeGeo.attributes.position.count + starCount;
        setHud({
          fps,
          verts,
          rotX: Number(curRotX.toFixed(2)),
          rotY: Number((curRotY % 6.28).toFixed(2)),
        });
        frames = 0;
        lastHudUpdate = now;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      icoGeo.dispose();
      coreGeo.dispose();
      coreEdges.dispose();
      ringGeo.dispose();
      knotGeo.dispose();
      planeGeo.dispose();
      floatGeo.dispose();
      starsGeo.dispose();
      renderer.dispose();
    };
  }, []);

  const bgPattern =
    style === "kinetic"
      ? "bg-dot-matrix"
      : style === "monolith"
        ? "bg-blueprint"
        : "bg-blueprint";

  return (
    <div
      className={`relative w-full ${heightClass} ${bgPattern} overflow-hidden select-none cursor-grab active:cursor-grabbing`}
    >
      {/* Subtle radial spotlight behind 3D sculpture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, var(--accent-soft), transparent 64%)",
        }}
      />

      {/* WebGL Canvas mount */}
      {webglOk ? (
        <div ref={mountRef} className="absolute inset-0" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[var(--fg-muted)]">
          3D GEOMETRY FALLBACK · UTC+8
        </div>
      )}

      {/* Corner registration crosshairs */}
      <span className="pointer-events-none absolute top-2 left-2 font-mono text-[10px] text-[var(--fg-dim)]">
        +
      </span>
      <span className="pointer-events-none absolute top-2 right-2 font-mono text-[10px] text-[var(--fg-dim)]">
        +
      </span>
      <span className="pointer-events-none absolute bottom-2 left-2 font-mono text-[10px] text-[var(--fg-dim)]">
        +
      </span>
      <span className="pointer-events-none absolute bottom-2 right-2 font-mono text-[10px] text-[var(--fg-dim)]">
        +
      </span>

      {/* Top-Left Telemetry HUD */}
      <div className="pointer-events-none absolute top-3.5 left-4 sm:left-6 font-mono text-[10px] tracking-wider uppercase space-y-0.5">
        <div className="font-semibold text-[var(--accent)]">
          FIG_000 // WEBGL_3D_RUNTIME
        </div>
        <div className="text-[var(--fg-dim)]">
          ONLINE // {shanghaiTime} UTC+8
        </div>
      </div>

      {/* Top-Right Telemetry HUD */}
      <div className="pointer-events-none absolute top-3.5 right-4 sm:right-6 font-mono text-[10px] tracking-wider text-right space-y-0.5">
        <div className="text-emerald-500 font-semibold">
          {hud.fps} FPS · {hud.verts.toLocaleString()} VERTS
        </div>
        <div className="text-[var(--fg-dim)]">
          ROT {hud.rotX.toFixed(2)} / {hud.rotY.toFixed(2)}
        </div>
      </div>

      {/* Bottom-Left Hint */}
      <div className="pointer-events-none absolute bottom-3.5 left-4 sm:left-6 font-mono text-[10px] tracking-wider text-[var(--fg-dim)]">
        {dragHint}
      </div>

      {/* Bottom-Right Interactive Mode Switch */}
      <div className="absolute bottom-3 right-4 sm:right-6 flex items-center gap-1.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            playTick(soundEnabled, 740);
            cycleRenderMode();
          }}
          className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-[var(--border-strong)] bg-[var(--surface)]/85 backdrop-blur-sm text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
        >
          MODE: {modeLabels[renderMode]}
        </button>
      </div>
    </div>
  );
}
