import * as THREE from 'three';
import { LakeReflectionLight, MAX_REFLECTION_LIGHTS } from '../scene/water';
import { fbm2D } from '../utils/noise';

export interface SmokeSpawnParams {
  x: number;
  y: number;
  z: number;
  vx?: number;
  vy?: number;
  vz?: number;
  startSize: number;
  endSize: number;
  life: number;
  maxAlpha: number;
  drag?: number;
  buoyancy?: number;
  initialTint?: THREE.Color;
  selfGlow?: number;
}

const smokeVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRotation;
  attribute float aVariant;
  attribute vec3 aTint;
  attribute float aSelfGlow;

  uniform float uPixelRatio;
  uniform float uViewportHeight;
  uniform vec3 uLightPos[${MAX_REFLECTION_LIGHTS}];
  uniform vec3 uLightColor[${MAX_REFLECTION_LIGHTS}];
  uniform float uLightIntensity[${MAX_REFLECTION_LIGHTS}];

  varying float vAlpha;
  varying float vRotation;
  varying float vVariant;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    vAlpha = aAlpha;
    vRotation = aRotation;
    vVariant = aVariant;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec4 mvPos = viewMatrix * worldPos;
    float dist = max(-mvPos.z, 1.0);

    // Subtle cool moonlit ambient scatter so unlit smoke barely hints at a dark silhouette
    vec3 accumLight = vec3(0.055, 0.075, 0.125);
    vec3 weightedDir = vec3(0.0, 0.35, 0.5);
    float totalLightEnergy = 0.0;

    // Fresh detonation/trail residual warmth right at birth
    if (aSelfGlow > 0.001) {
      accumLight += aTint * aSelfGlow * 0.24;
      totalLightEnergy += aSelfGlow * 0.45;
    }

    // Dynamic real-time scattering from up to 10 active firework & starmine burst lights
    for (int i = 0; i < ${MAX_REFLECTION_LIGHTS}; i++) {
      float intensity = uLightIntensity[i];
      if (intensity <= 0.005) continue;

      vec3 toLight = uLightPos[i] - worldPos.xyz;
      float d2 = dot(toLight, toLight);
      float atten = 1.0 / (1.0 + d2 * 0.0018);
      float energy = intensity * atten;

      if (energy > 0.004) {
        accumLight += uLightColor[i] * energy * 0.42;
        vec3 dirView = normalize((viewMatrix * vec4(toLight, 0.0)).xyz);
        weightedDir += dirView * energy;
        totalLightEnergy += energy;
      }
    }

    // Soft-cap RGB strictly below NaturalBloomPass threshold (0.26) so smoke never turns into hazy bloom
    float peak = max(accumLight.r, max(accumLight.g, accumLight.b));
    if (peak > 0.235) {
      accumLight *= 0.235 / peak;
    }

    vLitColor = accumLight;
    vLitDirView = normalize(weightedDir);
    vLitStrength = clamp(totalLightEnergy, 0.0, 1.6);

    float ptSize = aSize * (uViewportHeight * 0.72 / dist) * uPixelRatio;
    gl_PointSize = clamp(ptSize, 2.0, 210.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const smokeFragmentShader = /* glsl */ `
  precision mediump float;

  uniform sampler2D uAtlas;
  uniform float uSmokeIntensity;

  varying float vAlpha;
  varying float vRotation;
  varying float vVariant;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    if (vAlpha <= 0.003 || uSmokeIntensity <= 0.001) discard;

    vec2 centered = gl_PointCoord - 0.5;
    float r2 = dot(centered, centered);
    if (r2 >= 0.25) discard;

    // Rotate sprite cleanly around its center
    float c = cos(vRotation);
    float s = sin(vRotation);
    vec2 rotUv = vec2(
      centered.x * c - centered.y * s,
      centered.x * s + centered.y * c
    ) + 0.5;

    // Sample 1 of 4 organic billowy wisp tiles in the 2x2 procedural atlas
    float idx = floor(vVariant + 0.5);
    float col = mod(idx, 2.0);
    float row = floor(idx * 0.5);
    vec2 atlasUv = (rotUv + vec2(col, row)) * 0.5;

    float wisp = texture2D(uAtlas, atlasUv).r;
    float edgeMask = smoothstep(0.24, 0.04, r2);
    float density = wisp * edgeMask;
    if (density <= 0.005) discard;

    // Pseudo-3D spherical normal gives volumetric lit edge toward the nearest burst
    vec2 nXY = centered * 1.9;
    float nZ = sqrt(max(0.06, 1.0 - dot(nXY, nXY)));
    vec3 pseudoN = normalize(vec3(nXY.x, -nXY.y, nZ));
    float wrapLight = 0.58 + 0.42 * max(dot(pseudoN, normalize(vLitDirView)), 0.0);

    // Night smoke is nearly invisible when unlit, emerging softly as nearby fireworks illuminate it
    float lightVisibility = mix(0.28, 1.0, clamp(vLitStrength * 0.85, 0.0, 1.0));
    float finalAlpha = clamp(vAlpha * density * lightVisibility * uSmokeIntensity, 0.0, 0.26);

    gl_FragColor = vec4(vLitColor * wrapLight, finalAlpha);
  }
`;

/**
 * Generates a 256x256 2x2 sprite atlas of 4 distinct, soft, billowy fBm smoke wisps
 * tapering smoothly to 0.0 well before tile borders.
 */
function createSmokeAtlasTexture(): THREE.CanvasTexture {
  const size = 256;
  const tile = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    const seeds = [101, 307, 619, 947];

    for (let ty = 0; ty < 2; ty++) {
      for (let tx = 0; tx < 2; tx++) {
        const seed = seeds[ty * 2 + tx];
        for (let py = 0; py < tile; py++) {
          for (let px = 0; px < tile; px++) {
            const nx = (px / (tile - 1)) * 2 - 1;
            const ny = (py / (tile - 1)) * 2 - 1;
            const r = Math.hypot(nx, ny);

            // Smooth radial envelope reaching exact 0 before r = 0.92
            const radial = Math.max(0, 1 - r / 0.92);
            const smoothRad = radial * radial * (3 - 2 * radial);

            // Multi-octave organic wisps with slight warp
            const warpX = fbm2D(nx * 2.2 + 4.1, ny * 2.2 - 1.7, 3, 2.0, 0.5, seed + 17) * 0.35;
            const warpY = fbm2D(nx * 2.2 - 2.3, ny * 2.2 + 3.4, 3, 2.0, 0.5, seed + 41) * 0.35;
            const n = fbm2D((nx + warpX) * 2.6, (ny + warpY) * 2.6, 4, 2.05, 0.52, seed) * 0.5 + 0.5;

            // Soft cloudy wisps: hollow slightly at edges, airy internal filaments
            const shaped = Math.pow(Math.max(0, n * 0.85 + 0.22), 1.45) * smoothRad;
            const val = Math.max(0, Math.min(255, Math.round(shaped * 255)));

            const gx = tx * tile + px;
            const gy = ty * tile + py;
            const idx = (gy * size + gx) * 4;
            data[idx] = val;
            data[idx + 1] = val;
            data[idx + 2] = val;
            data[idx + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Lightweight pre-allocated GPU smoke pool rendered BEFORE additive sparks so
 * lingering illuminated smoke outlines & rocket wisps add photorealism without
 * ever dimming or obscuring active fireworks.
 */
export class SmokePool {
  public readonly points: THREE.Points;
  private readonly maxPuffs: number;

  // GPU attribute buffers
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly alphas: Float32Array;
  private readonly rotations: Float32Array;
  private readonly variants: Float32Array;
  private readonly tints: Float32Array;
  private readonly selfGlows: Float32Array;

  // CPU simulation arrays
  private readonly vx: Float32Array;
  private readonly vy: Float32Array;
  private readonly vz: Float32Array;
  private readonly startSize: Float32Array;
  private readonly endSize: Float32Array;
  private readonly age: Float32Array;
  private readonly life: Float32Array;
  private readonly maxAlpha: Float32Array;
  private readonly drag: Float32Array;
  private readonly buoyancy: Float32Array;
  private readonly spin: Float32Array;
  private readonly baseSelfGlow: Float32Array;
  private readonly alive: Uint8Array;

  private cursor = 0;
  private readonly posAttr: THREE.BufferAttribute;
  private readonly sizeAttr: THREE.BufferAttribute;
  private readonly alphaAttr: THREE.BufferAttribute;
  private readonly rotAttr: THREE.BufferAttribute;
  private readonly varAttr: THREE.BufferAttribute;
  private readonly tintAttr: THREE.BufferAttribute;
  private readonly glowAttr: THREE.BufferAttribute;

  private readonly lightPositions: THREE.Vector3[] = [];
  private readonly lightColors: THREE.Color[] = [];
  private readonly lightIntensities: number[] = [];

  private readonly uniforms: {
    uAtlas: { value: THREE.Texture };
    uPixelRatio: { value: number };
    uViewportHeight: { value: number };
    uSmokeIntensity: { value: number };
    uLightPos: { value: THREE.Vector3[] };
    uLightColor: { value: THREE.Color[] };
    uLightIntensity: { value: number[] };
  };

  constructor(maxPuffs = 720, initialIntensity = 0.55) {
    this.maxPuffs = maxPuffs;

    this.positions = new Float32Array(maxPuffs * 3);
    this.sizes = new Float32Array(maxPuffs);
    this.alphas = new Float32Array(maxPuffs);
    this.rotations = new Float32Array(maxPuffs);
    this.variants = new Float32Array(maxPuffs);
    this.tints = new Float32Array(maxPuffs * 3);
    this.selfGlows = new Float32Array(maxPuffs);

    this.vx = new Float32Array(maxPuffs);
    this.vy = new Float32Array(maxPuffs);
    this.vz = new Float32Array(maxPuffs);
    this.startSize = new Float32Array(maxPuffs);
    this.endSize = new Float32Array(maxPuffs);
    this.age = new Float32Array(maxPuffs);
    this.life = new Float32Array(maxPuffs);
    this.maxAlpha = new Float32Array(maxPuffs);
    this.drag = new Float32Array(maxPuffs);
    this.buoyancy = new Float32Array(maxPuffs);
    this.spin = new Float32Array(maxPuffs);
    this.baseSelfGlow = new Float32Array(maxPuffs);
    this.alive = new Uint8Array(maxPuffs);

    for (let i = 0; i < MAX_REFLECTION_LIGHTS; i++) {
      this.lightPositions.push(new THREE.Vector3(0, 45, -35));
      this.lightColors.push(new THREE.Color(0, 0, 0));
      this.lightIntensities.push(0);
    }

    const geometry = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.positions, 3);
    this.sizeAttr = new THREE.BufferAttribute(this.sizes, 1);
    this.alphaAttr = new THREE.BufferAttribute(this.alphas, 1);
    this.rotAttr = new THREE.BufferAttribute(this.rotations, 1);
    this.varAttr = new THREE.BufferAttribute(this.variants, 1);
    this.tintAttr = new THREE.BufferAttribute(this.tints, 3);
    this.glowAttr = new THREE.BufferAttribute(this.selfGlows, 1);

    this.posAttr.setUsage(THREE.DynamicDrawUsage);
    this.sizeAttr.setUsage(THREE.DynamicDrawUsage);
    this.alphaAttr.setUsage(THREE.DynamicDrawUsage);
    this.rotAttr.setUsage(THREE.DynamicDrawUsage);
    this.tintAttr.setUsage(THREE.DynamicDrawUsage);
    this.glowAttr.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute('position', this.posAttr);
    geometry.setAttribute('aSize', this.sizeAttr);
    geometry.setAttribute('aAlpha', this.alphaAttr);
    geometry.setAttribute('aRotation', this.rotAttr);
    geometry.setAttribute('aVariant', this.varAttr);
    geometry.setAttribute('aTint', this.tintAttr);
    geometry.setAttribute('aSelfGlow', this.glowAttr);
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 55, -25), 320);

    this.uniforms = {
      uAtlas: { value: createSmokeAtlasTexture() },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uViewportHeight: { value: window.innerHeight },
      uSmokeIntensity: { value: initialIntensity },
      uLightPos: { value: this.lightPositions },
      uLightColor: { value: this.lightColors },
      uLightIntensity: { value: this.lightIntensities },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: smokeVertexShader,
      fragmentShader: smokeFragmentShader,
      uniforms: this.uniforms,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.points = new THREE.Points(geometry, material);
    this.points.frustumCulled = false;
    // Draw strictly BEFORE additive firework sparks so smoke can never dim active bursts
    this.points.renderOrder = 1;
  }

  public setIntensity(intensity: number): void {
    this.uniforms.uSmokeIntensity.value = Math.max(0, Math.min(1, intensity));
  }

  public onResize(height: number, pixelRatio: number): void {
    this.uniforms.uViewportHeight.value = height;
    this.uniforms.uPixelRatio.value = pixelRatio;
  }

  public clear(): void {
    this.alive.fill(0);
    this.alphas.fill(0);
    this.alphaAttr.needsUpdate = true;
  }

  public spawn(p: SmokeSpawnParams): void {
    const idx = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxPuffs;

    const i3 = idx * 3;
    this.positions[i3] = p.x;
    this.positions[i3 + 1] = p.y;
    this.positions[i3 + 2] = p.z;

    this.vx[idx] = p.vx ?? 0;
    this.vy[idx] = p.vy ?? 0;
    this.vz[idx] = p.vz ?? 0;

    this.startSize[idx] = p.startSize;
    this.endSize[idx] = p.endSize;
    this.sizes[idx] = p.startSize;

    this.age[idx] = 0;
    this.life[idx] = Math.max(0.5, p.life);
    this.maxAlpha[idx] = p.maxAlpha;
    this.alphas[idx] = 0.001;

    this.drag[idx] = p.drag ?? 1.8;
    this.buoyancy[idx] = p.buoyancy ?? 0.42;
    this.rotations[idx] = Math.random() * Math.PI * 2;
    this.spin[idx] = (Math.random() - 0.5) * 0.24;
    this.variants[idx] = Math.floor(Math.random() * 4);

    if (p.initialTint) {
      this.tints[i3] = p.initialTint.r;
      this.tints[i3 + 1] = p.initialTint.g;
      this.tints[i3 + 2] = p.initialTint.b;
    } else {
      this.tints[i3] = 0.85;
      this.tints[i3 + 1] = 0.78;
      this.tints[i3 + 2] = 0.68;
    }

    this.baseSelfGlow[idx] = p.selfGlow ?? 0;
    this.selfGlows[idx] = this.baseSelfGlow[idx];
    this.alive[idx] = 1;
  }

  public update(dt: number, elapsed: number, lights: LakeReflectionLight[]): void {
    const safeDt = Math.min(dt, 0.05);

    // Sync active burst lights for volumetric smoke scattering
    for (let i = 0; i < MAX_REFLECTION_LIGHTS; i++) {
      if (i < lights.length) {
        this.lightPositions[i].copy(lights[i].position);
        this.lightColors[i].copy(lights[i].color);
        this.lightIntensities[i] = lights[i].intensity;
      } else {
        this.lightIntensities[i] = 0;
      }
    }

    // Count active puffs to adaptively clear smoke faster during dense Finale salvos
    let activeCount = 0;
    for (let i = 0; i < this.maxPuffs; i++) {
      if (this.alive[i] === 1) activeCount++;
    }
    const crowdLoad = activeCount / this.maxPuffs;
    const ageRate = 1.0 + crowdLoad * 1.15;

    // Gentle steady high-altitude mountain valley breeze + subtle gusting
    const baseWindX = 1.35 + Math.sin(elapsed * 0.18) * 0.65 + crowdLoad * 0.75;
    const baseWindZ = 0.35 + Math.cos(elapsed * 0.14) * 0.35;

    for (let i = 0; i < this.maxPuffs; i++) {
      if (this.alive[i] === 0) continue;

      const nextAge = this.age[i] + safeDt * ageRate;
      const totalLife = this.life[i];
      if (nextAge >= totalLife) {
        this.alive[i] = 0;
        this.alphas[i] = 0;
        continue;
      }

      this.age[i] = nextAge;
      const frac = nextAge / totalLife;
      const i3 = i * 3;
      const py = this.positions[i3 + 1];

      // Air drag slows initial burst momentum cleanly into gentle wind drift
      const dragFactor = Math.exp(-this.drag[i] * safeDt);
      const heightWindScale = 0.65 + Math.min(1.1, py / 55);
      const turbX = Math.sin(elapsed * 0.55 + i * 1.37) * 0.35;
      const turbZ = Math.cos(elapsed * 0.48 + i * 2.11) * 0.25;

      this.vx[i] *= dragFactor;
      this.vy[i] *= dragFactor;
      this.vz[i] *= dragFactor;

      this.positions[i3] += (this.vx[i] + (baseWindX + turbX) * heightWindScale) * safeDt;
      this.positions[i3 + 1] += (this.vy[i] + this.buoyancy[i] * (1 - frac * 0.6)) * safeDt;
      this.positions[i3 + 2] += (this.vz[i] + (baseWindZ + turbZ) * heightWindScale) * safeDt;

      // Smooth organic expansion & gentle swirl rotation
      const growT = 1 - Math.pow(1 - frac, 1.8);
      this.sizes[i] = this.startSize[i] + (this.endSize[i] - this.startSize[i]) * growT;
      this.rotations[i] += this.spin[i] * safeDt;

      // Soft bloom-in over first 12% of life, then long gossamer fade-out
      const fadeIn = Math.min(1, frac / 0.12);
      const fadeOut = Math.pow(1 - frac, 1.75);
      this.alphas[i] = this.maxAlpha[i] * fadeIn * fadeOut;

      // Residual birth glow fades quickly (~0.6s) so lingering smoke relies purely on nearby bursts
      this.selfGlows[i] = this.baseSelfGlow[i] * Math.exp(-nextAge * 2.4);
    }

    this.posAttr.needsUpdate = true;
    this.sizeAttr.needsUpdate = true;
    this.alphaAttr.needsUpdate = true;
    this.rotAttr.needsUpdate = true;
    this.varAttr.needsUpdate = true;
    this.tintAttr.needsUpdate = true;
    this.glowAttr.needsUpdate = true;
  }
}
