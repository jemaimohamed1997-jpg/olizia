import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { buildOliziaBottleAssembly, OliziaBottleAssembly } from '../scene/oliziaBottle';
import { OLIZIA_BOTTLE_PHOTO } from '../scene/bottleTextures';

export type CinemaAmbiance = 'dark' | 'morning';

interface OliziaCinemaStageProps {
  /** Normalized scroll progress across the 5 cinema chapters: [0 .. 4] */
  progressRef: React.MutableRefObject<number>;
  /** Overall visibility fade [0 .. 1] so canvas fades gracefully past chapter 5 */
  visibilityRef: React.MutableRefObject<number>;
  /** Active volume label printed on the 3D bottle texture (morphs live!) */
  volumeText: string;
  /** Live scale multiplier matching selected bottle format (1L=1.0, 500ml=0.88, 250ml=0.76) */
  formatScale: number;
  /** Dual ambiance: Dark Atelier (obsidian) vs Mediterranean Morning (limestone cream) */
  ambiance: CinemaAmbiance;
  /** Manual rotation offset when user drags horizontally across the canvas */
  dragSpinRef: React.MutableRefObject<number>;
  /** Fires right when opening bottle begins gliding to the right side */
  onGlideStart?: () => void;
}

interface ChapterKeyframe {
  xFrac: number; // fraction of visible half-width (- = left, 0 = center, + = right)
  yOffset: number;
  scale: number;
  camZ: number;
  camY: number;
  targetY: number;
  rotY: number;
  explode: number;
}

// Precisely engineered camera frustum keyframes (bottle height = 3.67, FOV = 32°)
// Every full-bottle chapter uses camZ >= 8.35 so the ENTIRE bottle (cap to base + olives) is visible!
const KEYFRAMES: ChapterKeyframe[] = [
  // 0: Hero (settled right side, full bottle visible, proud front angle)
  { xFrac: 0.44, yOffset: 0.0, scale: 1.0, camZ: 8.65, camY: 1.95, targetY: 1.80, rotY: 0.14, explode: 0.0 },
  // 1: Heritage / The Land (glides gracefully to LEFT side, turns slightly toward right copy)
  { xFrac: -0.44, yOffset: 0.0, scale: 0.98, camZ: 8.85, camY: 1.92, targetY: 1.80, rotY: -0.52, explode: 0.0 },
  // 2: The Gold Seal (glides back right-center, refined macro zoom on embossed gold monogram & label!)
  { xFrac: 0.34, yOffset: -0.05, scale: 1.08, camZ: 5.85, camY: 1.62, targetY: 1.54, rotY: 0.08, explode: 0.0 },
  // 3: The Cap & Dark Glass (glides slightly left-center, elevated camera + slow-motion OPEN CAP!)
  { xFrac: -0.32, yOffset: -0.18, scale: 1.05, camZ: 6.4, camY: 3.15, targetY: 2.75, rotY: 0.65, explode: 0.92 },
  // 4: Collection / Choose Format (returns clean center-right, cap closes, full bottle showcase!)
  { xFrac: 0.38, yOffset: 0.0, scale: 1.0, camZ: 8.55, camY: 1.96, targetY: 1.80, rotY: 0.18, explode: 0.0 },
];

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

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function OliziaCinemaStage({
  progressRef,
  visibilityRef,
  volumeText,
  formatScale,
  ambiance,
  dragSpinRef,
  onGlideStart,
}: OliziaCinemaStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const volumeRef = useRef(volumeText);
  volumeRef.current = volumeText;
  const formatScaleRef = useRef(formatScale);
  formatScaleRef.current = formatScale;
  const ambianceRef = useRef(ambiance);
  ambianceRef.current = ambiance;
  const onGlideStartRef = useRef(onGlideStart);
  onGlideStartRef.current = onGlideStart;

  const setVolumeApiRef = useRef<((v: string) => void) | null>(null);
  const pointerNormRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 720;
      pointerNormRef.current.x = (e.clientX / w) * 2 - 1;
      pointerNormRef.current.y = -(e.clientY / h) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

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
        alpha: true,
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
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive scroll-driven 3D OLIZIA Extra Virgin Olive Oil bottle'
    );
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const FOV_DEG = 32;
    const halfFovTan = Math.tan(THREE.MathUtils.degToRad(FOV_DEG / 2));
    const camera = new THREE.PerspectiveCamera(
      FOV_DEG,
      (window.innerWidth || 1280) / (window.innerHeight || 720),
      0.1,
      60
    );
    camera.position.set(0, 1.95, 7.45);
    camera.lookAt(0, 1.80, 0);

    // --- LIGHTING RIG: Moving Liquid-Gold Spotlight + Dual Ambiance Support ---
    const keyLight = new THREE.DirectionalLight('#fff2d6', 2.65);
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

    // Moving liquid-gold specular sweeper light that glides gently with cursor & scroll
    const sweepLight = new THREE.SpotLight('#e7c36a', 26, 20, Math.PI / 4.2, 0.75, 1.25);
    sweepLight.position.set(-2.4, 3.8, 4.6);
    sweepLight.target.position.set(0, 1.75, 0);
    scene.add(sweepLight);
    scene.add(sweepLight.target);

    // Signature amber rim backlight
    const rimLight = new THREE.SpotLight('#e2b148', 24, 18, Math.PI / 3.8, 0.72, 1.2);
    rimLight.position.set(-2.2, 4.4, -3.5);
    rimLight.target.position.set(0, 2.0, 0);
    scene.add(rimLight);
    scene.add(rimLight.target);

    let softboxLeft: THREE.RectAreaLight | null = null;
    let softboxRight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      softboxLeft = new THREE.RectAreaLight('#fff6e0', 3.6, 0.9, 5.2);
      softboxLeft.position.set(-2.4, 2.2, 2.8);
      softboxLeft.lookAt(0, 1.9, 0);
      scene.add(softboxLeft);

      softboxRight = new THREE.RectAreaLight('#ddbb67', 2.0, 1.1, 4.5);
      softboxRight.position.set(4.2, 2.5, -1.0);
      softboxRight.lookAt(0, 1.9, 0);
      scene.add(softboxRight);
    }

    // --- STAGE GROUP (Bottle + soft grounding contact shadow + fine gold base ring) ---
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const sGrad = sCtx.createRadialGradient(128, 128, 14, 128, 128, 124);
    sGrad.addColorStop(0, 'rgba(0,0,0,0.72)');
    sGrad.addColorStop(0.42, 'rgba(0,0,0,0.28)');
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

    const ringGeo = new THREE.RingGeometry(0.95, 0.962, 96);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#c9a64a',
      metalness: 0.88,
      roughness: 0.35,
      transparent: true,
      opacity: 0.25,
    });
    const horizonRing = new THREE.Mesh(ringGeo, ringMat);
    horizonRing.position.y = 0.004;
    stageGroup.add(horizonRing);

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const bottle: OliziaBottleAssembly = buildOliziaBottleAssembly({
      isSoftwareGl,
      transparentBackdrop: true,
      volumeText: volumeRef.current,
      maxAnisotropy,
    });
    stageGroup.add(bottle.group);

    setVolumeApiRef.current = (v: string) => bottle.setVolume(v);

    if (!isSoftwareGl) renderer.compile(scene, camera);

    // --- SMOOTH CHOREOGRAPHY & DAMPED STATE ---
    const introStartMs = performance.now();
    const HOLD_CENTER_MS = 950;
    const GLIDE_DURATION_MS = 1200;
    let introActive = !prefersReduced;
    let glideFired = prefersReduced;
    if (prefersReduced) onGlideStartRef.current?.();

    let curX = 0;
    let curY = 0;
    let curScale = introActive ? 1.06 : 1.0;
    let curCamZ = introActive ? 7.45 : 8.65;
    let curCamY = 1.95;
    let curTargetY = 1.80;
    let curExplode = 0;
    let curAutoSpin = -0.35;
    let curSweepX = -2.0;
    let curSweepY = 3.6;

    // Color targets for smooth Dark Atelier <-> Mediterranean Morning transition
    let curKeyIntensity = 2.65;
    let curHemiIntensity = 0.42;
    let curShadowOpacity = 0.85;
    const _keyDark = new THREE.Color('#fff2d6');
    const _keyMorning = new THREE.Color('#fffaf0');
    const _skyDark = new THREE.Color('#c4ced6');
    const _skyMorning = new THREE.Color('#fff8e6');
    const _groundDark = new THREE.Color('#28230e');
    const _groundMorning = new THREE.Color('#c7bea8');

    const onResize = () => {
      const w = Math.max(200, window.innerWidth);
      const h = Math.max(200, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let disposed = false;
    let frameId = 0;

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
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 720;
      const isDesktop = w >= 1024;
      const rawAspect = w / Math.max(1, h);
      const aspect = Math.max(0.55, Math.min(2.3, rawAspect));

      // Sync overall visibility fade cleanly from scroll position past Chapter 5
      const vis = visibilityRef.current;
      container.style.opacity = String(vis);
      if (vis < 0.015) {
        if (isSoftwareGl) frameId = window.setTimeout(tick, 120);
        else frameId = requestAnimationFrame(tick);
        return;
      }

      // Compute interpolated scroll target keyframe across [0..4]
      const rawP = Math.max(0, Math.min(KEYFRAMES.length - 1, progressRef.current));
      const idx0 = Math.floor(rawP);
      const idx1 = Math.min(KEYFRAMES.length - 1, idx0 + 1);
      const localT = easeInOutCubic(rawP - idx0);
      const k0 = KEYFRAMES[idx0];
      const k1 = KEYFRAMES[idx1];

      // Dedicated mobile portrait framing keeps entire bottle clear in upper half above copy cards
      const baseCamZ = lerp(k0.camZ, k1.camZ, localT);
      let targetCamZ = isDesktop ? baseCamZ : Math.max(9.8, baseCamZ * 1.18);
      let targetCamY = isDesktop ? lerp(k0.camY, k1.camY, localT) : 1.85;
      let targetY = isDesktop ? lerp(k0.targetY, k1.targetY, localT) : 1.15;
      const targetVisibleHalfW = targetCamZ * halfFovTan * aspect;
      let targetX = isDesktop ? lerp(k0.xFrac, k1.xFrac, localT) * targetVisibleHalfW : 0;
      let targetYOff = isDesktop ? lerp(k0.yOffset, k1.yOffset, localT) : 0.62;
      const mobileScale = rawAspect < 0.65 ? 0.68 : 0.74;
      let targetScale =
        lerp(k0.scale, k1.scale, localT) *
        formatScaleRef.current *
        (isDesktop ? 1.0 : mobileScale);
      const targetRotScroll = lerp(k0.rotY, k1.rotY, localT);
      let targetExplode = lerp(k0.explode, k1.explode, localT);

      // Opening hero entrance choreography overrides until glide completes OR user scrolls
      if (introActive && rawP < 0.05) {
        if (elapsedMs < HOLD_CENTER_MS) {
          const hp = elapsedMs / HOLD_CENTER_MS;
          targetX = 0;
          targetYOff = isDesktop ? -0.02 : 0.12;
          targetScale = isDesktop ? 1.05 - hp * 0.02 : 0.86 - hp * 0.02;
          targetCamZ = isDesktop ? 7.45 : 9.2;
          targetCamY = isDesktop ? 1.92 : 1.85;
          targetY = isDesktop ? 1.80 : 1.60;
          targetExplode = 0;
        } else {
          if (!glideFired) {
            glideFired = true;
            onGlideStartRef.current?.();
          }
          const gp = Math.min(1, (elapsedMs - HOLD_CENTER_MS) / GLIDE_DURATION_MS);
          const ge = easeInOutCubic(gp);
          const restX = isDesktop ? KEYFRAMES[0].xFrac * (8.65 * halfFovTan * aspect) : 0;
          targetX = lerp(0, restX, ge);
          targetYOff = lerp(isDesktop ? -0.02 : 0.12, isDesktop ? 0 : 0.62, ge);
          targetScale = lerp(
            isDesktop ? 1.03 : 0.84,
            formatScaleRef.current * (isDesktop ? 1.0 : mobileScale),
            ge
          );
          targetCamZ = lerp(isDesktop ? 7.45 : 9.2, isDesktop ? 8.65 : 10.2, ge);
          targetCamY = lerp(isDesktop ? 1.92 : 1.85, isDesktop ? 1.95 : 1.85, ge);
          targetY = lerp(isDesktop ? 1.80 : 1.60, isDesktop ? 1.80 : 1.15, ge);
          if (gp >= 1) introActive = false;
        }
      } else if (rawP >= 0.05 && introActive) {
        introActive = false;
        if (!glideFired) {
          glideFired = true;
          onGlideStartRef.current?.();
        }
      }

      // Silky exponential damping (Apple / luxury cinema weight)
      const dampLambda = 5.2;
      curX = THREE.MathUtils.damp(curX, targetX, dampLambda, delta);
      curY = THREE.MathUtils.damp(curY, targetYOff, dampLambda, delta);
      curScale = THREE.MathUtils.damp(curScale, targetScale, dampLambda, delta);
      curCamZ = THREE.MathUtils.damp(curCamZ, targetCamZ, dampLambda, delta);
      curCamY = THREE.MathUtils.damp(curCamY, targetCamY, dampLambda, delta);
      curTargetY = THREE.MathUtils.damp(curTargetY, targetY, dampLambda, delta);
      curExplode = THREE.MathUtils.damp(curExplode, targetExplode, 4.6, delta);

      // Slow dignified ambient rotation + subtle chapter turn + manual drag spin
      if (!prefersReduced) {
        // Gentle luxury turntable speed (slower on close-up seal chapter so monogram stays readable!)
        const spinSpeed = rawP > 1.6 && rawP < 2.5 ? 0.14 : 0.24;
        curAutoSpin += delta * spinSpeed;
      }

      stageGroup.position.set(curX, curY, 0);
      stageGroup.scale.setScalar(curScale);
      bottle.group.rotation.y = targetRotScroll + curAutoSpin * 0.65 + dragSpinRef.current;
      bottle.setExploded(curExplode);

      camera.position.set(pointerNormRef.current.x * 0.14, curCamY + pointerNormRef.current.y * 0.08, curCamZ);
      camera.lookAt(0, curTargetY, 0);

      // Moving Liquid-Gold Spotlight glides smoothly with cursor & scroll chapter
      const desiredSweepX = curX + pointerNormRef.current.x * 3.4 + Math.sin(rawP * 2.1) * 1.6;
      const desiredSweepY = 3.2 + pointerNormRef.current.y * 1.1;
      curSweepX = THREE.MathUtils.damp(curSweepX, desiredSweepX, 3.8, delta);
      curSweepY = THREE.MathUtils.damp(curSweepY, desiredSweepY, 3.8, delta);
      sweepLight.position.set(curSweepX, curSweepY, 4.8);
      sweepLight.target.position.set(curX, 1.72, 0);
      rimLight.target.position.set(curX, 2.0, 0);
      softboxLeft?.lookAt(curX, 1.9, 0);
      softboxRight?.lookAt(curX, 1.9, 0);

      // Smooth Dual Ambiance lighting crossfade (Dark Atelier <-> Mediterranean Morning)
      const isMorning = ambianceRef.current === 'morning';
      curKeyIntensity = THREE.MathUtils.damp(curKeyIntensity, isMorning ? 3.25 : 2.65, 4, delta);
      curHemiIntensity = THREE.MathUtils.damp(curHemiIntensity, isMorning ? 1.2 : 0.42, 4, delta);
      curShadowOpacity = THREE.MathUtils.damp(curShadowOpacity, isMorning ? 0.34 : 0.85, 4, delta);

      keyLight.intensity = curKeyIntensity;
      keyLight.color.lerp(isMorning ? _keyMorning : _keyDark, 1 - Math.exp(-4 * delta));
      hemiLight.intensity = curHemiIntensity;
      hemiLight.color.lerp(isMorning ? _skyMorning : _skyDark, 1 - Math.exp(-4 * delta));
      hemiLight.groundColor.lerp(isMorning ? _groundMorning : _groundDark, 1 - Math.exp(-4 * delta));
      contactMat.opacity = curShadowOpacity;
      renderer.toneMappingExposure = isMorning ? 1.08 : 1.05;

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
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
  }, []);

  useEffect(() => {
    setVolumeApiRef.current?.(volumeText);
  }, [volumeText]);

  if (webglFailed) {
    return (
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-10">
        <img
          src={OLIZIA_BOTTLE_PHOTO}
          alt="OLIZIA Extra Virgin Olive Oil bottle"
          className="h-[74vh] w-auto object-contain opacity-90"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-10 pointer-events-none transition-opacity duration-300"
      aria-hidden="true"
    />
  );
}
