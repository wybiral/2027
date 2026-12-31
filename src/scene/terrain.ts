import * as THREE from 'three';
import { clamp, createRng, fbm2D, lerp, ridged2D, smoothstep } from '../utils/noise';

export const WATER_LEVEL = 0.0;
export const WORLD_SIZE = 460;
export const WALKABLE_RADIUS = 152;

// Wooden pier dimensions extending from the southern shore north into the lake
export const PIER_CONFIG = {
  xCenter: 0,
  halfWidth: 2.9,
  zStart: 47, // on-shore ramp start
  zEnd: 17, // north end out over the lake
  deckY: 1.75,
};

export interface VantagePoint {
  id: string;
  name: string;
  x: number;
  z: number;
  lookTarget: [number, number, number];
}

export const VANTAGE_POINTS: VantagePoint[] = [
  {
    id: 'pier',
    name: 'Lakeside Pier',
    x: 0,
    z: 24,
    lookTarget: [0, 34, -38],
  },
  {
    id: 'shore',
    name: 'West Cove',
    x: -56,
    z: 34,
    lookTarget: [2, 34, -36],
  },
  {
    id: 'ridge',
    name: 'Pine Ridge',
    x: 68,
    z: 48,
    lookTarget: [-2, 36, -34],
  },
  {
    id: 'summit',
    name: 'Summit Bluff',
    x: -74,
    z: 84,
    lookTarget: [0, 34, -32],
  },
  {
    id: 'north',
    name: 'North Shore',
    x: 16,
    z: -94,
    lookTarget: [0, 34, -22],
  },
  {
    id: 'east',
    name: 'East Meadow',
    x: 82,
    z: -16,
    lookTarget: [-4, 34, -36],
  },
];

/**
 * Deterministic heightfield for the alpine lake valley.
 * Shapes:
 *  - Central reflective lake basin around (0, -24)
 *  - Smooth walkable shoreline, southern pier approach, rolling eastern/western overlooks
 *  - Dramatic snow-capped alpine peaks ringing the outer horizon (especially to the North)
 */
export function getTerrainHeight(x: number, z: number): number {
  // Lake center & organic shoreline distortion
  const lx = x / 72;
  const lz = (z + 24) / 56;
  const angle = Math.atan2(lz, lx);
  const shoreWarp =
    0.11 * fbm2D(Math.cos(angle) * 1.4, Math.sin(angle) * 1.4, 3, 2.0, 0.5, 412) +
    0.06 * fbm2D(x * 0.015, z * 0.015, 2, 2.0, 0.5, 811);
  const lakeDist = Math.hypot(lx, lz) + shoreWarp;

  // Depression inside the lake
  const lakeDepth = -6.8 * (1 - smoothstep(0.62, 1.03, lakeDist));

  // Walkable rolling hills rising away from the shore
  const shoreRise = smoothstep(0.96, 1.55, lakeDist);
  const broadHills =
    (fbm2D(x * 0.0085, z * 0.0085, 4, 2.05, 0.5, 2027) * 0.5 + 0.5) * 20.0 +
    fbm2D(x * 0.022, z * 0.022, 3, 2.0, 0.45, 3133) * 3.2;

  // Dramatic distant alpine ridges & peaks
  const outerDist = Math.hypot(x / 155, (z + 15) / 150);
  const northWeight = smoothstep(20, -140, z) * 0.65 + 0.35;
  const mountainMask = smoothstep(0.88, 1.42, outerDist);
  const peaks =
    mountainMask *
    (36 + 58 * northWeight) *
    ridged2D(x * 0.0075, z * 0.0075, 4, 2.15, 0.52, 7777);

  // Subtle scenic overlooks on east ridge & southwest bluff
  const eastRidgeBoost =
    11.5 * Math.exp(-((x - 70) * (x - 70) + (z - 48) * (z - 48)) / 1400);
  const swBluffBoost =
    18.0 * Math.exp(-((x + 76) * (x + 76) + (z - 86) * (z - 86)) / 1900);

  // Keep a smooth gentle cove around the southern pier entrance (x ≈ 0, z ≈ 34..58)
  const pierApproachMask = Math.exp(-((x * x) / 380 + ((z - 47) * (z - 47)) / 240));

  // Keep a gentle clearing at the North Shore vantage point (x ≈ 16, z ≈ -94)
  const northCoveMask = Math.exp(-(((x - 16) * (x - 16)) / 360 + ((z + 94) * (z + 94)) / 220));

  let h = lakeDepth + shoreRise * (2.6 + broadHills) + eastRidgeBoost + swBluffBoost + peaks;

  // Smooth the pier landing gently to ~1.65 so walking onto the pier feels seamless
  h = lerp(h, 1.55, pierApproachMask * 0.78);
  h = lerp(h, 2.4, northCoveMask * 0.55);

  return h;
}

export interface WalkSample {
  height: number;
  onPier: boolean;
  inWater: boolean;
  outOfBounds: boolean;
}

/**
 * Evaluates exact walkable surface height (terrain or wooden pier) and boundary flags.
 */
export function getWalkableSurface(x: number, z: number): WalkSample {
  const onPier =
    Math.abs(x - PIER_CONFIG.xCenter) <= PIER_CONFIG.halfWidth - 0.35 &&
    z >= PIER_CONFIG.zEnd + 0.35 &&
    z <= PIER_CONFIG.zStart + 2.5;

  const terrainY = getTerrainHeight(x, z);
  const distFromCenter = Math.hypot(x, z + 10);
  const outOfBounds = distFromCenter > WALKABLE_RADIUS;

  if (onPier) {
    // Smooth ramp transition on the shore end of the pier
    const rampT = smoothstep(PIER_CONFIG.zStart + 2.5, PIER_CONFIG.zStart - 2.0, z);
    const pierHeight = Math.max(terrainY, lerp(terrainY, PIER_CONFIG.deckY, rampT));
    return {
      height: pierHeight,
      onPier: true,
      inWater: false,
      outOfBounds: false,
    };
  }

  return {
    height: terrainY,
    onPier: false,
    inWater: terrainY < WATER_LEVEL + 0.28,
    outOfBounds,
  };
}

function getTerrainSlope(x: number, z: number): number {
  const eps = 1.5;
  const hx = (getTerrainHeight(x + eps, z) - getTerrainHeight(x - eps, z)) / (2 * eps);
  const hz = (getTerrainHeight(x, z + eps) - getTerrainHeight(x, z - eps)) / (2 * eps);
  return Math.hypot(hx, hz);
}

export interface TerrainBuildResult {
  group: THREE.Group;
  lanternLights: THREE.PointLight[];
  update: (elapsed: number) => void;
}

export function createTerrain(): TerrainBuildResult {
  const group = new THREE.Group();
  group.name = 'WalkableTerrain';

  // 1. Displaced mountain valley mesh with altitude + slope vertex colors
  const segments = 240;
  const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, segments, segments);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);

  const cLakeBed = new THREE.Color('#09111c');
  const cShore = new THREE.Color('#272b34');
  const cMeadow = new THREE.Color('#182822');
  const cPineSlope = new THREE.Color('#14201f');
  const cRock = new THREE.Color('#2c3240');
  const cSnow = new THREE.Color('#8c9cb8');
  const tempColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getTerrainHeight(x, z);
    pos.setY(i, y);

    const slope = getTerrainSlope(x, z);
    const detail = fbm2D(x * 0.05, z * 0.05, 2, 2.0, 0.5, 505) * 0.5 + 0.5;

    if (y < 0.0) {
      tempColor.copy(cLakeBed);
    } else if (y < 2.2) {
      tempColor.copy(cShore).lerp(cMeadow, smoothstep(0.3, 2.2, y));
    } else if (y < 22.0) {
      tempColor.copy(cMeadow).lerp(cPineSlope, smoothstep(4.0, 18.0, y));
      if (slope > 0.42) {
        tempColor.lerp(cRock, smoothstep(0.42, 0.85, slope));
      }
    } else {
      tempColor.copy(cRock);
      const snowLine = 26.0 + detail * 8.0 + slope * 14.0;
      if (y > snowLine) {
        tempColor.lerp(cSnow, smoothstep(snowLine, snowLine + 14.0, y));
      }
    }

    // Subtle ground tone variation
    tempColor.multiplyScalar(0.86 + detail * 0.28);

    colors[i * 3] = tempColor.r;
    colors[i * 3 + 1] = tempColor.g;
    colors[i * 3 + 2] = tempColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.04,
    flatShading: false,
  });

  const terrainMesh = new THREE.Mesh(geo, terrainMat);
  terrainMesh.receiveShadow = false;
  group.add(terrainMesh);

  // 2. Wooden Lakeside Viewing Pier
  const pierGroup = buildViewingPier();
  group.add(pierGroup);

  // 3. Instanced Low-Poly Pine Forest along foothills (clear of paths & vantages)
  const forestGroup = buildPineForest();
  group.add(forestGroup);

  // 4. Lantern Posts along walkable paths, pier & scenic overlooks
  const { lanternGroup, lanternLights, lanternGlobes } = buildLanterns();
  group.add(lanternGroup);

  // 5. Distant Warm Village Lights along the far eastern/western shore for depth
  const villageLights = buildDistantVillageLights();
  group.add(villageLights);

  const update = (elapsed: number) => {
    // Gentle warm lantern flicker
    for (let i = 0; i < lanternLights.length; i++) {
      const base = i < 2 ? 12.0 : 8.5;
      lanternLights[i].intensity = base + Math.sin(elapsed * 3.1 + i * 2.17) * 0.9;
    }
    const pulse = 1.65 + Math.sin(elapsed * 2.4) * 0.12;
    (lanternGlobes.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
  };

  return { group, lanternLights, update };
}

function buildViewingPier(): THREE.Group {
  const pier = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: '#3b2b20',
    roughness: 0.88,
    metalness: 0.05,
  });
  const darkWoodMat = new THREE.MeshStandardMaterial({
    color: '#241a13',
    roughness: 0.92,
    metalness: 0.04,
  });

  const length = PIER_CONFIG.zStart - PIER_CONFIG.zEnd;
  const width = PIER_CONFIG.halfWidth * 2;
  const centerZ = (PIER_CONFIG.zStart + PIER_CONFIG.zEnd) * 0.5;

  // Main deck planks
  const deckGeo = new THREE.BoxGeometry(width, 0.24, length);
  const deck = new THREE.Mesh(deckGeo, woodMat);
  deck.position.set(PIER_CONFIG.xCenter, PIER_CONFIG.deckY - 0.12, centerZ);
  pier.add(deck);

  // Subtle entrance ramp on shore side
  const rampGeo = new THREE.BoxGeometry(width, 0.22, 4.2);
  const ramp = new THREE.Mesh(rampGeo, woodMat);
  ramp.position.set(PIER_CONFIG.xCenter, PIER_CONFIG.deckY - 0.44, PIER_CONFIG.zStart + 1.8);
  ramp.rotation.x = 0.16;
  pier.add(ramp);

  // Support pilings & railing posts
  const pilingGeo = new THREE.CylinderGeometry(0.18, 0.22, 7.5, 7);
  const postGeo = new THREE.CylinderGeometry(0.09, 0.1, 1.05, 6);

  for (let z = PIER_CONFIG.zEnd + 0.6; z <= PIER_CONFIG.zStart; z += 4.8) {
    for (const side of [-1, 1]) {
      const px = PIER_CONFIG.xCenter + side * (PIER_CONFIG.halfWidth - 0.25);

      const piling = new THREE.Mesh(pilingGeo, darkWoodMat);
      piling.position.set(px, PIER_CONFIG.deckY - 3.6, z);
      pier.add(piling);

      const post = new THREE.Mesh(postGeo, darkWoodMat);
      post.position.set(px, PIER_CONFIG.deckY + 0.52, z);
      pier.add(post);
    }
  }

  // Side handrails
  const railGeo = new THREE.BoxGeometry(0.12, 0.1, length - 0.8);
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(railGeo, woodMat);
    rail.position.set(
      PIER_CONFIG.xCenter + side * (PIER_CONFIG.halfWidth - 0.25),
      PIER_CONFIG.deckY + 1.0,
      centerZ
    );
    pier.add(rail);
  }

  // End bench facing the fireworks
  const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 0.55), woodMat);
  benchSeat.position.set(PIER_CONFIG.xCenter, PIER_CONFIG.deckY + 0.5, PIER_CONFIG.zEnd + 2.2);
  pier.add(benchSeat);

  return pier;
}

function buildPineForest(): THREE.Group {
  const forest = new THREE.Group();
  const rng = createRng(20270101);

  const treeSpots: { x: number; y: number; z: number; scale: number; rot: number }[] = [];
  const targetTrees = 560;

  for (let attempt = 0; attempt < 3600 && treeSpots.length < targetTrees; attempt++) {
    const angle = rng() * Math.PI * 2;
    const radius = 58 + rng() * 140;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius - 14;

    const y = getTerrainHeight(x, z);
    if (y < 2.2 || y > 28.0) continue;

    const slope = getTerrainSlope(x, z);
    if (slope > 0.62) continue;

    // Keep clear of the pier corridor
    if (Math.abs(x) < 11 && z > 12 && z < 60) continue;

    // Keep scenic clearings around all vantage points
    let tooCloseToVantage = false;
    for (const v of VANTAGE_POINTS) {
      if (Math.hypot(x - v.x, z - v.z) < 11.5) {
        tooCloseToVantage = true;
        break;
      }
    }
    if (tooCloseToVantage) continue;

    const scale = 0.72 + rng() * 0.95;
    treeSpots.push({ x, y, z, scale, rot: rng() * Math.PI * 2 });
  }

  const count = treeSpots.length;

  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.34, 2.2, 5);
  trunkGeo.translate(0, 1.1, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#211814', roughness: 0.95 });

  const lowerConeGeo = new THREE.ConeGeometry(2.1, 4.6, 6);
  lowerConeGeo.translate(0, 3.8, 0);
  const upperConeGeo = new THREE.ConeGeometry(1.5, 4.0, 6);
  upperConeGeo.translate(0, 6.2, 0);

  const foliageMat = new THREE.MeshStandardMaterial({
    color: '#142620',
    roughness: 0.9,
    metalness: 0.03,
  });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const lowerCones = new THREE.InstancedMesh(lowerConeGeo, foliageMat, count);
  const upperCones = new THREE.InstancedMesh(upperConeGeo, foliageMat, count);

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const t = treeSpots[i];
    dummy.position.set(t.x, t.y - 0.25, t.z);
    dummy.rotation.set(0, t.rot, 0);
    dummy.scale.set(t.scale, t.scale * (0.95 + (i % 5) * 0.04), t.scale);
    dummy.updateMatrix();

    trunks.setMatrixAt(i, dummy.matrix);
    lowerCones.setMatrixAt(i, dummy.matrix);
    upperCones.setMatrixAt(i, dummy.matrix);

    const shade = 0.78 + ((i * 37) % 100) * 0.004;
    color.setRGB(0.08 * shade, 0.17 * shade, 0.14 * shade);
    lowerCones.setColorAt(i, color);
    upperCones.setColorAt(i, color.clone().multiplyScalar(1.12));
  }

  trunks.instanceMatrix.needsUpdate = true;
  lowerCones.instanceMatrix.needsUpdate = true;
  upperCones.instanceMatrix.needsUpdate = true;
  if (lowerCones.instanceColor) lowerCones.instanceColor.needsUpdate = true;
  if (upperCones.instanceColor) upperCones.instanceColor.needsUpdate = true;

  forest.add(trunks, lowerCones, upperCones);
  return forest;
}

function buildLanterns(): {
  lanternGroup: THREE.Group;
  lanternLights: THREE.PointLight[];
  lanternGlobes: THREE.InstancedMesh;
} {
  const lanternGroup = new THREE.Group();
  const lanternLights: THREE.PointLight[] = [];

  // Curated warm path & pier lanterns to guide nighttime walking
  const coords: Array<{ x: number; z: number; yOverride?: number; addLight?: boolean }> = [
    // Pier end lanterns
    { x: -2.65, z: 18.2, yOverride: PIER_CONFIG.deckY, addLight: true },
    { x: 2.65, z: 18.2, yOverride: PIER_CONFIG.deckY, addLight: true },
    // Pier mid lanterns
    { x: -2.65, z: 32.0, yOverride: PIER_CONFIG.deckY },
    { x: 2.65, z: 32.0, yOverride: PIER_CONFIG.deckY },
    // Pier entrance lanterns
    { x: -3.4, z: 46.5, addLight: true },
    { x: 3.4, z: 46.5 },
    // Trail west toward West Cove & Summit Bluff
    { x: -16, z: 48 },
    { x: -32, z: 44 },
    { x: -48, z: 39, addLight: true },
    { x: -60, z: 54 },
    { x: -68, z: 70 },
    { x: -72, z: 81, addLight: true },
    // Trail east toward Pine Ridge & East Meadow
    { x: 18, z: 48 },
    { x: 36, z: 50 },
    { x: 54, z: 50 },
    { x: 66, z: 46, addLight: true },
    { x: 76, z: 22 },
    { x: 80, z: -12, addLight: true },
    // North Shore Cove lanterns
    { x: 10, z: -92, addLight: true },
    { x: 22, z: -92 },
  ];

  const poleGeo = new THREE.CylinderGeometry(0.055, 0.08, 2.3, 6);
  poleGeo.translate(0, 1.15, 0);
  const poleMat = new THREE.MeshStandardMaterial({ color: '#1b1d26', roughness: 0.7, metalness: 0.4 });

  const capGeo = new THREE.ConeGeometry(0.24, 0.18, 6);
  capGeo.translate(0, 2.48, 0);

  const globeGeo = new THREE.SphereGeometry(0.16, 10, 8);
  globeGeo.translate(0, 2.28, 0);
  const globeMat = new THREE.MeshStandardMaterial({
    color: '#ffdf9e',
    emissive: '#ffaa44',
    emissiveIntensity: 1.65,
    roughness: 0.2,
  });

  const poles = new THREE.InstancedMesh(poleGeo, poleMat, coords.length);
  const caps = new THREE.InstancedMesh(capGeo, poleMat, coords.length);
  const globes = new THREE.InstancedMesh(globeGeo, globeMat, coords.length);

  const dummy = new THREE.Object3D();

  coords.forEach((pt, idx) => {
    const baseY = pt.yOverride !== undefined ? pt.yOverride : getTerrainHeight(pt.x, pt.z);
    dummy.position.set(pt.x, baseY, pt.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();

    poles.setMatrixAt(idx, dummy.matrix);
    caps.setMatrixAt(idx, dummy.matrix);
    globes.setMatrixAt(idx, dummy.matrix);

    if (pt.addLight) {
      const light = new THREE.PointLight('#ffaa55', 9.0, 24, 1.8);
      light.position.set(pt.x, baseY + 2.4, pt.z);
      lanternGroup.add(light);
      lanternLights.push(light);
    }
  });

  poles.instanceMatrix.needsUpdate = true;
  caps.instanceMatrix.needsUpdate = true;
  globes.instanceMatrix.needsUpdate = true;

  lanternGroup.add(poles, caps, globes);
  return { lanternGroup, lanternLights, lanternGlobes: globes };
}

function buildDistantVillageLights(): THREE.Points {
  const rng = createRng(998877);
  const positions: number[] = [];
  const colors: number[] = [];

  const warmPalette = [
    new THREE.Color('#ffbe6b'),
    new THREE.Color('#ffd99a'),
    new THREE.Color('#ff9d52'),
    new THREE.Color('#d8ebff'),
  ];

  // Cluster tiny glowing windows along the far northeast & northwest foothills
  const clusters = [
    { cx: -102, cz: -78, count: 28, spread: 24 },
    { cx: 98, cz: -84, count: 32, spread: 26 },
    { cx: 36, cz: 108, count: 18, spread: 22 },
  ];

  for (const c of clusters) {
    for (let i = 0; i < c.count; i++) {
      const x = c.cx + (rng() - 0.5) * c.spread * 2;
      const z = c.cz + (rng() - 0.5) * c.spread * 2;
      const y = getTerrainHeight(x, z);
      if (y < 2.0 || y > 32.0) continue;

      positions.push(x, y + 1.1 + rng() * 1.2, z);
      const col = warmPalette[Math.floor(rng() * warmPalette.length)];
      colors.push(col.r, col.g, col.b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,245,220,0.65)');
    grad.addColorStop(1, 'rgba(255,220,160,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
  }
  const glowTex = new THREE.CanvasTexture(canvas);

  const mat = new THREE.PointsMaterial({
    size: 2.6,
    map: glowTex,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  return new THREE.Points(geo, mat);
}

/**
 * Clamp a point inside the walkable valley radius
 */
export function clampToValley(x: number, z: number): [number, number] {
  const cz = z + 10;
  const dist = Math.hypot(x, cz);
  if (dist <= WALKABLE_RADIUS) return [x, z];
  const scale = WALKABLE_RADIUS / dist;
  return [x * scale, cz * scale - 10];
}

export function clampPitch(pitch: number): number {
  return clamp(pitch, -Math.PI * 0.44, Math.PI * 0.48);
}
