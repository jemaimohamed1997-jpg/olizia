import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ChevronDown, ChevronUp, Pause, Play, RotateCcw } from 'lucide-react';
import { buildOliziaBottleAssembly, OliziaBottleAssembly } from '../scene/oliziaBottle';
import { OLIZIA_BOTTLE_PHOTO } from '../scene/bottleTextures';

export type LightingMood = 'studio' | 'golden' | 'gallery';
export type CameraPreset = 'front' | 'cap' | 'rear' | 'detail';

interface OliziaBottleCanvasProps {
  volumeText?: string;
  heightClass?: string;
  showControlsDock?: boolean;
  defaultDockOpen?: boolean;
  dockAlign?: 'center' | 'right';
  enableScrollParallax?: boolean;
  /** Makes WebGL canvas fully transparent so the bottle floats seamlessly over the page gradient with zero box/border */
  transparentBg?: boolean;
  /** Plays cinematic intro: bottle starts large & centered in front of the viewer, then glides smoothly to the right side */
  heroChoreography?: boolean;
  /** Target horizontal offset for the bottle after gliding to the side (positive = right) */
  restOffsetX?: number;
  /** Fires when the bottle begins gliding away from center so headline live-typing starts right in sync */
  onGlideStart?: () => void;
  /** Fires when the bottle completes its glide into its right-side resting position */
  onSettled?: () => void;
  initialMood?: LightingMood;
  labels?: {
    front: string;
    cap: string;
    rear: string;
    reset: string;
    inspect: string;
    hideControls: string;
    showControls: string;
    studio: string;
    golden: string;
    gallery: string;
    dragHint: string;
  };
}

const DEFAULT_LABELS = {
  front: 'Front',
  cap: 'Cap & Collar',
  rear: 'Rear Label',
  reset: 'Reset',
  inspect: 'Inspect',
  hideControls: 'Hide Controls',
  showControls: '3D Controls',
  studio: 'Studio',
  golden: 'Golden Hour',
  gallery: 'Noir',
  dragHint: 'Drag to rotate · Scroll to zoom',
};

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function OliziaBottleCanvas({
  volumeText = '1L · 34 FL.OZ.',
  heightClass = 'h-full w-full',
  showControlsDock = true,
  defaultDockOpen = true,
  dockAlign = 'center',
  enableScrollParallax = false,
  transparentBg = false,
  heroChoreography = false,
  restOffsetX = 1.65,
  onGlideStart,
  onSettled,
  initialMood = 'studio',
  labels = DEFAULT_LABELS,
}: OliziaBottleCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [mood, setMood] = useState<LightingMood>(initialMood);
  const [dockOpen, setDockOpen] = useState(defaultDockOpen);
  const [exploded, setExploded] = useState(false);
  const [activePreset, setActivePreset] = useState<CameraPreset>('front');

  const onGlideStartRef = useRef(onGlideStart);
  onGlideStartRef.current = onGlideStart;
  const onSettledRef = useRef(onSettled);
  onSettledRef.current = onSettled;

  const sceneApiRef = useRef<{
    applyPreset: (p: CameraPreset) => void;
    applyMood: (m: LightingMood) => void;
    setAutoRotate: (v: boolean) => void;
    setVolume: (v: string) => void;
    setExploded: (f: number) => void;
  } | null>(null);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: transparentBg,
        premultipliedAlpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, transparentBg ? 0 : 1);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 640);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D OLIZIA Extra Virgin Olive Oil bottle'
    );
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    if (!transparentBg) {
      scene.background = new THREE.Color('#14130b');
      scene.fog = new THREE.FogExp2('#14130b', 0.068);
    }

    // Procedural studio environment map for realistic gold & olive-glass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const initW = container.clientWidth || 1280;
    const initH = container.clientHeight || 720;
    const FOV_DEG = 32;
    const halfFovTan = Math.tan(THREE.MathUtils.degToRad(FOV_DEG / 2));
    const isDesktop = () => (container.clientWidth || window.innerWidth) >= 1024;

    // Bottle height is 3.67 units (y = 0 -> 3.67). Frame at ~75% of viewport height so cap, base, and olives are 100% visible.
    const restCamDist = heroChoreography ? 8.65 : 8.25;
    const heroStartDist = 7.45; // Big opening close-up that still fits 100% of the bottle top-to-bottom!

    const computeRestX = () => {
      if (!heroChoreography) return 0;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      if (w < 1024) return 0;
      const aspect = Math.max(1.15, Math.min(2.3, w / Math.max(1, h)));
      const visibleHalfW = restCamDist * halfFovTan * aspect;
      // Place bottle cleanly on the right side (~72% from left edge of screen)
      return visibleHalfW * 0.44;
    };

    const camera = new THREE.PerspectiveCamera(FOV_DEG, initW / initH, 0.1, 60);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.enableZoom = !heroChoreography;
    controls.minDistance = 3.4;
    controls.maxDistance = 12.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.505;

    const restXInitial = computeRestX();
    if (heroChoreography && !prefersReduced) {
      camera.position.set(0.0, 1.92, heroStartDist);
      controls.target.set(0.0, 1.80, 0);
    } else {
      camera.position.set(0.0, 1.95, restCamDist);
      controls.target.set(0.0, 1.80, 0);
    }
    controls.update();

    // --- BALANCED STUDIO LIGHTING RIG ---
    const keyLight = new THREE.DirectionalLight('#fff2d6', 2.6);
    keyLight.position.set(4.5, 5.6, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    const sd = 3.2;
    keyLight.shadow.camera.left = -sd;
    keyLight.shadow.camera.right = sd;
    keyLight.shadow.camera.top = sd + 1.8;
    keyLight.shadow.camera.bottom = -1.2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight('#a8b2ba', '#141106', 0.42);
    scene.add(hemiLight);

    const rimLight = new THREE.SpotLight('#e2b148', 24, 18, Math.PI / 3.8, 0.72, 1.2);
    rimLight.position.set(-2.2, 4.4, -3.5);
    rimLight.target.position.set(restXInitial, 2.0, 0);
    scene.add(rimLight);
    scene.add(rimLight.target);

    const leftEdgeLight = new THREE.DirectionalLight('#f8e9c6', 1.35);
    leftEdgeLight.position.set(-5.0, 3.0, 2.0);
    scene.add(leftEdgeLight);

    let softboxLeft: THREE.RectAreaLight | null = null;
    let softboxRight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      softboxLeft = new THREE.RectAreaLight('#fff6e0', 3.6, 0.9, 5.2);
      softboxLeft.position.set(-2.2, 2.2, 2.6);
      softboxLeft.lookAt(restXInitial, 1.9, 0);
      scene.add(softboxLeft);

      softboxRight = new THREE.RectAreaLight('#ddbb67', 2.0, 1.1, 4.5);
      softboxRight.position.set(4.5, 2.5, -1.0);
      softboxRight.lookAt(restXInitial, 1.9, 0);
      scene.add(softboxRight);
    }

    // --- SEAMLESS STAGE WRAPPER (moves bottle + its soft floor shadow together with ZERO box border!) ---
    const stageGroup = new THREE.Group();
    stageGroup.name = 'OLIZIA_Stage';
    scene.add(stageGroup);

    // Soft radial contact shadow directly beneath the bottle (moves seamlessly with bottle!)
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const sGrad = sCtx.createRadialGradient(128, 128, 14, 128, 128, 124);
    sGrad.addColorStop(0, 'rgba(0,0,0,0.72)');
    sGrad.addColorStop(0.4, 'rgba(0,0,0,0.28)');
    sGrad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactGeo = new THREE.PlaneGeometry(2.6, 2.6);
    contactGeo.rotateX(-Math.PI / 2);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
    const contactShadow = new THREE.Mesh(contactGeo, contactMat);
    contactShadow.position.set(0.08, 0.002, 0.04);
    stageGroup.add(contactShadow);

    // Subtle inlaid hairline gold ring beneath the bottle base
    const ringGeo = new THREE.RingGeometry(0.95, 0.962, 96);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#c9a64a',
      metalness: 0.88,
      roughness: 0.35,
      transparent: true,
      opacity: 0.24,
    });
    const horizonRing = new THREE.Mesh(ringGeo, ringMat);
    horizonRing.position.y = 0.004;
    stageGroup.add(horizonRing);

    // --- BUILD RECONSTRUCTED REAL OLIZIA BOTTLE ---
    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    let needsRender = true;
    const bottle: OliziaBottleAssembly = buildOliziaBottleAssembly({
      isSoftwareGl,
      transparentBackdrop: transparentBg,
      volumeText,
      maxAnisotropy,
      onTextureReady: () => {
        needsRender = true;
      },
    });
    stageGroup.add(bottle.group);

    if (heroChoreography && !prefersReduced) {
      stageGroup.position.set(0, -0.02, 0);
      stageGroup.scale.setScalar(1.06); // Commanding full-bottle close-up with zero top/bottom clipping
      bottle.group.rotation.y = -0.35;
    } else {
      stageGroup.position.set(restXInitial, 0, 0);
      stageGroup.scale.setScalar(isDesktop() || !heroChoreography ? 1.0 : 0.88);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // --- CHOREOGRAPHY TIMING & STATE ---
    let frameId = 0;
    let disposed = false;
    let isUserDragging = false;
    let transitionActive = false;
    let explodeTarget = 0;
    let explodeCurrent = 0;
    let scrollBiasY = 0;

    const introStartMs = performance.now();
    const HOLD_CENTER_MS = 1000;
    const GLIDE_DURATION_MS = 1250;
    let introActive = heroChoreography && !prefersReduced;
    let glideEventFired = !introActive;
    let settledEventFired = !introActive;

    if (!introActive) {
      onGlideStartRef.current?.();
      onSettledRef.current?.();
    }

    const presets: Record<
      CameraPreset,
      { pos: [number, number, number]; target: [number, number, number] }
    > = {
      front: { pos: [0.0, 1.95, restCamDist], target: [0, 1.80, 0] },
      cap: { pos: [0.75, 3.65, 3.2], target: [0, 3.18, 0] },
      rear: { pos: [0.0, 1.95, -restCamDist], target: [0, 1.80, 0] },
      detail: { pos: [0.0, 1.65, 4.4], target: [0, 1.48, 0] },
    };

    const applyPreset = (p: CameraPreset) => {
      const pr = presets[p];
      const rx = computeRestX();
      _targetPos.set(pr.pos[0] + rx, pr.pos[1], pr.pos[2]);
      _targetLook.set(pr.target[0] + rx, pr.target[1], pr.target[2]);
      if (p === 'front' || p === 'rear') {
        _targetPos.set(0.0, pr.pos[1], pr.pos[2]);
        _targetLook.set(0.0, pr.target[1], pr.target[2]);
      }
      transitionActive = true;
      needsRender = true;
    };

    const applyMood = (m: LightingMood) => {
      if (m === 'studio') {
        keyLight.color.set('#fff2d6');
        keyLight.intensity = 2.6;
        rimLight.color.set('#e2b148');
        rimLight.intensity = 24;
        hemiLight.intensity = 0.42;
        if (softboxLeft) softboxLeft.intensity = 3.6;
      } else if (m === 'golden') {
        keyLight.color.set('#ffd582');
        keyLight.intensity = 3.1;
        rimLight.color.set('#ffbe47');
        rimLight.intensity = 32;
        hemiLight.intensity = 0.36;
        if (softboxLeft) softboxLeft.intensity = 4.4;
      } else {
        keyLight.color.set('#f5edd8');
        keyLight.intensity = 2.0;
        rimLight.color.set('#c9a64a');
        rimLight.intensity = 26;
        hemiLight.intensity = 0.28;
        if (softboxLeft) softboxLeft.intensity = 2.6;
      }
      needsRender = true;
    };
    applyMood(initialMood);

    sceneApiRef.current = {
      applyPreset,
      applyMood,
      setAutoRotate: (v) => {
        autoRotateRef.current = v;
      },
      setVolume: (v) => {
        bottle.setVolume(v);
        needsRender = true;
      },
      setExploded: (f) => {
        explodeTarget = f;
        needsRender = true;
      },
    };

    const onControlsStart = () => {
      isUserDragging = true;
      transitionActive = false;
      if (introActive) {
        introActive = false;
        if (!glideEventFired) {
          glideEventFired = true;
          onGlideStartRef.current?.();
        }
        if (!settledEventFired) {
          settledEventFired = true;
          onSettledRef.current?.();
        }
      }
    };
    const onControlsEnd = () => {
      isUserDragging = false;
    };
    const onControlsChange = () => {
      needsRender = true;
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);
    controls.addEventListener('change', onControlsChange);

    const onScroll = () => {
      if (!enableScrollParallax) return;
      const ratio = Math.min(1, window.scrollY / (window.innerHeight || 800));
      scrollBiasY = ratio * 0.42;
      needsRender = true;
    };
    if (enableScrollParallax) {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(200, entry.contentRect.width);
        const h = Math.max(200, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (!introActive && heroChoreography) {
          const rx = computeRestX();
          stageGroup.position.x = rx;
          rimLight.target.position.x = rx;
        }
        needsRender = true;
      }
    });
    resizeObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 100);
      }
    }

    const clock = new THREE.Clock();
    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedMs = performance.now() - introStartMs;

      // --- CINEMATIC OPENING CHOREOGRAPHY: Big full bottle center -> Glide right side ---
      if (introActive) {
        const targetRestX = computeRestX();
        const targetScale = isDesktop() ? 1.0 : 0.80;
        const targetY = isDesktop() ? 0.0 : -0.18;

        if (elapsedMs < HOLD_CENTER_MS) {
          const hp = elapsedMs / HOLD_CENTER_MS;
          stageGroup.position.set(0, -0.02, 0);
          stageGroup.scale.setScalar(1.06 - hp * 0.02);
          bottle.group.rotation.y = -0.35 + hp * 0.42;
          camera.position.set(0, 1.92, heroStartDist);
          controls.target.set(0, 1.80, 0);
          needsRender = true;
        } else {
          if (!glideEventFired) {
            glideEventFired = true;
            onGlideStartRef.current?.();
          }
          const gp = Math.min(1, (elapsedMs - HOLD_CENTER_MS) / GLIDE_DURATION_MS);
          const eased = easeInOutCubic(gp);

          stageGroup.position.x = THREE.MathUtils.lerp(0, targetRestX, eased);
          stageGroup.position.y = THREE.MathUtils.lerp(-0.02, targetY, eased);
          stageGroup.scale.setScalar(THREE.MathUtils.lerp(1.04, targetScale, eased));

          rimLight.target.position.x = stageGroup.position.x;
          softboxLeft?.lookAt(stageGroup.position.x, 1.9, 0);
          softboxRight?.lookAt(stageGroup.position.x, 1.9, 0);

          camera.position.z = THREE.MathUtils.lerp(heroStartDist, restCamDist, eased);
          camera.position.y = THREE.MathUtils.lerp(1.92, 1.95, eased);
          camera.position.x = 0;
          controls.target.set(0, 1.80, 0);

          bottle.group.rotation.y += delta * 0.34;
          needsRender = true;

          if (gp >= 1) {
            introActive = false;
            if (!settledEventFired) {
              settledEventFired = true;
              onSettledRef.current?.();
            }
          }
        }
      } else {
        // Continuous slow, graceful 360° luxury turntable rotation
        if (autoRotateRef.current && !isUserDragging && !prefersReduced) {
          bottle.group.rotation.y += delta * 0.3;
          needsRender = true;
        }
      }

      // Smooth damped exploded cap inspection
      if (Math.abs(explodeCurrent - explodeTarget) > 0.002) {
        explodeCurrent = THREE.MathUtils.damp(explodeCurrent, explodeTarget, 6, delta);
        bottle.setExploded(explodeCurrent);
        needsRender = true;
      }

      // Subtle scroll elevation parallax
      if (
        enableScrollParallax &&
        !introActive &&
        Math.abs(bottle.group.position.y - -scrollBiasY * 0.35) > 0.002
      ) {
        bottle.group.position.y = THREE.MathUtils.damp(
          bottle.group.position.y,
          -scrollBiasY * 0.35,
          5,
          delta
        );
        needsRender = true;
      }

      // Smooth camera preset glide
      if (transitionActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 5.5, delta);
        if (camera.position.distanceTo(_targetPos) < 0.015) {
          transitionActive = false;
        }
        needsRender = true;
      }

      if (controls.enableDamping) controls.update();

      if (needsRender) {
        renderer.render(scene, camera);
        needsRender = false;
        if (isSoftwareGl) {
          afterDraw(tick);
          return;
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      if (enableScrollParallax) window.removeEventListener('scroll', onScroll);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      bottle.dispose();
      shadowTex.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [enableScrollParallax, heroChoreography, initialMood, restOffsetX, transparentBg]);

  useEffect(() => {
    sceneApiRef.current?.setVolume(volumeText);
  }, [volumeText]);

  const handlePreset = (p: CameraPreset) => {
    setActivePreset(p);
    sceneApiRef.current?.applyPreset(p);
  };

  const handleMood = (m: LightingMood) => {
    setMood(m);
    sceneApiRef.current?.applyMood(m);
  };

  const toggleAutoRotate = () => {
    setAutoRotate((prev) => {
      const next = !prev;
      sceneApiRef.current?.setAutoRotate(next);
      return next;
    });
  };

  const toggleExploded = () => {
    setExploded((prev) => {
      const next = !prev;
      sceneApiRef.current?.setExploded(next ? 1 : 0);
      return next;
    });
  };

  if (webglFailed) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden ${heightClass}`}>
        <img
          src={OLIZIA_BOTTLE_PHOTO}
          alt="OLIZIA Extra Virgin Olive Oil bottle"
          className="h-full max-h-[82vh] w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className={`relative select-none ${heightClass}`}>
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {showControlsDock && (
        <div
          className={`absolute bottom-5 z-20 flex flex-col max-w-[94vw] ${
            dockAlign === 'right'
              ? 'right-5 sm:right-8 items-end'
              : 'left-1/2 -translate-x-1/2 items-center'
          }`}
        >
          <button
            type="button"
            onClick={() => setDockOpen((o) => !o)}
            className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-[11px] tracking-[0.14em] uppercase text-[#E9E1CD]/80 hover:text-[#DDBB67] bg-[#14130b]/75 border border-[#C9A64A]/25 hover:border-[#C9A64A]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {dockOpen ? (
              <>
                <ChevronDown className="w-3.5 h-3.5 text-[#C9A64A]" />
                {labels.hideControls}
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5 text-[#C9A64A]" />
                {labels.showControls}
              </>
            )}
          </button>

          {dockOpen && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 bg-[#14130b]/92 border border-[#C9A64A]/25 text-xs text-[#E9E1CD]">
              {(['front', 'cap', 'rear', 'detail'] as CameraPreset[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePreset(p)}
                  className={`px-2.5 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePreset === p
                      ? 'bg-[#C9A64A] text-[#161509] font-medium'
                      : 'text-[#E9E1CD]/80 hover:text-[#DDBB67]'
                  }`}
                >
                  {p === 'front'
                    ? labels.front
                    : p === 'cap'
                    ? labels.cap
                    : p === 'rear'
                    ? labels.rear
                    : labels.inspect}
                </button>
              ))}

              <span className="h-4 w-px bg-[#C9A64A]/25 hidden sm:inline-block" aria-hidden="true" />

              {(['studio', 'golden', 'gallery'] as LightingMood[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleMood(m)}
                  className={`px-2 py-1.5 text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mood === m
                      ? 'text-[#DDBB67] underline underline-offset-4'
                      : 'text-[#E9E1CD]/60 hover:text-[#E9E1CD]'
                  }`}
                >
                  {m === 'studio'
                    ? labels.studio
                    : m === 'golden'
                    ? labels.golden
                    : labels.gallery}
                </button>
              ))}

              <span className="h-4 w-px bg-[#C9A64A]/25 hidden sm:inline-block" aria-hidden="true" />

              <button
                type="button"
                onClick={toggleExploded}
                className={`px-2.5 py-1.5 text-[11px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  exploded
                    ? 'border-[#C9A64A] text-[#DDBB67]'
                    : 'border-[#E9E1CD]/20 text-[#E9E1CD]/80 hover:border-[#C9A64A]/60'
                }`}
              >
                {exploded ? 'Close' : 'Open Cap'}
              </button>

              <button
                type="button"
                onClick={toggleAutoRotate}
                aria-label={autoRotate ? 'Pause rotation' : 'Play rotation'}
                className="p-1.5 text-[#E9E1CD]/80 hover:text-[#DDBB67] transition-colors shrink-0 cursor-pointer"
              >
                {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  setExploded(false);
                  sceneApiRef.current?.setExploded(0);
                  setAutoRotate(true);
                  sceneApiRef.current?.setAutoRotate(true);
                  handlePreset('front');
                }}
                aria-label={labels.reset}
                className="p-1.5 text-[#E9E1CD]/80 hover:text-[#DDBB67] transition-colors shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
