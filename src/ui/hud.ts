import { SoundEngine } from '../audio/soundEngine';
import { SHOW_ACTS, SHOW_DURATION, ShowChoreographer } from '../fireworks/choreography';
import { FirstPersonController, PlayerStateSnapshot } from '../player/firstPersonController';
import { VANTAGE_POINTS } from '../scene/terrain';

export interface HudCallbacks {
  onBloomChange: (strength: number) => void;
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

export function createHud(
  choreographer: ShowChoreographer,
  player: FirstPersonController,
  sound: SoundEngine,
  callbacks: HudCallbacks
): HudController {
  const hudRoot = document.createElement('div');
  hudRoot.className = 'hud-root';

  const reticle = document.createElement('div');
  reticle.className = 'pointer-reticle';

  const restoreHint = document.createElement('div');
  restoreHint.className = 'hud-restore-hint';
  restoreHint.textContent = 'Press H to show controls';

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
        <button class="pill-btn hud-glass" id="btn-lock" title="Lock mouse for FPS sky-look (Esc to release)">🎯 Lock Mouse</button>
        <button class="pill-btn hud-glass" id="btn-panel-toggle" title="Toggle Vantage & Settings Panel">☰ Controls</button>
      </div>

      <div class="hud-panel hud-glass" id="hud-panel">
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
            <span id="val-bloom">0.88</span>
          </div>
          <input type="range" id="slider-bloom" min="0.1" max="1.8" step="0.04" value="0.88" />
        </div>

        <div class="controls-legend">
          <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Walk &nbsp;•&nbsp; <kbd>Shift</kbd> Sprint<br />
          <kbd>Drag</kbd> or <kbd>Dbl-Click</kbd> Look Skyward<br />
          <kbd>1</kbd>–<kbd>6</kbd> Vantage &nbsp;•&nbsp; <kbd>Space</kbd> Pause &nbsp;•&nbsp; <kbd>F</kbd> Finale &nbsp;•&nbsp; <kbd>H</kbd> Hide UI
        </div>
      </div>
    </div>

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

  // Element lookups
  const actTitleEl = hudRoot.querySelector('#hud-act-title') as HTMLElement;
  const actSubtitleEl = hudRoot.querySelector('#hud-act-subtitle') as HTMLElement;
  const posBadgeEl = hudRoot.querySelector('#hud-position-badge') as HTMLElement;
  const welcomeToast = hudRoot.querySelector('#welcome-toast') as HTMLElement;

  const btnSound = hudRoot.querySelector('#btn-sound') as HTMLButtonElement;
  const btnLock = hudRoot.querySelector('#btn-lock') as HTMLButtonElement;
  const btnPanelToggle = hudRoot.querySelector('#btn-panel-toggle') as HTMLButtonElement;
  const panelEl = hudRoot.querySelector('#hud-panel') as HTMLElement;

  const sliderVolume = hudRoot.querySelector('#slider-volume') as HTMLInputElement;
  const valVolume = hudRoot.querySelector('#val-volume') as HTMLElement;
  const sliderBloom = hudRoot.querySelector('#slider-bloom') as HTMLInputElement;
  const valBloom = hudRoot.querySelector('#val-bloom') as HTMLElement;

  const btnPlay = hudRoot.querySelector('#btn-play') as HTMLButtonElement;
  const btnRestart = hudRoot.querySelector('#btn-restart') as HTMLButtonElement;
  const btnFinale = hudRoot.querySelector('#btn-finale') as HTMLButtonElement;
  const timeReadout = hudRoot.querySelector('#time-readout') as HTMLElement;

  const scrubberTrack = hudRoot.querySelector('#scrubber-track') as HTMLElement;
  const scrubberFill = hudRoot.querySelector('#scrubber-fill') as HTMLElement;
  const scrubberThumb = hudRoot.querySelector('#scrubber-thumb') as HTMLElement;

  const vantageButtons = Array.from(hudRoot.querySelectorAll<HTMLButtonElement>('.vantage-btn'));
  const actPills = Array.from(hudRoot.querySelectorAll<HTMLButtonElement>('.act-pill'));

  // Fade out welcome toast after 8 seconds
  window.setTimeout(() => {
    welcomeToast.classList.add('fade-out');
  }, 8000);

  let hudHidden = false;
  const setHudHidden = (hidden: boolean) => {
    hudHidden = hidden;
    hudRoot.classList.toggle('hud-hidden', hidden);
    restoreHint.classList.toggle('visible', hidden);
  };

  // Pointer lock state UI sync
  player.setOnPointerLockChange((locked) => {
    reticle.classList.toggle('visible', locked);
    btnLock.classList.toggle('active', locked);
    btnLock.textContent = locked ? '🔓 Mouse Locked (Esc)' : '🎯 Lock Mouse';
  });

  // Top action listeners
  btnSound.addEventListener('click', () => {
    const next = !sound.isEnabled();
    sound.setEnabled(next);
    btnSound.classList.toggle('active', next);
    btnSound.textContent = next ? '🔊 Sound On' : '🔇 Muted';
  });

  btnLock.addEventListener('click', () => {
    sound.unlock();
    player.togglePointerLock();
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
      if (vantage) player.teleportToVantage(vantage);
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

  // Transport controls
  const syncPlayButton = () => {
    btnPlay.textContent = choreographer.isPlaying() ? '⏸ Pause' : '▶ Play';
  };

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
