import * as THREE from 'three';
import { createRng, fbm2D } from '../utils/noise';

export interface PierDimensions {
  xCenter: number;
  halfWidth: number;
  zStart: number;
  zEnd: number;
  deckY: number;
}

export interface LanternPlacement {
  x: number;
  z: number;
  yOverride?: number;
  addLight?: boolean;
  onPier?: boolean;
}

interface WoodTextures {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * Generates procedural 512x512 PBR textures for weathered lakeside cedar timber:
 *  - Silvered dark cedar wood grain with subtle plank streaks & knots
 *  - Matching bump map for tactile grain grooves & saw-cut relief
 *  - Matching roughness map for realistic damp evening lake-dew sheen
 */
function createWeatheredWoodTextures(): WoodTextures {
  const size = 512;

  const colCanvas = document.createElement('canvas');
  colCanvas.width = size;
  colCanvas.height = size;
  const cCtx = colCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  if (cCtx && bCtx && rCtx) {
    const colImg = cCtx.createImageData(size, size);
    const bumpImg = bCtx.createImageData(size, size);
    const roughImg = rCtx.createImageData(size, size);

    const cData = colImg.data;
    const bData = bumpImg.data;
    const rData = roughImg.data;

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;

        // Stretched wood grain fibers along X with organic wave & knot distortion
        const warp = fbm2D(u * 2.5, v * 5.0, 3, 2.0, 0.5, 412) * 0.14;
        const ringVal = Math.sin((v * 26.0 + warp * 18.0) * Math.PI) * 0.5 + 0.5;
        const fineFiber = fbm2D(u * 4.0, v * 48.0, 3, 2.1, 0.5, 913) * 0.5 + 0.5;
        const weatherPatch = fbm2D(u * 3.5, v * 3.5, 3, 2.0, 0.5, 721) * 0.5 + 0.5;

        const grain = ringVal * 0.42 + fineFiber * 0.58;
        // Aged weathered lakeside cedar: warm muted grey-brown timber
        const silvering = weatherPatch * 0.32;
        const r = Math.round((56 + grain * 42) * (1 - silvering * 0.15) + silvering * 26);
        const g = Math.round((46 + grain * 36) * (1 - silvering * 0.1) + silvering * 28);
        const b = Math.round((39 + grain * 30) + silvering * 34);

        const bump = Math.round(Math.max(0, Math.min(255, (grain * 0.72 + fineFiber * 0.28) * 255)));
        // Damp lakeside evening dew makes weathered timber slightly lower roughness in patches
        const rough = Math.round(Math.max(125, Math.min(242, (0.58 + (1 - weatherPatch) * 0.28 + (1 - grain) * 0.12) * 255)));

        const idx = (y * size + x) * 4;
        cData[idx] = Math.min(255, r);
        cData[idx + 1] = Math.min(255, g);
        cData[idx + 2] = Math.min(255, b);
        cData[idx + 3] = 255;

        bData[idx] = bump;
        bData[idx + 1] = bump;
        bData[idx + 2] = bump;
        bData[idx + 3] = 255;

        rData[idx] = rough;
        rData[idx + 1] = rough;
        rData[idx + 2] = rough;
        rData[idx + 3] = 255;
      }
    }

    cCtx.putImageData(colImg, 0, 0);
    bCtx.putImageData(bumpImg, 0, 0);
    rCtx.putImageData(roughImg, 0, 0);
  }

  const setupTex = (canvas: HTMLCanvasElement, isColor: boolean): THREE.CanvasTexture => {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  };

  return {
    map: setupTex(colCanvas, true),
    bumpMap: setupTex(bumpCanvas, false),
    roughnessMap: setupTex(roughCanvas, false),
  };
}

/**
 * Merges an array of positioned/rotated BufferGeometries into a single BufferGeometry
 * (lightweight zero-dependency helper for instanced lantern ironwork).
 */
function mergeSimpleGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let totalVerts = 0;
  let totalIndices = 0;

  for (const g of geos) {
    const pos = g.attributes.position;
    totalVerts += pos.count;
    totalIndices += g.index ? g.index.count : pos.count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const indices = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;

  for (const g of geos) {
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    positions.set(pos.array as Float32Array, vOffset * 3);
    if (norm) {
      normals.set(norm.array as Float32Array, vOffset * 3);
    }

    if (g.index) {
      const idxArr = g.index.array;
      for (let i = 0; i < idxArr.length; i++) {
        indices[iOffset++] = idxArr[i] + vOffset;
      }
    } else {
      for (let i = 0; i < pos.count; i++) {
        indices[iOffset++] = vOffset + i;
      }
    }

    vOffset += pos.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

/**
 * Builds a photorealistic weathered lakeside timber viewing pier:
 *  - Individual beveled timber deck planks with subtle plank-to-plank variation & 3cm water gaps
 *  - Heavy timber stringers, iron-banded pilings with darkened wet-waterline bases
 *  - Chamfered timber posts with pyramid caps, cedar top handrail & taut brushed-steel cable rails
 *  - Cast-iron mooring cleats & a slatted cedar + wrought-iron lakeside bench
 */
export function buildRealisticPier(config: PierDimensions): THREE.Group {
  const pier = new THREE.Group();
  pier.name = 'RealisticLakesidePier';
  const rng = createRng(912027);

  const woodTex = createWeatheredWoodTextures();

  const plankMat = new THREE.MeshStandardMaterial({
    color: '#6b5b4e',
    map: woodTex.map,
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.045,
    roughnessMap: woodTex.roughnessMap,
    roughness: 0.82,
    metalness: 0.04,
  });

  const heavyTimberMat = new THREE.MeshStandardMaterial({
    color: '#2c231c',
    map: woodTex.map,
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.04,
    roughness: 0.88,
    metalness: 0.03,
  });

  const wetPilingMat = new THREE.MeshStandardMaterial({
    color: '#171412',
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.045,
    roughness: 0.42, // damp waterline sheen
    metalness: 0.06,
  });

  const ironMat = new THREE.MeshStandardMaterial({
    color: '#1c2028',
    roughness: 0.46,
    metalness: 0.78,
  });

  const cableMat = new THREE.MeshStandardMaterial({
    color: '#6b7482',
    roughness: 0.35,
    metalness: 0.86,
  });

  const length = config.zStart - config.zEnd;
  const width = config.halfWidth * 2;
  const centerZ = (config.zStart + config.zEnd) * 0.5;

  // 1. Individual weathered timber deck planks (with subtle gaps & per-board shade/height variation)
  const plankDepth = 0.37;
  const plankGap = 0.032;
  const pitch = plankDepth + plankGap;
  const mainPlankCount = Math.floor(length / pitch);
  const rampPlankCount = 11;
  const totalPlanks = mainPlankCount + rampPlankCount;

  const plankGeo = new THREE.BoxGeometry(width, 0.095, plankDepth);
  const planks = new THREE.InstancedMesh(plankGeo, plankMat, totalPlanks);
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();

  let pIdx = 0;
  for (let i = 0; i < mainPlankCount; i++) {
    const pz = config.zEnd + plankDepth * 0.5 + i * pitch;
    const yJitter = (rng() - 0.5) * 0.008;
    const xJitter = (rng() - 0.5) * 0.02;
    dummy.position.set(config.xCenter + xJitter, config.deckY - 0.048 + yJitter, pz);
    dummy.rotation.set(0, (rng() - 0.5) * 0.004, (rng() - 0.5) * 0.003);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    planks.setMatrixAt(pIdx, dummy.matrix);

    const tone = 0.78 + rng() * 0.38;
    col.setRGB(tone, tone * (0.95 + rng() * 0.06), tone * (0.9 + rng() * 0.08));
    planks.setColorAt(pIdx, col);
    pIdx++;
  }

  // Shore entrance ramp planks sloping smoothly onto the sandy cobble trail
  for (let i = 0; i < rampPlankCount; i++) {
    const frac = i / (rampPlankCount - 1);
    const pz = config.zStart + 0.12 + i * 0.38;
    const py = config.deckY - 0.06 - frac * 0.72;
    dummy.position.set(config.xCenter, py, pz);
    dummy.rotation.set(0.17, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    planks.setMatrixAt(pIdx, dummy.matrix);

    const tone = 0.74 + rng() * 0.34;
    col.setRGB(tone, tone * 0.96, tone * 0.92);
    planks.setColorAt(pIdx, col);
    pIdx++;
  }

  planks.instanceMatrix.needsUpdate = true;
  if (planks.instanceColor) planks.instanceColor.needsUpdate = true;
  pier.add(planks);

  // 2. Heavy longitudinal structural timber stringers & edge curb fascia boards
  const stringerGeo = new THREE.BoxGeometry(0.2, 0.26, length + 0.2);
  for (const sx of [-config.halfWidth + 0.25, -0.95, 0.95, config.halfWidth - 0.25]) {
    const stringer = new THREE.Mesh(stringerGeo, heavyTimberMat);
    stringer.position.set(config.xCenter + sx, config.deckY - 0.22, centerZ);
    pier.add(stringer);
  }

  // Side curb trim boards running cleanly along deck edges
  const curbGeo = new THREE.BoxGeometry(0.11, 0.13, length);
  for (const side of [-1, 1]) {
    const curb = new THREE.Mesh(curbGeo, heavyTimberMat);
    curb.position.set(
      config.xCenter + side * (config.halfWidth - 0.05),
      config.deckY + 0.04,
      centerZ
    );
    pier.add(curb);
  }

  // 3. Weathered Support Pilings (with wet-waterline bases, iron straps, chamfered railing posts & caps)
  const upperPilingGeo = new THREE.CylinderGeometry(0.16, 0.18, 2.1, 10);
  const lowerWetPilingGeo = new THREE.CylinderGeometry(0.185, 0.21, 5.4, 10);
  const strapGeo = new THREE.CylinderGeometry(0.175, 0.175, 0.11, 10);
  const postGeo = new THREE.BoxGeometry(0.15, 1.02, 0.15);
  const postCapGeo = new THREE.ConeGeometry(0.125, 0.07, 4);
  postCapGeo.rotateY(Math.PI * 0.25);

  const cleatBaseGeo = new THREE.BoxGeometry(0.12, 0.05, 0.36);
  const cleatHornGeo = new THREE.BoxGeometry(0.08, 0.06, 0.48);

  const postZs: number[] = [];
  for (let z = config.zEnd + 0.55; z <= config.zStart - 0.2; z += 4.8) {
    postZs.push(z);
  }
  postZs.push(config.zStart - 0.3);

  for (let idx = 0; idx < postZs.length; idx++) {
    const z = postZs[idx];
    for (const side of [-1, 1]) {
      const px = config.xCenter + side * (config.halfWidth - 0.22);

      // Upper weathered timber piling + darkened wet underwater piling
      const upPiling = new THREE.Mesh(upperPilingGeo, heavyTimberMat);
      upPiling.position.set(px, config.deckY - 1.05, z);
      pier.add(upPiling);

      const wetPiling = new THREE.Mesh(lowerWetPilingGeo, wetPilingMat);
      wetPiling.position.set(px, config.deckY - 4.75, z);
      pier.add(wetPiling);

      // Iron reinforcement band around piling head
      const strap = new THREE.Mesh(strapGeo, ironMat);
      strap.position.set(px, config.deckY - 0.32, z);
      pier.add(strap);

      // Square timber railing post + pyramid cap
      const post = new THREE.Mesh(postGeo, heavyTimberMat);
      post.position.set(px, config.deckY + 0.52, z);
      pier.add(post);

      const cap = new THREE.Mesh(postCapGeo, ironMat);
      cap.position.set(px, config.deckY + 1.06, z);
      pier.add(cap);

      // Cast-iron mooring cleats on alternating posts
      if (idx % 2 === 0 && idx < postZs.length - 1) {
        const cleatX = config.xCenter + side * (config.halfWidth - 0.08);
        const cBase = new THREE.Mesh(cleatBaseGeo, ironMat);
        cBase.position.set(cleatX, config.deckY + 0.04, z + 1.2);
        const cHorn = new THREE.Mesh(cleatHornGeo, ironMat);
        cHorn.position.set(cleatX, config.deckY + 0.09, z + 1.2);
        pier.add(cBase, cHorn);
      }
    }
  }

  // 4. Heavy Cedar Top Handrails + Twin Taut Galvanized Steel Cable Rails (unobstructed lake view!)
  const railSpan = config.zStart - config.zEnd - 0.7;
  const topRailGeo = new THREE.BoxGeometry(0.17, 0.085, railSpan);
  const cableGeo = new THREE.CylinderGeometry(0.011, 0.011, railSpan, 6);
  cableGeo.rotateX(Math.PI * 0.5);

  for (const side of [-1, 1]) {
    const rx = config.xCenter + side * (config.halfWidth - 0.22);

    const topRail = new THREE.Mesh(topRailGeo, plankMat);
    topRail.position.set(rx, config.deckY + 0.99, centerZ);
    pier.add(topRail);

    // 3 taut horizontal stainless steel cable lines between posts
    for (const cy of [0.3, 0.55, 0.78]) {
      const cable = new THREE.Mesh(cableGeo, cableMat);
      cable.position.set(rx, config.deckY + cy, centerZ);
      pier.add(cable);
    }
  }

  // 5. Detailed Slatted Cedar & Wrought-Iron Lakeside Viewing Bench near the end of the pier
  const benchGroup = new THREE.Group();
  benchGroup.position.set(config.xCenter, config.deckY, config.zEnd + 2.35);

  const slatGeo = new THREE.BoxGeometry(2.5, 0.055, 0.14);
  for (let s = 0; s < 3; s++) {
    const slat = new THREE.Mesh(slatGeo, plankMat);
    slat.position.set(0, 0.46, -0.18 + s * 0.17);
    benchGroup.add(slat);
  }
  const legGeo = new THREE.BoxGeometry(0.07, 0.46, 0.48);
  const armGeo = new THREE.BoxGeometry(0.07, 0.22, 0.46);
  for (const lx of [-1.08, 1.08]) {
    const leg = new THREE.Mesh(legGeo, ironMat);
    leg.position.set(lx, 0.23, 0);
    const arm = new THREE.Mesh(armGeo, ironMat);
    arm.position.set(lx, 0.57, 0);
    benchGroup.add(leg, arm);
  }
  pier.add(benchGroup);

  return pier;
}

/**
 * Builds an architectural wrought-iron caged alpine lantern head + tapered iron post geometry
 * (single merged geometry for all instanced lantern ironwork):
 *  - Stepped cast-iron plinth & mounting flange
 *  - Tapered iron column with decorative neck collar
 *  - Caged lantern housing: base tray, 4 slim corner mullions, mid-cage band, overhanging hipped roof & finial
 */
function buildWroughtIronLanternFrameGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  const addCyl = (
    rt: number,
    rb: number,
    h: number,
    segs: number,
    y: number,
    x = 0,
    z = 0
  ) => {
    const g = new THREE.CylinderGeometry(rt, rb, h, segs);
    g.translate(x, y, z);
    parts.push(g);
  };

  const addBox = (w: number, h: number, d: number, y: number, x = 0, z = 0, rotY = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rotY !== 0) g.rotateY(rotY);
    g.translate(x, y, z);
    parts.push(g);
  };

  // Base flange & stepped plinth
  addCyl(0.12, 0.16, 0.12, 8, 0.06);
  addCyl(0.085, 0.115, 0.24, 8, 0.22);

  // Main slender wrought-iron lamp post + decorative mid/top rings
  addCyl(0.048, 0.072, 1.72, 8, 1.18);
  addCyl(0.072, 0.072, 0.05, 8, 1.92);

  // Lantern cradle / lower iron tray (y = 2.02..2.10)
  addCyl(0.145, 0.075, 0.09, 4, 2.055);
  addBox(0.24, 0.032, 0.24, 2.105, 0, 0, Math.PI * 0.25);

  // 4 crisp corner wrought-iron cage mullions framing the glass chimney (y = 2.12..2.46)
  const strutDist = 0.115;
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const sx = Math.cos(ang) * strutDist;
    const sz = Math.sin(ang) * strutDist;
    addBox(0.018, 0.35, 0.018, 2.29, sx, sz, ang);
  }

  // Subtle horizontal cage ring around mid-chimney
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const rx = Math.cos(ang) * 0.082;
    const rz = Math.sin(ang) * 0.082;
    addBox(0.012, 0.014, 0.17, 2.28, rx, rz, ang);
  }

  // Upper lantern iron collar & overhanging stepped hipped roof (y = 2.46..2.66)
  addBox(0.28, 0.032, 0.28, 2.47, 0, 0, Math.PI * 0.25);
  const lowerRoof = new THREE.CylinderGeometry(0.11, 0.24, 0.11, 4);
  lowerRoof.rotateY(Math.PI * 0.25);
  lowerRoof.translate(0, 2.535, 0);
  parts.push(lowerRoof);

  const upperRoof = new THREE.CylinderGeometry(0.035, 0.12, 0.07, 4);
  upperRoof.rotateY(Math.PI * 0.25);
  upperRoof.translate(0, 2.615, 0);
  parts.push(upperRoof);

  // Top vent cap & small wrought-iron finial sphere
  addCyl(0.02, 0.025, 0.05, 6, 2.665);
  const finial = new THREE.SphereGeometry(0.028, 8, 6);
  finial.translate(0, 2.705, 0);
  parts.push(finial);

  return mergeSimpleGeometries(parts);
}

export interface RealisticLanternResult {
  lanternGroup: THREE.Group;
  lanternLights: THREE.PointLight[];
  update: (elapsed: number) => void;
}

/**
 * Builds photorealistic wrought-iron caged alpine lanterns with recessed warm frosted glass
 * chimneys and crisp tungsten filament cores (eliminating cartoonish floating yellow globes!).
 */
export function buildRealisticLanterns(
  placements: LanternPlacement[],
  getTerrainHeight: (x: number, z: number) => number
): RealisticLanternResult {
  const lanternGroup = new THREE.Group();
  lanternGroup.name = 'RealisticAlpineLanterns';
  const lanternLights: THREE.PointLight[] = [];

  const ironFrameGeo = buildWroughtIronLanternFrameGeometry();
  const ironFrameMat = new THREE.MeshStandardMaterial({
    color: '#191d25',
    roughness: 0.44,
    metalness: 0.82,
  });

  // Recessed warm amber frosted glass chimney (soft warm glow—never a blown-out giant sphere!)
  const glassGeo = new THREE.CylinderGeometry(0.082, 0.072, 0.30, 8);
  glassGeo.translate(0, 2.29, 0);
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#ffe2b0',
    emissive: '#ff9b38',
    emissiveIntensity: 0.58,
    roughness: 0.28,
    metalness: 0.05,
    transparent: true,
    opacity: 0.72,
  });

  // Crisp small inner warm tungsten filament core (provides delicate centered bloom sparkle!)
  const bulbGeo = new THREE.CylinderGeometry(0.02, 0.024, 0.09, 8);
  bulbGeo.translate(0, 2.31, 0);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: '#fff6de',
    emissive: '#ffbe62',
    emissiveIntensity: 2.35,
    roughness: 0.15,
  });

  const frames = new THREE.InstancedMesh(ironFrameGeo, ironFrameMat, placements.length);
  const glasses = new THREE.InstancedMesh(glassGeo, glassMat, placements.length);
  const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, placements.length);

  const dummy = new THREE.Object3D();

  placements.forEach((pt, idx) => {
    const baseY = pt.yOverride !== undefined ? pt.yOverride : getTerrainHeight(pt.x, pt.z);
    // Slightly shorter lantern height on the pier so the wrought-iron cage sits naturally
    // along the timber railing sightline without obstructing the fireworks view
    const scaleY = pt.onPier ? 0.84 : 0.96;

    dummy.position.set(pt.x, baseY, pt.z);
    dummy.rotation.set(0, pt.onPier ? 0 : (idx * 0.7) % (Math.PI * 2), 0);
    dummy.scale.set(1, scaleY, 1);
    dummy.updateMatrix();

    frames.setMatrixAt(idx, dummy.matrix);
    glasses.setMatrixAt(idx, dummy.matrix);
    bulbs.setMatrixAt(idx, dummy.matrix);

    if (pt.addLight) {
      const light = new THREE.PointLight('#ff9b42', pt.onPier ? 4.8 : 6.2, 20, 1.9);
      light.position.set(pt.x, baseY + 2.3 * scaleY, pt.z);
      lanternGroup.add(light);
      lanternLights.push(light);
    }
  });

  frames.instanceMatrix.needsUpdate = true;
  glasses.instanceMatrix.needsUpdate = true;
  bulbs.instanceMatrix.needsUpdate = true;

  lanternGroup.add(frames, glasses, bulbs);

  const update = (elapsed: number) => {
    for (let i = 0; i < lanternLights.length; i++) {
      const base = i < 2 ? 4.8 : 6.0;
      const flicker =
        Math.sin(elapsed * 3.4 + i * 2.17) * 0.45 +
        Math.sin(elapsed * 7.8 + i * 4.3) * 0.18;
      lanternLights[i].intensity = base + flicker;
    }
    bulbMat.emissiveIntensity = 2.25 + Math.sin(elapsed * 3.1) * 0.18;
    glassMat.emissiveIntensity = 0.56 + Math.sin(elapsed * 3.1) * 0.04;
  };

  return { lanternGroup, lanternLights, update };
}
