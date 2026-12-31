import * as THREE from 'three';

/**
 * Procedural 3D Spatialized Web Audio engine for fireworks:
 *  - Syncs AudioListener to player camera position & facing direction
 *  - Adds natural speed-of-sound acoustic delay across the mountain valley
 *  - Synthesizes mortar launch thumps, deep valley-echoing detonation booms, and crackles
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private enabled = true;
  private volume = 0.65;
  private listenerPos = new THREE.Vector3();
  private readonly forwardVec = new THREE.Vector3();
  private readonly upVec = new THREE.Vector3();

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? this.volume : 0;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx, 2.2);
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
    }
  }

  public playLaunch(worldPos: THREE.Vector3, intensity = 1.0): void {
    if (!this.enabled || !this.ctx || !this.masterGain || !this.noiseBuffer) return;
    if (this.ctx.state !== 'running') return;

    const dist = worldPos.distanceTo(this.listenerPos);
    const delay = Math.min(0.45, (dist / 343) * 0.55);
    const t0 = this.ctx.currentTime + delay;

    const panner = this.createPanner(worldPos);
    panner.connect(this.masterGain);

    // Mortar punch
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140 + Math.random() * 25, t0);
    osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.16);

    oscGain.gain.setValueAtTime(0.0001, t0);
    oscGain.gain.linearRampToValueAtTime(0.24 * intensity, t0 + 0.012);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);

    osc.connect(oscGain);
    oscGain.connect(panner);
    osc.start(t0);
    osc.stop(t0 + 0.24);

    // Rising airy hiss
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, t0);
    filter.frequency.exponentialRampToValueAtTime(2400, t0 + 0.45);
    filter.Q.value = 1.4;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, t0);
    nGain.gain.linearRampToValueAtTime(0.09 * intensity, t0 + 0.05);
    nGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(panner);
    noise.start(t0, Math.random() * 0.6, 0.58);
  }

  public playBurst(worldPos: THREE.Vector3, power = 1.0, hasCrackle = false): void {
    if (!this.enabled || !this.ctx || !this.masterGain || !this.noiseBuffer) return;
    if (this.ctx.state !== 'running') return;

    const dist = worldPos.distanceTo(this.listenerPos);
    const delay = Math.min(0.6, (dist / 343) * 0.55);
    const t0 = this.ctx.currentTime + delay;

    const panner = this.createPanner(worldPos);
    panner.connect(this.masterGain);

    // 1. Sub-bass chest thump
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(88 + Math.random() * 20, t0);
    sub.frequency.exponentialRampToValueAtTime(24, t0 + 0.45);

    subGain.gain.setValueAtTime(0.0001, t0);
    subGain.gain.linearRampToValueAtTime(0.42 * power, t0 + 0.015);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.65);

    sub.connect(subGain);
    subGain.connect(panner);
    sub.start(t0);
    sub.stop(t0 + 0.68);

    // 2. Main burst shockwave + mountain valley rumble
    const boom = this.ctx.createBufferSource();
    boom.buffer = this.noiseBuffer;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(980 * (0.85 + power * 0.25), t0);
    lp.frequency.exponentialRampToValueAtTime(110, t0 + 1.15);

    const bGain = this.ctx.createGain();
    bGain.gain.setValueAtTime(0.0001, t0);
    bGain.gain.linearRampToValueAtTime(0.55 * power, t0 + 0.018);
    bGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.35);

    boom.connect(lp);
    lp.connect(bGain);
    bGain.connect(panner);
    boom.start(t0, Math.random() * 0.4, 1.4);

    // 3. Soft valley mountain echo
    const echo = this.ctx.createBufferSource();
    echo.buffer = this.noiseBuffer;
    const echoLp = this.ctx.createBiquadFilter();
    echoLp.type = 'lowpass';
    echoLp.frequency.setValueAtTime(260, t0 + 0.34);
    echoLp.frequency.exponentialRampToValueAtTime(70, t0 + 1.55);

    const eGain = this.ctx.createGain();
    eGain.gain.setValueAtTime(0.0001, t0 + 0.34);
    eGain.gain.linearRampToValueAtTime(0.18 * power, t0 + 0.48);
    eGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.65);

    echo.connect(echoLp);
    echoLp.connect(eGain);
    eGain.connect(panner);
    echo.start(t0 + 0.34, Math.random() * 0.5, 1.35);

    // 4. Optional shimmering crackle / crossette pops
    if (hasCrackle) {
      const popCount = 7 + Math.floor(Math.random() * 6);
      for (let i = 0; i < popCount; i++) {
        const pt = t0 + 0.28 + Math.random() * 0.72;
        const pop = this.ctx.createBufferSource();
        pop.buffer = this.noiseBuffer;

        const hp = this.ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.setValueAtTime(2100 + Math.random() * 2400, pt);
        hp.Q.value = 2.2;

        const pGain = this.ctx.createGain();
        pGain.gain.setValueAtTime(0.0001, pt);
        pGain.gain.linearRampToValueAtTime(0.16 * power, pt + 0.005);
        pGain.gain.exponentialRampToValueAtTime(0.0001, pt + 0.055);

        pop.connect(hp);
        hp.connect(pGain);
        pGain.connect(panner);
        pop.start(pt, Math.random() * 1.4, 0.065);
      }
    }
  }

  private createPanner(pos: THREE.Vector3): PannerNode {
    const panner = this.ctx!.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = 38;
    panner.maxDistance = 380;
    panner.rolloffFactor = 0.8;
    panner.positionX.value = pos.x;
    panner.positionY.value = pos.y;
    panner.positionZ.value = pos.z;
    return panner;
  }

  private createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pinkish-white noise
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.05;
      b1 = 0.985 * b1 + white * 0.1;
      b2 = 0.95 * b2 + white * 0.18;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.35) * 0.65));
    }
    return buffer;
  }
}
