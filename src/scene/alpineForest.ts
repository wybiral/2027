import * as THREE from 'three';
import { createRng, fbm2D, smoothstep } from '../utils/noise';

export interface ForestTerrainQuery {
  getHeight: (x: number, z: number) => number;
  getSlope: (x: number, z: number) => number;
  vantages: ReadonlyArray<{ x: number; z: number }>;
}

type ConiferSpecies = 'fir' | 'spruce' | 'timberline';

interface TreePlacement {
  x: number;
  y: number;
  z: number;
  scaleXZ: number;
  scaleY: number;
  rotY: number;
  leanX: number;
  leanZ: number;
  species: ConiferSpecies;
}

const GOLDEN_ANGLE = 2.399963229728653; // ~137.508 deg phyllotaxis

/**
 * Generates a high-detail 512x512 RGBA procedural alpine conifer bough texture:
 *  - Dense, solid dark spruce needle interior so trees don't look transparent/wireframe from afar
 *  - Hundreds of ragged, bristly radiating needles forming realistic silhouette tufts
 *  - Woody bark stem & subtle powdery winter frost flecks along upper needle tips
 */
function createConiferBoughTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const rng = createRng(2027991);
    const cx = size * 0.5;
    const baseY = size * 0.96;
    const tipY = size * 0.04;

    const drawNeedleCluster = (
      ox: number,
      oy: number,
      angle: number,
      len: number,
      needleCount: number,
      lightScale: number,
      frostBias: number
    ) => {
      // Soft dense dark-green underlayer along the shoot so boughs have authentic dark volume
      ctx.save();
      ctx.strokeStyle = `rgba(${Math.round(11 * lightScale)}, ${Math.round(24 * lightScale)}, ${Math.round(19 * lightScale)}, 0.92)`;
      ctx.lineWidth = Math.max(6, len * 0.14);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(angle) * len * 0.92, oy + Math.sin(angle) * len * 0.92);
      ctx.stroke();
      ctx.restore();

      // Hundreds of crisp individual needles radiating outward along both sides of the twig
      for (let i = 0; i < needleCount; i++) {
        const t = i / Math.max(1, needleCount - 1);
        const px = ox + Math.cos(angle) * len * t + (rng() - 0.5) * 3.0;
        const py = oy + Math.sin(angle) * len * t + (rng() - 0.5) * 3.0;
        const side = i % 2 === 0 ? 1 : -1;
        const spread = (0.38 + rng() * 0.62) * side;
        const nLen = (14 + rng() * 24) * (1.0 - t * 0.36);
        const na = angle + spread;

        const isFrosted = rng() < frostBias * (0.35 + t * 0.65);
        if (isFrosted) {
          const f = 0.65 + rng() * 0.35;
          ctx.strokeStyle = `rgba(${Math.round(115 * f)}, ${Math.round(134 * f)}, ${Math.round(156 * f)}, 0.78)`;
          ctx.lineWidth = 1.6 + rng() * 1.1;
        } else {
          const shade = lightScale * (0.72 + rng() * 0.56);
          const r = Math.round(12 * shade);
          const g = Math.round(29 * shade);
          const b = Math.round(23 * shade);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.9 + rng() * 0.1})`;
          ctx.lineWidth = 2.0 + rng() * 1.6;
        }
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(na) * nLen, py + Math.sin(na) * nLen);
        ctx.stroke();
      }
    };

    // Main central dark woody bough spine
    ctx.strokeStyle = 'rgba(32, 23, 17, 0.96)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(cx, tipY + 28);
    ctx.stroke();

    // 11 paired lateral branching sub-shoots tapering smoothly to a bristly tip
    const pairs = 11;
    for (let p = 0; p < pairs; p++) {
      const frac = p / (pairs - 1);
      const by = baseY - (baseY - tipY - 36) * (0.06 + frac * 0.88);
      const envelope = Math.pow(1 - frac, 0.65);
      const branchLen = (34 + envelope * 195) * (0.85 + rng() * 0.3);

      for (const side of [-1, 1]) {
        const bAngle = -Math.PI * 0.5 + side * (0.58 + (1 - frac) * 0.44 + (rng() - 0.5) * 0.14);
        const ex = cx + Math.cos(bAngle) * branchLen;
        const ey = by + Math.sin(bAngle) * branchLen;

        // Woody sub-branch
        ctx.strokeStyle = 'rgba(30, 22, 16, 0.92)';
        ctx.lineWidth = Math.max(2.5, 6.2 * envelope);
        ctx.beginPath();
        ctx.moveTo(cx, by);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Primary dense needle shoots
        drawNeedleCluster(
          cx,
          by,
          bAngle,
          branchLen,
          Math.round(38 + envelope * 54),
          0.78 + frac * 0.38,
          0.08 + frac * 0.12
        );

        // Tertiary forked twiglets on wider lower & mid boughs
        if (branchLen > 75) {
          for (const subT of [0.35, 0.62]) {
            const sx = cx + Math.cos(bAngle) * branchLen * subT;
            const sy = by + Math.sin(bAngle) * branchLen * subT;
            const subAngle = bAngle + side * (0.34 + rng() * 0.22);
            const subLen = branchLen * (0.44 - subT * 0.18);
            drawNeedleCluster(sx, sy, subAngle, subLen, 28, 0.84 + frac * 0.32, 0.12);
          }
        }
      }
    }

    // Lush central crown ridge needles + ragged spire tip
    drawNeedleCluster(cx, baseY - 14, -Math.PI * 0.5, baseY - tipY - 14, 96, 0.96, 0.14);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Botanical procedural conifer generator:
 * Builds realistic 3D arched V-trough bough fronds (6 vertices, 4 triangles per bough—
 * raised central spine with angled drooping left/right needle skirts and gently curved tip)
 * arranged via golden-angle (137.5 deg) phyllotaxis whorls from ground skirt to spire apex.
 */
function buildBotanicalConiferGeometry(species: ConiferSpecies, seed: number): THREE.BufferGeometry {
  const rng = createRng(seed);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  let vOff = 0;

  // Species-specific alpine growth parameters
  const isFir = species === 'fir';
  const isTimberline = species === 'timberline';

  const totalHeight = isFir ? 10.6 : isTimberline ? 8.4 : 9.8;
  const skirtStartY = isFir ? 0.55 : isTimberline ? 2.1 : 0.85;
  const baseRadius = isFir ? 1.85 : isTimberline ? 2.25 : 2.85;
  const whorlCount = isFir ? 10 : isTimberline ? 7 : 9;

  /**
   * Emits a true 3D arched V-trough bough frond (NOT a flat 2-tri card!):
   *   root -> mid-arch (widest, raised center spine, drooping side skirts) -> curved upturned tip
   */
  const pushArchedBough = (
    rootY: number,
    azimuth: number,
    length: number,
    width: number,
    midDroop: number,
    tipSweep: number,
    tierFrac: number
  ) => {
    const dx = Math.cos(azimuth);
    const dz = Math.sin(azimuth);
    const sx = -dz;
    const sz = dx;

    const halfW = width * 0.5;
    const archRidge = width * 0.17; // 3D dihedral V-tent height giving real side volume!

    // 3 spine stations along the bough: anchored root, drooping mid-belly, gently sweeping tip
    const rDist = -0.12;
    const mDist = length * 0.52;
    const tDist = length;

    const mY = rootY - midDroop;
    const tY = rootY - midDroop * 1.18 + tipSweep;

    const roll = (rng() - 0.5) * 0.18;

    // 7 vertices: root center (0), mid-left (1), mid-spine (2), mid-right (3), tip-left (4), tip-spine (5), tip-right (6)
    const verts: Array<[number, number, number, number, number, number]> = [
      // Root anchored inside trunk (darkest interior AO)
      [dx * rDist, rootY + archRidge * 0.4, dz * rDist, 0.5, 0.0, 0.24],
      // Mid-bough cross-section (raised central spine + drooping left/right needle skirts)
      [dx * mDist - sx * halfW, mY - archRidge * 0.55 + roll, dz * mDist - sz * halfW, 0.0, 0.52, 0.68 + tierFrac * 0.18],
      [dx * mDist, mY + archRidge * 0.85, dz * mDist, 0.5, 0.52, 0.56 + tierFrac * 0.2],
      [dx * mDist + sx * halfW, mY - archRidge * 0.55 - roll, dz * mDist + sz * halfW, 1.0, 0.52, 0.68 + tierFrac * 0.18],
      // Outer tip cross-section (brightest outer needle tips catching moonlight & fireworks)
      [dx * tDist - sx * halfW * 0.42, tY - archRidge * 0.22 + roll * 0.5, dz * tDist - sz * halfW * 0.42, 0.18, 1.0, 0.96 + tierFrac * 0.14],
      [dx * tDist * 1.05, tY + archRidge * 0.18, dz * tDist * 1.05, 0.5, 1.0, 1.02 + tierFrac * 0.14],
      [dx * tDist + sx * halfW * 0.42, tY - archRidge * 0.22 - roll * 0.5, dz * tDist + sz * halfW * 0.42, 0.82, 1.0, 0.96 + tierFrac * 0.14],
    ];

    for (const [px, py, pz, u, v, ao] of verts) {
      positions.push(px, py, pz);

      // Smooth outward-conical foliage normal so light wraps organically over the entire spruce crown
      const nx = px + dx * 0.35;
      const ny = 0.48 + tierFrac * 0.62;
      const nz = pz + dz * 0.35;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / nLen, ny / nLen, nz / nLen);

      uvs.push(u, v);
      colors.push(ao, ao, ao);
    }

    // 6 crisp triangles forming the curved 3D V-arch bough
    indices.push(
      vOff + 0, vOff + 1, vOff + 2,
      vOff + 0, vOff + 2, vOff + 3,
      vOff + 1, vOff + 4, vOff + 5,
      vOff + 1, vOff + 5, vOff + 2,
      vOff + 2, vOff + 5, vOff + 6,
      vOff + 2, vOff + 6, vOff + 3
    );
    vOff += 7;
  };

  // Phyllotaxis whorled branch growth from ground skirt up to slender spire
  let phiAccum = rng() * Math.PI * 2;
  for (let w = 0; w < whorlCount; w++) {
    const frac = w / Math.max(1, whorlCount - 1); // 0 = bottom skirt, 1 = upper spire
    const whorlY = skirtStartY + (totalHeight - skirtStartY - 1.25) * Math.pow(frac, 0.95);

    // Subalpine fir keeps a narrow, steep needle-spire profile; spruce is broader & more layered
    const profilePow = isFir ? 1.18 : isTimberline ? 0.82 : 0.96;
    const crownRadius = baseRadius * Math.pow(1 - frac * 0.86, profilePow);
    const branchesInWhorl = frac < 0.45 ? 5 : frac < 0.8 ? 4 : 3;

    for (let b = 0; b < branchesInWhorl; b++) {
      // Occasional missing/wind-broken branch on weathered timberline pines
      if (isTimberline && rng() < 0.22) continue;

      phiAccum += GOLDEN_ANGLE + (rng() - 0.5) * 0.35;
      const az = phiAccum + (b / branchesInWhorl) * Math.PI * 2;
      const lenJitter = (isTimberline ? 0.72 : 0.84) + rng() * 0.34;
      const length = Math.max(0.55, crownRadius * lenJitter);
      const width = length * (isFir ? 0.95 : 0.88) * (0.9 + rng() * 0.22);

      // Lower mature boughs droop heavier under winter weight; upper young shoots lift upward
      const midDroop = (0.72 * (1 - frac * 0.82) + 0.08) * (isFir ? 0.85 : 1.05);
      const tipSweep = isFir ? 0.05 + frac * 0.25 : 0.22 + frac * 0.38;

      pushArchedBough(
        whorlY + (rng() - 0.5) * 0.28,
        az,
        length,
        width,
        midDroop,
        tipSweep,
        frac
      );
    }
  }

  // Slender ragged spire leader cards crowning the top apex (gives authentic sharp subalpine silhouette!)
  const spireStartY = totalHeight - 2.6;
  const spireTopY = totalHeight + (isFir ? 0.9 : 0.35);
  const spireBaseW = isFir ? 0.62 : 0.82;
  for (let c = 0; c < 2; c++) {
    const az = c * (Math.PI * 0.5) + 0.4;
    const sx = Math.cos(az);
    const sz = Math.sin(az);

    const pts: Array<[number, number, number, number, number, number]> = [
      [-sx * spireBaseW, spireStartY, -sz * spireBaseW, 0.1, 0.0, 0.65],
      [sx * spireBaseW, spireStartY, sz * spireBaseW, 0.9, 0.0, 0.65],
      [-sx * 0.24, spireTopY, -sz * 0.24, 0.25, 1.0, 1.06],
      [sx * 0.24, spireTopY, sz * 0.24, 0.75, 1.0, 1.06],
    ];
    for (const [px, py, pz, u, v, ao] of pts) {
      positions.push(px, py, pz);
      const ny = 0.75 + ((py - spireStartY) / (spireTopY - spireStartY)) * 0.5;
      const nLen = Math.hypot(px, ny, pz) || 1;
      normals.push(px / nLen, ny / nLen, pz / nLen);
      uvs.push(u, v);
      colors.push(ao, ao, ao);
    }
    indices.push(vOff, vOff + 1, vOff + 2, vOff + 2, vOff + 1, vOff + 3);
    vOff += 4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
}

/**
 * Builds an ecologically clumped 3-species alpine conifer forest (Subalpine Fir,
 * Engelmann Spruce, and Timberline Pine) using dense shoreline groves & altitude
 * stunting while keeping walking trails, vantage points, and the pier corridor clear.
 */
export function buildAlpineConiferForest(query: ForestTerrainQuery, isMobile = false): THREE.Group {
  const forest = new THREE.Group();
  forest.name = 'AlpineConiferForest';
  const rng = createRng(20270515);

  const maxTrees = isMobile ? 860 : 1480;
  const placements: TreePlacement[] = [];

  const canPlaceAt = (x: number, z: number): { ok: boolean; y: number; slope: number } => {
    const y = query.getHeight(x, z);
    if (y < 1.35 || y > 29.0) return { ok: false, y, slope: 0 };

    const slope = query.getSlope(x, z);
    if (slope > 0.66) return { ok: false, y, slope };

    // Keep the southern wooden viewing pier corridor & lakeside beach approach clear
    if (Math.abs(x) < 12 && z > 12 && z < 60) return { ok: false, y, slope };

    // Keep scenic clearings around every walkable vantage point
    for (const v of query.vantages) {
      if (Math.hypot(x - v.x, z - v.z) < 11.5) return { ok: false, y, slope };
    }

    return { ok: true, y, slope };
  };

  // Ecological grove & family-clumping scatter:
  // Generate dense overlapping conifer stands along the lake shore & lower valleys,
  // naturally thinning & stunting into wind-hardened firs near timberline.
  const targetClusters = Math.floor(maxTrees / 4.2);
  for (let c = 0; c < targetClusters * 3 && placements.length < maxTrees; c++) {
    const angle = rng() * Math.PI * 2;
    // Concentrate lush treeline stands around the lake shoreline & lower alpine slopes
    const radialBias = Math.pow(rng(), 0.78);
    const radius = 56 + radialBias * 142;
    const cx = Math.cos(angle) * radius;
    const cz = Math.sin(angle) * radius - 14;

    // Noise-driven natural grove density creates dense conifer stands & natural rocky glades
    const groveNoise = fbm2D(cx * 0.018, cz * 0.018, 3, 2.0, 0.5, 3311) * 0.5 + 0.5;
    if (groveNoise < 0.34 && rng() > 0.28) continue;

    const centerCheck = canPlaceAt(cx, cz);
    if (!centerCheck.ok) continue;

    // Spawn a tight family grove (1-2 tall mature trees + 3-6 overlapping neighbors & saplings)
    const groveSize = 3 + Math.floor(rng() * 5);
    for (let k = 0; k < groveSize && placements.length < maxTrees; k++) {
      const jitterR = k === 0 ? 0 : 1.8 + rng() * 6.8;
      const jitterA = rng() * Math.PI * 2;
      const tx = cx + Math.cos(jitterA) * jitterR;
      const tz = cz + Math.sin(jitterA) * jitterR;

      const check = k === 0 ? centerCheck : canPlaceAt(tx, tz);
      if (!check.ok) continue;

      // Altitude stunting: lush tall spruces/firs near lake, shorter hardy trees near timberline
      const altStunt = 1.0 - smoothstep(17.0, 29.0, check.y) * 0.48;
      const maturity = k === 0 ? 0.92 + rng() * 0.62 : 0.48 + Math.pow(rng(), 0.9) * 0.92;
      const baseScale = maturity * altStunt;

      // Species selection by elevation & slope
      let species: ConiferSpecies;
      const rSpec = rng();
      if (check.y > 19.0 || check.slope > 0.46) {
        species = rSpec < 0.55 ? 'fir' : 'timberline';
      } else {
        species = rSpec < 0.48 ? 'fir' : rSpec < 0.88 ? 'spruce' : 'timberline';
      }

      const slender = species === 'fir' ? 0.82 + rng() * 0.26 : 0.88 + rng() * 0.3;
      placements.push({
        x: tx,
        y: check.y,
        z: tz,
        scaleXZ: baseScale * slender,
        scaleY: baseScale * (0.94 + rng() * 0.34),
        rotY: rng() * Math.PI * 2,
        leanX: (rng() - 0.5) * (species === 'timberline' ? 0.14 : 0.055),
        leanZ: (rng() - 0.5) * (species === 'timberline' ? 0.14 : 0.055),
        species,
      });
    }
  }

  // Shared high-res pine needle bough texture & PBR foliage material
  const boughTex = createConiferBoughTexture();
  const foliageMat = new THREE.MeshStandardMaterial({
    map: boughTex,
    alphaTest: 0.32,
    side: THREE.DoubleSide,
    vertexColors: true,
    roughness: 0.93,
    metalness: 0.01,
  });

  const trunkGeo = new THREE.CylinderGeometry(0.06, 0.24, 5.8, 5);
  trunkGeo.translate(0, 2.9, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#17100c',
    roughness: 0.96,
    metalness: 0.01,
  });

  // Partition placements by species -> only 3 foliage InstancedMeshes + 1 trunk InstancedMesh!
  const bySpecies: Record<ConiferSpecies, TreePlacement[]> = {
    fir: [],
    spruce: [],
    timberline: [],
  };
  for (const p of placements) {
    bySpecies[p.species].push(p);
  }

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, placements.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const frostTint = new THREE.Color('#6a7e99');

  let trunkIdx = 0;
  const speciesList: Array<{ key: ConiferSpecies; seed: number }> = [
    { key: 'fir', seed: 1011 },
    { key: 'spruce', seed: 2022 },
    { key: 'timberline', seed: 3033 },
  ];

  for (const { key, seed } of speciesList) {
    const groupItems = bySpecies[key];
    if (groupItems.length === 0) continue;

    const canopyGeo = buildBotanicalConiferGeometry(key, seed);
    const canopyMesh = new THREE.InstancedMesh(canopyGeo, foliageMat, groupItems.length);

    for (let i = 0; i < groupItems.length; i++) {
      const t = groupItems[i];
      dummy.position.set(t.x, t.y - 0.35, t.z);
      dummy.rotation.set(t.leanX, t.rotY, t.leanZ);
      dummy.scale.set(t.scaleXZ, t.scaleY, t.scaleXZ);
      dummy.updateMatrix();

      canopyMesh.setMatrixAt(i, dummy.matrix);
      trunks.setMatrixAt(trunkIdx++, dummy.matrix);

      // Deep nocturnal blue-spruce & alpine fir tones so trees form a rich dark forest silhouette
      const shade = 0.56 + ((i * 41 + seed) % 100) * 0.005;
      const blueTone = key === 'spruce' ? 0.08 : 0.03;
      color.setRGB(
        0.44 * shade,
        0.64 * shade,
        (0.58 + blueTone) * shade
      );

      // Subtle powdery snow/frost dusting on upper timberline conifers
      const frost = smoothstep(14.0, 27.0, t.y) * 0.3;
      if (frost > 0.01) {
        color.lerp(frostTint, frost);
      }
      canopyMesh.setColorAt(i, color);
    }

    canopyMesh.instanceMatrix.needsUpdate = true;
    if (canopyMesh.instanceColor) canopyMesh.instanceColor.needsUpdate = true;
    forest.add(canopyMesh);
  }

  trunks.instanceMatrix.needsUpdate = true;
  forest.add(trunks);

  return forest;
}
