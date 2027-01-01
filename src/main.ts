import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { SoundEngine } from './audio/soundEngine';
import { ShowChoreographer } from './fireworks/choreography';
import { FireworkManager } from './fireworks/fireworkManager';
import { FirstPersonController } from './player/firstPersonController';
import { NaturalBloomPass } from './post/NaturalBloomPass';
import { createNightSky } from './scene/sky';
import { createTerrain } from './scene/terrain';
import { createWaterAndBarges } from './scene/water';
import './style.css';
import { createHud } from './ui/hud';

function bootstrap(): void {
  const container = document.getElementById('app');
  if (!container) return;

  // 1. Scene & Camera
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#040814');

  const camera = new THREE.PerspectiveCamera(
    64,
    window.innerWidth / window.innerHeight,
    0.2,
    650
  );

  // 2. Renderer with ACES Filmic Tone Mapping for vibrant luminous fireworks
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  const isTouchDevice =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    (window.matchMedia?.('(pointer: coarse)').matches ?? false);
  const maxPixelRatio = isTouchDevice ? 1.5 : 2;

  const pixelRatio = Math.min(window.devicePixelRatio, maxPixelRatio);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);

  // 3. Post-Processing Pipeline: Natural Isotropic Dual-Filter Radial Bloom
  // Replaces separable UnrealBloomPass to eliminate square/boxy halos on bright firework sparks
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new NaturalBloomPass(
    new THREE.Vector2(window.innerWidth * pixelRatio, window.innerHeight * pixelRatio),
    0.72, // natural optical bloom strength
    1.25, // smooth radial tent upsample radius
    0.26 // soft threshold
  );
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  // 4. World Environment: Starry Night Sky, Walkable Alpine Valley, Reflective Lake & 5 Barges
  const sky = createNightSky(scene);
  scene.add(sky.group);

  const terrain = createTerrain(isTouchDevice);
  scene.add(terrain.group);

  const water = createWaterAndBarges();
  scene.add(water.group);

  // 5. First-Person Walk Controller & Spatial 3D Audio
  const player = new FirstPersonController(camera, renderer.domElement);
  const sound = new SoundEngine();

  // Unlock Web Audio cleanly on first user gesture
  const unlockOnce = () => {
    sound.unlock();
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('keydown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  // 6. Fireworks Engine & 4-Act Choreographed Show
  const fireworks = new FireworkManager(scene, water.barges, sound, isTouchDevice);
  const choreographer = new ShowChoreographer(fireworks);

  // 7. Glassmorphic HUD & Controls
  const hud = createHud(choreographer, player, sound, {
    onBloomChange: (strength) => {
      bloomPass.strength = strength;
    },
    onSmokeChange: (intensity) => {
      fireworks.smoke.setIntensity(intensity);
      fireworks.smokeTrails.setIntensity(intensity);
    },
  });

  // 8. Responsive Resize Handling (including mobile orientation & fullscreen transitions)
  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = Math.min(window.devicePixelRatio, maxPixelRatio);

    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(pr);
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w * pr, h * pr);
    fireworks.pool.onResize(h, pr);
    fireworks.smoke.onResize(h, pr);
    sky.onResize(pr);
  };

  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => {
    handleResize();
    window.setTimeout(handleResize, 160);
  });
  document.addEventListener('fullscreenchange', () => {
    handleResize();
    window.setTimeout(handleResize, 120);
  });

  // 9. Animation Loop
  let lastTime = performance.now();
  let elapsed = 0;

  const animate = (now: number) => {
    requestAnimationFrame(animate);

    const dt = Math.min((now - lastTime) * 0.001, 0.1);
    lastTime = now;
    elapsed += dt;

    // Update walkable player controller & 3D spatial audio listener
    const playerState = player.update(dt);
    sound.updateListener(camera);

    // Advance choreographed show & simulate rockets/particles/lights
    choreographer.update(dt);
    const reflectionLights = fireworks.update(dt, elapsed);

    // Update world systems
    sky.update(elapsed, camera.position);
    terrain.update(elapsed);
    water.update(elapsed, camera.position, reflectionLights);

    // Update HUD timeline & elevation readout
    hud.update(playerState);

    composer.render();
  };

  requestAnimationFrame(animate);
}

bootstrap();
