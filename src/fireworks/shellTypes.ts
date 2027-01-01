import * as THREE from 'three';
import { FireworkParticlePool } from './particlePool';
import { SmokeTrailSeed } from './smokeTrailPool';

export type ShellKind =
  | 'chrysanthemum'
  | 'peony'
  | 'willow'
  | 'ring'
  | 'palm'
  | 'crackle'
  | 'heart'
  | 'comet'
  | 'mine'
  | 'text2027';

export interface ColorTheme {
  name: string;
  primary: THREE.Color;
  secondary: THREE.Color;
  accent: THREE.Color;
}

export const PALETTES: Record<string, ColorTheme> = {
  champagne: {
    name: 'Champagne Gold',
    primary: new THREE.Color('#ffdf88'),
    secondary: new THREE.Color('#ff9d3b'),
    accent: new THREE.Color('#fff5dc'),
  },
  sapphire: {
    name: 'Royal Sapphire',
    primary: new THREE.Color('#4ca8ff'),
    secondary: new THREE.Color('#b6e4ff'),
    accent: new THREE.Color('#ffe89e'),
  },
  ruby: {
    name: 'Crimson Rose',
    primary: new THREE.Color('#ff3d6e'),
    secondary: new THREE.Color('#ff9ec4'),
    accent: new THREE.Color('#ffd97d'),
  },
  emerald: {
    name: 'Alpine Emerald',
    primary: new THREE.Color('#2ee89b'),
    secondary: new THREE.Color('#9cffd4'),
    accent: new THREE.Color('#ffe07a'),
  },
  aurora: {
    name: 'Aurora Violet',
    primary: new THREE.Color('#b96bff'),
    secondary: new THREE.Color('#5ef0ff'),
    accent: new THREE.Color('#ff89d6'),
  },
  sunset: {
    name: 'Tangerine Ember',
    primary: new THREE.Color('#ff7235'),
    secondary: new THREE.Color('#ffd15c'),
    accent: new THREE.Color('#ff4978'),
  },
  silver: {
    name: 'Winter Silver',
    primary: new THREE.Color('#e6f2ff'),
    secondary: new THREE.Color('#9bc7ff'),
    accent: new THREE.Color('#fff9eb'),
  },
  goldWillow: {
    name: 'Kamuro Gold',
    primary: new THREE.Color('#ffd166'),
    secondary: new THREE.Color('#ff8822'),
    accent: new THREE.Color('#fff4cc'),
  },
};

export interface SecondaryBurstSeed {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  delay: number;
  color: THREE.Color;
}

export interface BurstResult {
  lightColor: THREE.Color;
  lightIntensity: number;
  hasCrackle: boolean;
  secondarySeeds: SecondaryBurstSeed[];
  trailSeeds: SmokeTrailSeed[];
}

function randomSphereDir(out: THREE.Vector3): THREE.Vector3 {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  out.set(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
  return out;
}

// 5x7 dot-matrix glyphs for "2027" aerial formation
const GLYPHS: Record<string, string[]> = {
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
};

export function detonateShell(
  pool: FireworkParticlePool,
  origin: THREE.Vector3,
  kind: ShellKind,
  theme: ColorTheme,
  scale = 1.0
): BurstResult {
  const dir = new THREE.Vector3();
  const secondarySeeds: SecondaryBurstSeed[] = [];
  const trailSeeds: SmokeTrailSeed[] = [];
  const p = theme.primary;
  const s = theme.secondary;
  const a = theme.accent;

  // Subtle central detonation flash (staggered slightly so it stays soft and round)
  for (let i = 0; i < 8; i++) {
    randomSphereDir(dir);
    const spd = (3.5 + Math.random() * 5.5) * scale;
    pool.spawn({
      x: origin.x + dir.x * 0.4,
      y: origin.y + dir.y * 0.4,
      z: origin.z + dir.z * 0.4,
      vx: dir.x * spd,
      vy: dir.y * spd,
      vz: dir.z * spd,
      r: 1.0,
      g: 0.96,
      b: 0.88,
      r2: p.r,
      g2: p.g,
      b2: p.b,
      life: 0.26 + Math.random() * 0.18,
      size: 1.55 * scale,
      drag: 3.0,
      gravityScale: 0.15,
    });
  }

  if (kind === 'chrysanthemum') {
    const count = Math.round(165 * scale);
    const trailStride = Math.max(6, Math.floor(count / 20));
    for (let i = 0; i < count; i++) {
      randomSphereDir(dir);
      const speed = (22 + (Math.random() - 0.5) * 4.5) * scale;
      const life = 1.85 + Math.random() * 0.65;
      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: dir.x * speed,
        vy: dir.y * speed,
        vz: dir.z * speed,
        r: p.r,
        g: p.g,
        b: p.b,
        r2: s.r,
        g2: s.g,
        b2: s.b,
        life,
        size: 1.95 * scale,
        drag: 1.42,
        gravityScale: 0.68,
        twinkle: 0.25,
        trailRate: 11,
        trailSize: 0.95 * scale,
        trailLife: 0.42,
      });

      if (i % trailStride === 0) {
        trailSeeds.push({
          x: origin.x,
          y: origin.y,
          z: origin.z,
          vx: dir.x * speed,
          vy: dir.y * speed,
          vz: dir.z * speed,
          burnDuration: life * 0.85,
          lingerLife: 5.4 + Math.random() * 2.0,
          startWidth: 0.26 * scale,
          endWidth: 1.55 * scale,
          drag: 1.42,
          gravityScale: 0.68,
          maxAlpha: 0.17,
          tint: p.clone(),
        });
      }
    }
    // Inner contrasting pistil core
    const coreCount = Math.round(55 * scale);
    for (let i = 0; i < coreCount; i++) {
      randomSphereDir(dir);
      const speed = (10.5 + Math.random() * 2.5) * scale;
      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: dir.x * speed,
        vy: dir.y * speed,
        vz: dir.z * speed,
        r: a.r,
        g: a.g,
        b: a.b,
        r2: p.r,
        g2: p.g,
        b2: p.b,
        life: 1.25 + Math.random() * 0.35,
        size: 1.65 * scale,
        drag: 1.7,
        gravityScale: 0.5,
        twinkle: 0.45,
      });
    }
    return { lightColor: p.clone(), lightIntensity: 1.25 * scale, hasCrackle: false, secondarySeeds, trailSeeds };
  }

  if (kind === 'peony') {
    const count = Math.round(210 * scale);
    const trailStride = Math.max(10, Math.floor(count / 16));
    for (let i = 0; i < count; i++) {
      randomSphereDir(dir);
      const speed = (20 + (Math.random() - 0.5) * 3.8) * scale;
      const useAccent = Math.random() < 0.22;
      const col1 = useAccent ? a : p;
      const life = 1.65 + Math.random() * 0.55;
      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: dir.x * speed,
        vy: dir.y * speed,
        vz: dir.z * speed,
        r: col1.r,
        g: col1.g,
        b: col1.b,
        r2: s.r,
        g2: s.g,
        b2: s.b,
        life,
        size: 2.25 * scale,
        drag: 1.55,
        gravityScale: 0.58,
        twinkle: 0.55,
        trailRate: 4,
        trailSize: 0.85 * scale,
        trailLife: 0.26,
      });

      if (i % trailStride === 0) {
        trailSeeds.push({
          x: origin.x,
          y: origin.y,
          z: origin.z,
          vx: dir.x * speed,
          vy: dir.y * speed,
          vz: dir.z * speed,
          burnDuration: life * 0.8,
          lingerLife: 4.8 + Math.random() * 1.8,
          startWidth: 0.22 * scale,
          endWidth: 1.35 * scale,
          drag: 1.55,
          gravityScale: 0.58,
          maxAlpha: 0.14,
          tint: p.clone(),
        });
      }
    }
    return { lightColor: p.clone(), lightIntensity: 1.15 * scale, hasCrackle: false, secondarySeeds, trailSeeds };
  }

  if (kind === 'willow') {
    const count = Math.round(135 * scale);
    const trailStride = Math.max(5, Math.floor(count / 22));
    for (let i = 0; i < count; i++) {
      randomSphereDir(dir);
      const speed = (17 + Math.random() * 6.5) * scale;
      const vx = dir.x * speed;
      const vy = dir.y * speed * 0.88 + 2.0;
      const vz = dir.z * speed;
      const life = 3.1 + Math.random() * 1.1;
      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx,
        vy,
        vz,
        r: p.r,
        g: p.g,
        b: p.b,
        r2: s.r * 0.85,
        g2: s.g * 0.55,
        b2: s.b * 0.3,
        life,
        size: 1.85 * scale,
        drag: 1.15,
        gravityScale: 0.82,
        twinkle: 0.35,
        trailRate: 15,
        trailSize: 0.92 * scale,
        trailLife: 0.68,
      });

      if (i % trailStride === 0) {
        trailSeeds.push({
          x: origin.x,
          y: origin.y,
          z: origin.z,
          vx,
          vy,
          vz,
          burnDuration: life * 0.82,
          lingerLife: 6.8 + Math.random() * 2.2,
          startWidth: 0.3 * scale,
          endWidth: 1.8 * scale,
          drag: 1.15,
          gravityScale: 0.82,
          maxAlpha: 0.2,
          tint: p.clone(),
        });
      }
    }
    return { lightColor: p.clone(), lightIntensity: 1.3 * scale, hasCrackle: false, secondarySeeds, trailSeeds };
  }

  if (kind === 'ring') {
    // Tilted 3D Saturn ring + spherical center core
    const tiltX = (Math.random() - 0.5) * 0.95;
    const tiltZ = (Math.random() - 0.5) * 0.95;
    const rot = new THREE.Euler(tiltX, Math.random() * Math.PI, tiltZ);

    const ringCount = Math.round(120 * scale);
    const trailStride = Math.max(7, Math.floor(ringCount / 16));
    for (let i = 0; i < ringCount; i++) {
      const ang = (i / ringCount) * Math.PI * 2;
      const spd = (24 + (Math.random() - 0.5) * 1.6) * scale;
      dir.set(Math.cos(ang), (Math.random() - 0.5) * 0.06, Math.sin(ang)).applyEuler(rot);
      const life = 1.9 + Math.random() * 0.35;

      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: dir.x * spd,
        vy: dir.y * spd,
        vz: dir.z * spd,
        r: p.r,
        g: p.g,
        b: p.b,
        r2: s.r,
        g2: s.g,
        b2: s.b,
        life,
        size: 2.2 * scale,
        drag: 1.48,
        gravityScale: 0.45,
        twinkle: 0.3,
        trailRate: 7,
        trailSize: 0.9 * scale,
        trailLife: 0.3,
      });

      if (i % trailStride === 0) {
        trailSeeds.push({
          x: origin.x,
          y: origin.y,
          z: origin.z,
          vx: dir.x * spd,
          vy: dir.y * spd,
          vz: dir.z * spd,
          burnDuration: life * 0.85,
          lingerLife: 5.2 + Math.random() * 1.6,
          startWidth: 0.25 * scale,
          endWidth: 1.45 * scale,
          drag: 1.48,
          gravityScale: 0.45,
          maxAlpha: 0.16,
          tint: p.clone(),
        });
      }
    }

    const innerCount = Math.round(64 * scale);
    for (let i = 0; i < innerCount; i++) {
      randomSphereDir(dir);
      const spd = (9.5 + Math.random() * 2.5) * scale;
      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: dir.x * spd,
        vy: dir.y * spd,
        vz: dir.z * spd,
        r: a.r,
        g: a.g,
        b: a.b,
        r2: p.r,
        g2: p.g,
        b2: p.b,
        life: 1.4 + Math.random() * 0.3,
        size: 1.85 * scale,
        drag: 1.6,
        gravityScale: 0.4,
        twinkle: 0.4,
      });
    }
    return { lightColor: p.clone(), lightIntensity: 1.15 * scale, hasCrackle: false, secondarySeeds, trailSeeds };
  }

  if (kind === 'palm') {
    // 8 thick arching golden fronds — each frond leaves a rich, unmistakable arching smoke plume!
    const fronds = 8;
    for (let f = 0; f < fronds; f++) {
      const az = (f / fronds) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const elev = 0.25 + (f % 2) * 0.42;
      const baseVx = Math.cos(az) * Math.cos(elev);
      const baseVy = Math.sin(elev) + 0.25;
      const baseVz = Math.sin(az) * Math.cos(elev);

      trailSeeds.push({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: baseVx * 25 * scale,
        vy: baseVy * 25 * scale,
        vz: baseVz * 25 * scale,
        burnDuration: 2.1,
        lingerLife: 6.4 + Math.random() * 1.8,
        startWidth: 0.45 * scale,
        endWidth: 2.15 * scale,
        drag: 1.18,
        gravityScale: 0.92,
        maxAlpha: 0.22,
        tint: p.clone(),
      });

      for (let k = 0; k < 14; k++) {
        const spd = (15 + k * 0.95) * scale;
        pool.spawn({
          x: origin.x,
          y: origin.y,
          z: origin.z,
          vx: (baseVx + (Math.random() - 0.5) * 0.08) * spd,
          vy: (baseVy + (Math.random() - 0.5) * 0.08) * spd,
          vz: (baseVz + (Math.random() - 0.5) * 0.08) * spd,
          r: p.r,
          g: p.g,
          b: p.b,
          r2: s.r,
          g2: s.g,
          b2: s.b,
          life: 2.0 + Math.random() * 0.55,
          size: 2.2 * scale,
          drag: 1.18,
          gravityScale: 0.92,
          trailRate: 14,
          trailSize: 1.05 * scale,
          trailLife: 0.55,
        });
      }
    }
    return { lightColor: p.clone(), lightIntensity: 1.15 * scale, hasCrackle: false, secondarySeeds, trailSeeds };
  }

  if (kind === 'crackle') {
    // Primary stars + secondary crossette/crackle bursts
    const mainCount = Math.round(95 * scale);
    const trailStride = Math.max(6, Math.floor(mainCount / 14));
    for (let i = 0; i < mainCount; i++) {
      randomSphereDir(dir);
      const speed = (18 + Math.random() * 5) * scale;
      const life = 1.35 + Math.random() * 0.4;
      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: dir.x * speed,
        vy: dir.y * speed,
        vz: dir.z * speed,
        r: p.r,
        g: p.g,
        b: p.b,
        r2: a.r,
        g2: a.g,
        b2: a.b,
        life,
        size: 2.0 * scale,
        drag: 1.5,
        gravityScale: 0.6,
        twinkle: 0.85,
        trailRate: 6,
        trailSize: 0.8 * scale,
        trailLife: 0.28,
      });

      if (i % trailStride === 0) {
        trailSeeds.push({
          x: origin.x,
          y: origin.y,
          z: origin.z,
          vx: dir.x * speed,
          vy: dir.y * speed,
          vz: dir.z * speed,
          burnDuration: life * 0.85,
          lingerLife: 4.8 + Math.random() * 1.6,
          startWidth: 0.24 * scale,
          endWidth: 1.45 * scale,
          drag: 1.5,
          gravityScale: 0.6,
          maxAlpha: 0.16,
          tint: a.clone(),
        });
      }
    }

    const subCount = Math.round(14 * scale);
    for (let i = 0; i < subCount; i++) {
      randomSphereDir(dir);
      const spd = (19 + Math.random() * 5) * scale;
      secondarySeeds.push({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: dir.x * spd,
        vy: dir.y * spd,
        vz: dir.z * spd,
        delay: 0.52 + Math.random() * 0.34,
        color: i % 2 === 0 ? a.clone() : s.clone(),
      });
    }
    return { lightColor: a.clone(), lightIntensity: 1.35 * scale, hasCrackle: true, secondarySeeds, trailSeeds };
  }

  if (kind === 'heart') {
    const count = Math.round(150 * scale);
    const trailStride = Math.max(8, Math.floor(count / 16));
    const yaw = (Math.random() - 0.5) * 0.45;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);

    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const hz = (Math.random() - 0.5) * 2.2;

      const k = 1.15 * scale;
      const rx = (hx * cosY - hz * sinY) * k;
      const rz = (hx * sinY + hz * cosY) * k;
      const life = 2.15 + Math.random() * 0.4;

      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: rx,
        vy: hy * k,
        vz: rz,
        r: p.r,
        g: p.g,
        b: p.b,
        r2: s.r,
        g2: s.g,
        b2: s.b,
        life,
        size: 2.35 * scale,
        drag: 1.48,
        gravityScale: 0.35,
        twinkle: 0.5,
        trailRate: 6,
        trailSize: 0.9 * scale,
        trailLife: 0.3,
      });

      if (i % trailStride === 0) {
        trailSeeds.push({
          x: origin.x,
          y: origin.y,
          z: origin.z,
          vx: rx,
          vy: hy * k,
          vz: rz,
          burnDuration: life * 0.85,
          lingerLife: 5.0 + Math.random() * 1.5,
          startWidth: 0.24 * scale,
          endWidth: 1.4 * scale,
          drag: 1.48,
          gravityScale: 0.35,
          maxAlpha: 0.15,
          tint: p.clone(),
        });
      }
    }
    return { lightColor: p.clone(), lightIntensity: 1.2 * scale, hasCrackle: false, secondarySeeds, trailSeeds };
  }

  if (kind === 'text2027') {
    // Celebratory aerial "2027" formation oriented facing the main valley
    const text = '2027';
    const charWidth = 6.5;
    const totalCols = text.length * charWidth - 1.5;
    const spread = 1.65 * scale;

    for (let ci = 0; ci < text.length; ci++) {
      const glyph = GLYPHS[text[ci]];
      if (!glyph) continue;
      for (let row = 0; row < glyph.length; row++) {
        for (let col = 0; col < glyph[row].length; col++) {
          if (glyph[row][col] !== '1') continue;

          const gx = (ci * charWidth + col - totalCols * 0.5) * spread;
          const gy = (3.0 - row) * spread * 1.18;

          // Spawn 3 sparkling stars per pixel for rich readability from every angle
          for (let j = 0; j < 3; j++) {
            const jitterX = (Math.random() - 0.5) * 0.65;
            const jitterY = (Math.random() - 0.5) * 0.65;
            const jitterZ = (Math.random() - 0.5) * 1.4;
            const isGold = ci === 0 || ci === 2;
            const c1 = isGold ? PALETTES.champagne.primary : PALETTES.sapphire.secondary;
            const c2 = isGold ? PALETTES.goldWillow.secondary : PALETTES.champagne.accent;

            pool.spawn({
              x: origin.x,
              y: origin.y,
              z: origin.z,
              vx: gx + jitterX,
              vy: gy + jitterY + 2.2,
              vz: jitterZ,
              r: c1.r,
              g: c1.g,
              b: c1.b,
              r2: c2.r,
              g2: c2.g,
              b2: c2.b,
              life: 3.6 + Math.random() * 0.8,
              size: 2.85 * scale,
              drag: 1.52,
              gravityScale: 0.14,
              twinkle: 0.72,
              trailRate: 5,
              trailSize: 0.9 * scale,
              trailLife: 0.35,
            });
          }
        }
      }
    }

    // Celebratory framing ring around "2027"
    for (let i = 0; i < 90; i++) {
      const ang = (i / 90) * Math.PI * 2;
      pool.spawn({
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: Math.cos(ang) * 32 * scale,
        vy: Math.sin(ang) * 18 * scale + 2.0,
        vz: (Math.random() - 0.5) * 3.0,
        r: PALETTES.champagne.accent.r,
        g: PALETTES.champagne.accent.g,
        b: PALETTES.champagne.accent.b,
        r2: PALETTES.goldWillow.primary.r,
        g2: PALETTES.goldWillow.primary.g,
        b2: PALETTES.goldWillow.primary.b,
        life: 2.8 + Math.random() * 0.5,
        size: 2.1 * scale,
        drag: 1.45,
        gravityScale: 0.28,
        twinkle: 0.7,
        trailRate: 7,
        trailSize: 0.85 * scale,
        trailLife: 0.36,
      });
    }

    return {
      lightColor: PALETTES.champagne.primary.clone(),
      lightIntensity: 1.75 * scale,
      hasCrackle: true,
      secondarySeeds,
      trailSeeds,
    };
  }

  // Fallback / comet apex puff
  for (let i = 0; i < 42; i++) {
    randomSphereDir(dir);
    const spd = (8 + Math.random() * 5) * scale;
    pool.spawn({
      x: origin.x,
      y: origin.y,
      z: origin.z,
      vx: dir.x * spd,
      vy: dir.y * spd,
      vz: dir.z * spd,
      r: p.r,
      g: p.g,
      b: p.b,
      r2: a.r,
      g2: a.g,
      b2: a.b,
      life: 0.85 + Math.random() * 0.3,
      size: 1.8 * scale,
      drag: 1.9,
      gravityScale: 0.4,
      twinkle: 0.7,
    });
  }
  return { lightColor: p.clone(), lightIntensity: 0.65 * scale, hasCrackle: false, secondarySeeds, trailSeeds };
}

/**
 * Erupts a pyrotechnic Mine directly out of a lake barge mortar:
 * blasts a tall upward-fanning plume of glittering, trailing stars (and optional crackling tips)
 * straight off the water surface—the signature foundation of Japanese Starmines.
 */
export function eruptMine(
  pool: FireworkParticlePool,
  origin: THREE.Vector3,
  theme: ColorTheme,
  scale = 1.0,
  tiltX = 0,
  withCrackle = false
): BurstResult {
  const p = theme.primary;
  const s = theme.secondary;
  const a = theme.accent;
  const secondarySeeds: SecondaryBurstSeed[] = [];
  const trailSeeds: SmokeTrailSeed[] = [];

  // Hot glowing mortar-mouth muzzle burst
  for (let i = 0; i < 14; i++) {
    const spread = 5.5 * scale;
    pool.spawn({
      x: origin.x + (Math.random() - 0.5) * 0.8,
      y: origin.y + 0.3,
      z: origin.z + (Math.random() - 0.5) * 0.8,
      vx: tiltX * 4 + (Math.random() - 0.5) * spread,
      vy: (8 + Math.random() * 12) * scale,
      vz: (Math.random() - 0.5) * spread,
      r: 1.0,
      g: 0.96,
      b: 0.88,
      r2: p.r,
      g2: p.g,
      b2: p.b,
      life: 0.32 + Math.random() * 0.22,
      size: 1.9 * scale,
      drag: 2.2,
      gravityScale: 0.5,
      twinkle: 0.4,
    });
  }

  // Towering upward conical plume of vivid trailing stars
  const starCount = Math.round(88 * scale);
  const trailStride = Math.max(5, Math.floor(starCount / 14));
  for (let i = 0; i < starCount; i++) {
    // Concentrate slightly denser toward center of cone, fanning outward gracefully
    const coneAngle = Math.pow(Math.random(), 0.72) * 0.36;
    const azimuth = Math.random() * Math.PI * 2;
    const speed = (20 + Math.random() * 20) * scale;

    const dirX = Math.sin(coneAngle) * Math.cos(azimuth) + tiltX * 0.22;
    const dirY = Math.cos(coneAngle);
    const dirZ = Math.sin(coneAngle) * Math.sin(azimuth);

    const isAccent = Math.random() < 0.26;
    const c1 = isAccent ? a : p;
    const c2 = isAccent ? p : s;
    const life = 1.25 + Math.random() * 0.75;

    pool.spawn({
      x: origin.x + (Math.random() - 0.5) * 1.1,
      y: origin.y + 0.25,
      z: origin.z + (Math.random() - 0.5) * 0.9,
      vx: dirX * speed,
      vy: dirY * speed,
      vz: dirZ * speed,
      r: c1.r,
      g: c1.g,
      b: c1.b,
      r2: c2.r,
      g2: c2.g,
      b2: c2.b,
      life,
      size: (1.55 + Math.random() * 0.65) * scale,
      drag: 1.12,
      gravityScale: 0.85,
      twinkle: withCrackle ? 0.85 : 0.42,
      trailRate: 12,
      trailSize: 0.85 * scale,
      trailLife: 0.34,
    });

    if (i % trailStride === 0) {
      trailSeeds.push({
        x: origin.x + (Math.random() - 0.5) * 0.8,
        y: origin.y + 0.35,
        z: origin.z + (Math.random() - 0.5) * 0.8,
        vx: dirX * speed,
        vy: dirY * speed,
        vz: dirZ * speed,
        burnDuration: life * 0.85,
        lingerLife: 4.8 + Math.random() * 1.6,
        startWidth: 0.28 * scale,
        endWidth: 1.55 * scale,
        drag: 1.12,
        gravityScale: 0.85,
        maxAlpha: 0.17,
        tint: c1.clone(),
      });
    }
  }

  // Optional titanium crackle pops crowning the upper tips of the mine plume
  if (withCrackle) {
    const popCount = Math.round(9 * scale);
    for (let i = 0; i < popCount; i++) {
      const coneAngle = Math.random() * 0.32;
      const azimuth = Math.random() * Math.PI * 2;
      const speed = (28 + Math.random() * 11) * scale;
      secondarySeeds.push({
        x: origin.x,
        y: origin.y + 0.4,
        z: origin.z,
        vx: (Math.sin(coneAngle) * Math.cos(azimuth) + tiltX * 0.22) * speed,
        vy: Math.cos(coneAngle) * speed,
        vz: Math.sin(coneAngle) * Math.sin(azimuth) * speed,
        delay: 0.65 + Math.random() * 0.35,
        color: i % 2 === 0 ? a.clone() : p.clone(),
      });
    }
  }

  return {
    lightColor: p.clone(),
    lightIntensity: 1.35 * scale,
    hasCrackle: withCrackle,
    secondarySeeds,
    trailSeeds,
  };
}
