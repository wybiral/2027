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

interface ConiferTextures {
  albedoMap: THREE.CanvasTexture;
  alphaMap: THREE.CanvasTexture;
}

/**
 * Generates paired color-padded RGB albedo + dedicated grayscale alphaMap textures:
 *  - Albedo RGB is filled edge-to-edge with matching spruce needle tones (ZERO black
 *    transparent background pixels!) so bilinear filtering & mipmapping NEVER produce
 *    a dark ink-like outline around pine boughs.
 *  - AlphaMap stores the crisp, feathered pine-needle silhouette coverage independently.
 */
function createConiferBoughTextures(): ConiferTextures {
  const size = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = size;
  alphaCanvas.height = size;
  const aCtx = alphaCanvas.getContext('2d');

  if (cCtx && aCtx) {
    const rng = createRng(2027994);
    const cx = size * 0.5;
    const baseY = size * 0.97;
    const tipY = size * 0.04;

    // 1. Pre-fill the entire albedo canvas with matching nocturnal spruce foliage color
    //    (edge dilation / color padding — completely eliminates black mipmap fringes!)
    const bgGrad = cCtx.createLinearGradient(0, baseY, 0, tipY);
    bgGrad.addColorStop(0, '#12221b');
    bgGrad.addColorStop(0.55, '#193025');
    bgGrad.addColorStop(1, '#223d2f');
    cCtx.fillStyle = bgGrad;
    cCtx.fillRect(0, 0, size, size);

    // Subtle organic needle-tone mottling across the padded albedo background
    for (let i = 0; i < 65; i++) {
      const px = rng() * size;
      const py = rng() * size;
      const rad = 22 + rng() * 44;
      const r = Math.round(18 + rng() * 14);
      const g = Math.round(36 + rng() * 20);
      const b = Math.round(28 + rng() * 16);
      const grad = cCtx.createRadialGradient(px, py, 2, px, py, rad);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.55)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.0)`);
      cCtx.fillStyle = grad;
      cCtx.beginPath();
      cCtx.arc(px, py, rad, 0, Math.PI * 2);
      cCtx.fill();
    }

    // Alpha canvas starts pure black (0 = cut out); white draws solid needle coverage
    aCtx.fillStyle = '#000000';
    aCtx.fillRect(0, 0, size, size);

    // 2. Soft bushy core coverage in the alpha mask so boughs have authentic evergreen fullness
    for (let i = 0; i < 40; i++) {
      const frac = i / 39;
      const py = baseY - (baseY - tipY - 28) * frac;
      const halfSpread = (1 - Math.pow(frac, 0.85)) * 162 + 16;
      const px = cx + (rng() - 0.5) * halfSpread * 1.1;
      const rad = (24 + (1 - frac) * 34) * (0.75 + rng() * 0.45);

      const aGrad = aCtx.createRadialGradient(px, py, rad * 0.2, px, py, rad);
      aGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      aGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.72)');
      aGrad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
      aCtx.fillStyle = aGrad;
      aCtx.beginPath();
      aCtx.arc(px, py, rad, 0, Math.PI * 2);
      aCtx.fill();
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
      const ex = ox + Math.cos(angle) * len * 0.9;
      const ey = oy + Math.sin(angle) * len * 0.9;
      const cushionW = Math.max(11, len * 0.18);

      // Albedo evergreen shoot core
      cCtx.strokeStyle = `rgb(${Math.round(18 * lightScale)}, ${Math.round(37 * lightScale)}, ${Math.round(29 * lightScale)})`;
      cCtx.lineWidth = cushionW;
      cCtx.lineCap = 'round';
      cCtx.beginPath();
      cCtx.moveTo(ox, oy);
      cCtx.lineTo(ex, ey);
      cCtx.stroke();

      // Alpha shoot core
      aCtx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
      aCtx.lineWidth = cushionW;
      aCtx.lineCap = 'round';
      aCtx.beginPath();
      aCtx.moveTo(ox, oy);
      aCtx.lineTo(ex, ey);
      aCtx.stroke();

      // Hundreds of individual needles painted into BOTH albedo and alpha maps in lockstep
      for (let i = 0; i < needleCount; i++) {
        const t = i / Math.max(1, needleCount - 1);
        const px = ox + Math.cos(angle) * len * t + (rng() - 0.5) * 4.5;
        const py = oy + Math.sin(angle) * len * t + (rng() - 0.5) * 4.5;
        const side = i % 2 === 0 ? 1 : -1;
        const spread = (0.34 + rng() * 0.68) * side;
        const nLen = (18 + rng() * 28) * (1.0 - t * 0.32);
        const na = angle + spread;
        const nx = px + Math.cos(na) * nLen;
        const ny = py + Math.sin(na) * nLen;

        const isFrosted = rng() < frostBias * (0.35 + t * 0.65);
        const lw = isFrosted ? 2.1 + rng() * 1.3 : 2.6 + rng() * 1.9;

        if (isFrosted) {
          const f = 0.72 + rng() * 0.28;
          cCtx.strokeStyle = `rgb(${Math.round(126 * f)}, ${Math.round(146 * f)}, ${Math.round(166 * f)})`;
        } else {
          const shade = lightScale * (0.76 + rng() * 0.5);
          cCtx.strokeStyle = `rgb(${Math.round(19 * shade)}, ${Math.round(43 * shade)}, ${Math.round(33 * shade)})`;
        }
        cCtx.lineWidth = lw;
        cCtx.lineCap = 'round';
        cCtx.beginPath();
        cCtx.moveTo(px, py);
        cCtx.lineTo(nx, ny);
        cCtx.stroke();

        aCtx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
        aCtx.lineWidth = lw;
        aCtx.lineCap = 'round';
        aCtx.beginPath();
        aCtx.moveTo(px, py);
        aCtx.lineTo(nx, ny);
        aCtx.stroke();
      }
    };

    // Main central woody spine
    cCtx.strokeStyle = '#2a2118';
    cCtx.lineWidth = 9;
    cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(cx, baseY);
    cCtx.lineTo(cx, tipY + 26);
    cCtx.stroke();

    aCtx.strokeStyle = '#ffffff';
    aCtx.lineWidth = 10;
    aCtx.lineCap = 'round';
    aCtx.beginPath();
    aCtx.moveTo(cx, baseY);
    aCtx.lineTo(cx, tipY + 26);
    aCtx.stroke();

    // 12 lush overlapping lateral bough shoots
    const pairs = 12;
    for (let p = 0; p < pairs; p++) {
      const frac = p / (pairs - 1);
      const by = baseY - (baseY - tipY - 30) * (0.04 + frac * 0.9);
      const envelope = Math.pow(1 - frac, 0.58);
      const branchLen = (42 + envelope * 202) * (0.86 + rng() * 0.28);

      for (const side of [-1, 1]) {
        const bAngle = -Math.PI * 0.5 + side * (0.56 + (1 - frac) * 0.46 + (rng() - 0.5) * 0.14);
        drawBushyShoot(
          cx,
          by,
          bAngle,
          branchLen,
          Math.round(44 + envelope * 58),
          0.82 + frac * 0.36,
          0.08 + frac * 0.12
        );

        if (branchLen > 70) {
          for (const subT of [0.32, 0.6]) {
            const sx = cx + Math.cos(bAngle) * branchLen * subT;
            const sy = by + Math.sin(bAngle) * branchLen * subT;
            const subAngle = bAngle + side * (0.36 + rng() * 0.22);
            const subLen = branchLen * (0.48 - subT * 0.18);
            drawBushyShoot(sx, sy, subAngle, subLen, 30, 0.88 + frac * 0.3, 0.1);
          }
        }
      }
    }

    // Lush central ridge needles & full bushy conifer tip
    drawBushyShoot(cx, baseY - 10, -Math.PI * 0.5, baseY - tipY - 10, 108, 0.96, 0.13);
  }

  const albedoMap = new THREE.CanvasTexture(colorCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.minFilter = THREE.LinearMipmapLinearFilter;
  albedoMap.magFilter = THREE.LinearFilter;
  albedoMap.needsUpdate = true;

  const alphaMap = new THREE.CanvasTexture(alphaCanvas);
  alphaMap.minFilter = THREE.LinearMipmapLinearFilter;
  alphaMap.magFilter = THREE.LinearFilter;
  alphaMap.needsUpdate = true;

  return { albedoMap, alphaMap };
}

/**
 * Modern AAA foliage material for nocturnal alpine conifers:
 *  - Uses color-padded RGB albedo + separate alphaMap (zero dark mipmap fringe!)
 *  - Enables alphaToCoverage for soft, anti-aliased distant pine needles
 *  - Disables Three.js DoubleSide normal flipping so underside/back-facing boughs keep their
 *    smooth outward-upward spherical canopy normal (eliminates harsh alternating black/lit strips!)
 *  - Adds gentle nocturnal snow-bounce ambient + soft needle wrap so conifers blend
 *    photorealistically into the moonlit & firework-lit alpine valley
 */
function createAlpineFoliageMaterial(textures: ConiferTextures): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    map: textures.albedoMap,
    alphaMap: textures.alphaMap,
    alphaTest: 0.38,
    alphaToCoverage: true,
    side: THREE.DoubleSide,
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.01,
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vFoliageWorldPos;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 fWorldPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          fWorldPos = instanceMatrix * fWorldPos;
        #endif
        fWorldPos = modelMatrix * fWorldPos;
        vFoliageWorldPos = fWorldPos.xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vFoliageWorldPos;`
      )
      // Keep smooth outward-upward canopy normals unflipped on BOTH sides of DoubleSide boughs!
      // Without this, back-facing boughs invert their normal downward into pitch darkness.
      .replace(
        '#include <normal_fragment_begin>',
        `vec3 normal = normalize( vNormal );
        #ifdef FLAT_SHADED
          vec3 fdx = dFdx( vViewPosition );
          vec3 fdy = dFdy( vViewPosition );
          normal = normalize( cross( fdx, fdy ) );
        #endif
        vec3 nonPerturbedNormal = normal;`
      )
      // Subtle nocturnal alpine sky/snow ambient bounce & soft foliage wrap
      // so deep spruce shadows never crush into hard black cartoon cutouts
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        float canopyHeightTint = smoothstep(1.0, 22.0, vFoliageWorldPos.y);
        vec3 nightBounce = mix(vec3(0.008, 0.014, 0.020), vec3(0.016, 0.024, 0.038), canopyHeightTint);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * nightBounce * 1.35;`
      );
  };

  return mat;
}

/**
 * Botanical full-volume alpine conifer generator:
 *  - Soft, irregular dark-green inner foliage core (smooth outward normals, gentle AO—never pitch black!)
 *  - 11–12 densely shingled golden-angle whorls of curved 3D V-trough arched boughs
 *  - Bushy natural conifer crown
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

  const totalHeight = isSpruce ? 9.4 : isPine ? 8.6 : 10.2;
  const skirtStartY = isPine ? 1.35 : 0.42;
  const baseRadius = isSpruce ? 3.55 : isPine ? 3.7 : 2.95;
  const whorlCount = isPine ? 10 : 12;

  // 1. Irregular shadowed inner evergreen core (gentle AO 0.48..0.78 so it blends softly with outer boughs)
  const coreRings = 6;
  const coreSides = 7;
  const coreBaseVert = vOff;
  for (let r = 0; r <= coreRings; r++) {
    const frac = r / coreRings;
    const py = skirtStartY + 0.2 + (totalHeight - skirtStartY - 0.9) * frac;
    const rad = baseRadius * 0.56 * Math.pow(1 - frac * 0.92, isSpruce ? 0.92 : 1.02);
    const ao = 0.46 + frac * 0.34;

    for (let s = 0; s < coreSides; s++) {
      const ang = (s / coreSides) * Math.PI * 2 + r * 0.45;
      const jitter = r === coreRings ? 0.0 : 0.8 + rng() * 0.4;
      const px = Math.cos(ang) * rad * jitter;
      const pz = Math.sin(ang) * rad * jitter;

      positions.push(px, py, pz);
      const nLen = Math.hypot(px, 0.55, pz) || 1;
      normals.push(px / nLen, 0.55 / nLen, pz / nLen);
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

    // Gentle natural AO gradient (0.48 interior -> 1.05 sunlit outer needle tips)
    const verts: Array<[number, number, number, number, number, number]> = [
      [dx * rDist, rootY + archRidge * 0.45, dz * rDist, 0.5, 0.0, 0.48],
      [dx * mDist - sx * halfW, mY - archRidge * 0.6 + roll, dz * mDist - sz * halfW, 0.0, 0.52, 0.78 + tierFrac * 0.16],
      [dx * mDist, mY + archRidge * 0.9, dz * mDist, 0.5, 0.52, 0.68 + tierFrac * 0.18],
      [dx * mDist + sx * halfW, mY - archRidge * 0.6 - roll, dz * mDist + sz * halfW, 1.0, 0.52, 0.78 + tierFrac * 0.16],
      [dx * tDist - sx * halfW * 0.48, tY - archRidge * 0.24 + roll * 0.5, dz * tDist - sz * halfW * 0.48, 0.15, 1.0, 0.96 + tierFrac * 0.12],
      [dx * tDist * 1.04, tY + archRidge * 0.16, dz * tDist * 1.04, 0.5, 1.0, 1.04 + tierFrac * 0.12],
      [dx * tDist + sx * halfW * 0.48, tY - archRidge * 0.24 - roll * 0.5, dz * tDist + sz * halfW * 0.48, 0.85, 1.0, 0.96 + tierFrac * 0.12],
    ];

    for (const [px, py, pz, u, v, ao] of verts) {
      positions.push(px, py, pz);
      // Smooth spherical/conical canopy normal (consistent from every viewing angle!)
      const nx = px + dx * 0.35;
      const ny = 0.58 + tierFrac * 0.65;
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

    const profilePow = isSpruce ? 0.86 : isPine ? 0.76 : 0.98;
    const crownRadius = baseRadius * Math.pow(1 - frac * 0.82, profilePow);
    const branchesInWhorl = frac < 0.5 ? 6 : frac < 0.82 ? 5 : 4;

    for (let b = 0; b < branchesInWhorl; b++) {
      if (isPine && frac < 0.25 && rng() < 0.16) continue;

      phiAccum += GOLDEN_ANGLE + (rng() - 0.5) * 0.3;
      const az = phiAccum + (b / branchesInWhorl) * Math.PI * 2;
      const lenJitter = 0.84 + rng() * 0.32;
      const length = Math.max(0.75, crownRadius * lenJitter);
      const width = length * (isSpruce ? 1.15 : 1.08) * (0.9 + rng() * 0.22);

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

  // Bushy conifer crown tuft
  const spireStartY = totalHeight - 2.2;
  const spireTopY = totalHeight + (isSpruce ? 0.55 : isPine ? 0.25 : 0.75);
  const spireBaseW = isSpruce ? 1.18 : isPine ? 1.28 : 0.96;
  for (let c = 0; c < 3; c++) {
    const az = (c / 3) * Math.PI + 0.25;
    const sx = Math.cos(az);
    const sz = Math.sin(az);

    const pts: Array<[number, number, number, number, number, number]> = [
      [-sx * spireBaseW, spireStartY, -sz * spireBaseW, 0.08, 0.0, 0.74],
      [sx * spireBaseW, spireStartY, sz * spireBaseW, 0.92, 0.0, 0.74],
      [-sx * 0.42, spireTopY, -sz * 0.42, 0.22, 1.0, 1.04],
      [sx * 0.42, spireTopY, sz * 0.42, 0.78, 1.0, 1.04],
    ];
    for (const [px, py, pz, u, v, ao] of pts) {
      positions.push(px, py, pz);
      const ny = 0.78 + ((py - spireStartY) / (spireTopY - spireStartY)) * 0.5;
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
 * shoreline and foothills with AAA color-padded alphaToCoverage foliage & unflipped canopy normals.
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

    if (Math.abs(x) < 11.5 && z > 12 && z < 58) return { ok: false, y, slope };

    for (const v of query.vantages) {
      const clearRadius = v.z < -60 ? 7.5 : 10.5;
      if (Math.hypot(x - v.x, z - v.z) < clearRadius) return { ok: false, y, slope };
    }

    return { ok: true, y, slope };
  };

  // Pass 1: Continuous lush shoreline & foothill forest belt
  const shorelineTarget = Math.floor(maxTrees * 0.68);
  for (let attempt = 0; attempt < shorelineTarget * 5 && placements.length < shorelineTarget; attempt++) {
    const angle = rng() * Math.PI * 2;
    const radius = 50 + Math.pow(rng(), 0.88) * 72;
    const cx = Math.cos(angle) * radius * 1.12;
    const cz = Math.sin(angle) * radius * 0.92 - 22;

    const check = canPlaceAt(cx, cz);
    if (!check.ok || check.y > 19.5) continue;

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

  const textures = createConiferBoughTextures();
  const foliageMat = createAlpineFoliageMaterial(textures);

  const trunkGeo = new THREE.CylinderGeometry(0.06, 0.24, 5.2, 5);
  trunkGeo.translate(0, 2.6, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#1b1410',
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
  const frostTint = new THREE.Color('#7084a0');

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

      // Deep, moody nocturnal blue-spruce & alpine fir tones (rich dark conifer realism at night)
      const shade = 0.58 + ((i * 41 + seed) % 100) * 0.0046;
      const blueTone = key === 'spruce' ? 0.07 : 0.03;
      color.setRGB(
        0.33 * shade,
        0.49 * shade,
        (0.47 + blueTone) * shade
      );

      const frost = smoothstep(14.0, 25.0, t.y) * 0.32;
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
