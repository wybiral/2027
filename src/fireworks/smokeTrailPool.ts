import * as THREE from 'three';
import { LakeReflectionLight, MAX_REFLECTION_LIGHTS } from '../scene/water';

export interface SmokeTrailSeed {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  burnDuration: number; // how long the star/rocket lays down new spine points
  lingerLife: number; // total lifetime of each spine node before fully fading
  startWidth: number;
  endWidth: number;
  drag: number;
  gravityScale: number;
  maxAlpha: number;
  tint: THREE.Color;
}

const trailVertexShader = /* glsl */ `
  attribute vec3 aTangent;
  attribute float aSide;
  attribute float aWidth;
  attribute float aAlpha;
  attribute float aAlong;
  attribute float aAgeFrac;
  attribute float aSeed;
  attribute vec3 aTint;
  attribute float aSelfGlow;

  uniform vec3 uLightPos[${MAX_REFLECTION_LIGHTS}];
  uniform vec3 uLightColor[${MAX_REFLECTION_LIGHTS}];
  uniform float uLightIntensity[${MAX_REFLECTION_LIGHTS}];

  varying float vSide;
  varying float vAlpha;
  varying float vAlong;
  varying float vAgeFrac;
  varying float vSeed;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    vSide = aSide;
    vAlpha = aAlpha;
    vAlong = aAlong;
    vAgeFrac = aAgeFrac;
    vSeed = aSeed;

    if (aAlpha <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vLitColor = vec3(0.0);
      vLitDirView = vec3(0.0, 0.0, 1.0);
      vLitStrength = 0.0;
      return;
    }

    vec3 worldCenter = position;
    vec3 viewDir = normalize(cameraPosition - worldCenter);
    vec3 tangent = normalize(aTangent + vec3(0.0001, 0.0002, 0.0001));
    vec3 sideDir = cross(tangent, viewDir);
    float sideLen = length(sideDir);
    if (sideLen < 0.001) {
      sideDir = vec3(1.0, 0.0, 0.0);
    } else {
      sideDir /= sideLen;
    }

    vec3 displaced = worldCenter + sideDir * (aSide * aWidth);

    // Faint cool moonlit scatter so unlit clouds blend softly into the dark night sky
    vec3 accumLight = vec3(0.058, 0.078, 0.132);
    vec3 weightedDir = vec3(0.0, 0.35, 0.65);
    float totalEnergy = 0.0;

    if (aSelfGlow > 0.001) {
      accumLight += aTint * aSelfGlow * 0.23;
      totalEnergy += aSelfGlow * 0.55;
    }

    // Real-time colored scattering from up to 10 active firework & starmine bursts
    for (int i = 0; i < ${MAX_REFLECTION_LIGHTS}; i++) {
      float intensity = uLightIntensity[i];
      if (intensity <= 0.005) continue;

      vec3 toLight = uLightPos[i] - worldCenter;
      float d2 = dot(toLight, toLight);
      float atten = 1.0 / (1.0 + d2 * 0.00135);
      float energy = intensity * atten;

      if (energy > 0.004) {
        accumLight += uLightColor[i] * energy * 0.45;
        vec3 dirView = normalize((viewMatrix * vec4(toLight, 0.0)).xyz);
        weightedDir += dirView * energy;
        totalEnergy += energy;
      }
    }

    // Keep peak RGB strictly below NaturalBloomPass threshold (0.26) so smoke stays cloudy, never blooming
    float peak = max(accumLight.r, max(accumLight.g, accumLight.b));
    if (peak > 0.238) {
      accumLight *= 0.238 / peak;
    }

    vLitColor = accumLight;
    vLitDirView = normalize(weightedDir);
    vLitStrength = clamp(totalEnergy, 0.0, 1.6);

    gl_Position = projectionMatrix * viewMatrix * vec4(displaced, 1.0);
  }
`;

const trailFragmentShader = /* glsl */ `
  precision mediump float;

  uniform sampler2D uCloudTex;
  uniform float uTime;
  uniform float uSmokeIntensity;

  varying float vSide;
  varying float vAlpha;
  varying float vAlong;
  varying float vAgeFrac;
  varying float vSeed;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    if (vAlpha <= 0.003 || uSmokeIntensity <= 0.001) discard;

    float absSide = abs(vSide);
    if (absSide >= 1.0) discard;

    // 1. Domain-warped tileable billowy fBm sampling (completely breaks up straight edges!)
    vec2 baseUv = vec2(
      vAlong * 2.15 + vSeed * 0.37 - uTime * 0.045,
      vSide * 0.46 + 0.5 + vSeed * 0.19 + uTime * 0.02
    );

    vec3 warpSample = texture2D(uCloudTex, baseUv * 0.65 + vec2(uTime * 0.018, -uTime * 0.012)).rgb;
    float warpAmt = mix(0.11, 0.28, vAgeFrac);
    vec2 warpedUv = baseUv + (warpSample.rg - 0.5) * warpAmt;

    // Layer coarse cumulus billows (R) with finer turbulent eddies (G) at offset scroll
    vec3 c1 = texture2D(uCloudTex, warpedUv).rgb;
    vec3 c2 = texture2D(uCloudTex, warpedUv * 1.95 + vec2(0.41, -uTime * 0.035)).rgb;

    float billow = c1.r * 0.62 + c2.g * 0.38;

    // 2. Noise-perturbed radial silhouette so edges bulge & pinch into cottony smoke puffs
    float edgePerturb = (c1.b - 0.5) * mix(0.32, 0.62, vAgeFrac);
    float distortedSide = absSide + edgePerturb;
    float across = smoothstep(0.96, 0.12, distortedSide);
    across = pow(across, 1.35);

    // Soft longitudinal fade at head and tail ends
    float endTaper = smoothstep(0.0, 0.15, vAlong) * smoothstep(1.0, 0.78, vAlong);

    // 3. Age-driven cloud diffusion & wispy breakup:
    // Fresh trail is moderately cohesive; older trail erodes into patchy, diffuse drifting cloudlets
    float erodeLow = mix(0.14, 0.44, pow(vAgeFrac, 0.85));
    float erodeHigh = erodeLow + 0.48;
    float cloudMask = smoothstep(erodeLow, erodeHigh, billow * across);

    float density = cloudMask * endTaper;
    if (density <= 0.005) discard;

    // 4. Cloudy bumpy micro-shading so individual billows catch side-light from nearby explosions
    float bumpX = (c1.r - c2.r) * 1.4;
    float bumpY = (c1.g - c2.g) * 1.4;
    vec3 cloudN = normalize(vec3(vSide * 0.85 + bumpX, bumpY, 0.78));
    float wrapLight = 0.56 + 0.44 * max(dot(cloudN, normalize(vLitDirView)), 0.0);

    // Subtle when unlit, emerging softly as nearby firework bursts illuminate the cloud trail
    float lightVis = mix(0.32, 1.0, clamp(vLitStrength * 0.88, 0.0, 1.0));
    float finalAlpha = clamp(vAlpha * density * lightVis * uSmokeIntensity, 0.0, 0.24);

    if (finalAlpha <= 0.003) discard;
    gl_FragColor = vec4(vLitColor * wrapLight, finalAlpha);
  }
`;

const NODES_PER_TRAIL = 12;

// Seamless periodic 2D hash & value noise for truly tileable cloud textures (zero UV seams!)
function periodicHash(ix: number, iy: number, period: number, seed: number): number {
  const wx = ((ix % period) + period) % period;
  const wy = ((iy % period) + period) % period;
  let h = (wx * 374761393 + wy * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >> 13)) * 1274126177) | 0;
  h = h ^ (h >> 16);
  return (h >>> 0) / 4294967295;
}

function periodicNoise(u: number, v: number, freq: number, seed: number): number {
  const x = u * freq;
  const y = v * freq;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const n00 = periodicHash(ix, iy, freq, seed);
  const n10 = periodicHash(ix + 1, iy, freq, seed);
  const n01 = periodicHash(ix, iy + 1, freq, seed);
  const n11 = periodicHash(ix + 1, iy + 1, freq, seed);

  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function periodicBillowFbm(u: number, v: number, baseFreq: number, octaves: number, seed: number): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let freq = baseFreq;
  for (let i = 0; i < octaves; i++) {
    const n = periodicNoise(u, v, freq, seed + i * 79);
    // Inverted abs ridges create fluffy cumulus/cottony smoke billows rather than flat sine noise
    const billow = 1.0 - Math.abs(n * 2.0 - 1.0);
    sum += amp * (billow * 0.65 + n * 0.35);
    norm += amp;
    freq *= 2;
    amp *= 0.52;
  }
  return sum / norm;
}

/**
 * Generates a seamless 256x256 tileable multi-channel billowy cloud texture:
 *  - R: coarse cottony cumulus billows
 *  - G: finer turbulent smoke eddies
 *  - B: medium edge-perturbation cloud noise
 */
function createSeamlessCloudTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const r = periodicBillowFbm(u, v, 4, 4, 101);
        const g = periodicBillowFbm(u, v, 8, 4, 409);
        const b = periodicBillowFbm(u, v, 6, 3, 823);

        const idx = (y * size + x) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(r * 255)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(g * 255)));
        data[idx + 2] = Math.max(0, Math.min(255, Math.round(b * 255)));
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

interface TrailRecord {
  active: boolean;
  headX: number;
  headY: number;
  headZ: number;
  vx: number;
  vy: number;
  vz: number;
  drag: number;
  gravityScale: number;
  burnAge: number;
  burnDuration: number;
  lingerLife: number;
  startWidth: number;
  endWidth: number;
  maxAlpha: number;
  tintR: number;
  tintG: number;
  tintB: number;
  seed: number;
  sampleInterval: number;
  sampleAccum: number;
  nodeCount: number;
  nx: Float32Array;
  ny: Float32Array;
  nz: Float32Array;
  nodeAge: Float32Array;
  nodeDriftX: Float32Array;
  nodeDriftY: Float32Array;
  nodeDriftZ: Float32Array;
}

/**
 * Single-draw-call GPU 3D cloudy smoke ribbon pool that traces the ballistic arcs
 * of bursting firework stars, rockets, palms, rings, willows, and starmines—
 * expanding into diffuse, billowing, domain-warped cottony smoke clouds that waft
 * apart in the breeze and catch real-time colored light from active explosions.
 */
export class SmokeTrailPool {
  public readonly mesh: THREE.Mesh;
  private readonly maxTrails: number;
  private readonly trails: TrailRecord[] = [];
  private cursor = 0;

  // Geometry attributes (2 vertices per spine node)
  private readonly positions: Float32Array;
  private readonly tangents: Float32Array;
  private readonly sides: Float32Array;
  private readonly widths: Float32Array;
  private readonly alphas: Float32Array;
  private readonly alongs: Float32Array;
  private readonly ageFracs: Float32Array;
  private readonly seeds: Float32Array;
  private readonly tints: Float32Array;
  private readonly selfGlows: Float32Array;

  private readonly posAttr: THREE.BufferAttribute;
  private readonly tanAttr: THREE.BufferAttribute;
  private readonly widthAttr: THREE.BufferAttribute;
  private readonly alphaAttr: THREE.BufferAttribute;
  private readonly alongAttr: THREE.BufferAttribute;
  private readonly ageFracAttr: THREE.BufferAttribute;
  private readonly seedAttr: THREE.BufferAttribute;
  private readonly tintAttr: THREE.BufferAttribute;
  private readonly glowAttr: THREE.BufferAttribute;

  private readonly lightPositions: THREE.Vector3[] = [];
  private readonly lightColors: THREE.Color[] = [];
  private readonly lightIntensities: number[] = [];

  private readonly uniforms: {
    uCloudTex: { value: THREE.Texture };
    uTime: { value: number };
    uSmokeIntensity: { value: number };
    uLightPos: { value: THREE.Vector3[] };
    uLightColor: { value: THREE.Color[] };
    uLightIntensity: { value: number[] };
  };

  constructor(maxTrails = 260, initialIntensity = 0.55) {
    this.maxTrails = maxTrails;

    for (let i = 0; i < maxTrails; i++) {
      this.trails.push({
        active: false,
        headX: 0,
        headY: 0,
        headZ: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        drag: 1.4,
        gravityScale: 0.7,
        burnAge: 0,
        burnDuration: 1.2,
        lingerLife: 5.5,
        startWidth: 0.55,
        endWidth: 3.6,
        maxAlpha: 0.2,
        tintR: 1,
        tintG: 0.9,
        tintB: 0.7,
        seed: Math.random() * 100,
        sampleInterval: 0.1,
        sampleAccum: 0,
        nodeCount: 0,
        nx: new Float32Array(NODES_PER_TRAIL),
        ny: new Float32Array(NODES_PER_TRAIL),
        nz: new Float32Array(NODES_PER_TRAIL),
        nodeAge: new Float32Array(NODES_PER_TRAIL),
        nodeDriftX: new Float32Array(NODES_PER_TRAIL),
        nodeDriftY: new Float32Array(NODES_PER_TRAIL),
        nodeDriftZ: new Float32Array(NODES_PER_TRAIL),
      });
    }

    for (let i = 0; i < MAX_REFLECTION_LIGHTS; i++) {
      this.lightPositions.push(new THREE.Vector3(0, 45, -35));
      this.lightColors.push(new THREE.Color(0, 0, 0));
      this.lightIntensities.push(0);
    }

    const totalVerts = maxTrails * NODES_PER_TRAIL * 2;
    const totalIndices = maxTrails * (NODES_PER_TRAIL - 1) * 6;

    this.positions = new Float32Array(totalVerts * 3);
    this.tangents = new Float32Array(totalVerts * 3);
    this.sides = new Float32Array(totalVerts);
    this.widths = new Float32Array(totalVerts);
    this.alphas = new Float32Array(totalVerts);
    this.alongs = new Float32Array(totalVerts);
    this.ageFracs = new Float32Array(totalVerts);
    this.seeds = new Float32Array(totalVerts);
    this.tints = new Float32Array(totalVerts * 3);
    this.selfGlows = new Float32Array(totalVerts);

    const indices = new Uint32Array(totalIndices);
    let idxPtr = 0;
    for (let t = 0; t < maxTrails; t++) {
      const baseVert = t * NODES_PER_TRAIL * 2;
      for (let n = 0; n < NODES_PER_TRAIL; n++) {
        this.sides[baseVert + n * 2] = -1;
        this.sides[baseVert + n * 2 + 1] = 1;
      }
      for (let n = 0; n < NODES_PER_TRAIL - 1; n++) {
        const v0 = baseVert + n * 2;
        const v1 = v0 + 1;
        const v2 = v0 + 2;
        const v3 = v0 + 3;
        indices[idxPtr++] = v0;
        indices[idxPtr++] = v1;
        indices[idxPtr++] = v2;
        indices[idxPtr++] = v2;
        indices[idxPtr++] = v1;
        indices[idxPtr++] = v3;
      }
    }

    const geo = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.positions, 3);
    this.tanAttr = new THREE.BufferAttribute(this.tangents, 3);
    this.widthAttr = new THREE.BufferAttribute(this.widths, 1);
    this.alphaAttr = new THREE.BufferAttribute(this.alphas, 1);
    this.alongAttr = new THREE.BufferAttribute(this.alongs, 1);
    this.ageFracAttr = new THREE.BufferAttribute(this.ageFracs, 1);
    this.seedAttr = new THREE.BufferAttribute(this.seeds, 1);
    this.tintAttr = new THREE.BufferAttribute(this.tints, 3);
    this.glowAttr = new THREE.BufferAttribute(this.selfGlows, 1);

    this.posAttr.setUsage(THREE.DynamicDrawUsage);
    this.tanAttr.setUsage(THREE.DynamicDrawUsage);
    this.widthAttr.setUsage(THREE.DynamicDrawUsage);
    this.alphaAttr.setUsage(THREE.DynamicDrawUsage);
    this.alongAttr.setUsage(THREE.DynamicDrawUsage);
    this.ageFracAttr.setUsage(THREE.DynamicDrawUsage);
    this.seedAttr.setUsage(THREE.DynamicDrawUsage);
    this.tintAttr.setUsage(THREE.DynamicDrawUsage);
    this.glowAttr.setUsage(THREE.DynamicDrawUsage);

    geo.setAttribute('position', this.posAttr);
    geo.setAttribute('aTangent', this.tanAttr);
    geo.setAttribute('aSide', new THREE.BufferAttribute(this.sides, 1));
    geo.setAttribute('aWidth', this.widthAttr);
    geo.setAttribute('aAlpha', this.alphaAttr);
    geo.setAttribute('aAlong', this.alongAttr);
    geo.setAttribute('aAgeFrac', this.ageFracAttr);
    geo.setAttribute('aSeed', this.seedAttr);
    geo.setAttribute('aTint', this.tintAttr);
    geo.setAttribute('aSelfGlow', this.glowAttr);
    geo.setIndex(new THREE.BufferAttribute(indices, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 55, -25), 340);

    this.uniforms = {
      uCloudTex: { value: createSeamlessCloudTexture() },
      uTime: { value: 0 },
      uSmokeIntensity: { value: initialIntensity },
      uLightPos: { value: this.lightPositions },
      uLightColor: { value: this.lightColors },
      uLightIntensity: { value: this.lightIntensities },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: trailVertexShader,
      fragmentShader: trailFragmentShader,
      uniforms: this.uniforms,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
    });

    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    // Render strictly BEFORE additive sparks (renderOrder 2) so smoke never dims active bursts
    this.mesh.renderOrder = 1;
  }

  public setIntensity(intensity: number): void {
    this.uniforms.uSmokeIntensity.value = Math.max(0, Math.min(1, intensity));
  }

  public clear(): void {
    for (const tr of this.trails) {
      tr.active = false;
      tr.nodeCount = 0;
    }
    this.alphas.fill(0);
    this.alphaAttr.needsUpdate = true;
  }

  public spawn(seed: SmokeTrailSeed): void {
    const tr = this.trails[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxTrails;

    tr.active = true;
    tr.headX = seed.x;
    tr.headY = seed.y;
    tr.headZ = seed.z;
    tr.vx = seed.vx;
    tr.vy = seed.vy;
    tr.vz = seed.vz;
    tr.drag = seed.drag;
    tr.gravityScale = seed.gravityScale;
    tr.burnAge = 0;
    tr.burnDuration = Math.max(0.25, seed.burnDuration);
    tr.lingerLife = Math.max(1.5, seed.lingerLife);
    tr.startWidth = seed.startWidth;
    tr.endWidth = seed.endWidth;
    tr.maxAlpha = seed.maxAlpha;
    tr.tintR = seed.tint.r;
    tr.tintG = seed.tint.g;
    tr.tintB = seed.tint.b;
    tr.seed = Math.random() * 100;
    tr.sampleInterval = tr.burnDuration / (NODES_PER_TRAIL - 1);
    tr.sampleAccum = 0;
    tr.nodeCount = 2;

    // Seed initial spine nodes + per-node organic drift offsets so trails billow irregularly
    for (let n = 0; n < NODES_PER_TRAIL; n++) {
      tr.nx[n] = seed.x;
      tr.ny[n] = seed.y;
      tr.nz[n] = seed.z;
      tr.nodeAge[n] = 0;
      tr.nodeDriftX[n] = (Math.random() - 0.5) * 1.15;
      tr.nodeDriftY[n] = (Math.random() - 0.35) * 0.85;
      tr.nodeDriftZ[n] = (Math.random() - 0.5) * 1.15;
    }
  }

  public update(dt: number, elapsed: number, lights: LakeReflectionLight[]): void {
    const safeDt = Math.min(dt, 0.05);
    this.uniforms.uTime.value = elapsed;

    // Sync active burst lights
    for (let i = 0; i < MAX_REFLECTION_LIGHTS; i++) {
      if (i < lights.length) {
        this.lightPositions[i].copy(lights[i].position);
        this.lightColors[i].copy(lights[i].color);
        this.lightIntensities[i] = lights[i].intensity;
      } else {
        this.lightIntensities[i] = 0;
      }
    }

    // Adaptive Finale clearing so dense salvos stay crisp and never turn foggy
    let activeCount = 0;
    for (let i = 0; i < this.maxTrails; i++) {
      if (this.trails[i].active) activeCount++;
    }
    const crowdLoad = activeCount / this.maxTrails;
    const ageSpeed = 1.0 + crowdLoad * 1.05;

    const gravity = -9.2;
    const baseWindX = 1.4 + Math.sin(elapsed * 0.18) * 0.65 + crowdLoad * 0.65;
    const baseWindZ = 0.35 + Math.cos(elapsed * 0.14) * 0.35;

    for (let t = 0; t < this.maxTrails; t++) {
      const tr = this.trails[t];
      const baseVert = t * NODES_PER_TRAIL * 2;

      if (!tr.active) {
        for (let n = 0; n < NODES_PER_TRAIL * 2; n++) {
          this.alphas[baseVert + n] = 0;
        }
        continue;
      }

      // 1. Advance live burning star/rocket head & record spine points along its real trajectory
      if (tr.burnAge < tr.burnDuration) {
        tr.burnAge += safeDt;
        const dragFactor = Math.exp(-tr.drag * safeDt);
        tr.vx = tr.vx * dragFactor + Math.sin(elapsed * 0.25) * 0.45 * safeDt;
        tr.vy = tr.vy * dragFactor + gravity * tr.gravityScale * safeDt;
        tr.vz = tr.vz * dragFactor;

        tr.headX += tr.vx * safeDt;
        tr.headY = Math.max(0.2, tr.headY + tr.vy * safeDt);
        tr.headZ += tr.vz * safeDt;

        tr.sampleAccum += safeDt;
        if (tr.sampleAccum >= tr.sampleInterval && tr.nodeCount < NODES_PER_TRAIL) {
          tr.sampleAccum -= tr.sampleInterval;
          tr.nodeCount++;
        }

        const tipIdx = tr.nodeCount - 1;
        tr.nx[tipIdx] = tr.headX;
        tr.ny[tipIdx] = tr.headY;
        tr.nz[tipIdx] = tr.headZ;
        tr.nodeAge[tipIdx] = 0;
      }

      // 2. Drift, billow, and shear recorded spine nodes organically in the mountain breeze
      let anyAlive = false;
      const count = tr.nodeCount;
      for (let n = 0; n < count; n++) {
        const isLiveTip = tr.burnAge < tr.burnDuration && n === count - 1;
        if (!isLiveTip) {
          tr.nodeAge[n] += safeDt * ageSpeed;
          const frac = Math.min(1, tr.nodeAge[n] / tr.lingerLife);

          const heightScale = 0.6 + Math.min(1.15, tr.ny[n] / 55);
          // Spatial wind eddies + per-node irregular billowing break up straight arcs naturally
          const eddyPhase = tr.ny[n] * 0.12 + tr.nx[n] * 0.08 + elapsed * 0.55;
          const turbScale = 0.35 + frac * 1.15;
          const eddyX = Math.sin(eddyPhase) * 0.55 + tr.nodeDriftX[n] * turbScale;
          const eddyY = Math.cos(eddyPhase * 0.8) * 0.35 + tr.nodeDriftY[n] * 0.65 * turbScale + 0.24 * (1 - frac * 0.5);
          const eddyZ = Math.cos(eddyPhase * 1.1) * 0.55 + tr.nodeDriftZ[n] * turbScale;

          tr.nx[n] += (baseWindX * heightScale + eddyX) * safeDt;
          tr.ny[n] += eddyY * safeDt;
          tr.nz[n] += (baseWindZ * heightScale + eddyZ) * safeDt;
        }

        if (tr.nodeAge[n] < tr.lingerLife) {
          anyAlive = true;
        }
      }

      if (!anyAlive && tr.burnAge >= tr.burnDuration) {
        tr.active = false;
        for (let n = 0; n < NODES_PER_TRAIL * 2; n++) {
          this.alphas[baseVert + n] = 0;
        }
        continue;
      }

      // 3. Write billboarded cloudy ribbon vertices into GPU buffers
      const denom = Math.max(1, count - 1);
      for (let n = 0; n < NODES_PER_TRAIL; n++) {
        const clampedN = Math.min(n, count - 1);
        const px = tr.nx[clampedN];
        const py = tr.ny[clampedN];
        const pz = tr.nz[clampedN];

        const prevN = Math.max(0, clampedN - 1);
        const nextN = Math.min(count - 1, clampedN + 1);
        const tx = tr.nx[nextN] - tr.nx[prevN];
        const ty = tr.ny[nextN] - tr.ny[prevN];
        const tz = tr.nz[nextN] - tr.nz[prevN];

        const nodeFrac = Math.min(1, tr.nodeAge[clampedN] / tr.lingerLife);
        const fadeIn = Math.min(1, tr.nodeAge[clampedN] / 0.16);
        const fadeOut = Math.pow(1 - nodeFrac, 1.45);
        const alpha = n < count ? tr.maxAlpha * (0.28 + 0.72 * fadeIn) * fadeOut : 0;

        // Rapid early puff expansion followed by wide diffuse cloudy drift
        const growCurve = 1 - Math.pow(1 - nodeFrac, 2.1);
        const width = tr.startWidth + (tr.endWidth - tr.startWidth) * growCurve;
        const along = clampedN / denom;
        const selfGlow = Math.exp(-tr.nodeAge[clampedN] * 2.0) * 0.82;

        for (let s = 0; s < 2; s++) {
          const v = baseVert + n * 2 + s;
          const v3 = v * 3;
          this.positions[v3] = px;
          this.positions[v3 + 1] = py;
          this.positions[v3 + 2] = pz;

          this.tangents[v3] = tx;
          this.tangents[v3 + 1] = ty;
          this.tangents[v3 + 2] = tz;

          this.widths[v] = width;
          this.alphas[v] = alpha;
          this.alongs[v] = along;
          this.ageFracs[v] = nodeFrac;
          this.seeds[v] = tr.seed;

          this.tints[v3] = tr.tintR;
          this.tints[v3 + 1] = tr.tintG;
          this.tints[v3 + 2] = tr.tintB;
          this.selfGlows[v] = selfGlow;
        }
      }
    }

    this.posAttr.needsUpdate = true;
    this.tanAttr.needsUpdate = true;
    this.widthAttr.needsUpdate = true;
    this.alphaAttr.needsUpdate = true;
    this.alongAttr.needsUpdate = true;
    this.ageFracAttr.needsUpdate = true;
    this.seedAttr.needsUpdate = true;
    this.tintAttr.needsUpdate = true;
    this.glowAttr.needsUpdate = true;
  }
}
