/**
 * Deterministic 2D Value/Gradient noise and fBm utilities for terrain and scenery.
 */

export function hash2(ix: number, iz: number, seed = 1337): number {
  let h = (ix * 374761393 + iz * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >> 13)) * 1274126177) | 0;
  h = h ^ (h >> 16);
  return (h >>> 0) / 4294967295;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Smooth 2D gradient noise in [-1, 1]
 */
export function noise2D(x: number, z: number, seed = 2027): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;

  const u = fade(fx);
  const v = fade(fz);

  const grad = (gx: number, gz: number, dx: number, dz: number): number => {
    const angle = hash2(gx, gz, seed) * Math.PI * 2;
    return Math.cos(angle) * dx + Math.sin(angle) * dz;
  };

  const n00 = grad(ix, iz, fx, fz);
  const n10 = grad(ix + 1, iz, fx - 1, fz);
  const n01 = grad(ix, iz + 1, fx, fz - 1);
  const n11 = grad(ix + 1, iz + 1, fx - 1, fz - 1);

  const nx0 = lerp(n00, n10, u);
  const nx1 = lerp(n01, n11, u);
  return lerp(nx0, nx1, v) * 1.414;
}

/**
 * Multi-octave fractal Brownian motion in roughly [-1, 1]
 */
export function fbm2D(
  x: number,
  z: number,
  octaves = 4,
  lacunarity = 2.05,
  gain = 0.5,
  seed = 2027
): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise2D(x * freq, z * freq, seed + i * 97);
    norm += amp;
    freq *= lacunarity;
    amp *= gain;
  }
  return sum / norm;
}

/**
 * Ridged multifractal noise in [0, 1] for sharp alpine mountain crests
 */
export function ridged2D(
  x: number,
  z: number,
  octaves = 4,
  lacunarity = 2.1,
  gain = 0.52,
  seed = 9001
): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = 1.0 - Math.abs(noise2D(x * freq, z * freq, seed + i * 131));
    sum += amp * n * n;
    norm += amp;
    freq *= lacunarity;
    amp *= gain;
  }
  return sum / norm;
}

/**
 * Seeded PRNG (Mulberry32) for deterministic tree/lantern placement
 */
export function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
