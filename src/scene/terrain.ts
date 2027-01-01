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

  // Dramatic distant alpine ridges & peaks with fine granite crags along the skyline
  const outerDist = Math.hypot(x / 155, (z + 15) / 150);
  const northWeight = smoothstep(20, -140, z) * 0.65 + 0.35;
  const mountainMask = smoothstep(0.88, 1.42, outerDist);
  const cragMask = smoothstep(0.95, 1.38, outerDist);
  const primaryRidge = ridged2D(x * 0.0075, z * 0.0075, 4, 2.15, 0.52, 7777);
  const secondaryCrags = ridged2D(x * 0.024, z * 0.024, 3, 2.1, 0.5, 4321);
  const peaks =
    mountainMask * (36 + 58 * northWeight) * primaryRidge +
    cragMask * (5.5 + 8.5 * northWeight) * (secondaryCrags - 0.35);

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

  // 1. High-resolution displaced mountain valley mesh with world-space triplanar rock & snowcap PBR shader
  const segments = 280;
  const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, segments, segments);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, getTerrainHeight(x, z));
  }
  geo.computeVertexNormals();

  const terrainMat = createAlpineTerrainMaterial();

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

  const treeSpots: {
    x: number;
    y: number;
    z: number;
    scaleXZ: number;
    scaleY: number;
    rot: number;
    leanX: number;
    leanZ: number;
  }[] = [];
  const targetTrees = 680;

  for (let attempt = 0; attempt < 4600 && treeSpots.length < targetTrees; attempt++) {
    const angle = rng() * Math.PI * 2;
    const radius = 56 + rng() * 144;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius - 14;

    const y = getTerrainHeight(x, z);
    if (y < 1.9 || y > 26.5) continue;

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

    // Organic mix of tall slender alpine spruces and smaller shoreline saplings
    const baseScale = 0.65 + Math.pow(rng(), 0.85) * 1.15;
    const slender = 0.82 + rng() * 0.34;
    treeSpots.push({
      x,
      y,
      z,
      scaleXZ: baseScale * slender,
      scaleY: baseScale * (0.95 + rng() * 0.35),
      rot: rng() * Math.PI * 2,
      leanX: (rng() - 0.5) * 0.075,
      leanZ: (rng() - 0.5) * 0.075,
    });
  }

  const count = treeSpots.length;

  // Tapered dark rough-bark trunk extending cleanly up through the lower boughs
  const trunkGeo = new THREE.CylinderGeometry(0.08, 0.28, 6.2, 6);
  trunkGeo.translate(0, 3.1, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#1b130e',
    roughness: 0.96,
    metalness: 0.02,
  });

  // Procedural feathered pine-needle bough texture + layered multi-tier spruce canopy geometry
  const boughTex = createPineBoughTexture();
  const foliageGeo = buildAlpineSpruceCanopyGeometry();
  const foliageMat = new THREE.MeshStandardMaterial({
    map: boughTex,
    alphaTest: 0.34,
    side: THREE.DoubleSide,
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.01,
  });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const canopies = new THREE.InstancedMesh(foliageGeo, foliageMat, count);

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const frostTint = new THREE.Color('#7a8da8');

  for (let i = 0; i < count; i++) {
    const t = treeSpots[i];
    dummy.position.set(t.x, t.y - 0.3, t.z);
    dummy.rotation.set(t.leanX, t.rot, t.leanZ);
    dummy.scale.set(t.scaleXZ, t.scaleY, t.scaleXZ);
    dummy.updateMatrix();

    trunks.setMatrixAt(i, dummy.matrix);
    canopies.setMatrixAt(i, dummy.matrix);

    // Subtle organic spruce hue variation + faint high-altitude winter frost tint
    const shade = 0.72 + ((i * 37) % 100) * 0.0052;
    const blueShift = ((i * 53) % 100) * 0.0018;
    color.setRGB(
      0.56 * shade,
      (0.76 + blueShift * 0.3) * shade,
      (0.68 + blueShift) * shade
    );
    const frostAmount = smoothstep(13.0, 25.0, t.y) * 0.28;
    if (frostAmount > 0.01) {
      color.lerp(frostTint, frostAmount);
    }
    canopies.setColorAt(i, color);
  }

  trunks.instanceMatrix.needsUpdate = true;
  canopies.instanceMatrix.needsUpdate = true;
  if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;

  forest.add(trunks, canopies);
  return forest;
}

/**
 * Draws a crisp 256x256 RGBA procedural alpine spruce bough texture with
 * central woody stem, branching side twigs, and hundreds of individual dark pine needles.
 */
function createPineBoughTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const rng = createRng(88421);

    const cx = size * 0.5;
    const baseY = size * 0.96;
    const tipY = size * 0.05;

    const drawNeedleTuft = (
      ox: number,
      oy: number,
      angle: number,
      len: number,
      count: number,
      darkFactor: number
    ) => {
      for (let i = 0; i < count; i++) {
        const t = i / Math.max(1, count - 1);
        const px = ox + Math.cos(angle) * len * t;
        const py = oy + Math.sin(angle) * len * t;
        const side = i % 2 === 0 ? 1 : -1;
        const spread = (0.48 + rng() * 0.52) * side;
        const needleLen = (7 + rng() * 11) * (1.0 - t * 0.42);
        const na = angle + spread;

        const r = Math.round((14 + rng() * 16) * darkFactor);
        const g = Math.round((34 + rng() * 28) * darkFactor);
        const b = Math.round((27 + rng() * 22) * darkFactor);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.88 + rng() * 0.12})`;
        ctx.lineWidth = 1.45 + rng() * 0.95;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(na) * needleLen, py + Math.sin(na) * needleLen);
        ctx.stroke();
      }
    };

    // Main central woody branch spine
    ctx.strokeStyle = 'rgba(38, 28, 20, 0.95)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(cx, tipY + 12);
    ctx.stroke();

    // Branching feathered lateral sub-twigs narrowing from base to ragged tip
    const pairCount = 9;
    for (let p = 0; p < pairCount; p++) {
      const frac = p / (pairCount - 1);
      const by = baseY - (baseY - tipY - 18) * (0.08 + frac * 0.86);
      const widthScale = Math.pow(1 - frac, 0.72);
      const branchLen = (18 + widthScale * 96) * (0.86 + rng() * 0.28);

      for (const side of [-1, 1]) {
        const bAngle = -Math.PI * 0.5 + side * (0.62 + (1 - frac) * 0.42 + (rng() - 0.5) * 0.16);
        const ex = cx + Math.cos(bAngle) * branchLen;
        const ey = by + Math.sin(bAngle) * branchLen;

        // Woody twig core
        ctx.strokeStyle = 'rgba(34, 25, 18, 0.9)';
        ctx.lineWidth = Math.max(1.5, 3.2 * widthScale);
        ctx.beginPath();
        ctx.moveTo(cx, by);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Dense needles radiating along both sides of the twig
        drawNeedleTuft(cx, by, bAngle, branchLen, Math.round(22 + widthScale * 30), 0.78 + frac * 0.35);

        // Secondary forked sub-shoot on wider lower boughs for fuller natural silhouette
        if (branchLen > 42) {
          const subStart = 0.38 + rng() * 0.22;
          const sx = cx + Math.cos(bAngle) * branchLen * subStart;
          const sy = by + Math.sin(bAngle) * branchLen * subStart;
          const subAngle = bAngle + side * (0.34 + rng() * 0.18);
          const subLen = branchLen * (0.42 + rng() * 0.16);
          drawNeedleTuft(sx, sy, subAngle, subLen, 18, 0.85 + frac * 0.28);
        }
      }
    }

    // Center spine needles & ragged spruce tip tuft
    drawNeedleTuft(cx, baseY - 10, -Math.PI * 0.5, baseY - tipY - 10, 46, 0.92);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds a single lightweight, organic multi-tier alpine spruce canopy geometry (~22 angled
 * drooping bough fronds + vertical silhouette spire cards) with smooth outward-biased canopy
 * normals and baked interior ambient occlusion so instanced trees shade like real 3D conifers.
 */
function buildAlpineSpruceCanopyGeometry(): THREE.BufferGeometry {
  const rng = createRng(55123);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  let vertOffset = 0;

  const pushBoughQuad = (
    rootY: number,
    azimuth: number,
    length: number,
    width: number,
    droop: number,
    tierFrac: number
  ) => {
    const dirX = Math.cos(azimuth);
    const dirZ = Math.sin(azimuth);
    const sideX = -dirZ;
    const sideZ = dirX;

    // Slight organic arch: root anchored inside trunk, mid-sag drooping slightly at outer tip
    const rootOffset = -0.18;
    const rx = dirX * rootOffset;
    const rz = dirZ * rootOffset;
    const tx = dirX * length;
    const tz = dirZ * length;
    const tipY = rootY - droop;

    const halfW = width * 0.5;
    // Slight roll so neighboring boughs catch light at natural varied angles
    const rollLift = (rng() - 0.5) * 0.22;

    const pts: Array<[number, number, number, number, number, number]> = [
      // [x, y, z, u, v, ao]
      [rx - sideX * halfW * 0.55, rootY + rollLift, rz - sideZ * halfW * 0.55, 0.0, 0.0, 0.34],
      [rx + sideX * halfW * 0.55, rootY - rollLift, rz + sideZ * halfW * 0.55, 1.0, 0.0, 0.34],
      [tx - sideX * halfW, tipY + rollLift * 0.6, tz - sideZ * halfW, 0.0, 1.0, 0.92 + tierFrac * 0.14],
      [tx + sideX * halfW, tipY - rollLift * 0.6, tz + sideZ * halfW, 1.0, 1.0, 0.92 + tierFrac * 0.14],
    ];

    for (const [px, py, pz, u, v, ao] of pts) {
      positions.push(px, py, pz);

      // Smooth outward & upward conical foliage normal (eliminates flat-card lighting seams!)
      const nx = px + dirX * 0.45;
      const ny = 0.55 + tierFrac * 0.55;
      const nz = pz + dirZ * 0.45;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / nLen, ny / nLen, nz / nLen);

      uvs.push(u, v);
      colors.push(ao, ao, ao);
    }

    indices.push(
      vertOffset,
      vertOffset + 1,
      vertOffset + 2,
      vertOffset + 2,
      vertOffset + 1,
      vertOffset + 3
    );
    vertOffset += 4;
  };

  // 6 spiraled tiers of drooping alpine spruce boughs tapering naturally from wide base to spire
  const tiers = [
    { y: 2.15, count: 6, len: 2.55, width: 2.25, droop: 0.95 },
    { y: 3.35, count: 6, len: 2.25, width: 2.05, droop: 0.85 },
    { y: 4.55, count: 5, len: 1.92, width: 1.82, droop: 0.72 },
    { y: 5.7, count: 5, len: 1.56, width: 1.55, droop: 0.58 },
    { y: 6.75, count: 4, len: 1.18, width: 1.25, droop: 0.42 },
    { y: 7.7, count: 4, len: 0.82, width: 0.95, droop: 0.25 },
  ];

  tiers.forEach((tier, tIdx) => {
    const tierFrac = tIdx / (tiers.length - 1);
    const angleOffset = tIdx * 0.58 + rng() * 0.35;
    for (let i = 0; i < tier.count; i++) {
      const az = angleOffset + (i / tier.count) * Math.PI * 2 + (rng() - 0.5) * 0.32;
      const yJitter = (rng() - 0.5) * 0.34;
      const lenJitter = 0.84 + rng() * 0.32;
      const wJitter = 0.88 + rng() * 0.24;
      pushBoughQuad(
        tier.y + yJitter,
        az,
        tier.len * lenJitter,
        tier.width * wJitter,
        tier.droop * (0.85 + rng() * 0.3),
        tierFrac
      );
    }
  });

  // 2 crossed vertical spire cards for the delicate ragged crown apex & solid side silhouette
  for (let c = 0; c < 2; c++) {
    const az = c * (Math.PI * 0.5) + 0.35;
    const sx = Math.cos(az);
    const sz = Math.sin(az);
    const baseW = 1.65;
    const topW = 0.55;
    const y0 = 2.6;
    const y1 = 9.25;

    const pts: Array<[number, number, number, number, number, number]> = [
      [-sx * baseW, y0, -sz * baseW, 0.0, 0.0, 0.58],
      [sx * baseW, y0, sz * baseW, 1.0, 0.0, 0.58],
      [-sx * topW, y1, -sz * topW, 0.0, 1.0, 1.05],
      [sx * topW, y1, sz * topW, 1.0, 1.0, 1.05],
    ];

    for (const [px, py, pz, u, v, ao] of pts) {
      positions.push(px, py, pz);
      const ny = 0.65 + ((py - y0) / (y1 - y0)) * 0.55;
      const nLen = Math.hypot(px, ny, pz) || 1;
      normals.push(px / nLen, ny / nLen, pz / nLen);
      uvs.push(u, v);
      colors.push(ao, ao, ao);
    }

    indices.push(
      vertOffset,
      vertOffset + 1,
      vertOffset + 2,
      vertOffset + 2,
      vertOffset + 1,
      vertOffset + 3
    );
    vertOffset += 4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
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

/**
 * World-space triplanar alpine PBR material extending Three.js MeshStandardMaterial:
 *  - Per-pixel granite strata, rocky cliff fractures, scree talus & nocturnal forest floor
 *  - Physically grounded winter snowcaps clinging to ledges, gullies & crests while sheer
 *    granite ribs pierce through on steep slopes
 *  - Screen-space derivative micro-bump normals so moonlight & dynamic firework bursts rake
 *    across jagged 3D rock facets and snowdrifts in real time
 */
function createAlpineTerrainMaterial(): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.9,
    metalness: 0.03,
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vTerrainWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;

        float tHash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.53);
          return fract(p.x * p.y);
        }

        float tNoise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(tHash21(i), tHash21(i + vec2(1.0, 0.0)), u.x),
            mix(tHash21(i + vec2(0.0, 1.0)), tHash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float tFbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * tNoise2(p);
            p = m * p * 2.07 + vec2(11.3, 27.9);
            a *= 0.5;
          }
          return v;
        }

        float tRidged(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            float n = 1.0 - abs(tNoise2(p) * 2.0 - 1.0);
            v += a * n * n;
            p = m * p * 2.12 + vec2(19.7, 7.3);
            a *= 0.52;
          }
          return v;
        }

        // Seamless triplanar sample so vertical alpine cliff faces never stretch
        float triplanarRidged(vec3 p, vec3 wN, float scale) {
          vec3 w = pow(abs(wN), vec3(4.0));
          w /= max(w.x + w.y + w.z, 0.0001);
          float rx = tRidged(p.zy * scale);
          float ry = tRidged(p.xz * scale);
          float rz = tRidged(p.xy * scale);
          return rx * w.x + ry * w.y + rz * w.z;
        }

        float triplanarFbm(vec3 p, vec3 wN, float scale) {
          vec3 w = pow(abs(wN), vec3(4.0));
          w /= max(w.x + w.y + w.z, 0.0001);
          float fx = tFbm(p.zy * scale);
          float fy = tFbm(p.xz * scale);
          float fz = tFbm(p.xy * scale);
          return fx * w.x + fy * w.y + fz * w.z;
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 tPos = vTerrainWorldPos;
        vec3 tWN = normalize(vTerrainWorldNormal);
        float tAlt = tPos.y;
        float tFlatness = clamp(tWN.y, 0.0, 1.0);

        // Multi-scale alpine geology: broad rock mass, fractured crags, organic warped ledges & fine grain
        float macroVar = tFbm(tPos.xz * 0.018);
        float gullyVar = tRidged(tPos.xz * 0.038 + vec2(4.2, -7.1));
        float rockCrag = triplanarRidged(tPos, tWN, 0.095);
        float fineCrag = triplanarRidged(tPos + vec3(13.0, 7.0, 5.0), tWN, 0.30);
        float microGrain = triplanarFbm(tPos, tWN, 0.75);

        // Organic, heavily warped geological rock strata (subtle ledges without regular stripes)
        float strataWarp = tFbm(tPos.xz * 0.045) * 6.5 + rockCrag * 3.2;
        float strata = sin(tPos.y * 0.42 + strataWarp) * 0.5 + 0.5;
        strata = smoothstep(0.25, 0.85, strata) * (0.45 + 0.55 * fineCrag);

        // Realistic nocturnal alpine granite & slate palette
        vec3 darkGranite = vec3(0.046, 0.054, 0.074);
        vec3 slateRock = vec3(0.105, 0.120, 0.152);
        vec3 paleLedge = vec3(0.195, 0.212, 0.248);
        vec3 rockCol = mix(darkGranite, slateRock, smoothstep(0.24, 0.78, rockCrag));
        rockCol = mix(rockCol, paleLedge, strata * 0.34);
        rockCol *= 0.74 + microGrain * 0.46;

        // Shoreline wet slate cobbles & deep nocturnal alpine pine-forest floor
        vec3 lakeBedCol = vec3(0.018, 0.030, 0.050);
        vec3 wetShoreCol = vec3(0.064, 0.072, 0.090) * (0.76 + fineCrag * 0.44);
        vec3 forestFloorCol = mix(vec3(0.020, 0.036, 0.030), vec3(0.038, 0.054, 0.044), macroVar);
        forestFloorCol *= 0.74 + microGrain * 0.46;

        // Altitude & slope biome blending (lakebed -> damp shoreline -> dark alpine forest -> rocky timberline)
        vec3 baseGround = lakeBedCol;
        float shoreBlend = smoothstep(-0.35, 0.45, tAlt);
        baseGround = mix(baseGround, wetShoreCol, shoreBlend);

        float meadowBlend = smoothstep(0.9, 3.4, tAlt) * smoothstep(0.62, 0.86, tFlatness);
        baseGround = mix(baseGround, forestFloorCol, meadowBlend);

        // Steep slopes & high altitudes expose jagged granite rock
        float rockExposure = max(
          smoothstep(0.84, 0.54, tFlatness),
          smoothstep(14.5, 25.0, tAlt + (macroVar - 0.5) * 8.0)
        );
        vec3 surfaceCol = mix(baseGround, rockCol, rockExposure);

        // Physically grounded winter alpine snowcaps, ridges & jagged couloir chutes:
        //  - Snow clings to high crests, benches & diagonal rocky gullies/couloirs
        //  - Sheer vertical granite ribs pierce dramatically through the snowpack
        float snowLine = 19.5 + (macroVar - 0.5) * 11.5;
        float altSnow = smoothstep(snowLine - 4.5, snowLine + 13.5, tAlt);
        float gullyCatch = (1.0 - gullyVar) * 0.24 + (1.0 - rockCrag) * 0.26 + strata * 0.09 + (microGrain - 0.5) * 0.14;
        float snowHold = smoothstep(0.43, 0.75, tFlatness + gullyCatch * altSnow);
        float snowMask = clamp(altSnow * snowHold, 0.0, 1.0);

        // Subtle wind-swept frost dusting in upper timberline clearings (13m..21m)
        float frostDust = smoothstep(12.5, 21.0, tAlt) * smoothstep(0.72, 0.92, tFlatness) * smoothstep(0.45, 0.82, microGrain) * 0.32;
        snowMask = clamp(max(snowMask, frostDust), 0.0, 1.0);

        // Crisp winter alpine snowpack (cool shadow-blue crevices + clean ivory-blue sunlit crust)
        vec3 snowShadow = vec3(0.36, 0.44, 0.58);
        vec3 snowCrust = vec3(0.68, 0.74, 0.84);
        float snowDriftDetail = tFbm(tPos.xz * 0.16 + vec2(3.1, -4.7));
        vec3 snowCol = mix(snowShadow, snowCrust, 0.45 + 0.55 * snowDriftDetail);

        surfaceCol = mix(surfaceCol, snowCol, snowMask);
        diffuseColor.rgb = surfaceCol;

        // Composite world-space micro-relief height for screen-space derivative rock/snow bump normals
        float rockRelief = rockCrag * 0.55 + fineCrag * 0.30 + strata * 0.22 + microGrain * 0.12;
        float snowRelief = snowDriftDetail * 0.35 + microGrain * 0.12;
        float terrainMicroHeight = mix(rockRelief, snowRelief, snowMask * 0.82);
        float terrainBumpStrength = mix(1.55, 0.42, snowMask) * smoothstep(0.0, 1.5, tAlt + 0.5);
        float terrainRoughness = mix(
          mix(0.62, 0.93, smoothstep(0.3, 2.4, tAlt)),
          mix(0.91, 0.66, snowMask),
          max(rockExposure, snowMask)
        );`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = terrainRoughness;`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        // Mikkelsen screen-space derivative bump mapping for razor-sharp craggy granite & snowdrifts
        vec3 tDpx = dFdx(vTerrainWorldPos);
        vec3 tDpy = dFdy(vTerrainWorldPos);
        float tDhx = dFdx(terrainMicroHeight);
        float tDhy = dFdy(terrainMicroHeight);
        vec3 tR1 = cross(tDpy, tWN);
        vec3 tR2 = cross(tWN, tDpx);
        float tDet = dot(tDpx, tR1);
        if (abs(tDet) > 1e-6) {
          vec3 tGrad = sign(tDet) * (tDhx * tR1 + tDhy * tR2);
          vec3 bumpedWN = normalize(abs(tDet) * tWN - tGrad * terrainBumpStrength);
          normal = normalize((viewMatrix * vec4(bumpedWN, 0.0)).xyz);
        }`
      );
  };

  return mat;
}
