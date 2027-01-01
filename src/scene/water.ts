import * as THREE from 'three';
import { WATER_LEVEL } from './terrain';

export const MAX_REFLECTION_LIGHTS = 10;

export interface BargeSpec {
  id: number;
  position: THREE.Vector3;
  baseX: number;
  baseZ: number;
}

export interface LakeReflectionLight {
  position: THREE.Vector3;
  color: THREE.Color;
  intensity: number;
}

export interface WaterSystem {
  group: THREE.Group;
  barges: BargeSpec[];
  update: (elapsed: number, cameraPos: THREE.Vector3, lights: LakeReflectionLight[]) => void;
}

const waterVertexShader = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const waterFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec3 uCameraPos;
  uniform vec3 uLightPos[${MAX_REFLECTION_LIGHTS}];
  uniform vec3 uLightColor[${MAX_REFLECTION_LIGHTS}];
  uniform float uLightIntensity[${MAX_REFLECTION_LIGHTS}];

  varying vec3 vWorldPos;

  // Procedural multi-directional ripple normal
  vec3 computeWaterNormal(vec2 p, float t) {
    float h1 = sin(p.x * 0.34 + t * 1.15) * cos(p.y * 0.28 - t * 0.85);
    float h2 = sin(p.x * 0.72 - p.y * 0.54 + t * 1.75) * 0.45;
    float h3 = cos(p.x * 1.35 + p.y * 1.12 - t * 2.2) * 0.22;
    float h4 = sin(p.y * 2.1 - p.x * 0.6 + t * 2.6) * 0.12;

    float dx =
      0.34 * cos(p.x * 0.34 + t * 1.15) * cos(p.y * 0.28 - t * 0.85) +
      0.72 * 0.45 * cos(p.x * 0.72 - p.y * 0.54 + t * 1.75) -
      1.35 * 0.22 * sin(p.x * 1.35 + p.y * 1.12 - t * 2.2) -
      0.6 * 0.12 * cos(p.y * 2.1 - p.x * 0.6 + t * 2.6);

    float dz =
      -0.28 * sin(p.x * 0.34 + t * 1.15) * sin(p.y * 0.28 - t * 0.85) -
      0.54 * 0.45 * cos(p.x * 0.72 - p.y * 0.54 + t * 1.75) -
      1.12 * 0.22 * sin(p.x * 1.35 + p.y * 1.12 - t * 2.2) +
      2.1 * 0.12 * cos(p.y * 2.1 - p.x * 0.6 + t * 2.6);

    float waveAmp = 0.042 + 0.01 * (h1 + h2 + h3 + h4);
    return normalize(vec3(-dx * waveAmp, 1.0, -dz * waveAmp));
  }

  void main() {
    vec3 V = normalize(uCameraPos - vWorldPos);
    vec3 N = computeWaterNormal(vWorldPos.xz, uTime);

    // Fresnel term for sky reflection
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
    vec3 deepWater = vec3(0.012, 0.024, 0.052);
    vec3 nightSkyRefl = vec3(0.045, 0.082, 0.165);
    vec3 color = mix(deepWater, nightSkyRefl, clamp(fresnel * 1.15 + 0.08, 0.0, 1.0));

    // Subtle moonlight shimmer path matching the repositioned crescent moon
    vec3 moonDir = normalize(vec3(-0.62, 0.44, -0.65));
    vec3 Hmoon = normalize(moonDir + V);
    float moonSpec = pow(max(dot(N, Hmoon), 0.0), 110.0);
    color += vec3(0.45, 0.58, 0.82) * moonSpec * 0.22;

    // Real-time firework burst reflections shimmering across the ripples!
    for (int i = 0; i < ${MAX_REFLECTION_LIGHTS}; i++) {
      float intensity = uLightIntensity[i];
      if (intensity <= 0.005) continue;

      vec3 lp = uLightPos[i];
      vec3 toLight = lp - vWorldPos;
      float dist = length(toLight);
      vec3 L = toLight / max(dist, 0.001);

      // Sharp glossy specular sparkle + elongated broad shimmer column
      vec3 H = normalize(L + V);
      float ndoth = max(dot(N, H), 0.0);
      float sharpSpec = pow(ndoth, 110.0) * 1.55;
      float broadShimmer = pow(ndoth, 18.0) * 0.42;
      float diffuseTint = max(dot(N, L), 0.0) * 0.11;

      float atten = 1.0 / (1.0 + dist * dist * 0.00018);
      vec3 contribution = uLightColor[i] * intensity * atten * (sharpSpec + broadShimmer + diffuseTint);
      color += contribution;
    }

    // Distance atmospheric fog blend matching scene FogExp2
    float viewDist = length(uCameraPos - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(viewDist * 0.0042, 2.0));
    vec3 fogColor = vec3(0.032, 0.052, 0.105);
    color = mix(color, fogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, 0.96);
  }
`;

export function createWaterAndBarges(): WaterSystem {
  const group = new THREE.Group();
  group.name = 'AlpineLakeAndBarges';

  // Pre-allocate uniform arrays
  const lightPositions: THREE.Vector3[] = [];
  const lightColors: THREE.Color[] = [];
  const lightIntensities: number[] = [];
  for (let i = 0; i < MAX_REFLECTION_LIGHTS; i++) {
    lightPositions.push(new THREE.Vector3(0, 40, -35));
    lightColors.push(new THREE.Color(0, 0, 0));
    lightIntensities.push(0);
  }

  const waterUniforms = {
    uTime: { value: 0 },
    uCameraPos: { value: new THREE.Vector3() },
    uLightPos: { value: lightPositions },
    uLightColor: { value: lightColors },
    uLightIntensity: { value: lightIntensities },
  };

  const waterGeo = new THREE.PlaneGeometry(240, 200, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);

  const waterMat = new THREE.ShaderMaterial({
    vertexShader: waterVertexShader,
    fragmentShader: waterFragmentShader,
    uniforms: waterUniforms,
    transparent: true,
    depthWrite: true,
  });

  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.set(0, WATER_LEVEL, -24);
  group.add(waterMesh);

  // 5 Floating Pyrotechnic Launch Barges arrayed in a gentle arc across the bay
  const bargeCoords: Array<[number, number]> = [
    [-52, -32],
    [-26, -40],
    [0, -44],
    [26, -40],
    [52, -32],
  ];

  const barges: BargeSpec[] = [];
  const bargeMeshes: THREE.Group[] = [];
  const beaconMaterials: THREE.MeshStandardMaterial[] = [];

  const hullMat = new THREE.MeshStandardMaterial({
    color: '#171c26',
    roughness: 0.68,
    metalness: 0.55,
  });
  const deckMat = new THREE.MeshStandardMaterial({
    color: '#252322',
    roughness: 0.88,
    metalness: 0.12,
  });
  const rackMat = new THREE.MeshStandardMaterial({
    color: '#262d3a',
    roughness: 0.55,
    metalness: 0.68,
  });
  const bumperMat = new THREE.MeshStandardMaterial({
    color: '#101216',
    roughness: 0.9,
    metalness: 0.1,
  });

  const tubeGeo = new THREE.CylinderGeometry(0.11, 0.125, 0.95, 8);
  const stanchionGeo = new THREE.CylinderGeometry(0.025, 0.032, 0.85, 6);
  const fenderGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.45, 8);
  fenderGeo.rotateX(Math.PI * 0.5);

  bargeCoords.forEach(([bx, bz], index) => {
    const bargeGroup = new THREE.Group();
    bargeGroup.position.set(bx, WATER_LEVEL + 0.15, bz);

    // Steel pontoon hull + low gunwale rim + weathered work deck
    const hull = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.68, 3.4), hullMat);
    bargeGroup.add(hull);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(5.85, 0.08, 3.05), deckMat);
    deck.position.y = 0.36;
    bargeGroup.add(deck);

    // Steel gunwale coaming edges
    const sideCoam = new THREE.Mesh(new THREE.BoxGeometry(6.25, 0.18, 0.12), hullMat);
    sideCoam.position.set(0, 0.42, 1.66);
    const backCoam = sideCoam.clone();
    backCoam.position.z = -1.66;
    bargeGroup.add(sideCoam, backCoam);

    // Rubber dock fenders along the bow face
    for (const fx of [-2.0, 0, 2.0]) {
      const fender = new THREE.Mesh(fenderGeo, bumperMat);
      fender.position.set(fx, 0.08, 1.72);
      bargeGroup.add(fender);
    }

    // Timber/steel mortar crate frame + fanned pyrotechnic mortar battery
    const crate = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.48, 1.25), deckMat);
    crate.position.set(0, 0.62, -0.15);
    bargeGroup.add(crate);

    for (let row = -1; row <= 1; row += 2) {
      for (let t = -2; t <= 2; t++) {
        const tube = new THREE.Mesh(tubeGeo, rackMat);
        tube.position.set(t * 0.68, 0.88, -0.15 + row * 0.28);
        tube.rotation.z = -t * 0.07;
        bargeGroup.add(tube);
      }
    }

    // Low marine safety navigation light on a slender stanchion (compact, realistic red LED)
    const stanchion = new THREE.Mesh(stanchionGeo, rackMat);
    stanchion.position.set(2.55, 0.82, 1.35);
    bargeGroup.add(stanchion);

    const beaconMat = new THREE.MeshStandardMaterial({
      color: '#ff5c3d',
      emissive: '#ff3414',
      emissiveIntensity: 1.5,
    });
    beaconMaterials.push(beaconMat);

    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), beaconMat);
    beacon.position.set(2.55, 1.28, 1.35);
    bargeGroup.add(beacon);

    group.add(bargeGroup);
    bargeMeshes.push(bargeGroup);

    barges.push({
      id: index,
      position: new THREE.Vector3(bx, WATER_LEVEL + 1.35, bz),
      baseX: bx,
      baseZ: bz,
    });
  });

  const update = (elapsed: number, cameraPos: THREE.Vector3, lights: LakeReflectionLight[]) => {
    waterUniforms.uTime.value = elapsed;
    waterUniforms.uCameraPos.value.copy(cameraPos);

    for (let i = 0; i < MAX_REFLECTION_LIGHTS; i++) {
      if (i < lights.length) {
        lightPositions[i].copy(lights[i].position);
        lightColors[i].copy(lights[i].color);
        lightIntensities[i] = lights[i].intensity;
      } else {
        lightIntensities[i] = 0;
      }
    }

    // Gentle wave bobbing and beacon pulse on barges
    for (let i = 0; i < bargeMeshes.length; i++) {
      const mesh = bargeMeshes[i];
      const phase = elapsed * 1.15 + i * 1.3;
      mesh.position.y = WATER_LEVEL + 0.16 + Math.sin(phase) * 0.1;
      mesh.rotation.z = Math.sin(phase * 0.85) * 0.025;
      mesh.rotation.x = Math.cos(phase * 0.72) * 0.02;
      barges[i].position.y = mesh.position.y + 1.15;

      beaconMaterials[i].emissiveIntensity = 1.15 + 0.85 * Math.sin(elapsed * 2.6 + i * 0.9);
    }
  };

  return { group, barges, update };
}
