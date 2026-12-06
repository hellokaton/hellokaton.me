"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Sculptural 3D obsidian cube cluster inspired by devtool-magicui & Linear optical craft.
 * Precision brushed-obsidian cubes with luminous ice-white/cyan specular rim edges,
 * smooth floating physics and subtle pointer-reactive rotation.
 */
export function ObsidianCubes() {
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

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 320;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Optical studio lighting — crisp silver key, ice-cyan specular rim, warm amber edge bounce
    const ambient = new THREE.AmbientLight(0xb8c4d4, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimCyan = new THREE.PointLight(0x38bdf8, 12, 18);
    rimCyan.position.set(-4.2, -2.2, 4.2);
    scene.add(rimCyan);

    const rimWarm = new THREE.PointLight(0xf59e0b, 7.5, 16);
    rimWarm.position.set(4.5, 3.6, 1.2);
    scene.add(rimWarm);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const offsets: [number, number, number][] = [
      [-1.08, 0.72, 0.12],
      [0.0, 0.92, -0.35],
      [1.08, 0.42, 0.25],
      [-0.78, -0.68, 0.35],
      [0.32, -0.22, 0.72],
      [0.98, -0.82, -0.22],
      [-0.12, -1.05, -0.58],
    ];

    const boxGeo = new THREE.BoxGeometry(0.92, 0.92, 0.92);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0c0d10,
      metalness: 0.88,
      roughness: 0.22,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x151821,
      metalness: 0.92,
      roughness: 0.14,
      emissive: 0x0c2438,
      emissiveIntensity: 0.45,
    });

    const edgeMatLight = new THREE.LineBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.52,
    });

    const edgeMatCyan = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.78,
    });

    const cubes: {
      group: THREE.Group;
      base: [number, number, number];
      phase: number;
    }[] = [];

    offsets.forEach((pos, i) => {
      const g = new THREE.Group();
      const mesh = new THREE.Mesh(boxGeo, i === 4 ? accentMat : bodyMat);
      const wire = new THREE.LineSegments(
        edgesGeo,
        i === 4 || i === 1 ? edgeMatCyan : edgeMatLight,
      );
      g.add(mesh);
      g.add(wire);
      g.position.set(pos[0], pos[1], pos[2]);
      cluster.add(g);
      cubes.push({ group: g, base: pos, phase: i * 0.85 });
    });

    cluster.rotation.set(0.42, -0.55, 0.18);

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
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 320;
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

    const tick = (now: number) => {
      const t = (now - start) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (!reducedMotion) {
        cluster.rotation.y = -0.55 + t * 0.24 + pointer.x * 0.45;
        cluster.rotation.x = 0.42 + Math.sin(t * 0.5) * 0.08 + pointer.y * 0.35;
        cubes.forEach(({ group, base, phase }) => {
          group.position.y = base[1] + Math.sin(t * 1.15 + phase) * 0.09;
          group.rotation.x = Math.sin(t * 0.65 + phase) * 0.06;
        });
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
      boxGeo.dispose();
      edgesGeo.dispose();
      bodyMat.dispose();
      accentMat.dispose();
      edgeMatLight.dispose();
      edgeMatCyan.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="relative w-full h-[280px] sm:h-[330px] cursor-grab active:cursor-grabbing select-none"
    />
  );
}
