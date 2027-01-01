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
  attribute float aSeed;
  attribute vec3 aTint;
  attribute float aSelfGlow;

  uniform vec3 uLightPos[${MAX_REFLECTION_LIGHTS}];
  uniform vec3 uLightColor[${MAX_REFLECTION_LIGHTS}];
  uniform float uLightIntensity[${MAX_REFLECTION_LIGHTS}];

  varying float vSide;
  varying float vAlpha;
  varying float vAlong;
  varying float vSeed;
  varying vec3 vLitColor;
  varying float vLitStrength;

  void main() {
    vSide = aSide;
    vAlpha = aAlpha;
    vAlong = aAlong;
    vSeed = aSeed;

    if (aAlpha <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vLitColor = vec3(0.0);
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

    // Faint cool moonlit scatter so unlit trails read as ghostly filaments
    vec3 accumLight = vec3(0.065, 0.088, 0.145);
    float totalEnergy = 0.0;

    if (aSelfGlow > 0.001) {
      accumLight += aTint * aSelfGlow * 0.22;
      totalEnergy += aSelfGlow * 0.5;
    }

    // Real-time colored illumination from up to 10 active firework bursts
    for (int i = 0; i < ${MAX_REFLECTION_LIGHTS}; i++) {
      float intensity = uLightIntensity[i];
      if (intensity <= 0.005) continue;

      vec3 toLight = uLightPos[i] - worldCenter;
      float d2 = dot(toLight, toLight);
      float atten = 1.0 / (1.0 + d2 * 0.0015);
      float energy = intensity * atten;

      if (energy > 0.004) {
        accumLight += uLightColor[i] * energy * 0.44;
        totalEnergy += energy;
      }
    }

    // Strictly cap below NaturalBloomPass threshold (0.26) so smoke tendrils stay delicate, never foggy
    float peak = max(accumLight.r, max(accumLight.g, accumLight.b));
    if (peak > 0.235) {
      accumLight *= 0.235 / peak;
    }

    vLitColor = accumLight;
    vLitStrength = clamp(totalEnergy, 0.0, 1.5);

    gl_Position = projectionMatrix * viewMatrix * vec4(displaced, 1.0);
  }
`;

const trailFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform float uSmokeIntensity;

  varying float vSide;
  varying float vAlpha;
  varying float vAlong;
  varying float vSeed;
  varying vec3 vLitColor;
  varying float vLitStrength;

  // Lightweight procedural wispy filament modulation along the ribbon
  float wispNoise(vec2 p) {
    float n1 = sin(p.x * 3.1 + sin(p.y * 2.3)) * 0.5 + 0.5;
    float n2 = cos(p.x * 7.4 - p.y * 5.2 + 1.3) * 0.5 + 0.5;
    float n3 = sin(p.x * 13.0 + p.y * 9.5) * 0.5 + 0.5;
    return n1 * 0.52 + n2 * 0.33 + n3 * 0.15;
  }

  void main() {
    if (vAlpha <= 0.003 || uSmokeIntensity <= 0.001) discard;

    float absSide = abs(vSide);
    if (absSide >= 1.0) discard;

    // Silky Gaussian cross-section tapering smoothly to exact 0.0 at ribbon edges
    float across = exp(-absSide * absSide * 3.6) * smoothstep(1.0, 0.12, absSide);

    // Taper smoothly at the head and tail ends of the ribbon
    float endTaper = smoothstep(0.0, 0.12, vAlong) * smoothstep(1.0, 0.82, vAlong);

    // Organic wispy smoke breakup drifting slowly along the filament
    float wisp = wispNoise(vec2(vAlong * 5.5 + vSeed * 11.0 - uTime * 0.25, vSide * 1.9 + vSeed * 3.7));
    float filament = mix(0.48, 1.15, wisp);

    // Subtle when unlit, emerging clearly whenever nearby bursts illuminate the lingering tendrils
    float lightVis = mix(0.36, 1.0, clamp(vLitStrength * 0.85, 0.0, 1.0));
    float finalAlpha = clamp(vAlpha * across * endTaper * filament * lightVis * uSmokeIntensity, 0.0, 0.25);

    if (finalAlpha <= 0.003) discard;
    gl_FragColor = vec4(vLitColor, finalAlpha);
  }
`;

const NODES_PER_TRAIL = 12;

interface TrailRecord {
  active: boolean;
  // Head physics while star/rocket is still burning & laying down the trail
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
  // Per-node spine storage (world coords + individual age so older segments widen & curl more)
  nx: Float32Array;
  ny: Float32Array;
  nz: Float32Array;
  nodeAge: Float32Array;
}

/**
 * Single-draw-call GPU 3D ribbon pool that traces the exact ballistic arcs of
 * bursting firework stars, rockets, palms, rings, willows, and starmines—leaving
 * delicate lingering smoke tendrils that curl in the wind and catch nearby burst light.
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
  private readonly seeds: Float32Array;
  private readonly tints: Float32Array;
  private readonly selfGlows: Float32Array;

  private readonly posAttr: THREE.BufferAttribute;
  private readonly tanAttr: THREE.BufferAttribute;
  private readonly widthAttr: THREE.BufferAttribute;
  private readonly alphaAttr: THREE.BufferAttribute;
  private readonly alongAttr: THREE.BufferAttribute;
  private readonly seedAttr: THREE.BufferAttribute;
  private readonly tintAttr: THREE.BufferAttribute;
  private readonly glowAttr: THREE.BufferAttribute;

  private readonly lightPositions: THREE.Vector3[] = [];
  private readonly lightColors: THREE.Color[] = [];
  private readonly lightIntensities: number[] = [];

  private readonly uniforms: {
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
        startWidth: 0.25,
        endWidth: 1.45,
        maxAlpha: 0.18,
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
    this.seedAttr = new THREE.BufferAttribute(this.seeds, 1);
    this.tintAttr = new THREE.BufferAttribute(this.tints, 3);
    this.glowAttr = new THREE.BufferAttribute(this.selfGlows, 1);

    this.posAttr.setUsage(THREE.DynamicDrawUsage);
    this.tanAttr.setUsage(THREE.DynamicDrawUsage);
    this.widthAttr.setUsage(THREE.DynamicDrawUsage);
    this.alphaAttr.setUsage(THREE.DynamicDrawUsage);
    this.alongAttr.setUsage(THREE.DynamicDrawUsage);
    this.seedAttr.setUsage(THREE.DynamicDrawUsage);
    this.tintAttr.setUsage(THREE.DynamicDrawUsage);
    this.glowAttr.setUsage(THREE.DynamicDrawUsage);

    geo.setAttribute('position', this.posAttr);
    geo.setAttribute('aTangent', this.tanAttr);
    geo.setAttribute('aSide', new THREE.BufferAttribute(this.sides, 1));
    geo.setAttribute('aWidth', this.widthAttr);
    geo.setAttribute('aAlpha', this.alphaAttr);
    geo.setAttribute('aAlong', this.alongAttr);
    geo.setAttribute('aSeed', this.seedAttr);
    geo.setAttribute('aTint', this.tintAttr);
    geo.setAttribute('aSelfGlow', this.glowAttr);
    geo.setIndex(new THREE.BufferAttribute(indices, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 55, -25), 340);

    this.uniforms = {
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
    // Render strictly BEFORE additive sparks (renderOrder 2) so ribbons never dim live bursts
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

    // Seed initial 2 spine nodes at origin so the ribbon starts smoothly immediately
    for (let n = 0; n < NODES_PER_TRAIL; n++) {
      tr.nx[n] = seed.x;
      tr.ny[n] = seed.y;
      tr.nz[n] = seed.z;
      tr.nodeAge[n] = 0;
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
    const baseWindX = 1.35 + Math.sin(elapsed * 0.18) * 0.65 + crowdLoad * 0.65;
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

        // Keep newest tip attached cleanly to the flying star head
        const tipIdx = tr.nodeCount - 1;
        tr.nx[tipIdx] = tr.headX;
        tr.ny[tipIdx] = tr.headY;
        tr.nz[tipIdx] = tr.headZ;
        tr.nodeAge[tipIdx] = 0;
      }

      // 2. Drift, curl, and age all recorded spine nodes in the mountain night breeze
      let anyAlive = false;
      const count = tr.nodeCount;
      for (let n = 0; n < count; n++) {
        // Don't age the actively burning tip until it freezes into the spine
        const isLiveTip = tr.burnAge < tr.burnDuration && n === count - 1;
        if (!isLiveTip) {
          tr.nodeAge[n] += safeDt * ageSpeed;
          const frac = Math.min(1, tr.nodeAge[n] / tr.lingerLife);

          // Organic wind shear + gentle curling turbulence increasing as the trail ages
          const heightScale = 0.6 + Math.min(1.15, tr.ny[n] / 55);
          const curlAmp = 0.22 + frac * 0.78;
          const phase = tr.seed + n * 0.95 + elapsed * 0.62;
          const curlX = Math.sin(phase) * curlAmp;
          const curlY = Math.cos(phase * 0.85) * 0.38 * curlAmp + 0.26 * (1 - frac * 0.5);
          const curlZ = Math.cos(phase * 1.12) * curlAmp;

          tr.nx[n] += (baseWindX * heightScale + curlX) * safeDt;
          tr.ny[n] += curlY * safeDt;
          tr.nz[n] += (baseWindZ * heightScale + curlZ) * safeDt;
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

      // 3. Write billboarded ribbon vertices & smooth tangents into GPU buffers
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
        const fadeIn = Math.min(1, tr.nodeAge[clampedN] / 0.14);
        const fadeOut = Math.pow(1 - nodeFrac, 1.65);
        const alpha = n < count ? tr.maxAlpha * (0.25 + 0.75 * fadeIn) * fadeOut : 0;

        // Trails start whisper-thin like real star smoke and slowly widen as they diffuse
        const width = tr.startWidth + (tr.endWidth - tr.startWidth) * Math.pow(nodeFrac, 0.85);
        const along = clampedN / denom;
        const selfGlow = Math.exp(-tr.nodeAge[clampedN] * 2.2) * 0.75;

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
    this.seedAttr.needsUpdate = true;
    this.tintAttr.needsUpdate = true;
    this.glowAttr.needsUpdate = true;
  }
}
