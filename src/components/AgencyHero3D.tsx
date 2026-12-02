import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface AgencyHero3DProps {
  theme: 'dark' | 'light';
}

type SceneId = 'ribbon' | 'galaxy' | 'pinsphere';

const SCENES: { id: SceneId; code: string; label: string }[] = [
  { id: 'ribbon', code: '01', label: 'Ribbon Sphere' },
  { id: 'galaxy', code: '02', label: 'Galaxy Rings' },
  { id: 'pinsphere', code: '03', label: 'Radial Pinsphere' },
];

// Adapted from saranasai-21/Website-3d-Animations/ribbon-sphere.js
function buildSpiralRibbonGeometry(
  radius = 2.05,
  turns = 6.2,
  latMin = -1.14,
  latMax = 1.14,
  halfBand = 0.088,
  segU = 360,
  segV = 6
) {
  const cols = segV + 1;
  const rows = segU + 1;
  const positions = new Float32Array(rows * cols * 3);
  const normals = new Float32Array(rows * cols * 3);
  const uvs = new Float32Array(rows * cols * 2);
  const indices: number[] = [];

  let pPtr = 0;
  let uvPtr = 0;

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const centerLat = latMin + (latMax - latMin) * u;
    const theta = u * turns * Math.PI * 2;
    const taper = Math.sin(Math.pow(u, 0.92) * Math.PI);
    const bandWidth = halfBand * (0.35 + 0.65 * taper);

    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      const lat = centerLat + (v - 0.5) * 2.0 * bandWidth;
      const cosLat = Math.cos(lat);
      const x = radius * cosLat * Math.cos(theta);
      const y = radius * Math.sin(lat);
      const z = radius * cosLat * Math.sin(theta);

      positions[pPtr] = x;
      positions[pPtr + 1] = y;
      positions[pPtr + 2] = z;

      const invLen = 1 / Math.max(Math.hypot(x, y, z), 1e-6);
      normals[pPtr] = x * invLen;
      normals[pPtr + 1] = y * invLen;
      normals[pPtr + 2] = z * invLen;

      uvs[uvPtr] = u;
      uvs[uvPtr + 1] = v;

      pPtr += 3;
      uvPtr += 2;
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * cols + j;
      const b = (i + 1) * cols + j;
      const c = (i + 1) * cols + (j + 1);
      const d = i * cols + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function AgencyHero3D({ theme }: AgencyHero3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeScene, setActiveScene] = useState<SceneId>('ribbon');
  const activeSceneRef = useRef<SceneId>('ribbon');
  const themeRef = useRef<'dark' | 'light'>(theme);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    activeSceneRef.current = activeScene;
  }, [activeScene]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      44,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.35, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ---------------------------------------------------------
    // SCENE 01: Spiral Ribbon Sphere (from ribbon-sphere.js)
    // ---------------------------------------------------------
    const ribbonGroup = new THREE.Group();
    const ribbonGeo = buildSpiralRibbonGeometry();
    const ribbonUniforms = {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#091e6e') },
      uMid: { value: new THREE.Color('#2563eb') },
      uRim: { value: new THREE.Color('#93c5fd') },
    };

    const ribbonMat = new THREE.ShaderMaterial({
      uniforms: ribbonUniforms,
      side: THREE.DoubleSide,
      transparent: true,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        uniform float uTime;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float pulse = 1.0 + 0.025 * sin(uv.x * 18.0 - uTime * 2.2);
          pos *= pulse;
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          vViewPos = -mvPos.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        uniform vec3 uDeep;
        uniform vec3 uMid;
        uniform vec3 uRim;
        void main() {
          vec3 n = normalize(vNormal);
          vec3 v = normalize(vViewPos);
          float fresnel = pow(1.0 - abs(dot(n, v)), 1.85);
          float edge = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
          vec3 col = mix(uDeep, uMid, 0.45 + 0.55 * vUv.x);
          col = mix(col, uRim, fresnel * 0.78);
          gl_FragColor = vec4(col, 0.88 * (0.35 + 0.65 * edge));
        }
      `,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonGroup.add(ribbonMesh);

    const ribbonWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const ribbonCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 2), ribbonWireMat);
    ribbonGroup.add(ribbonCore);
    scene.add(ribbonGroup);

    // ---------------------------------------------------------
    // SCENE 02: Spin Galaxy Rings (from galaxy-rings.js)
    // ---------------------------------------------------------
    const galaxyGroup = new THREE.Group();
    galaxyGroup.rotation.x = 0.55;
    galaxyGroup.rotation.z = -0.14;

    let seed = 777123;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const GALAXY_COUNT = 2600;
    const gPositions = new Float32Array(GALAXY_COUNT * 3);
    const gMeta = new Float32Array(GALAXY_COUNT * 3); // radius, angleOffset, size

    for (let i = 0; i < GALAXY_COUNT; i++) {
      const ringIndex = i % 6;
      const r = 0.85 + ringIndex * 0.38 + (rand() - 0.5) * 0.14;
      const angle = rand() * Math.PI * 2;
      gPositions[i * 3] = Math.cos(angle) * r;
      gPositions[i * 3 + 1] = (rand() - 0.5) * 0.12;
      gPositions[i * 3 + 2] = Math.sin(angle) * r;
      gMeta[i * 3] = r;
      gMeta[i * 3 + 1] = angle;
      gMeta[i * 3 + 2] = 0.6 + rand() * 1.1;
    }

    const galaxyGeo = new THREE.BufferGeometry();
    galaxyGeo.setAttribute('position', new THREE.BufferAttribute(gPositions, 3));
    galaxyGeo.setAttribute('aMeta', new THREE.BufferAttribute(gMeta, 3));

    const galaxyUniforms = {
      uTime: { value: 0 },
      uInner: { value: new THREE.Color('#38bdf8') },
      uOuter: { value: new THREE.Color('#3b82f6') },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    };

    const galaxyMat = new THREE.ShaderMaterial({
      uniforms: galaxyUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute vec3 aMeta;
        varying float vRadius;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          float r = aMeta.x;
          float baseAngle = aMeta.y;
          float speed = 0.55 / max(r, 0.6);
          float angle = baseAngle + uTime * speed;
          vec3 pos = vec3(cos(angle) * r, position.y + sin(uTime * 1.4 + r * 3.0) * 0.05, sin(angle) * r);
          vRadius = r;
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aMeta.z * 14.0 * uPixelRatio / max(-mvPos.z, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying float vRadius;
        uniform vec3 uInner;
        uniform vec3 uOuter;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.08, d);
          vec3 col = mix(uInner, uOuter, clamp((vRadius - 0.85) / 2.0, 0.0, 1.0));
          gl_FragColor = vec4(col, alpha * 0.9);
        }
      `,
    });
    const galaxyPoints = new THREE.Points(galaxyGeo, galaxyMat);
    galaxyGroup.add(galaxyPoints);
    galaxyGroup.visible = false;
    scene.add(galaxyGroup);

    // ---------------------------------------------------------
    // SCENE 03: Chromatic Radial Pinsphere (from radial-pinsphere.js)
    // ---------------------------------------------------------
    const pinGroup = new THREE.Group();
    const SPOKE_COUNT = 196;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const pinDirs = new Float32Array(SPOKE_COUNT * 3);
    const pinBaseLens = new Float32Array(SPOKE_COUNT);
    const pinPhases = new Float32Array(SPOKE_COUNT);
    const pinLinePos = new Float32Array(SPOKE_COUNT * 6);
    const pinTipPos = new Float32Array(SPOKE_COUNT * 3);
    const pinColors = new Float32Array(SPOKE_COUNT * 6);

    const tmpColor = new THREE.Color();
    for (let i = 0; i < SPOKE_COUNT; i++) {
      const y = 1 - (i / (SPOKE_COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const dx = Math.cos(theta) * r;
      const dz = Math.sin(theta) * r;
      pinDirs[i * 3] = dx;
      pinDirs[i * 3 + 1] = y;
      pinDirs[i * 3 + 2] = dz;
      pinBaseLens[i] = 1.45 + rand() * 0.72;
      pinPhases[i] = rand() * Math.PI * 2;

      tmpColor.setHSL(0.54 + (i / SPOKE_COUNT) * 0.18, 0.85, 0.56);
      pinColors[i * 6] = tmpColor.r * 0.35;
      pinColors[i * 6 + 1] = tmpColor.g * 0.35;
      pinColors[i * 6 + 2] = tmpColor.b * 0.35;
      pinColors[i * 6 + 3] = tmpColor.r;
      pinColors[i * 6 + 4] = tmpColor.g;
      pinColors[i * 6 + 5] = tmpColor.b;
    }

    const pinLineGeo = new THREE.BufferGeometry();
    pinLineGeo.setAttribute('position', new THREE.BufferAttribute(pinLinePos, 3));
    pinLineGeo.setAttribute('color', new THREE.BufferAttribute(pinColors, 3));
    const pinLineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const pinLines = new THREE.LineSegments(pinLineGeo, pinLineMat);
    pinGroup.add(pinLines);

    const pinTipGeo = new THREE.BufferGeometry();
    pinTipGeo.setAttribute('position', new THREE.BufferAttribute(pinTipPos, 3));
    const pinTipMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.08,
      transparent: true,
      opacity: 0.95,
    });
    const pinTips = new THREE.Points(pinTipGeo, pinTipMat);
    pinGroup.add(pinTips);
    pinGroup.visible = false;
    scene.add(pinGroup);

    // Pointer interaction
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.12;
    let targetRotY = 0;
    let curRotX = 0.12;
    let curRotY = 0;
    let hoverX = 0;
    let hoverY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      hoverY = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      if (isDragging) {
        targetRotY += (e.clientX - lastX) * 0.0085;
        targetRotX = Math.max(-1.0, Math.min(1.0, targetRotX + (e.clientY - lastY) * 0.0085));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', () => {
      isDragging = false;
      hoverX = 0;
      hoverY = 0;
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = reducedMotion ? 0 : clock.getElapsedTime();
      const mode = activeSceneRef.current;
      const isDark = themeRef.current === 'dark';

      ribbonGroup.visible = mode === 'ribbon';
      galaxyGroup.visible = mode === 'galaxy';
      pinGroup.visible = mode === 'pinsphere';

      // Theme-aware shader colors
      ribbonUniforms.uTime.value = t;
      ribbonUniforms.uDeep.value.set(isDark ? '#0b1d5e' : '#1e3a8a');
      ribbonUniforms.uMid.value.set(isDark ? '#3b82f6' : '#2563eb');
      ribbonUniforms.uRim.value.set(isDark ? '#93c5fd' : '#0891b2');
      ribbonWireMat.color.setHex(isDark ? 0x38bdf8 : 0x2563eb);

      galaxyUniforms.uTime.value = t;
      galaxyUniforms.uInner.value.set(isDark ? '#e0f2fe' : '#0891b2');
      galaxyUniforms.uOuter.value.set(isDark ? '#3b82f6' : '#1d4ed8');

      pinTipMat.color.setHex(isDark ? 0x38bdf8 : 0x2563eb);

      if (pinGroup.visible) {
        const lAttr = pinLineGeo.attributes.position as THREE.BufferAttribute;
        const tAttr = pinTipGeo.attributes.position as THREE.BufferAttribute;
        const lArr = lAttr.array as Float32Array;
        const tArr = tAttr.array as Float32Array;
        for (let i = 0; i < SPOKE_COUNT; i++) {
          const len = pinBaseLens[i] + Math.sin(t * 2.1 + pinPhases[i]) * 0.24;
          const dx = pinDirs[i * 3];
          const dy = pinDirs[i * 3 + 1];
          const dz = pinDirs[i * 3 + 2];
          lArr[i * 6] = dx * 0.42;
          lArr[i * 6 + 1] = dy * 0.42;
          lArr[i * 6 + 2] = dz * 0.42;
          lArr[i * 6 + 3] = dx * len;
          lArr[i * 6 + 4] = dy * len;
          lArr[i * 6 + 5] = dz * len;
          tArr[i * 3] = dx * len;
          tArr[i * 3 + 1] = dy * len;
          tArr[i * 3 + 2] = dz * len;
        }
        lAttr.needsUpdate = true;
        tAttr.needsUpdate = true;
      }

      if (!isDragging && !reducedMotion) {
        targetRotY += 0.0032;
      }
      curRotX += (targetRotX + hoverY * 0.22 - curRotX) * 0.06;
      curRotY += (targetRotY + hoverX * 0.28 - curRotY) * 0.06;

      ribbonGroup.rotation.set(curRotX, curRotY, 0);
      galaxyGroup.rotation.y = curRotY;
      galaxyGroup.rotation.x = 0.55 + curRotX * 0.45;
      pinGroup.rotation.set(curRotX, curRotY, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      ribbonGeo.dispose();
      ribbonMat.dispose();
      ribbonWireMat.dispose();
      galaxyGeo.dispose();
      galaxyMat.dispose();
      pinLineGeo.dispose();
      pinLineMat.dispose();
      pinTipGeo.dispose();
      pinTipMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] select-none">
      <div className="relative h-full w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
        {/* Minimal Agency Stage Header */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)]" />
            WebGL Shader · {SCENES.find((s) => s.id === activeScene)?.label}
          </span>
          <span>Drag to Orbit</span>
        </div>

        {!webglError ? (
          <div
            ref={mountRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive Three.js 3D Shader Showcase"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono-tech text-xs text-[var(--ink-muted)]">
            3D WebGL Preview
          </div>
        )}

        {/* Clean 01 / 02 / 03 Scene Switcher */}
        <div className="absolute bottom-3.5 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 p-1 backdrop-blur-md">
            {SCENES.map((s) => {
              const active = activeScene === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveScene(s.id)}
                  className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-primary)] text-white font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {s.code} · {s.label.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <a
            href="https://3d-animations-portfolio.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--accent-primary)] transition-colors"
          >
            3D Lab ↗
          </a>
        </div>
      </div>
    </div>
  );
}
