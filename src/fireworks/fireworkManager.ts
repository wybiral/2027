import * as THREE from 'three';
import { BurstAcousticStyle, SoundEngine } from '../audio/soundEngine';
import { BargeSpec, LakeReflectionLight, MAX_REFLECTION_LIGHTS } from '../scene/water';
import { FireworkParticlePool } from './particlePool';
import { ColorTheme, detonateShell, eruptMine, PALETTES, SecondaryBurstSeed, ShellKind } from './shellTypes';
import { SmokePool } from './smokePool';
import { SmokeTrailPool } from './smokeTrailPool';

export interface LaunchRequest {
  bargeIndex: number; // 0..4
  kind: ShellKind;
  palette: keyof typeof PALETTES;
  targetHeight: number; // ~36..72 (unused for immediate barge mines)
  spreadX?: number; // lateral launch tilt offset at apex (or fan tilt for mines)
  spreadZ?: number; // depth offset at apex
  scale?: number;
  mineCrackle?: boolean; // adds crackling titanium tips to starmine plumes
}

interface ActiveRocket {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  fuse: number;
  kind: ShellKind;
  theme: ColorTheme;
  scale: number;
  trailAccum: number;
  smokeAccum: number;
}

interface DynamicBurstLight {
  light: THREE.PointLight;
  color: THREE.Color;
  age: number;
  duration: number;
  peakIntensity: number;
  active: boolean;
}

/**
 * Manages rocket launches from the 5 lake barges, GPU particles, secondary bursts,
 * pooled dynamic PointLights (illuminating terrain), and lake reflection light feeds.
 */
export class FireworkManager {
  public readonly pool: FireworkParticlePool;
  public readonly smoke: SmokePool;
  public readonly smokeTrails: SmokeTrailPool;
  private readonly barges: BargeSpec[];
  private readonly sound: SoundEngine;

  private readonly rockets: ActiveRocket[] = [];
  private readonly secondaries: SecondaryBurstSeed[] = [];
  private readonly burstLights: DynamicBurstLight[] = [];
  private readonly activeReflectionLights: LakeReflectionLight[] = [];

  constructor(scene: THREE.Scene, barges: BargeSpec[], sound: SoundEngine, isMobile = false) {
    this.barges = barges;
    this.sound = sound;

    // Add soft smoke haze & continuous 3D smoke ribbons (renderOrder 1) before additive sparks (renderOrder 2)
    this.smoke = new SmokePool(isMobile ? 360 : 720, 0.55);
    scene.add(this.smoke.points);

    this.smokeTrails = new SmokeTrailPool(isMobile ? 140 : 280, 0.55);
    scene.add(this.smokeTrails.mesh);

    this.pool = new FireworkParticlePool(36000);
    scene.add(this.pool.points);

    // Pre-allocate dynamic PointLights so explosions paint the mountains & pier
    for (let i = 0; i < MAX_REFLECTION_LIGHTS; i++) {
      const light = new THREE.PointLight('#ffffff', 0, 250, 1.35);
      light.position.set(0, 45, -35);
      scene.add(light);
      this.burstLights.push({
        light,
        color: new THREE.Color('#ffffff'),
        age: 0,
        duration: 1.5,
        peakIntensity: 0,
        active: false,
      });
    }
  }

  public clear(): void {
    this.rockets.length = 0;
    this.secondaries.length = 0;
    this.pool.clear();
    this.smoke.clear();
    this.smokeTrails.clear();
    for (const slot of this.burstLights) {
      slot.active = false;
      slot.light.intensity = 0;
    }
  }

  public launch(req: LaunchRequest): void {
    const idx = Math.max(0, Math.min(this.barges.length - 1, req.bargeIndex));
    const barge = this.barges[idx];
    const theme = PALETTES[req.palette] ?? PALETTES.champagne;
    const scale = req.scale ?? 1.0;

    const startPos = barge.position.clone();
    startPos.x += (Math.random() - 0.5) * 2.2;
    startPos.z += (Math.random() - 0.5) * 1.0;

    // Immediate lake-level Starmine eruption right out of the barge mortar!
    if (req.kind === 'mine') {
      const tilt = (req.spreadX ?? 0) * 0.08;
      const result = eruptMine(
        this.pool,
        startPos,
        theme,
        scale,
        tilt,
        Boolean(req.mineCrackle)
      );
      // Place dynamic light just above the barge so the rippled lake glows intensely
      const lightPos = startPos.clone();
      lightPos.y += 4.5;
      this.spawnBurstLight(lightPos, result.lightColor, result.lightIntensity, 1.35);
      this.sound.playMineEruption(startPos, Math.min(1.3, 0.72 + scale * 0.35), result.hasCrackle);
      this.spawnMineSmoke(startPos, result.lightColor, scale, tilt);
      for (const ts of result.trailSeeds) {
        this.smokeTrails.spawn(ts);
      }
      for (const seed of result.secondarySeeds) {
        this.secondaries.push(seed);
      }
      return;
    }

    // Solve launch velocity to arrive smoothly at targetHeight over fuse time under gravity
    const gravity = 9.2;
    const fuse = req.kind === 'comet' ? 1.15 : 1.35 + (req.targetHeight - 36) * 0.015;
    const startY = barge.position.y;
    const dy = Math.max(18, req.targetHeight - startY);
    const vy = dy / fuse + 0.5 * gravity * fuse;
    const vx = (req.spreadX ?? 0) / fuse;
    const vz = (req.spreadZ ?? 0) / fuse;

    this.rockets.push({
      pos: startPos,
      vel: new THREE.Vector3(vx, vy, vz),
      age: 0,
      fuse,
      kind: req.kind,
      theme,
      scale,
      trailAccum: 0,
      smokeAccum: 0,
    });

    // Continuous billowing cloudy smoke trail tracing the ascending rocket/comet arc
    this.smokeTrails.spawn({
      x: startPos.x,
      y: startPos.y,
      z: startPos.z,
      vx,
      vy,
      vz,
      burnDuration: fuse,
      lingerLife: req.kind === 'comet' ? 6.0 : 5.2,
      startWidth: req.kind === 'comet' ? 0.82 : 0.62,
      endWidth: req.kind === 'comet' ? 4.4 : 3.6,
      drag: 0.0,
      gravityScale: 1.0,
      maxAlpha: req.kind === 'comet' ? 0.26 : 0.21,
      tint: req.kind === 'comet' ? theme.primary : PALETTES.champagne.primary,
    });

    // Brief muzzle flash & tiny lift-charge smoke puff at the barge mortar
    this.spawnBurstLight(startPos, PALETTES.champagne.primary, 0.45, 0.25);
    this.smoke.spawn({
      x: startPos.x,
      y: startPos.y + 0.7,
      z: startPos.z,
      vx: vx * 0.06,
      vy: 2.2,
      vz: vz * 0.06,
      startSize: 2.4,
      endSize: 7.5,
      life: 3.6 + Math.random() * 1.4,
      maxAlpha: 0.14,
      drag: 1.9,
      buoyancy: 0.35,
      initialTint: PALETTES.champagne.primary,
      selfGlow: 0.55,
    });
    this.sound.playLaunch(startPos, req.kind === 'comet' ? 0.72 : 0.95, req.kind === 'comet');
  }

  public update(dt: number, elapsed: number): LakeReflectionLight[] {
    const safeDt = Math.min(dt, 0.05);
    const gravity = -9.2;

    // 1. Update ascending rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.age += safeDt;
      r.vel.y += gravity * safeDt;
      r.pos.addScaledVector(r.vel, safeDt);

      // Ascending spark tail (extra thick for comets & palms)
      const rate = r.kind === 'comet' ? 88 : 48;
      r.trailAccum += safeDt * rate;
      while (r.trailAccum >= 1.0) {
        r.trailAccum -= 1.0;
        const isComet = r.kind === 'comet';
        const c1 = isComet ? r.theme.primary : PALETTES.champagne.primary;
        const c2 = isComet ? r.theme.secondary : PALETTES.sunset.primary;
        this.pool.spawn({
          x: r.pos.x + (Math.random() - 0.5) * 0.22,
          y: r.pos.y,
          z: r.pos.z + (Math.random() - 0.5) * 0.22,
          vx: -r.vel.x * 0.08 + (Math.random() - 0.5) * 1.4,
          vy: -r.vel.y * 0.08 - 0.6,
          vz: -r.vel.z * 0.08 + (Math.random() - 0.5) * 1.4,
          r: c1.r,
          g: c1.g,
          b: c1.b,
          r2: c2.r,
          g2: c2.g,
          b2: c2.b,
          life: isComet ? 0.72 + Math.random() * 0.28 : 0.34 + Math.random() * 0.2,
          size: isComet ? 2.25 * r.scale : 1.35,
          drag: 2.2,
          gravityScale: 0.35,
          twinkle: isComet ? 0.55 : 0.2,
        });
      }

      // Delicate wispy smoke ribbon trailing behind ascending rockets & comets
      const smokeRate = r.kind === 'comet' ? 12 : 8.5;
      r.smokeAccum += safeDt * smokeRate;
      while (r.smokeAccum >= 1.0) {
        r.smokeAccum -= 1.0;
        const isComet = r.kind === 'comet';
        this.smoke.spawn({
          x: r.pos.x + (Math.random() - 0.5) * 0.4,
          y: r.pos.y,
          z: r.pos.z + (Math.random() - 0.5) * 0.4,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 0.4 + Math.random() * 0.4,
          vz: (Math.random() - 0.5) * 0.6,
          startSize: isComet ? 2.4 : 1.8,
          endSize: isComet ? 7.8 : 6.2,
          life: 3.4 + Math.random() * 1.8,
          maxAlpha: isComet ? 0.16 : 0.12,
          drag: 2.0,
          buoyancy: 0.32,
          initialTint: isComet ? r.theme.primary : PALETTES.champagne.primary,
          selfGlow: isComet ? 0.65 : 0.4,
        });
      }

      if (r.age >= r.fuse) {
        const result = detonateShell(this.pool, r.pos, r.kind, r.theme, r.scale);
        this.spawnBurstLight(
          r.pos,
          result.lightColor,
          result.lightIntensity,
          r.kind === 'willow' || r.kind === 'text2027' ? 2.6 : 1.7
        );
        this.spawnBurstSmoke(r.pos, r.kind, result.lightColor, r.scale);
        for (const ts of result.trailSeeds) {
          this.smokeTrails.spawn(ts);
        }

        if (r.kind !== 'comet') {
          let acousticStyle: BurstAcousticStyle = 'heavy';
          if (r.kind === 'text2027') acousticStyle = 'finale';
          else if (result.hasCrackle || r.kind === 'crackle') acousticStyle = 'crackle';
          else if (r.kind === 'willow' || r.kind === 'palm') acousticStyle = 'willow';
          else if (r.kind === 'ring' || r.kind === 'heart') acousticStyle = 'crisp';

          this.sound.playBurst(r.pos, Math.min(1.4, 0.75 + r.scale * 0.35), acousticStyle);
        }

        for (const seed of result.secondarySeeds) {
          this.secondaries.push(seed);
        }

        this.rockets.splice(i, 1);
      }
    }

    // 2. Update delayed secondary crackle / crossette sub-bursts
    for (let i = this.secondaries.length - 1; i >= 0; i--) {
      const s = this.secondaries[i];
      s.delay -= safeDt;
      const drag = Math.exp(-1.5 * safeDt);
      s.vx *= drag;
      s.vy = s.vy * drag + gravity * 0.6 * safeDt;
      s.vz *= drag;
      s.x += s.vx * safeDt;
      s.y += s.vy * safeDt;
      s.z += s.vz * safeDt;

      if (s.delay <= 0) {
        // Mini strobe crackle burst
        for (let k = 0; k < 14; k++) {
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const spd = 4.5 + Math.random() * 6.5;
          this.pool.spawn({
            x: s.x,
            y: s.y,
            z: s.z,
            vx: Math.sin(phi) * Math.cos(theta) * spd,
            vy: Math.cos(phi) * spd,
            vz: Math.sin(phi) * Math.sin(theta) * spd,
            r: 1.0,
            g: 0.98,
            b: 0.92,
            r2: s.color.r,
            g2: s.color.g,
            b2: s.color.b,
            life: 0.45 + Math.random() * 0.32,
            size: 1.75,
            drag: 2.3,
            gravityScale: 0.4,
            twinkle: 0.95,
          });
        }
        this.secondaries.splice(i, 1);
      }
    }

    // 3. Update dynamic PointLights + build lake reflection light array
    this.activeReflectionLights.length = 0;
    for (const slot of this.burstLights) {
      if (!slot.active) continue;
      slot.age += safeDt;
      if (slot.age >= slot.duration) {
        slot.active = false;
        slot.light.intensity = 0;
        continue;
      }

      const t = slot.age / slot.duration;
      // Fast punchy flash attack + graceful exponential glow decay
      const attack = Math.min(1, slot.age / 0.06);
      const decay = Math.pow(1 - t, 2.2);
      const flicker = 0.9 + 0.1 * Math.sin(elapsed * 32 + slot.age * 19);
      const normalized = slot.peakIntensity * attack * decay * flicker;

      // Strong physical PointLight intensity for illuminating distant alpine peaks
      slot.light.intensity = normalized * 3400;

      this.activeReflectionLights.push({
        position: slot.light.position,
        color: slot.color,
        intensity: normalized * 1.65,
      });
    }

    // 4. Advance GPU particle pool, soft smoke haze & continuous 3D smoke ribbons
    this.pool.update(safeDt, elapsed);
    this.smoke.update(safeDt, elapsed, this.activeReflectionLights);
    this.smokeTrails.update(safeDt, elapsed, this.activeReflectionLights);

    return this.activeReflectionLights;
  }

  /**
   * Spawns a delicate ghostly smoke outline around an aerial burst center
   * (lightweight for "2027" so lettering stays razor-sharp).
   */
  private spawnBurstSmoke(
    origin: THREE.Vector3,
    kind: ShellKind,
    color: THREE.Color,
    scale: number
  ): void {
    if (kind === 'comet') {
      this.smoke.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        startSize: 3.5 * scale,
        endSize: 10.5 * scale,
        life: 3.8 + Math.random() * 1.4,
        maxAlpha: 0.14,
        drag: 1.8,
        buoyancy: 0.35,
        initialTint: color,
        selfGlow: 0.55,
      });
      return;
    }

    const isText = kind === 'text2027';
    const isWillow = kind === 'willow' || kind === 'palm';
    const puffCount = isText ? 4 : isWillow ? 8 : 6;
    const shellRadius = (isText ? 5.0 : 3.2) * scale;

    for (let i = 0; i < puffCount; i++) {
      const theta = (i / puffCount) * Math.PI * 2 + Math.random() * 0.6;
      const phi = Math.acos(2 * Math.random() - 1);
      const dx = Math.sin(phi) * Math.cos(theta);
      const dy = Math.cos(phi);
      const dz = Math.sin(phi) * Math.sin(theta);

      const outwardSpeed = (isWillow ? 5.5 : 7.5) * scale;
      this.smoke.spawn({
        x: origin.x + dx * shellRadius,
        y: origin.y + dy * shellRadius * 0.8,
        z: origin.z + dz * shellRadius,
        vx: dx * outwardSpeed,
        vy: dy * outwardSpeed * 0.75 + 0.5,
        vz: dz * outwardSpeed,
        startSize: (5.5 + Math.random() * 2.5) * scale,
        endSize: (16.5 + Math.random() * 5.5) * scale,
        life: (isText ? 4.2 : isWillow ? 7.2 : 5.8) + Math.random() * 2.2,
        maxAlpha: isText ? 0.09 : isWillow ? 0.18 : 0.16,
        drag: 2.35,
        buoyancy: isWillow ? 0.18 : 0.42,
        initialTint: color,
        selfGlow: 0.85,
      });
    }
  }

  /**
   * Low-altitude illuminated smoke haze drifting over the lake barge during a Starmine eruption.
   */
  private spawnMineSmoke(
    origin: THREE.Vector3,
    color: THREE.Color,
    scale: number,
    tilt: number
  ): void {
    for (let i = 0; i < 4; i++) {
      this.smoke.spawn({
        x: origin.x + (Math.random() - 0.5) * 2.2,
        y: origin.y + 1.2 + i * 1.4,
        z: origin.z + (Math.random() - 0.5) * 1.6,
        vx: tilt * 3.2 + (Math.random() - 0.5) * 2.0,
        vy: (5.5 + i * 2.4) * scale,
        vz: (Math.random() - 0.5) * 2.0,
        startSize: (3.8 + i * 0.8) * scale,
        endSize: (13.0 + i * 2.2) * scale,
        life: 4.5 + Math.random() * 1.8,
        maxAlpha: 0.16,
        drag: 1.9,
        buoyancy: 0.45,
        initialTint: color,
        selfGlow: 0.8,
      });
    }
  }

  private spawnBurstLight(
    pos: THREE.Vector3,
    color: THREE.Color,
    peakIntensity: number,
    duration: number
  ): void {
    // Pick an inactive slot, or recycle the oldest/faintest slot
    let chosen = this.burstLights[0];
    let bestScore = Infinity;

    for (const slot of this.burstLights) {
      if (!slot.active) {
        chosen = slot;
        break;
      }
      const remaining = 1 - slot.age / slot.duration;
      if (remaining < bestScore) {
        bestScore = remaining;
        chosen = slot;
      }
    }

    chosen.active = true;
    chosen.age = 0;
    chosen.duration = duration;
    chosen.peakIntensity = peakIntensity;
    chosen.color.copy(color);
    chosen.light.color.copy(color);
    chosen.light.position.copy(pos);
    chosen.light.intensity = peakIntensity * 1200;
  }
}
