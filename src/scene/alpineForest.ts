import * as THREE from 'three';
import { createRng, fbm2D, smoothstep } from '../utils/noise';

export interface ForestTerrainQuery {
  getHeight: (x: number, z: number) => number;
  getSlope: (x: number, z: number) => number;
  vantages: ReadonlyArray<{ x: number; z: number }>;
}

type ConiferSpecies = 'spruce' | 'pine' | 'cedar';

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
 * Generates paired color-padded RGB albedo + dedicated grayscale alphaMap textures
 * shaped as a BROAD, IRREGULAR, SCALLOPED EVERGREEN BOUGH PAD (not a pointy spearhead!):
 *  - Overlapping irregular pine-needle rosettes & crooked feathery twig fans
 *  - Edge-to-edge color-padded spruce RGB background (zero black mipmap fringes)
 *  - Soft, ragged, organic needle edges that read naturally both moonlit and firework-lit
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
    const rng = createRng(2027998);

    // 1. Fully color-padded nocturnal spruce RGB base (zero transparent black texels!)
    const bgGrad = cCtx.createRadialGradient(size * 0.5, size * 0.52, 20, size * 0.5, size * 0.52, size * 0.55);
    bgGrad.addColorStop(0, '#162b21');
    bgGrad.addColorStop(0.65, '#1d362a');
    bgGrad.addColorStop(1, '#13241c');
    cCtx.fillStyle = bgGrad;
    cCtx.fillRect(0, 0, size, size);

    // Mottled needle-color texture across the whole padded RGB canvas
    for (let i = 0; i < 80; i++) {
      const px = rng() * size;
      const py = rng() * size;
      const rad = 18 + rng() * 44;
      const r = Math.round(16 + rng() * 14);
      const g = Math.round(32 + rng() * 20);
      const b = Math.round(25 + rng() * 16);
      const grad = cCtx.createRadialGradient(px, py, 2, px, py, rad);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.55)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.0)`);
      cCtx.fillStyle = grad;
      cCtx.beginPath();
      cCtx.arc(px, py, rad, 0, Math.PI * 2);
      cCtx.fill();
    }

    // Alpha mask starts pure black; we paint broad, irregular, scalloped foliage rosettes
    aCtx.fillStyle = '#000000';
    aCtx.fillRect(0, 0, size, size);

    const paintNeedleRosette = (
      cx: number,
      cy: number,
      radius: number,
      needleCount: number,
      lightScale: number,
      frostBias: number
    ) => {
      // Soft dense core pad inside each rosette
      const aGrad = aCtx.createRadialGradient(cx, cy, radius * 0.12, cx, cy, radius * 0.82);
      aGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      aGrad.addColorStop(0.68, 'rgba(255, 255, 255, 0.72)');
      aGrad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
      aCtx.fillStyle = aGrad;
      aCtx.beginPath();
      aCtx.arc(cx, cy, radius * 0.82, 0, Math.PI * 2);
      aCtx.fill();

      const cGrad = cCtx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 0.85);
      const cr = Math.round(16 * lightScale);
      const cg = Math.round(35 * lightScale);
      const cb = Math.round(28 * lightScale);
      cGrad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 0.9)`);
      cGrad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0.0)`);
      cCtx.fillStyle = cGrad;
      cCtx.beginPath();
      cCtx.arc(cx, cy, radius * 0.85, 0, Math.PI * 2);
      cCtx.fill();

      // Radiating irregular pine needle tufts bursting around the pad perimeter
      for (let i = 0; i < needleCount; i++) {
        const ang = (i / needleCount) * Math.PI * 2 + (rng() - 0.5) * 0.35;
        const innerR = radius * (0.18 + rng() * 0.38);
        const outerR = radius * (0.72 + rng() * 0.44);
        const sx = cx + Math.cos(ang) * innerR;
        const sy = cy + Math.sin(ang) * innerR;
        const ex = cx + Math.cos(ang + (rng() - 0.5) * 0.25) * outerR;
        const ey = cy + Math.sin(ang + (rng() - 0.5) * 0.25) * outerR;

        const isFrosted = rng() < frostBias;
        const lw = 2.0 + rng() * 2.1;

        if (isFrosted) {
          const f = 0.72 + rng() * 0.26;
          cCtx.strokeStyle = `rgb(${Math.round(122 * f)}, ${Math.round(142 * f)}, ${Math.round(162 * f)})`;
        } else {
          const sh = lightScale * (0.72 + rng() * 0.52);
          cCtx.strokeStyle = `rgb(${Math.round(18 * sh)}, ${Math.round(41 * sh)}, ${Math.round(32 * sh)})`;
        }
        cCtx.lineWidth = lw;
        cCtx.lineCap = 'round';
        cCtx.beginPath();
        cCtx.moveTo(sx, sy);
        cCtx.lineTo(ex, ey);
        cCtx.stroke();

        aCtx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
        aCtx.lineWidth = lw;
        aCtx.lineCap = 'round';
        aCtx.beginPath();
        aCtx.moveTo(sx, sy);
        aCtx.lineTo(ex, ey);
        aCtx.stroke();
      }
    };

    // Paint an organic, broad, scalloped fan of 11 overlapping foliage rosettes (wide & ragged, NEVER spear-shaped!)
    const lobes: Array<[number, number, number, number, number]> = [
      // [xFrac, yFrac, radius, lightScale, frostBias]
      [0.50, 0.76, 86, 0.78, 0.04],
      [0.34, 0.66, 88, 0.84, 0.05],
      [0.67, 0.64, 86, 0.84, 0.05],
      [0.24, 0.50, 80, 0.90, 0.07],
      [0.52, 0.52, 92, 0.90, 0.06],
      [0.77, 0.48, 78, 0.90, 0.07],
      [0.33, 0.34, 76, 0.96, 0.09],
      [0.64, 0.33, 78, 0.96, 0.09],
      [0.48, 0.25, 72, 1.02, 0.11],
      [0.27, 0.24, 58, 0.98, 0.10],
      [0.72, 0.26, 56, 0.98, 0.10],
    ];

    for (const [xf, yf, rad, ls, fb] of lobes) {
      const lx = xf * size + (rng() - 0.5) * 18;
      const ly = yf * size + (rng() - 0.5) * 16;
      paintNeedleRosette(lx, ly, rad * (0.9 + rng() * 0.2), Math.round(rad * 0.75), ls, fb);
    }

    // Subtle dark woody twigs peeking through the inner bough center
    cCtx.strokeStyle = 'rgba(34, 24, 17, 0.85)';
    cCtx.lineWidth = 6;
    cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(size * 0.5, size * 0.9);
    cCtx.lineTo(size * 0.49, size * 0.45);
    cCtx.moveTo(size * 0.5, size * 0.72);
    cCtx.lineTo(size * 0.32, size * 0.56);
    cCtx.moveTo(size * 0.5, size * 0.68);
    cCtx.lineTo(size * 0.69, size * 0.52);
    cCtx.stroke();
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
 *  - Color-padded RGB albedo + separate alphaMap (zero dark mipmap fringe!)
 *  - alphaToCoverage for soft, feathery silhouettes
 *  - Unflipped smooth spherical canopy normals across DoubleSide fronds
 *  - Restrained nocturnal sky/snow ambient bounce
 */
function createAlpineFoliageMaterial(textures: ConiferTextures): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    map: textures.albedoMap,
    alphaMap: textures.alphaMap,
    alphaTest: 0.38,
    alphaToCoverage: true,
    side: THREE.DoubleSide,
    vertexColors: true,
    roughness: 0.88,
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
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        float canopyHeightTint = smoothstep(1.0, 22.0, vFoliageWorldPos.y);
        vec3 nightBounce = mix(vec3(0.008, 0.014, 0.020), vec3(0.016, 0.024, 0.038), canopyHeightTint);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * nightBounce * 1.28;`
      );
  };

  return mat;
}

/**
 * Organic alpine evergreen geometry builder (ZERO spearheads!):
 *  - Softly rounded, irregular evergreen inner volume core (domed top, never a sharp cone!)
 *  - 11-12 irregular phyllotaxis whorls of broad, scalloped 3D bough pads with per-whorl
 *    organic asymmetry (mimicking real wind-shaped spruce, mature mountain pine, and cedar)
 *  - Crowned by staggered, gently tilted asymmetric foliage tufts instead of vertical spear cards!
 */
function buildBotanicalConiferGeometry(species: ConiferSpecies, seed: number): THREE.BufferGeometry {
  const rng = createRng(seed);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  let vOff = 0;

  const isPine = species === 'pine';
  const isCedar = species === 'cedar';

  const totalHeight = isPine ? 8.8 : isCedar ? 10.0 : 9.4;
  const skirtStartY = isPine ? 1.5 : 0.45;
  const baseRadius = isPine ? 3.85 : isCedar ? 3.35 : 3.65;
  const whorlCount = isPine ? 10 : 12;

  // 1. Irregular shadowed inner evergreen volume with a SOFT ROUNDED DOME TOP (never a spear!)
  const coreRings = 6;
  const coreSides = 7;
  const coreBaseVert = vOff;
  for (let r = 0; r <= coreRings; r++) {
    const frac = r / coreRings;
    const py = skirtStartY + 0.25 + (totalHeight - skirtStartY - 1.15) * frac;
    // Rounded pine/spruce inner dome profile instead of a sharp needle point
    const domeFactor = isPine
      ? Math.cos(frac * Math.PI * 0.46)
      : Math.pow(1 - frac * 0.85, 0.85);
    const rad = baseRadius * 0.52 * domeFactor;
    const ao = 0.46 + frac * 0.32;

    for (let s = 0; s < coreSides; s++) {
      const ang = (s / coreSides) * Math.PI * 2 + r * 0.5;
      const jitter = r === coreRings ? 0.35 : 0.78 + rng() * 0.42;
      const px = Math.cos(ang) * rad * jitter;
      const pz = Math.sin(ang) * rad * jitter;

      positions.push(px, py, pz);
      const nLen = Math.hypot(px, 0.6, pz) || 1;
      normals.push(px / nLen, 0.6 / nLen, pz / nLen);
      uvs.push(0.5 + Math.cos(ang) * 0.16, 0.5 + Math.sin(ang) * 0.16);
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

  // 2. Broad, scalloped 3D curved bough pads with organic tilt & per-branch asymmetry
  const pushFoliagePad = (
    rootX: number,
    rootY: number,
    rootZ: number,
    azimuth: number,
    length: number,
    width: number,
    midDroop: number,
    tipLift: number,
    tierFrac: number
  ) => {
    const dx = Math.cos(azimuth);
    const dz = Math.sin(azimuth);
    const sx = -dz;
    const sz = dx;

    const halfW = width * 0.5;
    const archRidge = width * 0.16;

    const mDist = length * 0.5;
    const tDist = length;

    const mY = rootY - midDroop;
    const tY = rootY - midDroop * 1.15 + tipLift;
    const roll = (rng() - 0.5) * 0.28;

    const verts: Array<[number, number, number, number, number, number]> = [
      [rootX, rootY + archRidge * 0.35, rootZ, 0.5, 0.08, 0.5],
      [rootX + dx * mDist - sx * halfW, mY - archRidge * 0.5 + roll, rootZ + dz * mDist - sz * halfW, 0.02, 0.52, 0.78 + tierFrac * 0.16],
      [rootX + dx * mDist, mY + archRidge * 0.85, rootZ + dz * mDist, 0.5, 0.52, 0.7 + tierFrac * 0.18],
      [rootX + dx * mDist + sx * halfW, mY - archRidge * 0.5 - roll, rootZ + dz * mDist + sz * halfW, 0.98, 0.52, 0.78 + tierFrac * 0.16],
      [rootX + dx * tDist - sx * halfW * 0.68, tY - archRidge * 0.22 + roll * 0.5, rootZ + dz * tDist - sz * halfW * 0.68, 0.12, 0.96, 0.96 + tierFrac * 0.12],
      [rootX + dx * tDist * 1.03, tY + archRidge * 0.22, rootZ + dz * tDist * 1.03, 0.5, 0.98, 1.03 + tierFrac * 0.12],
      [rootX + dx * tDist + sx * halfW * 0.68, tY - archRidge * 0.22 - roll * 0.5, rootZ + dz * tDist + sz * halfW * 0.68, 0.88, 0.96, 0.96 + tierFrac * 0.12],
    ];

    for (const [px, py, pz, u, v, ao] of verts) {
      positions.push(px, py, pz);
      const nx = px + dx * 0.32;
      const ny = 0.62 + tierFrac * 0.65;
      const nz = pz + dz * 0.32;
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
    const whorlY = skirtStartY + (totalHeight - skirtStartY - 0.7) * Math.pow(frac, 0.94);

    // Distinct, organic, non-spearhead crown silhouettes per species:
    //  - Mountain Pine: broad, fullness carried high up into an irregular rounded crown
    //  - Spruce: classic lush alpine evergreen with irregular projecting tiers
    //  - Cedar: tall, ragged, softly tapering with asymmetric side boughs
    let crownRadius: number;
    if (isPine) {
      const belly = 0.62 + 0.45 * Math.sin(frac * Math.PI * 0.82);
      crownRadius = baseRadius * belly * (1.0 - frac * 0.42);
    } else if (isCedar) {
      crownRadius = baseRadius * Math.pow(1 - frac * 0.72, 0.78);
    } else {
      crownRadius = baseRadius * Math.pow(1 - frac * 0.74, 0.84);
    }

    // Irregular per-whorl fullness variation so trees never look like geometric triangles
    crownRadius *= 0.82 + rng() * 0.36;
    const branchesInWhorl = frac < 0.55 ? 6 : 5;

    for (let b = 0; b < branchesInWhorl; b++) {
      if (isPine && frac < 0.28 && rng() < 0.2) continue;

      phiAccum += GOLDEN_ANGLE + (rng() - 0.5) * 0.42;
      const az = phiAccum + (b / branchesInWhorl) * Math.PI * 2;
      const lenJitter = 0.76 + rng() * 0.48;
      const length = Math.max(1.05, crownRadius * lenJitter);
      // Generous broad scalloped pads overlap seamlessly into fluffy evergreen boughs
      const width = length * (isPine ? 1.32 : 1.24) * (0.88 + rng() * 0.26);

      const midDroop = (1.05 * (1 - frac * 0.8) + 0.1) * (isPine ? 0.65 : 1.0);
      const tipLift = isPine ? 0.32 + frac * 0.36 : 0.22 + frac * 0.32;

      pushFoliagePad(
        (rng() - 0.5) * 0.22,
        whorlY + (rng() - 0.5) * 0.32,
        (rng() - 0.5) * 0.22,
        az,
        length,
        width,
        midDroop,
        tipLift,
        frac
      );
    }
  }

  // 3. Soft, irregular, tufted evergreen crown cap (5 small staggered angled bough tufts—
  //    COMPLETELY replaces the pointy vertical spearhead cards!)
  const crownTuftCount = 5;
  for (let t = 0; t < crownTuftCount; t++) {
    const az = (t / crownTuftCount) * Math.PI * 2 + rng() * 0.6;
    const tuftY = totalHeight - 0.85 + (t / crownTuftCount) * 0.75 + (rng() - 0.5) * 0.22;
    const tuftLen = (isPine ? 1.75 : 1.35) * (0.78 + rng() * 0.42);
    const tuftW = tuftLen * 1.25;
    pushFoliagePad(
      Math.cos(az) * -0.35,
      tuftY,
      Math.sin(az) * -0.35,
      az,
      tuftLen,
      tuftW,
      -0.12 - rng() * 0.22, // gently lifted irregular crown pads!
      0.18 + rng() * 0.24,
      1.0
    );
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
 * Builds a lush, dense, natural 3-species Alpine Evergreen Forest (Alpine Spruce,
 * Mature Mountain Pine, and Irregular Cedar) carpeting the lake shoreline & foothills
 * with zero spearhead silhouettes and zero dark alpha outlines.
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
      const species: ConiferSpecies = rs < 0.42 ? 'spruce' : rs < 0.78 ? 'pine' : 'cedar';
      const fullness = 0.94 + rng() * 0.34;

      placements.push({
        x: tx,
        y: c2.y,
        z: tz,
        scaleXZ: sizeVar * fullness,
        scaleY: sizeVar * (0.88 + rng() * 0.34),
        rotY: rng() * Math.PI * 2,
        leanX: (rng() - 0.5) * 0.06,
        leanZ: (rng() - 0.5) * 0.06,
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
    const species: ConiferSpecies = rs < 0.44 ? 'spruce' : rs < 0.78 ? 'pine' : 'cedar';

    placements.push({
      x: cx,
      y: check.y,
      z: cz,
      scaleXZ: sizeVar * (0.92 + rng() * 0.32),
      scaleY: sizeVar * (0.86 + rng() * 0.34),
      rotY: rng() * Math.PI * 2,
      leanX: (rng() - 0.5) * 0.075,
      leanZ: (rng() - 0.5) * 0.075,
      species,
    });
  }

  const textures = createConiferBoughTextures();
  const foliageMat = createAlpineFoliageMaterial(textures);

  const trunkGeo = new THREE.CylinderGeometry(0.08, 0.26, 5.2, 5);
  trunkGeo.translate(0, 2.6, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#1b1410',
    roughness: 0.96,
    metalness: 0.01,
  });

  const bySpecies: Record<ConiferSpecies, TreePlacement[]> = {
    spruce: [],
    pine: [],
    cedar: [],
  };
  for (const p of placements) {
    bySpecies[p.species].push(p);
  }

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, placements.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const frostTint = new THREE.Color('#6f839e');

  let trunkIdx = 0;
  const speciesList: Array<{ key: ConiferSpecies; seed: number }> = [
    { key: 'spruce', seed: 2022 },
    { key: 'pine', seed: 3033 },
    { key: 'cedar', seed: 1011 },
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

      // Deep, rich nocturnal alpine evergreen tones
      const shade = 0.56 + ((i * 41 + seed) % 100) * 0.0046;
      const blueTone = key === 'spruce' ? 0.07 : key === 'cedar' ? 0.04 : 0.02;
      color.setRGB(
        0.33 * shade,
        0.49 * shade,
        (0.46 + blueTone) * shade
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
