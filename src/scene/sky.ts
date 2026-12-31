import * as THREE from 'three';
import { createRng } from '../utils/noise';

export interface SkySystem {
  group: THREE.Group;
  onResize: (pixelRatio: number) => void;
  update: (elapsed: number, cameraPos: THREE.Vector3) => void;
}

const skyVertexShader = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragmentShader = /* glsl */ `
  precision highp float;

  uniform vec3 uMoonDir;
  varying vec3 vDir;

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);

    vec3 horizonColor = vec3(0.048, 0.075, 0.145);
    vec3 midColor = vec3(0.016, 0.032, 0.082);
    vec3 zenithColor = vec3(0.004, 0.008, 0.026);

    vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.24, h));
    col = mix(col, zenithColor, smoothstep(0.2, 0.78, h));

    // Subtle, serene winter moon glow (kept well below bloom blowout so fireworks own the sky)
    vec3 mDir = normalize(uMoonDir);
    float moonDot = max(dot(d, mDir), 0.0);
    float moonHalo = pow(moonDot, 14.0) * 0.045 + pow(moonDot, 110.0) * 0.11;
    float moonDisk = smoothstep(0.99932, 0.99958, moonDot);
    // Gentle crescent shadow offset for a realistic, understated moon
    vec3 shadowDir = normalize(mDir + vec3(0.015, 0.008, 0.0));
    float shadowCut = smoothstep(0.99928, 0.99956, max(dot(d, shadowDir), 0.0));
    float crescent = clamp(moonDisk - shadowCut * 0.78, 0.0, 1.0);

    col += vec3(0.32, 0.42, 0.62) * moonHalo;
    col = mix(col, vec3(0.46, 0.52, 0.64), crescent);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const starVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aTwinkleAmp;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = color;
    // ~90% of stars are completely steady (aTwinkleAmp == 0.0);
    // only a faint handful softly breathe in brightness.
    float wave = 0.5 + 0.5 * sin(uTime * (0.45 + mod(aPhase, 0.55)) + aPhase * 6.2831);
    vTwinkle = 1.0 - aTwinkleAmp * (1.0 - wave);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    // Keep point sizes >= 2.6 physical px so radial Gaussian stays smoothly anti-aliased
    // without sub-pixel rasterization flicker when panning the camera.
    gl_PointSize = clamp(aSize * uPixelRatio, 2.6 * uPixelRatio, 5.4 * uPixelRatio);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const starFragmentShader = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv);
    if (d2 >= 0.25) discard;
    float edgeMask = smoothstep(0.24, 0.02, d2);
    float core = exp(-d2 * 22.0) * edgeMask;
    gl_FragColor = vec4(vColor * vTwinkle, core);
  }
`;

export function createNightSky(scene: THREE.Scene): SkySystem {
  const group = new THREE.Group();
  group.name = 'NightSky';

  // Position the crescent moon gracefully off to the upper-left ridge, clear of the main firework stage
  const moonDir = new THREE.Vector3(-0.62, 0.44, -0.65).normalize();

  // Atmospheric distance fog matching horizon
  scene.fog = new THREE.FogExp2('#080d1b', 0.0038);

  // 1. Gradient Sky Dome
  const skyGeo = new THREE.SphereGeometry(360, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: skyVertexShader,
    fragmentShader: skyFragmentShader,
    uniforms: {
      uMoonDir: { value: moonDir },
    },
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  group.add(skyDome);

  // 2. Twinkling Procedural Starfield
  const rng = createRng(2027);
  const starCount = 2600;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const sizes = new Float32Array(starCount);
  const phases = new Float32Array(starCount);
  const twinkleAmps = new Float32Array(starCount);

  const starTints = [
    new THREE.Color('#ffffff'),
    new THREE.Color('#cfe4ff'),
    new THREE.Color('#ffe8c7'),
    new THREE.Color('#b6d0ff'),
  ];

  for (let i = 0; i < starCount; i++) {
    const theta = rng() * Math.PI * 2;
    const elevCos = 0.05 + rng() * 0.95; // keep above horizon
    const phi = Math.acos(elevCos);
    const r = 320;

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = starTints[Math.floor(rng() * starTints.length)];
    // Natural star magnitude distribution: mostly faint pinpoints, a few brighter stars,
    // kept crisp and restrained so stars never trigger boxy bloom halos
    const mag = Math.pow(rng(), 2.4);
    const brightness = 0.14 + mag * 0.44;
    colors[i * 3] = tint.r * brightness;
    colors[i * 3 + 1] = tint.g * brightness;
    colors[i * 3 + 2] = tint.b * brightness;

    sizes[i] = 2.6 + mag * 2.4;
    phases[i] = rng() * 10.0;

    // 90% of stars are completely still; ~10% have a very faint, slow shimmer
    const lowHorizonBonus = elevCos < 0.18 ? 0.04 : 0.0;
    twinkleAmps[i] = rng() < 0.1 ? 0.07 + rng() * 0.08 + lowHorizonBonus : lowHorizonBonus;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  starGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  starGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  starGeo.setAttribute('aTwinkleAmp', new THREE.BufferAttribute(twinkleAmps, 1));

  const starUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
  };

  const starMat = new THREE.ShaderMaterial({
    vertexShader: starVertexShader,
    fragmentShader: starFragmentShader,
    uniforms: starUniforms,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });

  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  // 3. Soft Moonlit Ambient & Directional Rim Light so walkable terrain stays legible
  const hemiLight = new THREE.HemisphereLight('#3b558a', '#0c121e', 0.62);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight('#9ab8f2', 0.55);
  moonLight.position.copy(moonDir).multiplyScalar(180);
  scene.add(moonLight);

  const onResize = (pixelRatio: number) => {
    starUniforms.uPixelRatio.value = pixelRatio;
  };

  const update = (elapsed: number, cameraPos: THREE.Vector3) => {
    starUniforms.uTime.value = elapsed;
    // Keep dome & stars centered on the walking player (no artificial sky rotation
    // that would cause sub-pixel aliasing twinkle across the starfield)
    skyDome.position.copy(cameraPos);
    stars.position.copy(cameraPos);
  };

  return { group, onResize, update };
}
