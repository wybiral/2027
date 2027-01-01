import { SoundEngine } from '../audio/soundEngine';
import { SHOW_ACTS, SHOW_DURATION, ShowChoreographer } from '../fireworks/choreography';
import { FirstPersonController, PlayerStateSnapshot } from '../player/firstPersonController';
import { VANTAGE_POINTS } from '../scene/terrain';

export interface HudCallbacks {
  onBloomChange: (strength: number) => void;
  onSmokeChange: (intensity: number) => void;
}

export interface HudController {
  update: (playerState: PlayerStateSnapshot) => void;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

function detectMobileDevice(): boolean {
  const coarsePointer =
    (window.matchMedia?.('(pointer: coarse)').matches ?? false) ||
    (window.matchMedia?.('(any-pointer: coarse)').matches ?? false);
  const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const mobileUA = /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent);
  const narrowTouch = hasTouch && Math.min(window.innerWidth, window.innerHeight) <= 1024;
  return mobileUA || (coarsePointer && hasTouch) || narrowTouch;
}

async function enterFullscreenLandscape(): Promise<void> {
  const docEl = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void> | void;
  };
  try {
    if (!document.fullscreenElement) {
      if (docEl.requestFullscreen) {
        await docEl.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions);
      } else if (docEl.webkitRequestFullscreen) {
        await docEl.webkitRequestFullscreen();
      }
    }
  } catch {
    // Some mobile browsers (e.g. iOS Safari) restrict requestFullscreen; continue gracefully
  }

  try {
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (orientation: string) => Promise<void>;
    };
    if (orientation?.lock) {
      await orientation.lock('landscape');
    }
  } catch {
    // Orientation lock is unsupported or rejected (handled by rotate prompt fallback)
  }
}

async function toggleFullscreenMode(): Promise<void> {
  if (document.fullscreenElement) {
    try {
      await document.exitFullscreen();
    } catch {
      // ignore
    }
  } else {
    await enterFullscreenLandscape();
  }
}

export function createHud(
  choreographer: ShowChoreographer,
  player: FirstPersonController,
  sound: SoundEngine,
  callbacks: HudCallbacks
): HudController {
  const isMobile = detectMobileDevice();
  if (isMobile) {
    document.body.classList.add('is-mobile');
  }

  const hudRoot = document.createElement('div');
  hudRoot.className = 'hud-root';

  const reticle = document.createElement('div');
  reticle.className = 'pointer-reticle';

  const restoreHint = document.createElement('button');
  restoreHint.className = 'hud-restore-hint';
  restoreHint.type = 'button';
  restoreHint.textContent = isMobile ? 'Show Controls' : 'Press H to show controls';

  // Build Vantage Point buttons
  const vantageButtonsHtml = VANTAGE_POINTS.map(
    (v, idx) =>
      `<button class="vantage-btn" data-vantage-id="${v.id}" title="Press ${idx + 1}">${idx + 1}. ${v.name}</button>`
  ).join('');

  // Build Act jump pills
  const actLabels = ['Act I', 'Act II', 'Act III', 'Finale'];
  const actPillsHtml = SHOW_ACTS.map(
    (act, idx) => `<button class="act-pill" data-act-id="${act.id}">${actLabels[idx]}</button>`
  ).join('');

  // Build Act markers along the timeline scrubber
  const actMarkersHtml = SHOW_ACTS.slice(1)
    .map((act) => {
      const pct = (act.startTime / SHOW_DURATION) * 100;
      return `<div class="scrubber-marker" style="left: ${pct.toFixed(2)}%" title="${act.title}"></div>`;
    })
    .join('');

  const legendHtml = isMobile
    ? `Left Thumb: Walk &amp; Jog<br />Right Thumb: Drag to Look Skyward<br />Tap Vantage Points to Fast-Travel`
    : `<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Walk &nbsp;•&nbsp; <kbd>Shift</kbd> Sprint<br />
       <kbd>Drag</kbd> or <kbd>Dbl-Click</kbd> Look Skyward<br />
       <kbd>1</kbd>–<kbd>6</kbd> Vantage &nbsp;•&nbsp; <kbd>Space</kbd> Pause &nbsp;•&nbsp; <kbd>F</kbd> Finale &nbsp;•&nbsp; <kbd>H</kbd> Hide UI`;

  hudRoot.innerHTML = `
    <div class="hud-header hud-glass">
      <div class="hud-eyebrow">Happy New Year 2027</div>
      <div class="hud-act-title" id="hud-act-title">${SHOW_ACTS[0].title}</div>
      <div class="hud-act-subtitle" id="hud-act-subtitle">${SHOW_ACTS[0].subtitle}</div>
      <div class="hud-position-badge" id="hud-position-badge">Lakeside Pier • Elev 1.8m</div>
    </div>

    <div class="welcome-toast hud-glass" id="welcome-toast">
      <strong>Happy New Year 2027!</strong> &nbsp;Walk with WASD • Drag or Double-Click to Look • Shift to Sprint
    </div>

    <div class="hud-controls-wrap">
      <div class="hud-top-actions">
        <button class="pill-btn hud-glass active" id="btn-sound" title="Toggle 3D Spatial Audio">🔊 Sound On</button>
        ${
          isMobile
            ? `<button class="pill-btn hud-glass" id="btn-fullscreen" title="Fullscreen Landscape">⛶ Fullscreen</button>`
            : `<button class="pill-btn hud-glass" id="btn-lock" title="Lock mouse for FPS sky-look (Esc to release)">🎯 Lock Mouse</button>`
        }
        <button class="pill-btn hud-glass" id="btn-panel-toggle" title="Toggle Vantage & Settings Panel">${
          isMobile ? '☰ Controls' : '✕ Controls'
        }</button>
      </div>

      <div class="hud-panel hud-glass ${isMobile ? 'collapsed' : ''}" id="hud-panel">
        <div>
          <div class="panel-section-title">Walkable Vantage Points</div>
          <div class="vantage-grid">${vantageButtonsHtml}</div>
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <span>Spatial Audio Volume</span>
            <span id="val-volume">65%</span>
          </div>
          <input type="range" id="slider-volume" min="0" max="100" value="65" />
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <span>Firework Bloom</span>
            <span id="val-bloom">0.72</span>
          </div>
          <input type="range" id="slider-bloom" min="0.0" max="1.6" step="0.04" value="0.72" />
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <span>Smoke Haze</span>
            <span id="val-smoke">55%</span>
          </div>
          <input type="range" id="slider-smoke" min="0" max="100" value="55" />
        </div>

        ${
          isMobile
            ? `<button class="vantage-btn hide-ui-mobile-btn" id="btn-hide-ui">👁 Hide Controls for Pure View</button>`
            : ''
        }

        <div class="controls-legend">${legendHtml}</div>
      </div>
    </div>

    ${
      isMobile
        ? `
      <div class="touch-joystick" id="touch-joystick" aria-label="Walk joystick">
        <div class="joystick-ring">
          <div class="joystick-knob" id="joystick-knob"></div>
        </div>
        <div class="joystick-label">WALK</div>
      </div>
      `
        : ''
    }

    <div class="hud-timeline hud-glass">
      <div class="timeline-top">
        <div class="transport-group">
          <button class="icon-btn" id="btn-play">⏸ Pause</button>
          <button class="icon-btn" id="btn-restart" title="Restart Choreographed Show">↺ Restart</button>
          <button class="icon-btn finale-btn" id="btn-finale" title="Jump to Act IV Grand Finale (F)">✨ 2027 Finale</button>
        </div>

        <div class="act-pills">${actPillsHtml}</div>

        <div class="time-readout" id="time-readout">0:00 / ${formatTime(SHOW_DURATION)}</div>
      </div>

      <div class="scrubber-wrap">
        <div class="scrubber-track" id="scrubber-track">
          <div class="scrubber-fill" id="scrubber-fill"></div>
          ${actMarkersHtml}
          <div class="scrubber-thumb" id="scrubber-thumb"></div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(hudRoot);
  document.body.appendChild(reticle);
  document.body.appendChild(restoreHint);

  // Mobile Start Fullscreen Landscape Overlay & Portrait Rotate Prompt
  let mobileStarted = !isMobile;
  let dismissedPortraitOverlay = false;
  let startOverlay: HTMLElement | null = null;
  let rotateOverlay: HTMLElement | null = null;
  let overlayPausedShow = false;
  let wasPlayingBeforePause = true;

  const btnPlay = hudRoot.querySelector('#btn-play') as HTMLButtonElement;
  const syncPlayButton = () => {
    btnPlay.textContent = choreographer.isPlaying() ? '⏸ Pause' : '▶ Play';
  };

  const setSystemPause = (shouldPause: boolean) => {
    if (shouldPause) {
      if (!overlayPausedShow) {
        wasPlayingBeforePause = choreographer.isPlaying();
        overlayPausedShow = true;
      }
      choreographer.setPlaying(false);
      sound.setSuspended(true);
      player.setTouchMoveInput(0, 0);
      syncPlayButton();
    } else if (overlayPausedShow) {
      overlayPausedShow = false;
      if (wasPlayingBeforePause) {
        choreographer.setPlaying(true);
      }
      sound.setSuspended(false);
      syncPlayButton();
    }
  };

  if (isMobile) {
    // Hold show at 0:00 until user taps Start on mobile
    choreographer.setPlaying(false);
    syncPlayButton();

    startOverlay = document.createElement('div');
    startOverlay.className = 'mobile-overlay mobile-start-overlay';
    startOverlay.innerHTML = `
      <div class="mobile-card hud-glass">
        <div class="mobile-card-eyebrow">Happy New Year 2027</div>
        <h1 class="mobile-card-title">3D Alpine Fireworks Show</h1>
        <p class="mobile-card-desc">
          Walk around the moonlit lake &amp; mountains while watching a 4-act choreographed show with 3D spatial sound.
        </p>
        <button class="mobile-start-btn" id="btn-mobile-start">✨ Tap to Start Fullscreen</button>
        <div class="mobile-card-note">Enters fullscreen landscape mode • Left thumb walks • Drag to look</div>
      </div>
    `;
    document.body.appendChild(startOverlay);

    rotateOverlay = document.createElement('div');
    rotateOverlay.className = 'mobile-overlay mobile-rotate-overlay hidden';
    rotateOverlay.innerHTML = `
      <div class="mobile-card hud-glass">
        <div class="rotate-icon">📱</div>
        <h2 class="mobile-card-title">Rotate to Landscape</h2>
        <p class="mobile-card-desc">
          Show paused — turn your phone sideways to continue in full panoramic view.
        </p>
        <div class="mobile-rotate-actions">
          <button class="mobile-start-btn" id="btn-rotate-fullscreen">⛶ Try Fullscreen Landscape</button>
          <button class="mobile-ghost-btn" id="btn-continue-portrait">Continue in portrait</button>
        </div>
      </div>
    `;
    document.body.appendChild(rotateOverlay);

    const updateOrientationPrompt = () => {
      if (!rotateOverlay || !mobileStarted) return;
      const isPortrait = window.innerHeight > window.innerWidth * 1.05;
      // Once the user rotates cleanly into landscape, re-arm the portrait prompt for later
      if (!isPortrait) {
        dismissedPortraitOverlay = false;
      }
      const showRotateOverlay = isPortrait && !dismissedPortraitOverlay;
      rotateOverlay.classList.toggle('hidden', !showRotateOverlay);
      setSystemPause(showRotateOverlay || document.hidden);
    };

    const btnMobileStart = startOverlay.querySelector('#btn-mobile-start') as HTMLButtonElement;
    btnMobileStart.addEventListener('click', async () => {
      sound.unlock();
      await enterFullscreenLandscape();
      mobileStarted = true;
      wasPlayingBeforePause = true;
      overlayPausedShow = false;
      choreographer.restart();
      syncPlayButton();
      startOverlay?.classList.add('fade-out');
      window.setTimeout(() => startOverlay?.remove(), 420);
      updateOrientationPrompt();
    });

    const btnRotateFs = rotateOverlay.querySelector('#btn-rotate-fullscreen') as HTMLButtonElement;
    btnRotateFs.addEventListener('click', async () => {
      sound.unlock();
      await enterFullscreenLandscape();
      updateOrientationPrompt();
    });

    const btnContinuePortrait = rotateOverlay.querySelector('#btn-continue-portrait') as HTMLButtonElement;
    btnContinuePortrait.addEventListener('click', () => {
      sound.unlock();
      dismissedPortraitOverlay = true;
      rotateOverlay?.classList.add('hidden');
      setSystemPause(document.hidden);
    });

    window.addEventListener('resize', updateOrientationPrompt);
    window.addEventListener('orientationchange', () => {
      updateOrientationPrompt();
      window.setTimeout(updateOrientationPrompt, 160);
    });
    document.addEventListener('fullscreenchange', () => {
      updateOrientationPrompt();
      window.setTimeout(updateOrientationPrompt, 140);
    });
  }

  // Also auto-pause when the browser tab is hidden or phone screen locks
  document.addEventListener('visibilitychange', () => {
    if (!mobileStarted) return;
    if (document.hidden) {
      setSystemPause(true);
    } else {
      const rotateVisible = rotateOverlay !== null && !rotateOverlay.classList.contains('hidden');
      if (!rotateVisible) {
        setSystemPause(false);
      }
    }
  });

  // Element lookups
  const actTitleEl = hudRoot.querySelector('#hud-act-title') as HTMLElement;
  const actSubtitleEl = hudRoot.querySelector('#hud-act-subtitle') as HTMLElement;
  const posBadgeEl = hudRoot.querySelector('#hud-position-badge') as HTMLElement;
  const welcomeToast = hudRoot.querySelector('#welcome-toast') as HTMLElement;

  const btnSound = hudRoot.querySelector('#btn-sound') as HTMLButtonElement;
  const btnLock = hudRoot.querySelector('#btn-lock') as HTMLButtonElement | null;
  const btnFullscreen = hudRoot.querySelector('#btn-fullscreen') as HTMLButtonElement | null;
  const btnHideUiMobile = hudRoot.querySelector('#btn-hide-ui') as HTMLButtonElement | null;
  const btnPanelToggle = hudRoot.querySelector('#btn-panel-toggle') as HTMLButtonElement;
  const panelEl = hudRoot.querySelector('#hud-panel') as HTMLElement;

  const sliderVolume = hudRoot.querySelector('#slider-volume') as HTMLInputElement;
  const valVolume = hudRoot.querySelector('#val-volume') as HTMLElement;
  const sliderBloom = hudRoot.querySelector('#slider-bloom') as HTMLInputElement;
  const valBloom = hudRoot.querySelector('#val-bloom') as HTMLElement;
  const sliderSmoke = hudRoot.querySelector('#slider-smoke') as HTMLInputElement;
  const valSmoke = hudRoot.querySelector('#val-smoke') as HTMLElement;

  const btnRestart = hudRoot.querySelector('#btn-restart') as HTMLButtonElement;
  const btnFinale = hudRoot.querySelector('#btn-finale') as HTMLButtonElement;
  const timeReadout = hudRoot.querySelector('#time-readout') as HTMLElement;

  const scrubberTrack = hudRoot.querySelector('#scrubber-track') as HTMLElement;
  const scrubberFill = hudRoot.querySelector('#scrubber-fill') as HTMLElement;
  const scrubberThumb = hudRoot.querySelector('#scrubber-thumb') as HTMLElement;

  const vantageButtons = Array.from(hudRoot.querySelectorAll<HTMLButtonElement>('.vantage-btn[data-vantage-id]'));
  const actPills = Array.from(hudRoot.querySelectorAll<HTMLButtonElement>('.act-pill'));

  // Fade out desktop welcome toast after 8 seconds
  window.setTimeout(() => {
    welcomeToast.classList.add('fade-out');
  }, 8000);

  let hudHidden = false;
  const setHudHidden = (hidden: boolean) => {
    hudHidden = hidden;
    hudRoot.classList.toggle('hud-hidden', hidden);
    restoreHint.classList.toggle('visible', hidden);
  };

  restoreHint.addEventListener('click', () => {
    if (hudHidden) setHudHidden(false);
  });

  // Pointer lock state UI sync (desktop)
  if (btnLock) {
    player.setOnPointerLockChange((locked) => {
      reticle.classList.toggle('visible', locked);
      btnLock.classList.toggle('active', locked);
      btnLock.textContent = locked ? '🔓 Mouse Locked (Esc)' : '🎯 Lock Mouse';
    });

    btnLock.addEventListener('click', () => {
      sound.unlock();
      player.togglePointerLock();
    });
  }

  // Mobile fullscreen button sync
  if (btnFullscreen) {
    const syncFsBtn = () => {
      const inFs = Boolean(document.fullscreenElement);
      btnFullscreen.classList.toggle('active', inFs);
      btnFullscreen.textContent = inFs ? '⛶ Exit FS' : '⛶ Fullscreen';
    };
    document.addEventListener('fullscreenchange', syncFsBtn);
    btnFullscreen.addEventListener('click', () => {
      sound.unlock();
      void toggleFullscreenMode();
    });
  }

  if (btnHideUiMobile) {
    btnHideUiMobile.addEventListener('click', () => {
      setHudHidden(true);
    });
  }

  // Virtual touch joystick for mobile walking
  const joystickEl = hudRoot.querySelector('#touch-joystick') as HTMLElement | null;
  const joystickKnob = hudRoot.querySelector('#joystick-knob') as HTMLElement | null;
  if (joystickEl && joystickKnob) {
    let joyPointerId: number | null = null;
    const maxRadius = 38;

    const updateStick = (clientX: number, clientY: number) => {
      const rect = joystickEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      joystickKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      // Screen up (dy < 0) is forward (+1)
      player.setTouchMoveInput(dx / maxRadius, -dy / maxRadius);
    };

    const resetStick = () => {
      joyPointerId = null;
      joystickEl.classList.remove('active');
      joystickKnob.style.transform = 'translate(0px, 0px)';
      player.setTouchMoveInput(0, 0);
    };

    joystickEl.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      sound.unlock();
      joyPointerId = e.pointerId;
      joystickEl.classList.add('active');
      joystickEl.setPointerCapture?.(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });

    joystickEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyPointerId) return;
      e.stopPropagation();
      updateStick(e.clientX, e.clientY);
    });

    const endJoy = (e: PointerEvent) => {
      if (e.pointerId !== joyPointerId) return;
      e.stopPropagation();
      resetStick();
    };
    joystickEl.addEventListener('pointerup', endJoy);
    joystickEl.addEventListener('pointercancel', endJoy);
  }

  // Top action listeners
  btnSound.addEventListener('click', () => {
    const next = !sound.isEnabled();
    sound.setEnabled(next);
    btnSound.classList.toggle('active', next);
    btnSound.textContent = next ? '🔊 Sound On' : '🔇 Muted';
  });

  btnPanelToggle.addEventListener('click', () => {
    const collapsed = panelEl.classList.toggle('collapsed');
    btnPanelToggle.textContent = collapsed ? '☰ Controls' : '✕ Controls';
  });

  // Vantage fast-travel buttons
  vantageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.unlock();
      const id = btn.dataset.vantageId;
      const vantage = VANTAGE_POINTS.find((v) => v.id === id);
      if (vantage) {
        player.teleportToVantage(vantage);
        // Auto-collapse drawer on mobile after picking a vantage so the view stays clear
        if (isMobile) {
          panelEl.classList.add('collapsed');
          btnPanelToggle.textContent = '☰ Controls';
        }
      }
    });
  });

  // Sliders
  sliderVolume.addEventListener('input', () => {
    const pct = Number(sliderVolume.value);
    valVolume.textContent = `${pct}%`;
    sound.setVolume(pct / 100);
  });

  sliderBloom.addEventListener('input', () => {
    const val = Number(sliderBloom.value);
    valBloom.textContent = val.toFixed(2);
    callbacks.onBloomChange(val);
  });

  sliderSmoke.addEventListener('input', () => {
    const pct = Number(sliderSmoke.value);
    valSmoke.textContent = `${pct}%`;
    callbacks.onSmokeChange(pct / 100);
  });

  // Transport controls
  btnPlay.addEventListener('click', () => {
    sound.unlock();
    choreographer.togglePlaying();
    syncPlayButton();
  });

  btnRestart.addEventListener('click', () => {
    sound.unlock();
    choreographer.restart();
    syncPlayButton();
  });

  btnFinale.addEventListener('click', () => {
    sound.unlock();
    choreographer.jumpToAct(3);
    syncPlayButton();
  });

  actPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      sound.unlock();
      const actId = Number(pill.dataset.actId ?? 0);
      choreographer.jumpToAct(actId);
      syncPlayButton();
    });
  });

  // Scrubber seeking (click & drag)
  let scrubbing = false;
  const seekFromPointer = (clientX: number) => {
    const rect = scrubberTrack.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(rect.width, 1)));
    choreographer.seekTo(frac * SHOW_DURATION, true);
  };

  scrubberTrack.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    sound.unlock();
    scrubbing = true;
    seekFromPointer(e.clientX);
  });
  window.addEventListener('pointermove', (e) => {
    if (!scrubbing) return;
    seekFromPointer(e.clientX);
  });
  window.addEventListener('pointerup', () => {
    scrubbing = false;
  });

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.code === 'KeyH') {
      setHudHidden(!hudHidden);
    } else if (e.code === 'Space') {
      e.preventDefault();
      sound.unlock();
      choreographer.togglePlaying();
      syncPlayButton();
    } else if (e.code === 'KeyF') {
      sound.unlock();
      choreographer.jumpToAct(3);
      syncPlayButton();
    } else if (e.code.startsWith('Digit')) {
      const idx = Number(e.code.slice(5)) - 1;
      if (idx >= 0 && idx < VANTAGE_POINTS.length) {
        sound.unlock();
        player.teleportToVantage(VANTAGE_POINTS[idx]);
      }
    }
  });

  let lastActId = -1;
  let lastSecRendered = -1;
  let lastNearestId: string | null | undefined = undefined;
  let lastElevText = '';

  const update = (playerState: PlayerStateSnapshot) => {
    const time = choreographer.getTime();
    const pct = Math.min(100, (time / SHOW_DURATION) * 100);
    scrubberFill.style.width = `${pct.toFixed(2)}%`;
    scrubberThumb.style.left = `${pct.toFixed(2)}%`;

    const secInt = Math.floor(time);
    if (secInt !== lastSecRendered) {
      lastSecRendered = secInt;
      timeReadout.textContent = `${formatTime(time)} / ${formatTime(SHOW_DURATION)}`;
    }

    const act = choreographer.getCurrentAct();
    if (act.id !== lastActId) {
      lastActId = act.id;
      actTitleEl.textContent = act.title;
      actSubtitleEl.textContent = act.subtitle;
      actPills.forEach((pill) => {
        pill.classList.toggle('active', Number(pill.dataset.actId) === act.id);
      });
    }

    if (playerState.nearestVantageId !== lastNearestId) {
      lastNearestId = playerState.nearestVantageId;
      vantageButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.vantageId === playerState.nearestVantageId);
      });
    }

    const groundElev = Math.max(0, playerState.y - 2.15);
    const spotLabel = playerState.onPier
      ? 'Lakeside Pier'
      : VANTAGE_POINTS.find((v) => v.id === playerState.nearestVantageId)?.name ?? 'Alpine Valley';
    const nextElevText = `${spotLabel} • Elev ${groundElev.toFixed(1)}m`;
    if (nextElevText !== lastElevText) {
      lastElevText = nextElevText;
      posBadgeEl.textContent = nextElevText;
    }
  };

  return { update };
}
