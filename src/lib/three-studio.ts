import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type ColorTheme = "dark" | "light";

export interface ThreeStudioOptions {
  theme: ColorTheme;
  screenImage?: string;
  onReady?: () => void;
}

export interface ThreeStudioHandle {
  setScreen: (imageUrl: string) => void;
  setTheme: (theme: ColorTheme) => void;
  destroy: () => void;
}

const CHAMPAGNE_GOLD = 0xd4a359;
const BACK_STICKER_URL = "/images/katon-sticker.webp";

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
 * Crisp brushed-titanium studio monitor backplate (1280x814), generated lazily
 * ONLY once the user interacts / orbits toward the back so initial mount stays < 30ms.
 */
function createCleanBackplateTexture(isDark: boolean): THREE.CanvasTexture {
  const W = 1280;
  const H = 814;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const grad = ctx.createLinearGradient(0, 0, W, H);
  if (isDark) {
    grad.addColorStop(0, "#332f2c");
    grad.addColorStop(0.5, "#252220");
    grad.addColorStop(1, "#1b1917");
  } else {
    grad.addColorStop(0, "#e4dfd7");
    grad.addColorStop(0.5, "#d6d0c6");
    grad.addColorStop(1, "#c7c1b6");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle horizontal brushed-metal lines
  ctx.fillStyle = isDark ? "rgba(255,248,236,0.032)" : "rgba(20,18,16,0.032)";
  for (let y = 0; y < H; y += 3) {
    ctx.fillRect(0, y, W, 1);
  }

  // Subtle machined perimeter chamfer groove
  roundedRectPath(ctx, 26, 26, W - 52, H - 52, 18);
  ctx.strokeStyle = isDark ? "rgba(245,235,220,0.13)" : "rgba(23,20,16,0.15)";
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // 4 corner micro Torx screws
  for (const [sx, sy] of [
    [52, 52],
    [W - 52, 52],
    [52, H - 52],
    [W - 52, H - 52],
  ]) {
    ctx.beginPath();
    ctx.arc(sx, sy, 5, 0, Math.PI * 2);
    ctx.fillStyle = isDark ? "#0d0c0b" : "#9c968b";
    ctx.fill();
    ctx.strokeStyle = isDark ? "rgba(245,235,220,0.18)" : "rgba(23,20,16,0.24)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Top CNC ventilation louver slots
  const ventCount = 28;
  const ventTotalW = 512;
  const ventStartX = (W - ventTotalW) / 2;
  ctx.fillStyle = isDark ? "rgba(0,0,0,0.68)" : "rgba(20,18,16,0.32)";
  for (let i = 0; i < ventCount; i++) {
    roundedRectPath(
      ctx,
      ventStartX + i * (ventTotalW / ventCount),
      46,
      10,
      19,
      4,
    );
    ctx.fill();
  }

  // Subtle laser-etched hardware mark along bottom edge
  ctx.fillStyle = isDark ? "rgba(245,235,220,0.38)" : "rgba(23,20,16,0.48)";
  ctx.font = '500 13px "Geist Mono", ui-monospace, monospace';
  ctx.textAlign = "center";
  ctx.fillText("HELLOKATON STUDIO  ·  EDITION 2026  ·  UTC+8", W / 2, H - 48);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Pure imperative PBR 3D brushed-titanium hardware display.
 * Zero React overhead, zero synchronous PMREM shader freeze, and lazy backplate/sticker
 * loading so initial page load & TBT stay near 0ms.
 */
export function mountThreeStudio(
  container: HTMLElement,
  options: ThreeStudioOptions,
): ThreeStudioHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  let isDark = options.theme === "dark";
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const width = container.clientWidth || 460;
  const height = container.clientHeight || 310;
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = isDark ? 1.15 : 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
  const halfFovTan = Math.tan(THREE.MathUtils.degToRad(14));
  const updateCameraDistance = (w: number, h: number) => {
    const aspect = w / Math.max(h, 1);
    // Guarantee full 3D bounding-sphere clearance at ANY 360° Y-swivel + ±0.36 rad X-tilt (YXZ order)
    const zVert = 2.25 + 1.85 / halfFovTan;
    const zHoriz = 0.6 + 2.48 / (halfFovTan * Math.max(aspect, 0.55));
    const z = Math.max(zVert, zHoriz);
    camera.aspect = aspect;
    camera.position.set(0, 0, z);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };
  updateCameraDistance(width, height);

  // Studio 4-light metallic rig (replaces heavy synchronous PMREMGenerator compilation)
  const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.65 : 0.85);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(
    isDark ? 0xfff5e6 : 0xffffff,
    isDark ? 0x2a2520 : 0xbcb5aa,
    isDark ? 1.55 : 1.6,
  );
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.6 : 2.0);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);

  const backFillLight = new THREE.DirectionalLight(
    0xfff3df,
    isDark ? 2.2 : 1.6,
  );
  backFillLight.position.set(-4, 5, -7);
  scene.add(backFillLight);

  const rimLight = new THREE.PointLight(CHAMPAGNE_GOLD, isDark ? 14 : 9, 22);
  rimLight.position.set(-4.5, 2.5, 4.5);
  scene.add(rimLight);

  // ALWAYS starts facing the FRONT screen; YXZ order swivels around vertical Y after X-tilt so corners never shoot up/clip!
  const root = new THREE.Group();
  root.rotation.order = "YXZ";
  root.position.set(0, 0.12, 0);
  root.rotation.set(0.05, -0.2, 0);
  scene.add(root);

  // 1. Chamfered brushed-titanium chassis
  const chassisGeo = new RoundedBoxGeometry(4.5, 2.86, 0.16, 4, 0.045);
  const chassisMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x2c2926 : 0xdad6ce,
    metalness: 0.72,
    roughness: 0.28,
  });
  const chassis = new THREE.Mesh(chassisGeo, chassisMat);
  root.add(chassis);

  // 2. Champagne gold top edge light bar
  const rimBarGeo = new RoundedBoxGeometry(4.24, 0.028, 0.18, 2, 0.01);
  const rimBarMat = new THREE.MeshBasicMaterial({ color: CHAMPAGNE_GOLD });
  const rimBar = new THREE.Mesh(rimBarGeo, rimBarMat);
  rimBar.position.set(0, 1.43, 0);
  root.add(rimBar);

  // 3. Live front screen plane (reuses browser-cached hero WebP)
  const screenGeo = new THREE.PlaneGeometry(4.28, 2.66);
  const loader = new THREE.TextureLoader();
  let currentScreenTex: THREE.Texture | null = null;
  const screenMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.set(0, 0, 0.085);
  root.add(screenMesh);

  let disposed = false;
  let notifiedReady = false;

  const loadScreen = (url: string) => {
    loader.load(url, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      const prev = currentScreenTex;
      currentScreenTex = tex;
      screenMat.map = tex;
      screenMat.needsUpdate = true;
      prev?.dispose();
      renderer.render(scene, camera);
      if (!notifiedReady) {
        notifiedReady = true;
        options.onReady?.();
      }
    });
  };
  loadScreen(options.screenImage || "/images/artifox_hero.webp");

  // 4. Machined aluminum stand neck & base
  const standMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x8f8a82 : 0xbab6ae,
    metalness: 0.78,
    roughness: 0.24,
  });
  const neckGeo = new RoundedBoxGeometry(0.42, 0.44, 0.07, 2, 0.015);
  const neck = new THREE.Mesh(neckGeo, standMat);
  neck.position.set(0, -1.61, -0.06);
  root.add(neck);

  const baseGeo = new RoundedBoxGeometry(1.48, 0.055, 0.56, 3, 0.02);
  const base = new THREE.Mesh(baseGeo, standMat);
  base.position.set(0, -1.82, 0.04);
  root.add(base);

  // 5. Backplate + Die-Cut Vinyl IP Sticker (lazily populated ONLY on first drag/orbit!)
  const backGeo = new THREE.PlaneGeometry(4.36, 2.74);
  const backMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x262320 : 0xd6d0c6,
    roughness: 0.42,
    metalness: 0.22,
  });
  const backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.position.set(0, 0, -0.082);
  backMesh.rotation.set(0, Math.PI, 0);
  root.add(backMesh);

  const stickerSize = 1.72;
  const stickerGeo = new THREE.PlaneGeometry(stickerSize, stickerSize);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const shadowMesh = new THREE.Mesh(stickerGeo, shadowMat);
  shadowMesh.position.set(-0.032, -0.014, -0.085);
  shadowMesh.rotation.set(0, Math.PI, -0.085);
  root.add(shadowMesh);

  const stickerMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    alphaTest: 0.02,
    toneMapped: false,
  });
  const stickerMesh = new THREE.Mesh(stickerGeo, stickerMat);
  stickerMesh.position.set(0.0, 0.04, -0.092);
  stickerMesh.rotation.set(0, Math.PI, -0.085);
  root.add(stickerMesh);

  let backLoaded = false;
  let backTex: THREE.CanvasTexture | null = null;
  let stickerTex: THREE.Texture | null = null;

  const ensureBackLoaded = () => {
    if (backLoaded || disposed) return;
    backLoaded = true;

    backTex = createCleanBackplateTexture(isDark);
    backTex.anisotropy = maxAniso;
    backMat.color.setHex(0xffffff);
    backMat.map = backTex;
    backMat.needsUpdate = true;

    loader.load(BACK_STICKER_URL, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      stickerTex = tex;

      shadowMat.map = tex;
      shadowMat.opacity = 0.48;
      shadowMat.needsUpdate = true;

      stickerMat.map = tex;
      stickerMat.opacity = 1;
      stickerMat.needsUpdate = true;

      renderer.render(scene, camera);
    });
  };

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
    ensureBackLoaded();
    try {
      container.setPointerCapture(e.pointerId);
    } catch {}
  };
  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    if (dragging) {
      targetRotY += (e.clientX - lastX) * 0.009;
      targetRotX = Math.max(
        -0.36,
        Math.min(0.36, targetRotX + (e.clientY - lastY) * 0.007),
      );
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.abs(targetRotY) > 0.55) ensureBackLoaded();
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
  const startMs = performance.now();
  let rafId = 0;

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (!visible) return;
    const t = (performance.now() - startMs) * 0.001;

    if (!dragging && !reducedMotion) {
      root.position.y = 0.12 + Math.sin(t * 1.1) * 0.035;
    }

    const desiredX = targetRotX + (dragging ? 0 : pointer.y * 0.08);
    const desiredY =
      targetRotY + (dragging ? 0 : pointer.x * 0.12 + Math.sin(t * 0.5) * 0.04);
    root.rotation.x += (desiredX - root.rotation.x) * 0.08;
    root.rotation.y += (desiredY - root.rotation.y) * 0.08;

    renderer.render(scene, camera);
  };
  animate();

  const disposables: { dispose: () => void }[] = [
    chassisGeo,
    chassisMat,
    rimBarGeo,
    rimBarMat,
    screenGeo,
    screenMat,
    standMat,
    neckGeo,
    baseGeo,
    backGeo,
    backMat,
    stickerGeo,
    shadowMat,
    stickerMat,
  ];

  return {
    setScreen: (url: string) => {
      loadScreen(url);
    },
    setTheme: (nextTheme: ColorTheme) => {
      isDark = nextTheme === "dark";
      renderer.toneMappingExposure = isDark ? 1.15 : 1.05;
      ambientLight.intensity = isDark ? 0.65 : 0.85;
      hemiLight.color.setHex(isDark ? 0xfff5e6 : 0xffffff);
      hemiLight.groundColor.setHex(isDark ? 0x2a2520 : 0xbcb5aa);
      hemiLight.intensity = isDark ? 1.55 : 1.6;
      keyLight.intensity = isDark ? 2.6 : 2.0;
      backFillLight.intensity = isDark ? 2.2 : 1.6;
      rimLight.intensity = isDark ? 14 : 9;
      chassisMat.color.setHex(isDark ? 0x2c2926 : 0xdad6ce);
      standMat.color.setHex(isDark ? 0x8f8a82 : 0xbab6ae);
      if (backLoaded) {
        const nextBack = createCleanBackplateTexture(isDark);
        nextBack.anisotropy = maxAniso;
        backTex?.dispose();
        backTex = nextBack;
        backMat.map = nextBack;
        backMat.needsUpdate = true;
      } else {
        backMat.color.setHex(isDark ? 0x1a1816 : 0xd3cdc3);
      }
      renderer.render(scene, camera);
    },
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      currentScreenTex?.dispose();
      backTex?.dispose();
      stickerTex?.dispose();
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
