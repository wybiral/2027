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
  uniform float uTime;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.03 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);
    vec3 mDir = normalize(uMoonDir);
    float moonDot = max(dot(d, mDir), 0.0);

    // 1. Deep, realistic midnight alpine sky gradient with subtle directional moonlight Rayleigh scatter
    vec3 zenithColor = vec3(0.004, 0.008, 0.022);
    vec3 midColor = vec3(0.014, 0.026, 0.062);
    vec3 horizonColor = vec3(0.036, 0.056, 0.105);

    vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
    col = mix(col, zenithColor, smoothstep(0.18, 0.72, h));

    // Directional cool scatter along the horizon beneath the moon (safe at zenith: no zero-length normalize!)
    float horizLen = length(d.xz);
    vec2 dHoriz = horizLen > 0.0005 ? d.xz / horizLen : vec2(0.0, -1.0);
    float horizMoon = pow(max(dot(dHoriz, normalize(mDir.xz)), 0.0), 3.0) * smoothstep(0.02, 0.18, horizLen);
    col += vec3(0.022, 0.036, 0.068) * horizMoon * smoothstep(0.45, 0.0, h);

    // 2. Whisper-faint Milky Way band using a pole-free orthonormal galactic frame (zero atan zenith pinch!)
    vec3 mwNormal = normalize(vec3(0.55, 0.32, -0.77));
    vec3 mwAxisU = normalize(cross(vec3(0.0, 1.0, 0.0), mwNormal));
    vec3 mwAxisV = cross(mwNormal, mwAxisU);
    float mwPlane = abs(dot(d, mwNormal));
    float mwBand = exp(-mwPlane * mwPlane * 22.0) * smoothstep(0.08, 0.38, h);

    vec2 mwUv = vec2(dot(d, mwAxisU), dot(d, mwAxisV)) * 3.4;
    float mwCloud = fbm(mwUv * 1.15 + vec2(1.7, -2.4));
    float mwDust = fbm(mwUv * 2.6 + vec2(4.2, -1.8));
    float mwMask = mwBand * smoothstep(0.34, 0.78, mwCloud) * (1.0 - smoothstep(0.50, 0.76, mwDust) * 0.65);
    // Moon glare naturally washes out the Milky Way nearby
    mwMask *= smoothstep(0.88, 0.45, moonDot);
    col += vec3(0.015, 0.021, 0.036) * mwMask;

    // 3. Photorealistic 3D-shaded Crescent Moon in space (composited BEFORE foreground atmosphere & clouds)
    // Build orthonormal tangent frame centered on uMoonDir
    vec3 moonRight = normalize(cross(vec3(0.0, 1.0, 0.0), mDir));
    vec3 moonUp = cross(mDir, moonRight);

    // Compact, realistic photographic lunar angular radius (~0.95 deg)
    float moonAngRadius = 0.0168;
    vec2 localOffset = vec2(dot(d, moonRight), dot(d, moonUp)) / moonAngRadius;
    float r2 = dot(localOffset, localOffset);

    if (r2 < 1.08 && moonDot > 0.9) {
      float r = sqrt(r2);
      float diskMask = smoothstep(1.02, 0.94, r);

      // True 3D spherical lunar surface normal
      float z = sqrt(max(0.0, 1.0 - min(r2, 1.0)));
      vec3 moonNormal = normalize(vec3(localOffset.x, localOffset.y, z));

      // Procedural lunar surface albedo: dark basaltic maria (seas) vs. bright cratered highlands
      vec2 surfUv = localOffset * 1.45 + vec2(0.35, -0.2);
      float mariaNoise = fbm(surfUv * 1.75 + vec2(1.2, 2.7));
      float detailNoise = fbm(surfUv * 5.8 + vec2(6.4, 3.1));
      float microCraters = fbm(surfUv * 14.0 - vec2(2.1, 4.8));

      float mariaMask = smoothstep(0.44, 0.64, mariaNoise);
      vec3 mareColor = vec3(0.32, 0.33, 0.36);
      vec3 highlandColor = vec3(0.72, 0.72, 0.70);
      vec3 albedo = mix(highlandColor, mareColor, mariaMask * 0.72);
      albedo *= 0.86 + detailNoise * 0.22 + (microCraters - 0.5) * 0.14;

      // Astronomical sun direction creating a natural ~28% waxing crescent terminator
      vec3 sunLocal = normalize(vec3(-0.78, -0.32, -0.44));
      float ndotl = dot(moonNormal, sunLocal);

      // Lommel-Seeliger-inspired dusty lunar regolith shading
      float diffuse = smoothstep(-0.04, 0.36, ndotl) * (0.64 + 0.36 * max(ndotl, 0.0));
      float limbDarken = pow(max(z, 0.08), 0.24);

      // Subtle cool Earthshine added softly on top of sky scatter (never darker than foreground air!)
      vec3 earthshine = albedo * vec3(0.025, 0.036, 0.058);
      vec3 sunlit = albedo * vec3(1.0, 0.96, 0.88) * diffuse * limbDarken * 0.92;

      col += (earthshine + sunlit) * diskMask;
    }

    // 4. Foreground Atmospheric Mie Moon Aureole (in FRONT of the moon — eliminates dark-disc cutout!)
    float wideScatter = pow(moonDot, 10.0) * 0.026;
    float tightAureole = pow(moonDot, 180.0) * 0.055 + pow(moonDot, 1100.0) * 0.085;
    col += vec3(0.32, 0.42, 0.64) * wideScatter + vec3(0.48, 0.56, 0.72) * tightAureole;

    // 5. Delicate high-altitude winter cirrus wisps drifting seamlessly across the whole sky & zenith
    if (d.y > 0.02) {
      // Smooth curved-earth ceiling projection (no distortion or bald spot when looking straight up!)
      vec2 cloudUv = d.xz / (d.y + 0.32) * 1.05 + vec2(uTime * 0.002, uTime * 0.0006);
      float cWarp = fbm(cloudUv * 0.85 + vec2(2.3, 5.1));
      float cirrus = fbm(cloudUv * vec2(1.35, 2.35) + vec2(cWarp * 0.72, -cWarp * 0.45));
      float cloudMask = smoothstep(0.55, 0.85, cirrus) * smoothstep(0.02, 0.20, d.y);
      vec3 darkCloudTint = vec3(0.014, 0.022, 0.044);
      vec3 moonlitCloudTint = vec3(0.095, 0.128, 0.19);
      float moonIllum = pow(moonDot, 5.0) * 0.72 + pow(moonDot, 24.0) * 0.55;
      vec3 cloudCol = mix(darkCloudTint, moonlitCloudTint, clamp(moonIllum, 0.0, 1.0));
      col = mix(col, cloudCol, cloudMask * 0.28);
    }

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
    // ~92% of stars are rock-steady; only a tiny handful near the horizon softly breathe
    float wave = 0.5 + 0.5 * sin(uTime * (0.42 + mod(aPhase, 0.5)) + aPhase * 6.2831);
    vTwinkle = 1.0 - aTwinkleAmp * (1.0 - wave);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio, 2.0 * uPixelRatio, 4.4 * uPixelRatio);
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
    // Razor-sharp optical star pinpoint with smooth sub-pixel anti-aliased edge
    float edgeMask = smoothstep(0.24, 0.02, d2);
    float core = exp(-d2 * 40.0) * edgeMask;
    gl_FragColor = vec4(vColor * vTwinkle, core);
  }
`;

export function createNightSky(scene: THREE.Scene): SkySystem {
  const group = new THREE.Group();
  group.name = 'NightSky';

  // Position the realistic crescent moon off to the upper-left mountain ridge, clear of the fireworks
  const moonDir = new THREE.Vector3(-0.62, 0.44, -0.65).normalize();

  // Atmospheric distance fog matching the lower night sky horizon
  scene.fog = new THREE.FogExp2('#070c18', 0.0038);

  // 1. Photorealistic Alpine Night Sky Dome (Rayleigh scatter, subtle Milky Way, cirrus, 3D Moon)
  const skyUniforms = {
    uMoonDir: { value: moonDir },
    uTime: { value: 0 },
  };
  const skyGeo = new THREE.SphereGeometry(360, 40, 28);
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: skyVertexShader,
    fragmentShader: skyFragmentShader,
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  group.add(skyDome);

  // 2. Astronomically Grounded Starfield:
  //    - ~1,050 stars following a realistic steep magnitude distribution (a few dozen crisp
  //      brighter primary stars + delicate fainter pinpoints)
  //    - Natural atmospheric extinction near the horizon & glare washout near the moon
  const rng = createRng(2027);
  const starCount = 1050;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const sizes = new Float32Array(starCount);
  const phases = new Float32Array(starCount);
  const twinkleAmps = new Float32Array(starCount);

  // Realistic stellar blackbody spectral tints (O/B blue-white, A/F white, G/K warm gold/amber)
  const starTints = [
    new THREE.Color('#d6e5ff'), // B/A blue-white
    new THREE.Color('#eef4ff'), // A/F pure white
    new THREE.Color('#ffffff'), // neutral white
    new THREE.Color('#fff2dc'), // G warm white
    new THREE.Color('#ffdcb0'), // K subtle amber
    new THREE.Color('#c2d8ff'), // B cool blue
  ];

  const starDir = new THREE.Vector3();

  for (let i = 0; i < starCount; i++) {
    const theta = rng() * Math.PI * 2;
    const elevCos = 0.06 + rng() * 0.94; // above horizon
    const phi = Math.acos(elevCos);
    const r = 320;

    const sx = Math.sin(phi) * Math.cos(theta);
    const sy = Math.cos(phi);
    const sz = Math.sin(phi) * Math.sin(theta);
    starDir.set(sx, sy, sz);

    positions[i * 3] = r * sx;
    positions[i * 3 + 1] = r * sy;
    positions[i * 3 + 2] = r * sz;

    // Natural atmospheric extinction near the horizon (stars dim significantly through thicker air)
    const horizonExtinction = Math.min(1, Math.max(0, (sy - 0.06) / 0.34));
    const smoothHorizon = horizonExtinction * horizonExtinction * (3 - 2 * horizonExtinction);

    // Real moonlight glare hides stars right next to the lunar disk & aureole
    const mDot = starDir.dot(moonDir);
    const moonGlareFade = mDot > 0.999 ? 0.0 : Math.min(1, Math.max(0, (0.996 - mDot) / 0.045));

    // Realistic steep visual magnitude curve:
    // ~7% noticeable primary stars, ~25% medium delicate stars, ~68% whisper-faint background stars
    const mag = Math.pow(rng(), 4.2);
    const rawBrightness = 0.075 + mag * 0.48;
    const brightness = rawBrightness * (0.18 + 0.82 * smoothHorizon) * moonGlareFade;

    const tint = starTints[Math.floor(rng() * starTints.length)];
    colors[i * 3] = tint.r * brightness;
    colors[i * 3 + 1] = tint.g * brightness;
    colors[i * 3 + 2] = tint.b * brightness;

    // Crisp pinpoint sizing: faint stars stay tiny; only rare 1st-magnitude stars slightly larger
    sizes[i] = 2.0 + Math.pow(mag, 0.75) * 2.3;
    phases[i] = rng() * 10.0;

    // 92% completely steady; only low-horizon or rare stars have a barely perceptible shimmer
    const lowHorizonShimmer = sy < 0.22 ? 0.05 : 0.0;
    twinkleAmps[i] = rng() < 0.08 ? 0.06 + rng() * 0.07 + lowHorizonShimmer : lowHorizonShimmer;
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
  const hemiLight = new THREE.HemisphereLight('#3b558a', '#0c121e', 0.58);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight('#9ab8f2', 0.52);
  moonLight.position.copy(moonDir).multiplyScalar(180);
  scene.add(moonLight);

  const onResize = (pixelRatio: number) => {
    starUniforms.uPixelRatio.value = pixelRatio;
  };

  const update = (elapsed: number, cameraPos: THREE.Vector3) => {
    skyUniforms.uTime.value = elapsed;
    starUniforms.uTime.value = elapsed;
    skyDome.position.copy(cameraPos);
    stars.position.copy(cameraPos);
  };

  return { group, onResize, update };
}
