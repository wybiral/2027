import * as THREE from 'three';

export interface ParticleSpawnParams {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  g: number;
  b: number;
  r2?: number;
  g2?: number;
  b2?: number;
  life: number;
  size: number;
  drag?: number;
  gravityScale?: number;
  twinkle?: number;
  trailRate?: number; // trails emitted per second (0 = none)
  trailSize?: number;
  trailLife?: number;
}

const particleVertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute float aAlpha;
  attribute float aSize;

  uniform float uPixelRatio;
  uniform float uViewportHeight;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;

    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(-mvPos.z, 1.0);
    float ptSize = aSize * (uViewportHeight * 0.39 / dist) * uPixelRatio;
    gl_PointSize = clamp(ptSize, 1.8, 46.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const particleFragmentShader = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv);
    if (d2 >= 0.25) discard;

    // Smooth circular Gaussian profile tapering cleanly to 0.0 before the point edge
    float edgeMask = smoothstep(0.24, 0.025, d2);
    float core = exp(-d2 * 30.0);
    float halo = exp(-d2 * 11.5) * 0.44;
    float intensity = (core + halo) * edgeMask * vAlpha;

    // Vivid hot glittering spark cores with rich pyrotechnic color
    vec3 sparkColor = mix(vColor, vec3(1.0, 0.98, 0.94), core * 0.48);
    gl_FragColor = vec4(sparkColor * intensity * 1.32, intensity);
  }
`;

/**
 * Zero-GC fixed-capacity GPU particle pool supporting up to 36,000 simultaneous sparks & trails.
 */
export class FireworkParticlePool {
  public readonly points: THREE.Points;
  private readonly maxParticles: number;

  // GPU buffer attributes
  private readonly positions: Float32Array;
  private readonly colors: Float32Array;
  private readonly alphas: Float32Array;
  private readonly sizes: Float32Array;

  // CPU simulation state arrays (SoA layout for cache locality & zero allocations)
  private readonly vx: Float32Array;
  private readonly vy: Float32Array;
  private readonly vz: Float32Array;
  private readonly r1: Float32Array;
  private readonly g1: Float32Array;
  private readonly b1: Float32Array;
  private readonly r2: Float32Array;
  private readonly g2: Float32Array;
  private readonly b2: Float32Array;
  private readonly age: Float32Array;
  private readonly life: Float32Array;
  private readonly baseSize: Float32Array;
  private readonly drag: Float32Array;
  private readonly gravityScale: Float32Array;
  private readonly twinkle: Float32Array;
  private readonly trailRate: Float32Array;
  private readonly trailTimer: Float32Array;
  private readonly trailSize: Float32Array;
  private readonly trailLife: Float32Array;
  private readonly alive: Uint8Array;

  private cursor = 0;
  private readonly posAttr: THREE.BufferAttribute;
  private readonly colAttr: THREE.BufferAttribute;
  private readonly alphaAttr: THREE.BufferAttribute;
  private readonly sizeAttr: THREE.BufferAttribute;
  private readonly uniforms: {
    uPixelRatio: { value: number };
    uViewportHeight: { value: number };
  };

  constructor(maxParticles = 36000) {
    this.maxParticles = maxParticles;

    this.positions = new Float32Array(maxParticles * 3);
    this.colors = new Float32Array(maxParticles * 3);
    this.alphas = new Float32Array(maxParticles);
    this.sizes = new Float32Array(maxParticles);

    this.vx = new Float32Array(maxParticles);
    this.vy = new Float32Array(maxParticles);
    this.vz = new Float32Array(maxParticles);
    this.r1 = new Float32Array(maxParticles);
    this.g1 = new Float32Array(maxParticles);
    this.b1 = new Float32Array(maxParticles);
    this.r2 = new Float32Array(maxParticles);
    this.g2 = new Float32Array(maxParticles);
    this.b2 = new Float32Array(maxParticles);
    this.age = new Float32Array(maxParticles);
    this.life = new Float32Array(maxParticles);
    this.baseSize = new Float32Array(maxParticles);
    this.drag = new Float32Array(maxParticles);
    this.gravityScale = new Float32Array(maxParticles);
    this.twinkle = new Float32Array(maxParticles);
    this.trailRate = new Float32Array(maxParticles);
    this.trailTimer = new Float32Array(maxParticles);
    this.trailSize = new Float32Array(maxParticles);
    this.trailLife = new Float32Array(maxParticles);
    this.alive = new Uint8Array(maxParticles);

    const geometry = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.positions, 3);
    this.colAttr = new THREE.BufferAttribute(this.colors, 3);
    this.alphaAttr = new THREE.BufferAttribute(this.alphas, 1);
    this.sizeAttr = new THREE.BufferAttribute(this.sizes, 1);

    this.posAttr.setUsage(THREE.DynamicDrawUsage);
    this.colAttr.setUsage(THREE.DynamicDrawUsage);
    this.alphaAttr.setUsage(THREE.DynamicDrawUsage);
    this.sizeAttr.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute('position', this.posAttr);
    geometry.setAttribute('aColor', this.colAttr);
    geometry.setAttribute('aAlpha', this.alphaAttr);
    geometry.setAttribute('aSize', this.sizeAttr);
    // Large static bounding sphere so frustum culling never drops overhead particles
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 60, -25), 320);

    this.uniforms = {
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uViewportHeight: { value: window.innerHeight },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(geometry, material);
    this.points.frustumCulled = false;
    // Render sparks AFTER smoke puffs so additive fireworks always shine cleanly through lingering haze
    this.points.renderOrder = 2;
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

  public spawn(p: ParticleSpawnParams): void {
    const idx = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxParticles;

    const i3 = idx * 3;
    this.positions[i3] = p.x;
    this.positions[i3 + 1] = p.y;
    this.positions[i3 + 2] = p.z;

    this.vx[idx] = p.vx;
    this.vy[idx] = p.vy;
    this.vz[idx] = p.vz;

    this.r1[idx] = p.r;
    this.g1[idx] = p.g;
    this.b1[idx] = p.b;

    this.r2[idx] = p.r2 ?? p.r * 0.72;
    this.g2[idx] = p.g2 ?? p.g * 0.68;
    this.b2[idx] = p.b2 ?? p.b * 0.64;

    this.colors[i3] = p.r;
    this.colors[i3 + 1] = p.g;
    this.colors[i3 + 2] = p.b;

    this.age[idx] = 0;
    this.life[idx] = Math.max(0.05, p.life);
    this.baseSize[idx] = p.size;
    this.sizes[idx] = p.size;
    // Brief ramp-in prevents 150+ freshly spawned burst sparks from stacking into one huge white pixel
    this.alphas[idx] = 0.22;

    this.drag[idx] = p.drag ?? 1.65;
    this.gravityScale[idx] = p.gravityScale ?? 1.0;
    this.twinkle[idx] = p.twinkle ?? 0;
    this.trailRate[idx] = p.trailRate ?? 0;
    this.trailTimer[idx] = 0;
    this.trailSize[idx] = p.trailSize ?? p.size * 0.52;
    this.trailLife[idx] = p.trailLife ?? 0.36;
    this.alive[idx] = 1;
  }

  public update(dt: number, elapsed: number): void {
    const safeDt = Math.min(dt, 0.05);
    const gravity = -9.2;
    const windX = Math.sin(elapsed * 0.25) * 0.45;

    for (let i = 0; i < this.maxParticles; i++) {
      if (this.alive[i] === 0) continue;

      const nextAge = this.age[i] + safeDt;
      const totalLife = this.life[i];

      if (nextAge >= totalLife) {
        this.alive[i] = 0;
        this.alphas[i] = 0;
        continue;
      }

      this.age[i] = nextAge;
      const frac = nextAge / totalLife;

      // Air drag + gravity + gentle high-altitude breeze
      const dragFactor = Math.exp(-this.drag[i] * safeDt);
      let vx = this.vx[i] * dragFactor + windX * safeDt;
      let vy = this.vy[i] * dragFactor + gravity * this.gravityScale[i] * safeDt;
      let vz = this.vz[i] * dragFactor;

      const i3 = i * 3;
      const px = this.positions[i3] + vx * safeDt;
      const py = this.positions[i3 + 1] + vy * safeDt;
      const pz = this.positions[i3 + 2] + vz * safeDt;

      // Extinguish if hitting water surface
      if (py < 0.05) {
        this.alive[i] = 0;
        this.alphas[i] = 0;
        continue;
      }

      this.vx[i] = vx;
      this.vy[i] = vy;
      this.vz[i] = vz;
      this.positions[i3] = px;
      this.positions[i3 + 1] = py;
      this.positions[i3 + 2] = pz;

      // Color transition over lifetime
      const colorT = Math.min(1, frac * 1.15);
      this.colors[i3] = this.r1[i] + (this.r2[i] - this.r1[i]) * colorT;
      this.colors[i3 + 1] = this.g1[i] + (this.g2[i] - this.g1[i]) * colorT;
      this.colors[i3 + 2] = this.b1[i] + (this.b2[i] - this.b1[i]) * colorT;

      // Smooth ramp-in + fade-out curve + crisp glittering strobe sparkle
      const fadeIn = Math.min(1.0, nextAge / 0.035);
      let alpha = fadeIn * Math.pow(1 - frac, 1.3);
      const tw = this.twinkle[i];
      if (tw > 0 && frac > 0.24) {
        const sparkPeak = Math.pow(Math.abs(Math.sin(elapsed * 28.0 + i * 1.7)), 3.0);
        const flicker = 0.28 + 1.12 * sparkPeak;
        alpha *= 1 - tw + tw * flicker;
      }

      this.alphas[i] = alpha;
      this.sizes[i] = this.baseSize[i] * (1.0 - frac * 0.45);

      // Emit glowing trail embers for willow / chrysanthemum / palm stars
      const tRate = this.trailRate[i];
      if (tRate > 0 && frac < 0.82) {
        this.trailTimer[i] += safeDt * tRate;
        if (this.trailTimer[i] >= 1.0) {
          this.trailTimer[i] -= 1.0;
          this.spawn({
            x: px,
            y: py,
            z: pz,
            vx: vx * 0.08 + (Math.random() - 0.5) * 0.6,
            vy: vy * 0.08 - 0.4,
            vz: vz * 0.08 + (Math.random() - 0.5) * 0.6,
            r: this.colors[i3] * 0.92,
            g: this.colors[i3 + 1] * 0.84,
            b: this.colors[i3 + 2] * 0.7,
            r2: this.colors[i3] * 0.45,
            g2: this.colors[i3 + 1] * 0.28,
            b2: this.colors[i3 + 2] * 0.14,
            life: this.trailLife[i] * (0.7 + Math.random() * 0.5),
            size: this.trailSize[i],
            drag: 3.2,
            gravityScale: 0.25,
            twinkle: 0.2,
          });
        }
      }
    }

    this.posAttr.needsUpdate = true;
    this.colAttr.needsUpdate = true;
    this.alphaAttr.needsUpdate = true;
    this.sizeAttr.needsUpdate = true;
  }
}
