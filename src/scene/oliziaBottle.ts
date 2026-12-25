import * as THREE from 'three';
import {
  BottleLabelTextureSet,
  createCapKnurlBumpMap,
  createOliziaLabelTextures,
} from './bottleTextures';

export interface OliziaBottleAssembly {
  group: THREE.Group;
  capGroup: THREE.Group;
  setVolume: (volumeText: string) => void;
  setExploded: (factor: number) => void;
  dispose: () => void;
}

interface BuildBottleOptions {
  isSoftwareGl: boolean;
  transparentBackdrop?: boolean;
  volumeText: string;
  maxAnisotropy: number;
  onTextureReady?: () => void;
}

/**
 * Reconstructs the real OLIZIA tall cylindrical dark-olive glass bottle
 * directly matching the proportions, amber-olive oil glow, matte black linen
 * label with embossed gold droplet monogram, dark olive-green metallic neck
 * capsule, knurled screw cap, embossed base heel dots, and botanical olive sprig.
 */
export function buildOliziaBottleAssembly(
  options: BuildBottleOptions
): OliziaBottleAssembly {
  const { isSoftwareGl, transparentBackdrop = false, maxAnisotropy, onTextureReady } = options;

  const root = new THREE.Group();
  root.name = 'OLIZIA_Bottle_Root';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // --- 1. OUTER DARK OLIVE-AMBER GLASS BODY (LatheGeometry, exact photo proportions) ---
  // Total height = 3.67 units, body radius = 0.50 units (matches H:D ratio ~3.67:1 from real photo)
  const glassPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.065), // Center concave punt rise
    new THREE.Vector2(0.24, 0.048),
    new THREE.Vector2(0.39, 0.0), // Resting base ring flush at y=0
    new THREE.Vector2(0.455, 0.015),
    new THREE.Vector2(0.49, 0.055), // Rounded heavy heel
    new THREE.Vector2(0.50, 0.13),
    new THREE.Vector2(0.50, 2.38), // Tall crisp cylindrical body
    new THREE.Vector2(0.498, 2.48),
    new THREE.Vector2(0.48, 2.58), // Sharply rounded shoulder curve
    new THREE.Vector2(0.435, 2.665),
    new THREE.Vector2(0.36, 2.745),
    new THREE.Vector2(0.265, 2.815),
    new THREE.Vector2(0.196, 2.865),
    new THREE.Vector2(0.175, 2.93), // Smooth exposed neck glass ring visible under foil
    new THREE.Vector2(0.175, 3.04),
    new THREE.Vector2(0.172, 3.36),
    new THREE.Vector2(0.165, 3.44),
  ];

  const glassGeo = trackGeo(new THREE.LatheGeometry(glassPoints, 64));
  glassGeo.computeVertexNormals();

  const useTransmission = !isSoftwareGl && !transparentBackdrop;
  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#141607'),
      roughness: 0.042,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      ior: 1.52,
      transmission: useTransmission ? 0.68 : 0,
      thickness: 1.35,
      attenuationColor: new THREE.Color('#5a490f'),
      attenuationDistance: 1.15,
      transparent: true,
      opacity: useTransmission ? 0.98 : 0.78,
      depthWrite: false,
      envMapIntensity: 1.85,
    })
  );

  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.name = 'Glass_Body';
  glassMesh.castShadow = true;
  glassMesh.receiveShadow = true;
  glassMesh.renderOrder = 2;
  root.add(glassMesh);

  // --- 2. INNER GOLDEN-AMBER OLIVE OIL LIQUID VOLUME (gives signature backlit warm glow) ---
  const oilPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.14),
    new THREE.Vector2(0.415, 0.14),
    new THREE.Vector2(0.452, 0.19),
    new THREE.Vector2(0.456, 2.38),
    new THREE.Vector2(0.44, 2.52),
    new THREE.Vector2(0.385, 2.63),
    new THREE.Vector2(0.29, 2.74),
    new THREE.Vector2(0.175, 2.86),
    new THREE.Vector2(0.152, 2.98), // Meniscus height sitting right at neck base
    new THREE.Vector2(0.132, 2.97),
    new THREE.Vector2(0.0, 2.965),
  ];

  const oilGeo = trackGeo(new THREE.LatheGeometry(oilPoints, 48));
  oilGeo.computeVertexNormals();

  const oilMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5e4506'),
      emissive: new THREE.Color('#2c1d02'),
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.95,
      envMapIntensity: 0.95,
    })
  );

  const oilMesh = new THREE.Mesh(oilGeo, oilMat);
  oilMesh.name = 'Olive_Oil_Volume';
  oilMesh.renderOrder = 1;
  root.add(oilMesh);

  // Thick solid glass heel disk to anchor rich dark-amber base reflection
  const baseDiscGeo = trackGeo(new THREE.CylinderGeometry(0.465, 0.43, 0.11, 48));
  const baseDiscMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0b03'),
      roughness: 0.06,
      metalness: 0.10,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.92,
    })
  );
  const baseDisc = new THREE.Mesh(baseDiscGeo, baseDiscMat);
  baseDisc.position.y = 0.075;
  baseDisc.renderOrder = 1;
  root.add(baseDisc);

  // --- 3. EMBOSSED GLASS HEEL KNURLING DOTS (visible right at base edge of real photo) ---
  const dotGeo = trackGeo(new THREE.SphereGeometry(0.014, 8, 8));
  const dotMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#25220a'),
      roughness: 0.14,
      metalness: 0.18,
      clearcoat: 1.0,
    })
  );
  const dotCount = 52;
  const dotsMesh = new THREE.InstancedMesh(dotGeo, dotMat, dotCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < dotCount; i++) {
    const a = (i / dotCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.493, 0.095, Math.sin(a) * 0.493);
    dummy.scale.set(0.85, 1.35, 0.85);
    dummy.rotation.y = -a;
    dummy.updateMatrix();
    dotsMesh.setMatrixAt(i, dummy.matrix);
  }
  dotsMesh.instanceMatrix.needsUpdate = true;
  dotsMesh.computeBoundingSphere();
  root.add(dotsMesh);

  // --- 4. WRAP-AROUND MATTE BLACK COTTON LABEL WITH REAL EXTRACTED GOLD MONOGRAM ---
  const labelHeight = 1.97; // Exact proportion measured from 864x1152 photo
  const labelCenterY = 1.355; // Bottom 0.37 -> Top 2.34
  const labelGeo = trackGeo(
    new THREE.CylinderGeometry(0.503, 0.503, labelHeight, 72, 1, true)
  );
  // Rotate so UV u=0.5 (front gold monogram) faces directly toward +Z camera
  labelGeo.rotateY(Math.PI);

  let labelTexSet: BottleLabelTextureSet = createOliziaLabelTextures({
    volumeText: options.volumeText,
    maxAnisotropy,
    onLoaded: onTextureReady,
  });

  const labelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: labelTexSet.colorMap,
      bumpMap: labelTexSet.bumpMap,
      bumpScale: 0.022,
      metalnessMap: labelTexSet.metalnessMap,
      metalness: 1.0, // Driven per-pixel by metalnessMap (gold ~0.96, matte black paper ~0.008)
      roughnessMap: labelTexSet.roughnessMap,
      roughness: 1.0, // Driven per-pixel by roughnessMap (gold ~0.20, velvety paper ~0.97)
      envMapIntensity: 1.05,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );

  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.name = 'OLIZIA_Label';
  labelMesh.position.y = labelCenterY;
  labelMesh.castShadow = true;
  labelMesh.receiveShadow = true;
  labelMesh.renderOrder = 3;
  root.add(labelMesh);

  // --- 5. CAP & METALLIC OLIVE-GREEN SHRINK CAPSULE ASSEMBLY ---
  const capGroup = new THREE.Group();
  capGroup.name = 'OLIZIA_Cap_Group';

  const capBump = createCapKnurlBumpMap();
  textures.push(capBump);

  // Lower flared olive-green metallic shrink sleeve leaving exposed amber glass collar
  const sleevePoints: THREE.Vector2[] = [
    new THREE.Vector2(0.206, 3.01),
    new THREE.Vector2(0.202, 3.04),
    new THREE.Vector2(0.186, 3.17),
    new THREE.Vector2(0.184, 3.31),
    new THREE.Vector2(0.194, 3.335),
    new THREE.Vector2(0.19, 3.36),
  ];
  const sleeveGeo = trackGeo(new THREE.LatheGeometry(sleevePoints, 64));
  sleeveGeo.computeVertexNormals();

  const sleeveMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1b2112'),
      roughness: 0.30,
      metalness: 0.78,
      anisotropy: 0.45,
      clearcoat: 0.4,
      clearcoatRoughness: 0.25,
      envMapIntensity: 1.35,
    })
  );

  const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat);
  sleeveMesh.name = 'Olive_Foil_Sleeve';
  sleeveMesh.castShadow = true;
  capGroup.add(sleeveMesh);

  // Upper rolled & knurled olive-green screw cap
  const capPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.191, 3.355),
    new THREE.Vector2(0.199, 3.375),
    new THREE.Vector2(0.195, 3.41),
    new THREE.Vector2(0.201, 3.445),
    new THREE.Vector2(0.194, 3.49),
    new THREE.Vector2(0.200, 3.53),
    new THREE.Vector2(0.196, 3.57),
    new THREE.Vector2(0.198, 3.635),
    new THREE.Vector2(0.188, 3.662),
    new THREE.Vector2(0.165, 3.672),
    new THREE.Vector2(0.0, 3.674),
  ];
  const capGeo = trackGeo(new THREE.LatheGeometry(capPoints, 64));
  capGeo.computeVertexNormals();

  const capMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1f2615'),
      roughness: 0.27,
      metalness: 0.82,
      anisotropy: 0.55,
      bumpMap: capBump,
      bumpScale: 0.014,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.48,
    })
  );

  const capMesh = new THREE.Mesh(capGeo, capMat);
  capMesh.name = 'Olive_Screw_Cap';
  capMesh.castShadow = true;
  capGroup.add(capMesh);

  // Delicate subtle brushed gold neck lip ring accent
  const seamRingGeo = trackGeo(new THREE.TorusGeometry(0.195, 0.0045, 12, 64));
  seamRingGeo.rotateX(Math.PI / 2);
  const seamRingMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c9a64a'),
      metalness: 0.92,
      roughness: 0.26,
    })
  );
  const seamRing = new THREE.Mesh(seamRingGeo, seamRingMat);
  seamRing.position.y = 3.356;
  capGroup.add(seamRing);

  root.add(capGroup);

  // --- 6. BOTANICAL ACCENT: TWO FRESH MEDITERRANEAN OLIVES & LEAF SPRIG (echoes photo!) ---
  const olivesGroup = new THREE.Group();
  olivesGroup.name = 'Botanical_Olives';

  const oliveMatA = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#9ea022'),
      roughness: 0.26,
      metalness: 0.02,
      clearcoat: 0.55,
      clearcoatRoughness: 0.28,
    })
  );
  const oliveMatB = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8e8f1c'),
      roughness: 0.30,
      metalness: 0.02,
      clearcoat: 0.48,
      clearcoatRoughness: 0.32,
    })
  );

  const buildOlive = (mat: THREE.Material, radius: number) => {
    const g = trackGeo(new THREE.SphereGeometry(radius, 28, 20));
    g.scale(1.0, 1.28, 0.98);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  const olive1 = buildOlive(oliveMatA, 0.115);
  olive1.position.set(0.39, 0.11, 0.51);
  olive1.rotation.set(0.18, 0.4, 1.15);
  olivesGroup.add(olive1);

  const olive2 = buildOlive(oliveMatB, 0.105);
  olive2.position.set(0.60, 0.102, 0.43);
  olive2.rotation.set(-0.22, 0.85, 1.28);
  olivesGroup.add(olive2);

  // Curved olive twig
  const twigCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.41, 0.14, 0.49),
    new THREE.Vector3(0.51, 0.24, 0.40),
    new THREE.Vector3(0.62, 0.34, 0.29),
    new THREE.Vector3(0.71, 0.44, 0.20),
  ]);
  const twigGeo = trackGeo(new THREE.TubeGeometry(twigCurve, 18, 0.011, 8, false));
  const twigMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3b3a20'),
      roughness: 0.86,
      metalness: 0.0,
    })
  );
  const twig = new THREE.Mesh(twigGeo, twigMat);
  twig.castShadow = true;
  olivesGroup.add(twig);

  // Lance-shaped Mediterranean olive leaves
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.055, 0.12, 0, 0.28);
  leafShape.quadraticCurveTo(-0.055, 0.12, 0, 0);
  const leafGeo = trackGeo(
    new THREE.ExtrudeGeometry(leafShape, {
      depth: 0.008,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 2,
    })
  );
  const leafMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3e4d2a'),
      roughness: 0.56,
      metalness: 0.04,
      side: THREE.DoubleSide,
    })
  );

  const leafPlacements = [
    { pos: [0.51, 0.24, 0.40], rot: [0.45, 0.7, -0.8], scale: 1.05 },
    { pos: [0.56, 0.28, 0.35], rot: [-0.3, 1.3, 0.65], scale: 0.92 },
    { pos: [0.62, 0.34, 0.29], rot: [0.25, -0.5, -0.5], scale: 1.08 },
    { pos: [0.66, 0.39, 0.24], rot: [-0.4, 0.2, 0.35], scale: 0.82 },
  ];

  for (const lp of leafPlacements) {
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(lp.pos[0], lp.pos[1], lp.pos[2]);
    leaf.rotation.set(lp.rot[0], lp.rot[1], lp.rot[2]);
    leaf.scale.setScalar(lp.scale);
    leaf.castShadow = true;
    olivesGroup.add(leaf);
  }

  root.add(olivesGroup);

  const setVolume = (volumeText: string) => {
    const prev = labelTexSet;
    labelTexSet = createOliziaLabelTextures({
      volumeText,
      maxAnisotropy,
      onLoaded: onTextureReady,
    });
    labelMat.map = labelTexSet.colorMap;
    labelMat.bumpMap = labelTexSet.bumpMap;
    labelMat.metalnessMap = labelTexSet.metalnessMap;
    labelMat.roughnessMap = labelTexSet.roughnessMap;
    labelMat.needsUpdate = true;
    prev.dispose();
  };

  const setExploded = (factor: number) => {
    const f = THREE.MathUtils.clamp(factor, 0, 1);
    capGroup.position.y = f * 0.58;
    oilMesh.scale.set(1 - f * 0.02, 1, 1 - f * 0.02);
    labelMesh.position.z = 0;
    labelMesh.scale.set(1 + f * 0.06, 1, 1 + f * 0.06);
    olivesGroup.position.x = f * 0.25;
  };

  const dispose = () => {
    labelTexSet.dispose();
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return { group: root, capGroup, setVolume, setExploded, dispose };
}
