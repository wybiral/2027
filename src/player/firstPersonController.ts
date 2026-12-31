import * as THREE from 'three';
import {
  clampPitch,
  clampToValley,
  getWalkableSurface,
  VantagePoint,
  VANTAGE_POINTS,
} from '../scene/terrain';

export interface PlayerStateSnapshot {
  x: number;
  y: number;
  z: number;
  onPier: boolean;
  isPointerLocked: boolean;
  isMoving: boolean;
  nearestVantageId: string | null;
}

export class FirstPersonController {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly domElement: HTMLElement;

  public readonly position = new THREE.Vector3();
  private readonly velocity = new THREE.Vector3();
  private readonly forward = new THREE.Vector3();
  private readonly right = new THREE.Vector3();
  private readonly moveDir = new THREE.Vector3();

  private yaw = 0;
  private pitch = 0.28;
  private eyeHeight = 2.15;
  private currentGroundY = 1.75;
  private bobPhase = 0;
  private onPier = true;

  private readonly keys = new Set<string>();
  private touchStrafe = 0;
  private touchForward = 0;
  private activeLookPointerId: number | null = null;
  private isDragging = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private pointerLocked = false;
  private onLockChangeCallback?: (locked: boolean) => void;

  private readonly walkSpeed = 10.0;
  private readonly sprintSpeed = 20.5;

  constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement) {
    this.camera = camera;
    this.domElement = domElement;
    this.camera.rotation.order = 'YXZ';

    // Start on the Lakeside Pier looking out toward the 5 launch barges
    this.teleportToVantage(VANTAGE_POINTS[0]);
    this.bindEvents();
  }

  public setOnPointerLockChange(cb: (locked: boolean) => void): void {
    this.onLockChangeCallback = cb;
  }

  /**
   * Analog virtual joystick input for mobile touch walking (each axis in [-1, 1]).
   */
  public setTouchMoveInput(strafe: number, forward: number): void {
    this.touchStrafe = Math.max(-1, Math.min(1, strafe));
    this.touchForward = Math.max(-1, Math.min(1, forward));
  }

  public isPointerLocked(): boolean {
    return this.pointerLocked;
  }

  public togglePointerLock(): void {
    if (this.pointerLocked) {
      document.exitPointerLock();
    } else {
      this.domElement.requestPointerLock?.();
    }
  }

  public teleportToVantage(vantage: VantagePoint): void {
    const sample = getWalkableSurface(vantage.x, vantage.z);
    this.position.set(vantage.x, sample.height + this.eyeHeight, vantage.z);
    this.currentGroundY = sample.height;
    this.onPier = sample.onPier;
    this.velocity.set(0, 0, 0);

    // Orient camera toward the vantage's scenic lookTarget
    const dx = vantage.lookTarget[0] - this.position.x;
    const dy = vantage.lookTarget[1] - this.position.y;
    const dz = vantage.lookTarget[2] - this.position.z;
    const horiz = Math.hypot(dx, dz);

    this.yaw = Math.atan2(-dx, -dz);
    this.pitch = clampPitch(Math.atan2(dy, Math.max(horiz, 0.001)));
    this.applyCameraTransform(0);
  }

  public update(dt: number): PlayerStateSnapshot {
    const safeDt = Math.min(dt, 0.08);

    // Compute horizontal movement vector from WASD / Arrows + mobile virtual joystick
    this.moveDir.set(0, 0, 0);
    const keyForward =
      (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
      (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const keyStrafe =
      (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
      (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);

    const forwardInput = keyForward !== 0 ? keyForward : this.touchForward;
    const strafeInput = keyStrafe !== 0 ? keyStrafe : this.touchStrafe;
    const analogMag = Math.min(1, Math.hypot(forwardInput, strafeInput));

    this.forward.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    this.right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    if (analogMag > 0.04) {
      this.moveDir
        .addScaledVector(this.forward, forwardInput)
        .addScaledVector(this.right, strafeInput)
        .normalize();
    }

    const keySprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    // Pushing the mobile joystick to the outer rim smoothly boosts into a brisk jog/sprint
    const joystickSprint = keyForward === 0 && keyStrafe === 0 && analogMag > 0.88;
    const sprinting = keySprinting || joystickSprint;
    const baseSpeed = sprinting ? this.sprintSpeed : this.walkSpeed;
    const targetSpeed = analogMag > 0.04 ? baseSpeed * (keyForward !== 0 || keyStrafe !== 0 ? 1 : analogMag) : 0;

    // Smooth acceleration & friction
    const damping = 1 - Math.exp(-11.0 * safeDt);
    this.velocity.x += (this.moveDir.x * targetSpeed - this.velocity.x) * damping;
    this.velocity.z += (this.moveDir.z * targetSpeed - this.velocity.z) * damping;

    const stepX = this.velocity.x * safeDt;
    const stepZ = this.velocity.z * safeDt;

    if (Math.abs(stepX) > 1e-5 || Math.abs(stepZ) > 1e-5) {
      const nextX = this.position.x + stepX;
      const nextZ = this.position.z + stepZ;

      // Test full move first, then slide along X or Z if hitting shoreline/pier edge
      const fullSample = getWalkableSurface(nextX, nextZ);
      if (!fullSample.inWater && !fullSample.outOfBounds) {
        const [cx, cz] = clampToValley(nextX, nextZ);
        this.position.x = cx;
        this.position.z = cz;
        this.onPier = fullSample.onPier;
      } else {
        const tryX = getWalkableSurface(nextX, this.position.z);
        if (!tryX.inWater && !tryX.outOfBounds) {
          this.position.x = nextX;
          this.onPier = tryX.onPier;
        } else {
          this.velocity.x = 0;
        }
        const tryZ = getWalkableSurface(this.position.x, nextZ);
        if (!tryZ.inWater && !tryZ.outOfBounds) {
          this.position.z = nextZ;
          this.onPier = tryZ.onPier;
        } else {
          this.velocity.z = 0;
        }
      }
    }

    // Smoothly track ground / pier height under the player
    const groundSample = getWalkableSurface(this.position.x, this.position.z);
    this.onPier = groundSample.onPier;
    const groundSmoothing = 1 - Math.exp(-14.0 * safeDt);
    this.currentGroundY += (groundSample.height - this.currentGroundY) * groundSmoothing;

    const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    const isMoving = horizSpeed > 0.35;
    let bobOffset = 0;
    if (isMoving) {
      this.bobPhase += safeDt * (sprinting ? 11.5 : 7.8);
      bobOffset = Math.sin(this.bobPhase) * (sprinting ? 0.12 : 0.075);
    } else {
      this.bobPhase = 0;
    }

    this.position.y = this.currentGroundY + this.eyeHeight;
    this.applyCameraTransform(bobOffset);

    // Determine nearest named vantage point (within 18 units)
    let nearestVantageId: string | null = null;
    let bestDist = 18;
    for (const v of VANTAGE_POINTS) {
      const d = Math.hypot(this.position.x - v.x, this.position.z - v.z);
      if (d < bestDist) {
        bestDist = d;
        nearestVantageId = v.id;
      }
    }

    return {
      x: this.position.x,
      y: this.position.y,
      z: this.position.z,
      onPier: this.onPier,
      isPointerLocked: this.pointerLocked,
      isMoving,
      nearestVantageId,
    };
  }

  private applyCameraTransform(bobOffset: number): void {
    this.camera.position.set(this.position.x, this.position.y + bobOffset, this.position.z);
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
    this.camera.rotation.z = 0;
  }

  private bindEvents(): void {
    window.addEventListener('keydown', (e) => {
      // Ignore keyboard movement while focused in an input
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.touchStrafe = 0;
      this.touchForward = 0;
      this.activeLookPointerId = null;
      this.isDragging = false;
      this.domElement.classList.remove('dragging');
    });

    // Multi-touch safe drag-to-look (tracks pointerId so left-thumb joystick + right-thumb look work simultaneously)
    this.domElement.addEventListener('pointerdown', (e) => {
      if (this.pointerLocked) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (this.activeLookPointerId !== null) return;
      this.activeLookPointerId = e.pointerId;
      this.isDragging = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.domElement.classList.add('dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (this.pointerLocked) {
        const sensitivity = 0.0022;
        this.yaw -= e.movementX * sensitivity;
        this.pitch = clampPitch(this.pitch - e.movementY * sensitivity);
        return;
      }
      if (!this.isDragging || e.pointerId !== this.activeLookPointerId) return;
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;

      const dragSensitivity = e.pointerType === 'touch' ? 0.0046 : 0.0034;
      this.yaw -= dx * dragSensitivity;
      this.pitch = clampPitch(this.pitch - dy * dragSensitivity);
    });

    const endLookDrag = (e: PointerEvent) => {
      if (e.pointerId !== this.activeLookPointerId) return;
      this.activeLookPointerId = null;
      this.isDragging = false;
      this.domElement.classList.remove('dragging');
    };

    window.addEventListener('pointerup', endLookDrag);
    window.addEventListener('pointercancel', endLookDrag);

    // Double-click canvas to toggle pointer lock for immersive FPS strolling
    this.domElement.addEventListener('dblclick', () => {
      this.togglePointerLock();
    });

    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.domElement;
      if (this.pointerLocked) {
        this.isDragging = false;
        this.domElement.classList.remove('dragging');
      }
      this.onLockChangeCallback?.(this.pointerLocked);
    });
  }
}
