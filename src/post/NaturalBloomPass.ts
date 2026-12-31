import * as THREE from 'three';
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js';

const fullscreenVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// 13-tap Jimenez (Call of Duty / UE5) isotropic downsample with soft-knee threshold & Karis weighting
const prefilterDownsampleFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D tDiffuse;
  uniform vec2 uTexelSize;
  uniform float uThreshold;
  uniform float uKnee;
  uniform int uUseKaris;

  varying vec2 vUv;

  vec3 softThreshold(vec3 col) {
    float br = max(col.r, max(col.g, col.b));
    float soft = br - uThreshold + uKnee;
    soft = clamp(soft, 0.0, 2.0 * uKnee);
    soft = soft * soft / max(4.0 * uKnee, 0.00001);
    float contrib = max(soft, br - uThreshold) / max(br, 0.00001);
    // Soft-compress extreme single-pixel HDR spikes so bloom stays silky and proportional
    vec3 res = col * contrib;
    float peak = max(res.r, max(res.g, res.b));
    if (peak > 2.2) {
      res *= (2.2 + (peak - 2.2) / (1.0 + (peak - 2.2) * 0.65)) / peak;
    }
    return res;
  }

  float karisWeight(vec3 c) {
    float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
    return 1.0 / (1.0 + luma);
  }

  void main() {
    vec2 ts = uTexelSize;

    // 13 symmetric taps forming 5 overlapping 2x2 groups (isotropic, zero axis bias)
    vec3 a = texture2D(tDiffuse, vUv + ts * vec2(-2.0,  2.0)).rgb;
    vec3 b = texture2D(tDiffuse, vUv + ts * vec2( 0.0,  2.0)).rgb;
    vec3 c = texture2D(tDiffuse, vUv + ts * vec2( 2.0,  2.0)).rgb;

    vec3 d = texture2D(tDiffuse, vUv + ts * vec2(-2.0,  0.0)).rgb;
    vec3 e = texture2D(tDiffuse, vUv).rgb;
    vec3 f = texture2D(tDiffuse, vUv + ts * vec2( 2.0,  0.0)).rgb;

    vec3 g = texture2D(tDiffuse, vUv + ts * vec2(-2.0, -2.0)).rgb;
    vec3 h = texture2D(tDiffuse, vUv + ts * vec2( 0.0, -2.0)).rgb;
    vec3 i = texture2D(tDiffuse, vUv + ts * vec2( 2.0, -2.0)).rgb;

    vec3 j = texture2D(tDiffuse, vUv + ts * vec2(-1.0,  1.0)).rgb;
    vec3 k = texture2D(tDiffuse, vUv + ts * vec2( 1.0,  1.0)).rgb;
    vec3 l = texture2D(tDiffuse, vUv + ts * vec2(-1.0, -1.0)).rgb;
    vec3 m = texture2D(tDiffuse, vUv + ts * vec2( 1.0, -1.0)).rgb;

    if (uUseKaris == 1) {
      a = softThreshold(a); b = softThreshold(b); c = softThreshold(c);
      d = softThreshold(d); e = softThreshold(e); f = softThreshold(f);
      g = softThreshold(g); h = softThreshold(h); i = softThreshold(i);
      j = softThreshold(j); k = softThreshold(k); l = softThreshold(l); m = softThreshold(m);

      vec3 g0 = (j + k + l + m) * 0.25;
      vec3 g1 = (a + b + d + e) * 0.25;
      vec3 g2 = (b + c + e + f) * 0.25;
      vec3 g3 = (d + e + g + h) * 0.25;
      vec3 g4 = (e + f + h + i) * 0.25;

      float w0 = karisWeight(g0) * 0.5;
      float w1 = karisWeight(g1) * 0.125;
      float w2 = karisWeight(g2) * 0.125;
      float w3 = karisWeight(g3) * 0.125;
      float w4 = karisWeight(g4) * 0.125;
      float wSum = max(w0 + w1 + w2 + w3 + w4, 0.00001);

      vec3 outCol = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / wSum;
      gl_FragColor = vec4(outCol, 1.0);
    } else {
      vec3 outCol = e * 0.125;
      outCol += (a + c + g + i) * 0.03125;
      outCol += (b + d + f + h) * 0.0625;
      outCol += (j + k + l + m) * 0.125;
      gl_FragColor = vec4(outCol, 1.0);
    }
  }
`;

// 9-tap isotropic radial tent upsample (eliminates separable H/V boxy artifacts completely)
const upsampleTentFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D tDiffuse;
  uniform vec2 uFilterRadius;
  uniform float uWeight;

  varying vec2 vUv;

  void main() {
    float x = uFilterRadius.x;
    float y = uFilterRadius.y;

    vec3 a = texture2D(tDiffuse, vec2(vUv.x - x, vUv.y + y)).rgb;
    vec3 b = texture2D(tDiffuse, vec2(vUv.x,     vUv.y + y)).rgb;
    vec3 c = texture2D(tDiffuse, vec2(vUv.x + x, vUv.y + y)).rgb;

    vec3 d = texture2D(tDiffuse, vec2(vUv.x - x, vUv.y)).rgb;
    vec3 e = texture2D(tDiffuse, vec2(vUv.x,     vUv.y)).rgb;
    vec3 f = texture2D(tDiffuse, vec2(vUv.x + x, vUv.y)).rgb;

    vec3 g = texture2D(tDiffuse, vec2(vUv.x - x, vUv.y - y)).rgb;
    vec3 h = texture2D(tDiffuse, vec2(vUv.x,     vUv.y - y)).rgb;
    vec3 i = texture2D(tDiffuse, vec2(vUv.x + x, vUv.y - y)).rgb;

    vec3 tent = e * 4.0;
    tent += (b + d + f + h) * 2.0;
    tent += (a + c + g + i);
    tent *= (1.0 / 16.0);

    gl_FragColor = vec4(tent * uWeight, 1.0);
  }
`;

const compositeFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform float uStrength;

  varying vec2 vUv;

  void main() {
    vec4 sceneCol = texture2D(tScene, vUv);
    vec3 bloomCol = texture2D(tBloom, vUv).rgb;
    gl_FragColor = vec4(sceneCol.rgb + bloomCol * uStrength, sceneCol.a);
  }
`;

/**
 * Physically natural isotropic radial bloom pass (Jimenez 13-tap Karis downsample +
 * 9-tap radial tent upsample pyramid). Produces silky circular halos around bright
 * pinpoint firework sparks with zero separable H/V boxy artifacts.
 */
export class NaturalBloomPass extends Pass {
  public strength: number;
  public radius: number;
  public threshold: number;
  public knee: number;

  private readonly mipCount = 5;
  private readonly mipTargets: THREE.WebGLRenderTarget[] = [];
  private readonly mipSizes: THREE.Vector2[] = [];

  private readonly downsampleMaterial: THREE.ShaderMaterial;
  private readonly upsampleMaterial: THREE.ShaderMaterial;
  private readonly compositeMaterial: THREE.ShaderMaterial;
  private readonly fsQuad: FullScreenQuad;

  constructor(
    resolution: THREE.Vector2,
    strength = 0.72,
    radius = 1.15,
    threshold = 0.28
  ) {
    super();

    this.strength = strength;
    this.radius = radius;
    this.threshold = threshold;
    this.knee = 0.42;

    this.downsampleMaterial = new THREE.ShaderMaterial({
      vertexShader: fullscreenVertexShader,
      fragmentShader: prefilterDownsampleFragmentShader,
      uniforms: {
        tDiffuse: { value: null },
        uTexelSize: { value: new THREE.Vector2() },
        uThreshold: { value: this.threshold },
        uKnee: { value: this.knee },
        uUseKaris: { value: 1 },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.upsampleMaterial = new THREE.ShaderMaterial({
      vertexShader: fullscreenVertexShader,
      fragmentShader: upsampleTentFragmentShader,
      uniforms: {
        tDiffuse: { value: null },
        uFilterRadius: { value: new THREE.Vector2() },
        uWeight: { value: 0.75 },
      },
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    this.compositeMaterial = new THREE.ShaderMaterial({
      vertexShader: fullscreenVertexShader,
      fragmentShader: compositeFragmentShader,
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uStrength: { value: this.strength },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.fsQuad = new FullScreenQuad(this.downsampleMaterial);

    let w = Math.max(2, Math.floor(resolution.x / 2));
    let h = Math.max(2, Math.floor(resolution.y / 2));
    for (let i = 0; i < this.mipCount; i++) {
      const rt = new THREE.WebGLRenderTarget(w, h, {
        type: THREE.HalfFloatType,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        wrapS: THREE.ClampToEdgeWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
        depthBuffer: false,
        stencilBuffer: false,
      });
      this.mipTargets.push(rt);
      this.mipSizes.push(new THREE.Vector2(w, h));
      w = Math.max(2, Math.floor(w / 2));
      h = Math.max(2, Math.floor(h / 2));
    }
  }

  public setSize(width: number, height: number): void {
    let w = Math.max(2, Math.floor(width / 2));
    let h = Math.max(2, Math.floor(height / 2));
    for (let i = 0; i < this.mipCount; i++) {
      this.mipTargets[i].setSize(w, h);
      this.mipSizes[i].set(w, h);
      w = Math.max(2, Math.floor(w / 2));
      h = Math.max(2, Math.floor(h / 2));
    }
  }

  public render(
    renderer: THREE.WebGLRenderer,
    writeBuffer: THREE.WebGLRenderTarget,
    readBuffer: THREE.WebGLRenderTarget
  ): void {
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = false;

    // 1. Progressive 13-tap isotropic downsample pyramid
    this.fsQuad.material = this.downsampleMaterial;
    this.downsampleMaterial.uniforms.uThreshold.value = this.threshold;
    this.downsampleMaterial.uniforms.uKnee.value = this.knee;

    let srcTex = readBuffer.texture;
    let srcW = readBuffer.width;
    let srcH = readBuffer.height;

    for (let i = 0; i < this.mipCount; i++) {
      const target = this.mipTargets[i];
      this.downsampleMaterial.uniforms.tDiffuse.value = srcTex;
      this.downsampleMaterial.uniforms.uTexelSize.value.set(1 / srcW, 1 / srcH);
      this.downsampleMaterial.uniforms.uUseKaris.value = i === 0 ? 1 : 0;

      renderer.setRenderTarget(target);
      renderer.clear();
      this.fsQuad.render(renderer);

      srcTex = target.texture;
      srcW = this.mipSizes[i].x;
      srcH = this.mipSizes[i].y;
    }

    // 2. Progressive 9-tap radial tent upsample + additive accumulation
    // Gently attenuate the very coarsest mips so halos feel tight and optical rather than foggy
    const levelWeights = [0.85, 0.78, 0.68, 0.56];
    this.fsQuad.material = this.upsampleMaterial;

    for (let i = this.mipCount - 1; i > 0; i--) {
      const src = this.mipTargets[i];
      const dst = this.mipTargets[i - 1];
      const srcSize = this.mipSizes[i];

      this.upsampleMaterial.uniforms.tDiffuse.value = src.texture;
      // Aspect-corrected isotropic radial tent radius
      this.upsampleMaterial.uniforms.uFilterRadius.value.set(
        this.radius / srcSize.x,
        this.radius / srcSize.y
      );
      this.upsampleMaterial.uniforms.uWeight.value = levelWeights[i - 1] ?? 0.65;

      renderer.setRenderTarget(dst);
      this.fsQuad.render(renderer);
    }

    // 3. Composite bloom smoothly onto original scene
    this.fsQuad.material = this.compositeMaterial;
    this.compositeMaterial.uniforms.tScene.value = readBuffer.texture;
    this.compositeMaterial.uniforms.tBloom.value = this.mipTargets[0].texture;
    this.compositeMaterial.uniforms.uStrength.value = this.strength;

    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    renderer.clear();
    this.fsQuad.render(renderer);

    renderer.autoClear = prevAutoClear;
  }

  public dispose(): void {
    for (const rt of this.mipTargets) {
      rt.dispose();
    }
    this.downsampleMaterial.dispose();
    this.upsampleMaterial.dispose();
    this.compositeMaterial.dispose();
    this.fsQuad.dispose();
  }
}
