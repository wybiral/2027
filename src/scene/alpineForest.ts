import * as THREE from 'three';
import { createRng, fbm2D, smoothstep } from '../utils/noise';

export interface ForestTerrainQuery {
  getHeight: (x: number, z: number) => number;
  getSlope: (x: number, z: number) => number;
  vantages: ReadonlyArray<{ x: number; z: number }>;
}

type ConiferSpecies = 'spruce' | 'fir' | 'pine';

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

const GOLDEN_ANGLE = 2.399963229728653;

/**
 * Generates a rich, lush 512x512 RGBA procedural conifer bough texture:
 *  - Thick, bushy overlapping dark evergreen needle mass (zero skeletal gaps!)
 *  - Softly feathered, ragged pine-needle tufts along the outer silhouette
 *  - Subtle powdery winter frost highlights near upper outer tips
 */
function createConiferBoughTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const rng = createRng(2027994);
    const cx = size * 0.5;
    const baseY = size * 0.97;
    const tipY = size * 0.04;

    // 1. Soft dense bushy silhouette body so overlapping boughs feel genuinely thick and coniferous
    for (let i = 0; i < 42; i++) {
      const frac = i / 41;
      const py = baseY - (baseY - tipY - 26) * frac;
      const halfSpread = (1 - Math.pow(frac, 0.85)) * 170 + 18;
      const px = cx + (rng() - 0.5) * halfSpread * 1.15;
      const rad = (24 + (1 - frac) * 36) * (0.75 + rng() * 0.5);

      const g = Math.round(22 + rng() * 14 + frac * 6);
      const r = Math.round(10 + rng() * 8);
      const b = Math.round(18 + rng() * 10);
      const grad = ctx.createRadialGradient(px, py, rad * 0.15, px, py, rad);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.95)`);
      grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, 0.72)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    const drawBushyShoot = (
      ox: number,
      oy: number,
      angle: number,
      len: number,
      needleCount: number,
      lightScale: number,
      frostBias: number
    ) => {
      // Dense evergreen shoot cushion
      ctx.strokeStyle = `rgba(${Math.round(11 * lightScale)}, ${Math.round(25 * lightScale)}, ${Math.round(20 * lightScale)}, 0.96)`;
      ctx.lineWidth = Math.max(11, len * 0.19);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(angle) * len * 0.9, oy + Math.sin(angle) * len * 0.9);
      ctx.stroke();

      // Hundreds of lush radiating spruce needles creating natural feathered edges
      for (let i = 0; i < needleCount; i++) {
        const t = i / Math.max(1, needleCount - 1);
        const px = ox + Math.cos(angle) * len * t + (rng() - 0.5) * 4.5;
        const py = oy + Math.sin(angle) * len * t + (rng() - 0.5) * 4.5;
        const side = i % 2 === 0 ? 1 : -1;
        const spread = (0.34 + rng() * 0.68) * side;
        const nLen = (18 + rng() * 28) * (1.0 - t * 0.32);
        const na = angle + spread;

        const isFrosted = rng() < frostBias * (0.35 + t * 0.65);
        if (isFrosted) {
          const f = 0.62 + rng() * 0.32;
          ctx.strokeStyle = `rgba(${Math.round(108 * f)}, ${Math.round(126 * f)}, ${Math.round(146 * f)}, 0.72)`;
          ctx.lineWidth = 2.0 + rng() * 1.4;
        } else {
          const shade = lightScale * (0.7 + rng() * 0.56);
          const r = Math.round(12 * shade);
          const g = Math.round(30 * shade);
          const b = Math.round(24 * shade);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.92 + rng() * 0.08})`;
          ctx.lineWidth = 2.6 + rng() * 2.0;
        }
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(na) * nLen, py + Math.sin(na) * nLen);
        ctx.stroke();
      }
    };

    // Main central woody spine
    ctx.strokeStyle = 'rgba(28, 20, 14, 0.96)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(cx, tipY + 26);
    ctx.stroke();

    // 12 lush overlapping lateral bough shoots
    const pairs = 12;
    for (let p = 0; p < pairs; p++) {
      const frac = p / (pairs - 1);
      const by = baseY - (baseY - tipY - 30) * (0.04 + frac * 0.9);
      const envelope = Math.pow(1 - frac, 0.58);
      const branchLen = (42 + envelope * 205) * (0.86 + rng() * 0.28);

      for (const side of [-1, 1]) {
        const bAngle = -Math.PI * 0.5 + side * (0.56 + (1 - frac) * 0.46 + (rng() - 0.5) * 0.14);
        drawBushyShoot(
          cx,
          by,
          bAngle,
          branchLen,
          Math.round(44 + envelope * 58),
          0.76 + frac * 0.42,
          0.07 + frac * 0.1
        );

        if (branchLen > 70) {
          for (const subT of [0.32, 0.6]) {
            const sx = cx + Math.cos(bAngle) * branchLen * subT;
            const sy = by + Math.sin(bAngle) * branchLen * subT;
            const subAngle = bAngle + side * (0.36 + rng() * 0.22);
            const subLen = branchLen * (0.48 - subT * 0.18);
            drawBushyShoot(sx, sy, subAngle, subLen, 30, 0.84 + frac * 0.34, 0.1);
          }
        }
      }
    }

    // Lush central ridge needles & full bushy conifer tip
    drawBushyShoot(cx, baseY - 10, -Math.PI * 0.5, baseY - tipY - 10, 110, 0.95, 0.12);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Botanical full-volume alpine conifer generator:
 *  - Combines a soft, irregular dark evergreen inner foliage core (eliminates skeletal
 *    "spear / fishbone" see-through gaps!) with 11–12 densely shingled golden-angle whorls
 *    of curved 3D V-trough arched boughs reaching right down to the ground skirt.
 */
function buildBotanicalConiferGeometry(species: ConiferSpecies, seed: number): THREE.BufferGeometry {
  const rng = createRng(seed);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  let vOff = 0;

  const isSpruce = species === 'spruce';
  const isPine = species === 'pine';

  // Realistic fuller alpine evergreen proportions (height:width ~ 2.4–3.2 instead of skinny spears!)
  const totalHeight = isSpruce ? 9.4 : isPine ? 8.6 : 10.2;
  const skirtStartY = isPine ? 1.35 : 0.42;
  const baseRadius = isSpruce ? 3.55 : isPine ? 3.7 : 2.95;
  const whorlCount = isPine ? 10 : 12;

  // 1. Irregular shadowed inner evergreen volume core (tucked cleanly inside the boughs so
  //    light from snow behind the tree never slices through into a skeletal fishbone!)
  const coreRings = 6;
  const coreSides = 7;
  const coreBaseVert = vOff;
  for (let r = 0; r <= coreRings; r++) {
    const frac = r / coreRings;
    const py = skirtStartY + 0.2 + (totalHeight - skirtStartY - 0.9) * frac;
    const rad = baseRadius * 0.56 * Math.pow(1 - frac * 0.92, isSpruce ? 0.92 : 1.02);
    const ao = 0.24 + frac * 0.32;

    for (let s = 0; s < coreSides; s++) {
      const ang = (s / coreSides) * Math.PI * 2 + r * 0.45;
      const jitter = r === coreRings ? 0.0 : 0.8 + rng() * 0.4;
      const px = Math.cos(ang) * rad * jitter;
      const pz = Math.sin(ang) * rad * jitter;

      positions.push(px, py, pz);
      const nLen = Math.hypot(px, 0.5, pz) || 1;
      normals.push(px / nLen, 0.5 / nLen, pz / nLen);
      // Sample solidly inside the dense needle center of the bough texture
      uvs.push(0.5 + Math.cos(ang) * 0.14, 0.35 + frac * 0.32);
      colors.push(ao, ao, ao);
      vOff++;
    }
  }
  for (let r = 0; r < coreRings; r++) {
    for (let s = 0; s < coreSides; s++) {
      const nextS = (s + 1) % coreSides;
      const a = coreBaseVert + r * coreSides + s;
      const b = coreBaseVert + r * coreSides + nextS;
      const c = coreBaseVert + (r + 1) * coreSides + s;
      const d = coreBaseVert + (r + 1) * coreSides + nextS;
      indices.push(a, b, c, b, d, c);
    }
  }

  // 2. Densely shingled 3D curved V-trough arched bough fronds wrapping the entire crown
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
    const archRidge = width * 0.19;

    const rDist = -0.15;
    const mDist = length * 0.52;
    const tDist = length;

    const mY = rootY - midDroop;
    const tY = rootY - midDroop * 1.24 + tipSweep;
    const roll = (rng() - 0.5) * 0.22;

    const verts: Array<[number, number, number, number, number, number]> = [
      [dx * rDist, rootY + archRidge * 0.45, dz * rDist, 0.5, 0.0, 0.26],
      [dx * mDist - sx * halfW, mY - archRidge * 0.6 + roll, dz * mDist - sz * halfW, 0.0, 0.52, 0.72 + tierFrac * 0.18],
      [dx * mDist, mY + archRidge * 0.9, dz * mDist, 0.5, 0.52, 0.58 + tierFrac * 0.2],
      [dx * mDist + sx * halfW, mY - archRidge * 0.6 - roll, dz * mDist + sz * halfW, 1.0, 0.52, 0.72 + tierFrac * 0.18],
      [dx * tDist - sx * halfW * 0.48, tY - archRidge * 0.24 + roll * 0.5, dz * tDist - sz * halfW * 0.48, 0.15, 1.0, 0.96 + tierFrac * 0.14],
      [dx * tDist * 1.04, tY + archRidge * 0.16, dz * tDist * 1.04, 0.5, 1.0, 1.04 + tierFrac * 0.14],
      [dx * tDist + sx * halfW * 0.48, tY - archRidge * 0.24 - roll * 0.5, dz * tDist + sz * halfW * 0.48, 0.85, 1.0, 0.96 + tierFrac * 0.14],
    ];

    for (const [px, py, pz, u, v, ao] of verts) {
      positions.push(px, py, pz);
      const nx = px + dx * 0.35;
      const ny = 0.45 + tierFrac * 0.65;
      const nz = pz + dz * 0.35;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / nLen, ny / nLen, nz / nLen);
      uvs.push(u, v);
      colors.push(ao, ao, ao);
    }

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

  let phiAccum = rng() * Math.PI * 2;
  for (let w = 0; w < whorlCount; w++) {
    const frac = w / Math.max(1, whorlCount - 1);
    const whorlY = skirtStartY + (totalHeight - skirtStartY - 0.85) * Math.pow(frac, 0.94);

    // Fuller bushy crown envelope (convex/broad lower & mid tiers tapering naturally to a bushy crown)
    const profilePow = isSpruce ? 0.86 : isPine ? 0.76 : 0.98;
    const crownRadius = baseRadius * Math.pow(1 - frac * 0.82, profilePow);
    const branchesInWhorl = frac < 0.5 ? 6 : frac < 0.82 ? 5 : 4;

    for (let b = 0; b < branchesInWhorl; b++) {
      if (isPine && frac < 0.25 && rng() < 0.16) continue;

      phiAccum += GOLDEN_ANGLE + (rng() - 0.5) * 0.3;
      const az = phiAccum + (b / branchesInWhorl) * Math.PI * 2;
      const lenJitter = 0.84 + rng() * 0.32;
      const length = Math.max(0.75, crownRadius * lenJitter);
      // Wide overlapping fronds shingle seamlessly over lower tiers
      const width = length * (isSpruce ? 1.15 : 1.08) * (0.9 + rng() * 0.22);

      // Generous natural winter snow-load droop so upper tiers overlap lower tiers cleanly
      const midDroop = (1.12 * (1 - frac * 0.78) + 0.12) * (isPine ? 0.85 : 1.05);
      const tipSweep = isSpruce ? 0.26 + frac * 0.35 : 0.18 + frac * 0.3;

      pushArchedBough(
        whorlY + (rng() - 0.5) * 0.25,
        az,
        length,
        width,
        midDroop,
        tipSweep,
        frac
      );
    }
  }

  // Bushy conifer crown tuft (fuller natural conifer top instead of a naked sharp needle)
  const spireStartY = totalHeight - 2.2;
  const spireTopY = totalHeight + (isSpruce ? 0.55 : isPine ? 0.25 : 0.75);
  const spireBaseW = isSpruce ? 1.18 : isPine ? 1.28 : 0.96;
  for (let c = 0; c < 3; c++) {
    const az = (c / 3) * Math.PI + 0.25;
    const sx = Math.cos(az);
    const sz = Math.sin(az);

    const pts: Array<[number, number, number, number, number, number]> = [
      [-sx * spireBaseW, spireStartY, -sz * spireBaseW, 0.08, 0.0, 0.62],
      [sx * spireBaseW, spireStartY, sz * spireBaseW, 0.92, 0.0, 0.62],
      [-sx * 0.42, spireTopY, -sz * 0.42, 0.22, 1.0, 1.02],
      [sx * 0.42, spireTopY, sz * 0.42, 0.78, 1.0, 1.02],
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
 * Builds a lush, dense, continuous 3-species Alpine Conifer Forest carpeting the lake
 * shoreline and foothills (interlocking dark evergreen stands with natural height variation),
 * while keeping walking trails, vantage points, and the pier corridor cleanly open.
 */
export function buildAlpineConiferForest(query: ForestTerrainQuery, isMobile = false): THREE.Group {
  const forest = new THREE.Group();
  forest.name = 'AlpineConiferForest';
  const rng = createRng(20270519);

  const maxTrees = isMobile ? 1300 : 2550;
  const placements: TreePlacement[] = [];

  const canPlaceAt = (x: number, z: number): { ok: boolean; y: number; slope: number } => {
    const y = query.getHeight(x, z);
    if (y < 0.85 || y > 26.0) return { ok: false, y, slope: 0 };

    const slope = query.getSlope(x, z);
    if (slope > 0.68) return { ok: false, y, slope };

    // Keep the southern wooden viewing pier corridor & beach landing clear
    if (Math.abs(x) < 11.5 && z > 12 && z < 58) return { ok: false, y, slope };

    // Keep scenic clearings around walkable vantage points (tighter at North Shore so
    // the far treeline stays lush and continuous when viewed across the bay from the pier)
    for (const v of query.vantages) {
      const clearRadius = v.z < -60 ? 7.5 : 10.5;
      if (Math.hypot(x - v.x, z - v.z) < clearRadius) return { ok: false, y, slope };
    }

    return { ok: true, y, slope };
  };

  // Pass 1: Continuous lush shoreline & foothill forest belt (concentrated right around the bay
  //         so the far shore reads as a genuine dense alpine forest wall, zero bald lawn gaps!)
  const shorelineTarget = Math.floor(maxTrees * 0.68);
  for (let attempt = 0; attempt < shorelineTarget * 5 && placements.length < shorelineTarget; attempt++) {
    const angle = rng() * Math.PI * 2;
    // Focus tightly along the lake perimeter & lower slopes (r = 52..118m around lake center)
    const radius = 50 + Math.pow(rng(), 0.88) * 72;
    const cx = Math.cos(angle) * radius * 1.12;
    const cz = Math.sin(angle) * radius * 0.92 - 22;

    const check = canPlaceAt(cx, cz);
    if (!check.ok || check.y > 19.5) continue;

    // Tight interlocking cluster of 2-4 varied-height evergreens
    const clump = 2 + Math.floor(rng() * 3);
    for (let k = 0; k < clump && placements.length < shorelineTarget; k++) {
      const jr = k === 0 ? 0 : 1.5 + rng() * 4.6;
      const ja = rng() * Math.PI * 2;
      const tx = cx + Math.cos(ja) * jr;
      const tz = cz + Math.sin(ja) * jr;
      const c2 = k === 0 ? check : canPlaceAt(tx, tz);
      if (!c2.ok) continue;

      const altStunt = 1.0 - smoothstep(15.0, 26.0, c2.y) * 0.42;
      const sizeVar = (0.58 + Math.pow(rng(), 0.82) * 0.96) * altStunt;

      const rs = rng();
      const species: ConiferSpecies = rs < 0.56 ? 'spruce' : rs < 0.86 ? 'fir' : 'pine';
      const fullness = 0.94 + rng() * 0.34;

      placements.push({
        x: tx,
        y: c2.y,
        z: tz,
        scaleXZ: sizeVar * fullness,
        scaleY: sizeVar * (0.9 + rng() * 0.32),
        rotY: rng() * Math.PI * 2,
        leanX: (rng() - 0.5) * 0.055,
        leanZ: (rng() - 0.5) * 0.055,
        species,
      });
    }
  }

  // Pass 2: Upper valley groves & natural timberline taper climbing toward the snowline
  for (let attempt = 0; attempt < maxTrees * 4 && placements.length < maxTrees; attempt++) {
    const angle = rng() * Math.PI * 2;
    const radius = 85 + Math.pow(rng(), 0.85) * 95;
    const cx = Math.cos(angle) * radius;
    const cz = Math.sin(angle) * radius - 16;

    const groveNoise = fbm2D(cx * 0.02, cz * 0.02, 3, 2.0, 0.5, 3311) * 0.5 + 0.5;
    if (groveNoise < 0.36 && rng() > 0.22) continue;

    const check = canPlaceAt(cx, cz);
    if (!check.ok) continue;

    const altStunt = 1.0 - smoothstep(16.0, 26.0, check.y) * 0.48;
    const sizeVar = (0.55 + rng() * 0.95) * altStunt;
    const rs = rng();
    const species: ConiferSpecies =
      check.y > 18.0 ? (rs < 0.5 ? 'fir' : 'spruce') : rs < 0.55 ? 'spruce' : rs < 0.85 ? 'fir' : 'pine';

    placements.push({
      x: cx,
      y: check.y,
      z: cz,
      scaleXZ: sizeVar * (0.92 + rng() * 0.32),
      scaleY: sizeVar * (0.88 + rng() * 0.32),
      rotY: rng() * Math.PI * 2,
      leanX: (rng() - 0.5) * 0.07,
      leanZ: (rng() - 0.5) * 0.07,
      species,
    });
  }

  const boughTex = createConiferBoughTexture();
  const foliageMat = new THREE.MeshStandardMaterial({
    map: boughTex,
    alphaTest: 0.32,
    side: THREE.DoubleSide,
    vertexColors: true,
    roughness: 0.93,
    metalness: 0.01,
  });

  const trunkGeo = new THREE.CylinderGeometry(0.06, 0.24, 5.2, 5);
  trunkGeo.translate(0, 2.6, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#160f0b',
    roughness: 0.96,
    metalness: 0.01,
  });

  const bySpecies: Record<ConiferSpecies, TreePlacement[]> = {
    spruce: [],
    fir: [],
    pine: [],
  };
  for (const p of placements) {
    bySpecies[p.species].push(p);
  }

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, placements.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const frostTint = new THREE.Color('#667a96');

  let trunkIdx = 0;
  const speciesList: Array<{ key: ConiferSpecies; seed: number }> = [
    { key: 'spruce', seed: 2022 },
    { key: 'fir', seed: 1011 },
    { key: 'pine', seed: 3033 },
  ];

  for (const { key, seed } of speciesList) {
    const groupItems = bySpecies[key];
    if (groupItems.length === 0) continue;

    const canopyGeo = buildBotanicalConiferGeometry(key, seed);
    const canopyMesh = new THREE.InstancedMesh(canopyGeo, foliageMat, groupItems.length);

    for (let i = 0; i < groupItems.length; i++) {
      const t = groupItems[i];
      dummy.position.set(t.x, t.y - 0.38, t.z);
      dummy.rotation.set(t.leanX, t.rotY, t.leanZ);
      dummy.scale.set(t.scaleXZ, t.scaleY, t.scaleXZ);
      dummy.updateMatrix();

      canopyMesh.setMatrixAt(i, dummy.matrix);
      trunks.setMatrixAt(trunkIdx++, dummy.matrix);

      // Rich nocturnal blue-spruce & deep forest pine palette
      const shade = 0.52 + ((i * 41 + seed) % 100) * 0.0052;
      const blueTone = key === 'spruce' ? 0.08 : 0.03;
      color.setRGB(
        0.42 * shade,
        0.62 * shade,
        (0.56 + blueTone) * shade
      );

      const frost = smoothstep(14.0, 25.0, t.y) * 0.3;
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
