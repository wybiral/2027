import * as THREE from 'three';

export type BurstAcousticStyle = 'heavy' | 'crisp' | 'willow' | 'crackle' | 'finale';

/**
 * Physically inspired procedural 3D Spatialized Web Audio engine for fireworks:
 *  - Stereo Mountain-Valley ConvolverNode reverb (early lake/ridge reflections + rolling dark thunder tail)
 *  - Master DynamicsCompressorNode to keep Grand Finale salvos punchy and clip-free
 *  - Distance-based speed-of-sound delay & atmospheric high-frequency air absorption
 *  - Hollow resonant mortar "thoomp" + papery lift-charge hiss
 *  - Supersonic broadband shockwave crack (soft-clipped transient) + deep brown-noise concussion
 *  - Shell-specific acoustic profiles: dense dragon-egg crackle snaps & drooping golden willow ember sizzle
 *  - Whisper-quiet alpine night air ambience between quiet pauses
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbSend: GainNode | null = null;
  private softClipCurve: Float32Array<ArrayBuffer> | null = null;

  private whiteNoiseBuffer: AudioBuffer | null = null;
  private brownNoiseBuffer: AudioBuffer | null = null;
  private crackleBuffer: AudioBuffer | null = null;
  private ambientStarted = false;

  private enabled = true;
  private volume = 0.65;
  private readonly listenerPos = new THREE.Vector3();
  private readonly forwardVec = new THREE.Vector3();
  private readonly upVec = new THREE.Vector3();

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Master dynamics compressor so layered Finale booms feel massive without digital clipping
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -10;
      compressor.knee.value = 14;
      compressor.ratio.value = 5.5;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.22;

      const masterGain = ctx.createGain();
      masterGain.gain.value = this.enabled ? this.volume : 0;

      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      this.compressor = compressor;
      this.masterGain = masterGain;

      // Stereo Mountain-Valley Reverb Bus (early lake/ridge reflections + rolling canyon thunder)
      const reverbSend = ctx.createGain();
      reverbSend.gain.value = 1.0;

      const convolver = ctx.createConvolver();
      convolver.buffer = this.createMountainValleyIR(ctx, 3.2);

      const reverbReturn = ctx.createGain();
      reverbReturn.gain.value = 0.58;

      reverbSend.connect(convolver);
      convolver.connect(reverbReturn);
      reverbReturn.connect(compressor);

      this.reverbSend = reverbSend;

      // Pre-generate shared noise buffers & soft-clipping waveshaper curve (zero per-burst GC)
      this.whiteNoiseBuffer = this.createWhiteNoiseBuffer(ctx, 2.8);
      this.brownNoiseBuffer = this.createBrownNoiseBuffer(ctx, 3.0);
      this.crackleBuffer = this.createCrackleSnapBuffer(ctx, 0.08);
      this.softClipCurve = this.createSoftClipCurve(512, 2.4);

      this.startNightAmbience(ctx, compressor);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) this.unlock();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(enabled ? this.volume : 0, this.ctx.currentTime, 0.04);
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && this.enabled) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setSuspended(suspended: boolean): void {
    if (!this.ctx) return;
    if (suspended) {
      if (this.ctx.state === 'running') {
        void this.ctx.suspend();
      }
    } else if (this.enabled && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public updateListener(camera: THREE.Camera): void {
    this.listenerPos.copy(camera.position);
    if (!this.ctx || this.ctx.state !== 'running') return;

    const listener = this.ctx.listener;
    camera.getWorldDirection(this.forwardVec);
    this.upVec.set(0, 1, 0).applyQuaternion(camera.quaternion);

    const now = this.ctx.currentTime;
    if (listener.positionX) {
      listener.positionX.setValueAtTime(camera.position.x, now);
      listener.positionY.setValueAtTime(camera.position.y, now);
      listener.positionZ.setValueAtTime(camera.position.z, now);
      listener.forwardX.setValueAtTime(this.forwardVec.x, now);
      listener.forwardY.setValueAtTime(this.forwardVec.y, now);
      listener.forwardZ.setValueAtTime(this.forwardVec.z, now);
      listener.upX.setValueAtTime(this.upVec.x, now);
      listener.upY.setValueAtTime(this.upVec.y, now);
      listener.upZ.setValueAtTime(this.upVec.z, now);
    } else {
      const legacy = listener as AudioListener & {
        setPosition?: (x: number, y: number, z: number) => void;
        setOrientation?: (
          fx: number,
          fy: number,
          fz: number,
          ux: number,
          uy: number,
          uz: number
        ) => void;
      };
      legacy.setPosition?.(camera.position.x, camera.position.y, camera.position.z);
      legacy.setOrientation?.(
        this.forwardVec.x,
        this.forwardVec.y,
        this.forwardVec.z,
        this.upVec.x,
        this.upVec.y,
        this.upVec.z
      );
    }
  }

  /**
   * Realistic hollow mortar tube "THOOMP!" + papery black-powder lift hiss
   */
  public playLaunch(worldPos: THREE.Vector3, intensity = 1.0, isComet = false): void {
    if (
      !this.enabled ||
      !this.ctx ||
      !this.compressor ||
      !this.reverbSend ||
      !this.whiteNoiseBuffer ||
      !this.brownNoiseBuffer
    ) {
      return;
    }
    if (this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const dist = worldPos.distanceTo(this.listenerPos);
    const delay = Math.min(0.55, (dist / 343) * 0.62);
    const t0 = ctx.currentTime + delay;

    const panner = this.createPanner(worldPos);
    const airLp = ctx.createBiquadFilter();
    airLp.type = 'lowpass';
    airLp.frequency.setValueAtTime(this.airCutoffForDistance(dist), t0);

    panner.connect(airLp);
    airLp.connect(this.compressor);

    // Subtle lake/valley bounce on mortar launch
    const launchRevGain = ctx.createGain();
    launchRevGain.gain.value = 0.22;
    airLp.connect(launchRevGain);
    launchRevGain.connect(this.reverbSend);

    // 1. Hollow mortar tube resonance ("THWOMP!")
    const tubeNoise = ctx.createBufferSource();
    tubeNoise.buffer = this.brownNoiseBuffer;

    const tubeBp = ctx.createBiquadFilter();
    tubeBp.type = 'bandpass';
    const baseFreq = isComet ? 215 + Math.random() * 45 : 155 + Math.random() * 38;
    tubeBp.frequency.setValueAtTime(baseFreq, t0);
    tubeBp.frequency.exponentialRampToValueAtTime(baseFreq * 0.62, t0 + 0.14);
    tubeBp.Q.value = 3.8;

    const tubeGain = ctx.createGain();
    tubeGain.gain.setValueAtTime(0.0001, t0);
    tubeGain.gain.linearRampToValueAtTime(0.52 * intensity, t0 + 0.006);
    tubeGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.17);

    tubeNoise.connect(tubeBp);
    tubeBp.connect(tubeGain);
    tubeGain.connect(panner);
    tubeNoise.start(t0, Math.random() * 1.4, 0.2);

    // 2. Short sub-pressure kick of mortar gas ejection (buried, non-musical)
    const thud = ctx.createOscillator();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(isComet ? 115 : 86 + Math.random() * 16, t0);
    thud.frequency.exponentialRampToValueAtTime(36, t0 + 0.09);

    const thudLp = ctx.createBiquadFilter();
    thudLp.type = 'lowpass';
    thudLp.frequency.value = 140;

    const thudGain = ctx.createGain();
    thudGain.gain.setValueAtTime(0.0001, t0);
    thudGain.gain.linearRampToValueAtTime(0.22 * intensity, t0 + 0.005);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);

    thud.connect(thudLp);
    thudLp.connect(thudGain);
    thudGain.connect(panner);
    thud.start(t0);
    thud.stop(t0 + 0.12);

    // 3. Papery lift-charge spark rush ascending into the sky
    const lift = ctx.createBufferSource();
    lift.buffer = this.whiteNoiseBuffer;

    const liftHp = ctx.createBiquadFilter();
    liftHp.type = 'bandpass';
    liftHp.frequency.setValueAtTime(isComet ? 2400 : 1750, t0);
    liftHp.frequency.exponentialRampToValueAtTime(isComet ? 1200 : 950, t0 + (isComet ? 0.85 : 0.65));
    liftHp.Q.value = 0.85;

    const liftGain = ctx.createGain();
    const liftDur = isComet ? 0.92 : 0.68;
    liftGain.gain.setValueAtTime(0.0001, t0);
    liftGain.gain.linearRampToValueAtTime((isComet ? 0.16 : 0.095) * intensity, t0 + 0.025);
    liftGain.gain.exponentialRampToValueAtTime(0.0001, t0 + liftDur);

    lift.connect(liftHp);
    liftHp.connect(liftGain);
    liftGain.connect(panner);
    lift.start(t0, Math.random() * 1.2, liftDur + 0.04);
  }

  /**
   * Iconic Starmine barge eruption: punchy low mortar blast + rushing upward plume roar
   * + sparkling star hiss + optional crackling tips right off the lake surface.
   */
  public playMineEruption(
    worldPos: THREE.Vector3,
    power = 1.0,
    hasCrackle = false
  ): void {
    if (
      !this.enabled ||
      !this.ctx ||
      !this.compressor ||
      !this.reverbSend ||
      !this.whiteNoiseBuffer ||
      !this.brownNoiseBuffer ||
      !this.crackleBuffer ||
      !this.softClipCurve
    ) {
      return;
    }
    if (this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const dist = worldPos.distanceTo(this.listenerPos);
    const delay = Math.min(0.65, (dist / 343) * 0.62);
    const t0 = ctx.currentTime + delay;

    const panner = this.createPanner(worldPos);
    const airLp = ctx.createBiquadFilter();
    airLp.type = 'lowpass';
    airLp.frequency.setValueAtTime(this.airCutoffForDistance(dist), t0);

    panner.connect(airLp);
    airLp.connect(this.compressor);

    const revGain = ctx.createGain();
    revGain.gain.value = 0.56;
    airLp.connect(revGain);
    revGain.connect(this.reverbSend);

    // 1. Punchy low mortar-bed eruption blast
    const blast = ctx.createBufferSource();
    blast.buffer = this.brownNoiseBuffer;

    const blastLp = ctx.createBiquadFilter();
    blastLp.type = 'lowpass';
    blastLp.frequency.setValueAtTime(620 + Math.random() * 140, t0);
    blastLp.frequency.exponentialRampToValueAtTime(95, t0 + 0.42);
    blastLp.Q.value = 1.2;

    const blastShaper = ctx.createWaveShaper();
    blastShaper.curve = this.softClipCurve;

    const blastGain = ctx.createGain();
    blastGain.gain.setValueAtTime(0.0001, t0);
    blastGain.gain.linearRampToValueAtTime(0.72 * power, t0 + 0.005);
    blastGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.48);

    blast.connect(blastLp);
    blastLp.connect(blastShaper);
    blastShaper.connect(blastGain);
    blastGain.connect(panner);
    blast.start(t0, Math.random() * 1.4, 0.52);

    // 2. Towering upward star-plume "WHOOOOSH-SHHHH" rush
    const rush = ctx.createBufferSource();
    rush.buffer = this.whiteNoiseBuffer;

    const rushBp = ctx.createBiquadFilter();
    rushBp.type = 'bandpass';
    rushBp.frequency.setValueAtTime(650, t0);
    rushBp.frequency.exponentialRampToValueAtTime(2600, t0 + 0.14);
    rushBp.frequency.exponentialRampToValueAtTime(1150, t0 + 0.95);
    rushBp.Q.value = 0.72;

    const rushGain = ctx.createGain();
    rushGain.gain.setValueAtTime(0.0001, t0);
    rushGain.gain.linearRampToValueAtTime(0.32 * power, t0 + 0.03);
    rushGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.05);

    rush.connect(rushBp);
    rushBp.connect(rushGain);
    rushGain.connect(panner);
    rush.start(t0, Math.random() * 1.0, 1.1);

    // 3. Optional crisp titanium crackle chorus crowning the starmine plume
    if (hasCrackle) {
      const snaps = 16 + Math.floor(Math.random() * 8);
      for (let i = 0; i < snaps; i++) {
        const pt = t0 + 0.48 + Math.random() * 0.65;
        const snap = ctx.createBufferSource();
        snap.buffer = this.crackleBuffer;
        snap.playbackRate.value = 0.8 + Math.random() * 0.85;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2400 + Math.random() * 3800, pt);
        bp.Q.value = 1.8;

        const sGain = ctx.createGain();
        const dur = 0.015 + Math.random() * 0.025;
        sGain.gain.setValueAtTime(0.0001, pt);
        sGain.gain.linearRampToValueAtTime((0.12 + Math.random() * 0.16) * power, pt + 0.002);
        sGain.gain.exponentialRampToValueAtTime(0.0001, pt + dur);

        snap.connect(bp);
        bp.connect(sGain);
        sGain.connect(panner);
        snap.start(pt, Math.random() * 0.02, dur + 0.01);
      }
    }
  }

  /**
   * Physically modeled aerial shell detonation:
   *  - Supersonic broadband crack transient (soft-clipped)
   *  - Deep filtered brown-noise concussion wave
   *  - Stereo mountain-valley rolling thunder reverb
   *  - Optional dense dragon-egg crackle snaps or golden willow ember sizzle
   */
  public playBurst(
    worldPos: THREE.Vector3,
    power = 1.0,
    style: BurstAcousticStyle = 'heavy'
  ): void {
    if (
      !this.enabled ||
      !this.ctx ||
      !this.compressor ||
      !this.reverbSend ||
      !this.whiteNoiseBuffer ||
      !this.brownNoiseBuffer ||
      !this.crackleBuffer ||
      !this.softClipCurve
    ) {
      return;
    }
    if (this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const dist = worldPos.distanceTo(this.listenerPos);
    // Authentic speed-of-sound delay across the lake & mountain ridges
    const delay = Math.min(0.75, (dist / 343) * 0.62);
    const t0 = ctx.currentTime + delay;

    const panner = this.createPanner(worldPos);

    // Distance-dependent atmospheric air absorption
    const airLp = ctx.createBiquadFilter();
    airLp.type = 'lowpass';
    airLp.frequency.setValueAtTime(this.airCutoffForDistance(dist), t0);

    panner.connect(airLp);
    airLp.connect(this.compressor);

    // Send explosion into the stereo mountain-valley ConvolverNode for realistic rolling thunder
    const wetSendGain = ctx.createGain();
    const reverbAmount =
      style === 'finale' ? 0.92 : style === 'willow' ? 0.85 : style === 'heavy' ? 0.78 : 0.65;
    wetSendGain.gain.value = reverbAmount * Math.min(1.25, 0.75 + dist * 0.003);
    airLp.connect(wetSendGain);
    wetSendGain.connect(this.reverbSend);

    // 1. SUPERSONIC SHOCK CRACK (razor-sharp 1–40ms broadband flash-powder snap)
    const crackSrc = ctx.createBufferSource();
    crackSrc.buffer = this.whiteNoiseBuffer;

    const crackFilter = ctx.createBiquadFilter();
    crackFilter.type = 'bandpass';
    const crackStartHz =
      style === 'crisp' || style === 'crackle'
        ? 1900 + Math.random() * 650
        : 1250 + Math.random() * 450;
    crackFilter.frequency.setValueAtTime(crackStartHz, t0);
    crackFilter.frequency.exponentialRampToValueAtTime(220, t0 + 0.09);
    crackFilter.Q.value = 0.65;

    const crackShaper = ctx.createWaveShaper();
    crackShaper.curve = this.softClipCurve;

    const crackGain = ctx.createGain();
    const crackAmp = (style === 'willow' ? 0.52 : 0.78) * power;
    crackGain.gain.setValueAtTime(0.0001, t0);
    crackGain.gain.linearRampToValueAtTime(crackAmp, t0 + 0.002); // instant shock front
    crackGain.gain.exponentialRampToValueAtTime(crackAmp * 0.24, t0 + 0.024);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);

    crackSrc.connect(crackFilter);
    crackFilter.connect(crackShaper);
    crackShaper.connect(crackGain);
    crackGain.connect(panner);
    crackSrc.start(t0, Math.random() * 1.4, 0.16);

    // 2. DEEP CONCUSSIVE THUNDER BODY (warm brown-noise pressure wave, zero synthetic sine ring)
    const bodySrc = ctx.createBufferSource();
    bodySrc.buffer = this.brownNoiseBuffer;

    const bodyLp = ctx.createBiquadFilter();
    bodyLp.type = 'lowpass';
    bodyLp.frequency.setValueAtTime(style === 'finale' ? 680 : 520 + Math.random() * 160, t0);
    bodyLp.frequency.exponentialRampToValueAtTime(72, t0 + 0.85);
    bodyLp.Q.value = 0.85;

    const bodyGain = ctx.createGain();
    const bodyAmp = (style === 'crisp' ? 0.58 : 0.82) * power;
    bodyGain.gain.setValueAtTime(0.0001, t0);
    bodyGain.gain.linearRampToValueAtTime(bodyAmp, t0 + 0.009);
    bodyGain.gain.exponentialRampToValueAtTime(bodyAmp * 0.35, t0 + 0.18);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.05);

    bodySrc.connect(bodyLp);
    bodyLp.connect(bodyGain);
    bodyGain.connect(panner);
    bodySrc.start(t0, Math.random() * 1.4, 1.1);

    // 3. SUB-BASS CHEST DISPLACEMENT (very dark, damped low-end weight buried under the noise)
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(56 + Math.random() * 14, t0);
    sub.frequency.exponentialRampToValueAtTime(22, t0 + 0.24);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, t0);
    subGain.gain.linearRampToValueAtTime(0.24 * power, t0 + 0.008);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);

    sub.connect(subGain);
    subGain.connect(panner);
    sub.start(t0);
    sub.stop(t0 + 0.32);

    // 4. SHELL-SPECIFIC PYROTECHNIC AFTER-EFFECTS
    if (style === 'crackle' || style === 'finale') {
      // Dense chorus of crisp "dragon egg" chemical snaps
      const snapCount = style === 'finale' ? 28 : 22 + Math.floor(Math.random() * 10);
      for (let i = 0; i < snapCount; i++) {
        // Cluster snaps organically after the burst expands
        const offset = 0.28 + Math.pow(Math.random(), 1.15) * 0.95;
        const pt = t0 + offset;

        const snap = ctx.createBufferSource();
        snap.buffer = this.crackleBuffer;
        snap.playbackRate.value = 0.72 + Math.random() * 0.95;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1900 + Math.random() * 4200, pt);
        bp.Q.value = 1.6 + Math.random() * 1.8;

        const sGain = ctx.createGain();
        const peak = (0.14 + Math.random() * 0.22) * power;
        const dur = 0.014 + Math.random() * 0.032;
        sGain.gain.setValueAtTime(0.0001, pt);
        sGain.gain.linearRampToValueAtTime(peak, pt + 0.0018);
        sGain.gain.exponentialRampToValueAtTime(0.0001, pt + dur);

        snap.connect(bp);
        bp.connect(sGain);
        sGain.connect(panner);
        snap.start(pt, Math.random() * 0.02, dur + 0.01);
      }
    }

    if (style === 'willow' || style === 'finale') {
      // Delicate shimmering hiss of hundreds of drooping golden kamuro embers
      const sizzle = ctx.createBufferSource();
      sizzle.buffer = this.whiteNoiseBuffer;

      const sizzleBp = ctx.createBiquadFilter();
      sizzleBp.type = 'bandpass';
      sizzleBp.frequency.setValueAtTime(4200, t0 + 0.22);
      sizzleBp.frequency.exponentialRampToValueAtTime(2400, t0 + 2.2);
      sizzleBp.Q.value = 1.1;

      const sizzleGain = ctx.createGain();
      sizzleGain.gain.setValueAtTime(0.0001, t0 + 0.18);
      sizzleGain.gain.linearRampToValueAtTime(0.075 * power, t0 + 0.45);
      sizzleGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.35);

      sizzle.connect(sizzleBp);
      sizzleBp.connect(sizzleGain);
      sizzleGain.connect(panner);
      sizzle.start(t0 + 0.18, Math.random() * 0.5, 2.25);
    }
  }

  private airCutoffForDistance(dist: number): number {
    // High frequencies attenuate naturally with distance across the alpine valley
    return Math.max(950, Math.min(9200, 9200 * Math.exp(-dist / 165)));
  }

  private createPanner(pos: THREE.Vector3): PannerNode {
    const panner = this.ctx!.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = 42;
    panner.maxDistance = 420;
    panner.rolloffFactor = 0.72;
    if (panner.positionX) {
      panner.positionX.value = pos.x;
      panner.positionY.value = pos.y;
      panner.positionZ.value = pos.z;
    } else {
      const legacy = panner as PannerNode & { setPosition?: (x: number, y: number, z: number) => void };
      legacy.setPosition?.(pos.x, pos.y, pos.z);
    }
    return panner;
  }

  /**
   * Whisper-quiet alpine night air bed so quiet moments feel outdoors and alive
   */
  private startNightAmbience(ctx: AudioContext, destination: AudioNode): void {
    if (this.ambientStarted || !this.brownNoiseBuffer) return;
    this.ambientStarted = true;

    const src = ctx.createBufferSource();
    src.buffer = this.brownNoiseBuffer;
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 320;

    const gain = ctx.createGain();
    gain.gain.value = 0.022;

    // Gentle 11-second mountain breeze swell
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.01;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    src.connect(lp);
    lp.connect(gain);
    gain.connect(destination);

    src.start();
    lfo.start();
  }

  /**
   * Synthesizes a 3.2s stereo Mountain-Valley Impulse Response:
   *  - Asymmetric early reflections from the lake surface & surrounding mountain walls
   *  - Progressively low-pass-filtered rolling canyon thunder decay
   */
  private createMountainValleyIR(ctx: AudioContext, durationSec: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * durationSec);
    const buffer = ctx.createBuffer(2, length, rate);

    // Discrete early mountain ridge & lake bounce reflections (timeSec, gainL, gainR)
    const reflections: Array<[number, number, number]> = [
      [0.055, 0.34, 0.28],
      [0.098, 0.24, 0.32],
      [0.148, 0.28, 0.22],
      [0.215, 0.22, 0.26],
      [0.295, 0.19, 0.17],
      [0.39, 0.14, 0.18],
    ];

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lpState = 0;

      for (let i = 0; i < length; i++) {
        const t = i / rate;
        const progress = t / durationSec;

        // Smooth late-blooming valley thunder envelope
        const attack = Math.min(1, t / 0.11);
        const decay = Math.pow(1 - progress, 2.35) * Math.exp(-t * 0.95);

        // Progressive air absorption: higher frequencies die off faster over the 3-second echo
        const alpha = 0.012 + 0.18 * Math.pow(1 - progress, 2.6);
        const white = Math.random() * 2 - 1;
        lpState += alpha * (white - lpState);

        data[i] = lpState * attack * decay * 0.85;
      }

      // Stamp softened early ridge reflections into the impulse
      for (const [rt, gl, gr] of reflections) {
        const baseIdx = Math.floor(rt * rate);
        const g = ch === 0 ? gl : gr;
        const spreadSamples = Math.floor(0.018 * rate);
        for (let k = 0; k < spreadSamples; k++) {
          const idx = baseIdx + k;
          if (idx >= length) break;
          const env = Math.sin((k / spreadSamples) * Math.PI);
          data[idx] += (Math.random() * 2 - 1) * g * env * 0.35;
        }
      }
    }

    return buffer;
  }

  private createWhiteNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private createBrownNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pink/brown hybrid with deep sub energy and natural punch
    let last = 0;
    let b0 = 0;
    let b1 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.045 * white) / 1.045;
      b0 = 0.992 * b0 + white * 0.08;
      b1 = 0.96 * b1 + white * 0.14;
      data[i] = Math.max(-1, Math.min(1, last * 2.6 + (b0 + b1) * 0.55 + white * 0.09));
    }
    return buffer;
  }

  private createCrackleSnapBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Sharp asymmetric impulsive snap transient for authentic dragon-egg crackle
      const env = Math.pow(1 - t, 3.2);
      const impulse = i < 12 ? (Math.random() > 0.35 ? 1 : -1) : Math.random() * 2 - 1;
      data[i] = impulse * env;
    }
    return buffer;
  }

  private createSoftClipCurve(samples: number, drive: number): Float32Array<ArrayBuffer> {
    const curve = new Float32Array(new ArrayBuffer(samples * 4));
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / (samples - 1) - 1;
      curve[i] = Math.tanh(x * drive);
    }
    return curve;
  }
}
