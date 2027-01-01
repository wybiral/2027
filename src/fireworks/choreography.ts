import { FireworkManager, LaunchRequest } from './fireworkManager';
import { PALETTES } from './shellTypes';

export interface ShowAct {
  id: number;
  title: string;
  subtitle: string;
  startTime: number;
}

interface ShowCue {
  time: number;
  request: LaunchRequest;
}

export const SHOW_ACTS: ShowAct[] = [
  {
    id: 0,
    title: 'Act I — Midnight Awakening',
    subtitle: 'Golden comet sweeps, opening lake starmine & twin chrysanthemums',
    startTime: 0,
  },
  {
    id: 1,
    title: 'Act II — Alpine Symphony',
    subtitle: 'Rainbow fan starmine, synchronized 5-barge volleys & Saturn rings',
    startTime: 42,
  },
  {
    id: 2,
    title: 'Act III — Golden Cascade',
    subtitle: 'Towering kamuro willows, crackle canopies & floating hearts',
    startTime: 94,
  },
  {
    id: 3,
    title: 'Act IV — Grand Finale 2027',
    subtitle: 'Wide starmine lake curtain & Happy New Year 2027 sky formation',
    startTime: 142,
  },
];

export const SHOW_DURATION = 192; // 3m 12s choreographed cycle

function buildChoreographyCues(): ShowCue[] {
  const cues: ShowCue[] = [];
  const add = (time: number, request: LaunchRequest) => {
    cues.push({ time, request });
  };

  // =========================================================================
  // ACT I — MIDNIGHT AWAKENING (0s – 42s)
  // =========================================================================
  // Opening golden comet sweep left -> right right after load
  for (let i = 0; i < 5; i++) {
    add(0.6 + i * 0.35, {
      bargeIndex: i,
      kind: 'comet',
      palette: 'champagne',
      targetHeight: 38 + (i === 2 ? 8 : i % 2 === 1 ? 4 : 0),
      spreadX: (i - 2) * 5,
      scale: 1.05,
    });
  }

  // First majestic center chrysanthemum
  add(2.8, {
    bargeIndex: 2,
    kind: 'chrysanthemum',
    palette: 'champagne',
    targetHeight: 56,
    scale: 1.18,
  });

  // Symmetrical sapphire wings
  add(5.6, { bargeIndex: 1, kind: 'peony', palette: 'sapphire', targetHeight: 48, spreadX: -6, scale: 1.0 });
  add(5.6, { bargeIndex: 3, kind: 'peony', palette: 'sapphire', targetHeight: 48, spreadX: 6, scale: 1.0 });

  // Early teaser: crisp 3-barge golden & sapphire lake starmine
  add(7.4, { bargeIndex: 1, kind: 'mine', palette: 'champagne', targetHeight: 26, spreadX: -7, scale: 0.92 });
  add(7.65, { bargeIndex: 2, kind: 'mine', palette: 'sapphire', targetHeight: 28, spreadX: 0, scale: 1.0, mineCrackle: true });
  add(7.9, { bargeIndex: 3, kind: 'mine', palette: 'champagne', targetHeight: 26, spreadX: 7, scale: 0.92 });

  // Return comet sweep right -> left in silver
  for (let i = 0; i < 5; i++) {
    add(9.2 + i * 0.3, {
      bargeIndex: 4 - i,
      kind: 'comet',
      palette: 'silver',
      targetHeight: 36 + i * 2,
      spreadX: (2 - i) * 4,
      scale: 1.0,
    });
  }

  // Triple rising palm fan
  add(11.6, { bargeIndex: 0, kind: 'palm', palette: 'champagne', targetHeight: 46, spreadX: -12, scale: 1.05 });
  add(12.0, { bargeIndex: 2, kind: 'palm', palette: 'goldWillow', targetHeight: 58, scale: 1.15 });
  add(12.4, { bargeIndex: 4, kind: 'palm', palette: 'champagne', targetHeight: 46, spreadX: 12, scale: 1.05 });

  // Alternating ruby & sapphire chrysanthemums
  add(16.5, { bargeIndex: 1, kind: 'chrysanthemum', palette: 'ruby', targetHeight: 52, spreadX: -5, scale: 1.05 });
  add(18.0, { bargeIndex: 3, kind: 'chrysanthemum', palette: 'sapphire', targetHeight: 54, spreadX: 5, scale: 1.05 });
  add(19.6, { bargeIndex: 2, kind: 'ring', palette: 'champagne', targetHeight: 60, scale: 1.18 });

  // Graceful outward twin rings + center willow
  add(24.0, { bargeIndex: 0, kind: 'ring', palette: 'aurora', targetHeight: 48, spreadX: -10, scale: 1.0 });
  add(24.0, { bargeIndex: 4, kind: 'ring', palette: 'aurora', targetHeight: 48, spreadX: 10, scale: 1.0 });
  add(25.2, { bargeIndex: 2, kind: 'willow', palette: 'goldWillow', targetHeight: 62, scale: 1.2 });

  // Crackle punctuation & Act I bridge
  add(30.2, { bargeIndex: 1, kind: 'crackle', palette: 'silver', targetHeight: 50, spreadX: -6, scale: 1.0 });
  add(31.0, { bargeIndex: 3, kind: 'crackle', palette: 'silver', targetHeight: 50, spreadX: 6, scale: 1.0 });

  // Act I crescendo: Opening Lake Starmine (sweeping 5-barge golden/sapphire mines + overhead volley)
  for (let i = 0; i < 5; i++) {
    add(33.2 + i * 0.24, {
      bargeIndex: i,
      kind: 'mine',
      palette: i % 2 === 0 ? 'champagne' : 'sapphire',
      targetHeight: 28,
      spreadX: (i - 2) * 8,
      scale: 0.95,
      mineCrackle: i === 2,
    });
  }
  add(35.0, { bargeIndex: 0, kind: 'peony', palette: 'emerald', targetHeight: 44, spreadX: -10, scale: 0.95 });
  add(35.3, { bargeIndex: 1, kind: 'peony', palette: 'sapphire', targetHeight: 50, spreadX: -4, scale: 1.0 });
  add(35.6, { bargeIndex: 2, kind: 'chrysanthemum', palette: 'champagne', targetHeight: 60, scale: 1.22 });
  add(35.9, { bargeIndex: 3, kind: 'peony', palette: 'sapphire', targetHeight: 50, spreadX: 4, scale: 1.0 });
  add(36.2, { bargeIndex: 4, kind: 'peony', palette: 'emerald', targetHeight: 44, spreadX: 10, scale: 0.95 });
  // Simultaneous low golden mine bed lighting up the water beneath the Act I peak
  add(36.4, { bargeIndex: 1, kind: 'mine', palette: 'goldWillow', targetHeight: 26, spreadX: -6, scale: 1.05, mineCrackle: true });
  add(36.4, { bargeIndex: 3, kind: 'mine', palette: 'goldWillow', targetHeight: 26, spreadX: 6, scale: 1.05, mineCrackle: true });

  // =========================================================================
  // ACT II — ALPINE SYMPHONY (42s – 94s)
  // =========================================================================
  // Synchronized 5-barge angled comet fan
  for (let i = 0; i < 5; i++) {
    add(42.5, {
      bargeIndex: i,
      kind: 'comet',
      palette: i % 2 === 0 ? 'sapphire' : 'aurora',
      targetHeight: 40 + (2 - Math.abs(i - 2)) * 5,
      spreadX: (i - 2) * 14,
      scale: 1.1,
    });
  }

  // Jewel peony chorus
  const jewelSeq: Array<keyof typeof PALETTES> = ['sapphire', 'emerald', 'ruby', 'aurora', 'sunset'];
  for (let i = 0; i < 5; i++) {
    add(45.2 + i * 0.55, {
      bargeIndex: i,
      kind: 'peony',
      palette: jewelSeq[i],
      targetHeight: 48 + (i % 2) * 8,
      spreadX: (i - 2) * 5,
      scale: 1.05,
    });
  }

  // Mirrored Saturn rings over the lake
  add(51.4, { bargeIndex: 1, kind: 'ring', palette: 'sapphire', targetHeight: 54, spreadX: -8, scale: 1.15 });
  add(51.4, { bargeIndex: 3, kind: 'ring', palette: 'ruby', targetHeight: 54, spreadX: 8, scale: 1.15 });
  add(53.0, { bargeIndex: 2, kind: 'ring', palette: 'champagne', targetHeight: 64, scale: 1.25 });

  // Rapid left-to-right & right-to-left comet weave
  for (let i = 0; i < 5; i++) {
    add(57.5 + i * 0.25, {
      bargeIndex: i,
      kind: 'comet',
      palette: 'emerald',
      targetHeight: 40,
      spreadX: 8,
      scale: 0.95,
    });
  }
  for (let i = 0; i < 5; i++) {
    add(59.2 + i * 0.25, {
      bargeIndex: 4 - i,
      kind: 'comet',
      palette: 'aurora',
      targetHeight: 42,
      spreadX: -8,
      scale: 0.95,
    });
  }

  // Twin emerald & aurora chrysanthemums
  add(61.5, { bargeIndex: 0, kind: 'chrysanthemum', palette: 'emerald', targetHeight: 52, spreadX: -8, scale: 1.1 });
  add(61.5, { bargeIndex: 4, kind: 'chrysanthemum', palette: 'aurora', targetHeight: 52, spreadX: 8, scale: 1.1 });
  add(63.2, { bargeIndex: 2, kind: 'crackle', palette: 'silver', targetHeight: 60, scale: 1.18 });

  // Act II Centerpiece: Rainbow Fan Starmine (center-out cascading lake mines + rapid layered blooms)
  add(66.4, { bargeIndex: 2, kind: 'mine', palette: 'ruby', targetHeight: 28, spreadX: 0, scale: 1.05 });
  add(66.85, { bargeIndex: 1, kind: 'mine', palette: 'sunset', targetHeight: 28, spreadX: -8, scale: 1.0 });
  add(66.85, { bargeIndex: 3, kind: 'mine', palette: 'sunset', targetHeight: 28, spreadX: 8, scale: 1.0 });
  add(67.3, { bargeIndex: 0, kind: 'mine', palette: 'emerald', targetHeight: 28, spreadX: -14, scale: 1.05, mineCrackle: true });
  add(67.3, { bargeIndex: 4, kind: 'mine', palette: 'sapphire', targetHeight: 28, spreadX: 14, scale: 1.05, mineCrackle: true });

  // Synchronized center-out symmetrical bloom soaring above the rainbow starmine
  add(68.0, { bargeIndex: 2, kind: 'peony', palette: 'ruby', targetHeight: 58, scale: 1.15 });
  add(68.9, { bargeIndex: 1, kind: 'peony', palette: 'sunset', targetHeight: 52, spreadX: -5, scale: 1.05 });
  add(68.9, { bargeIndex: 3, kind: 'peony', palette: 'sunset', targetHeight: 52, spreadX: 5, scale: 1.05 });
  add(69.8, { bargeIndex: 0, kind: 'palm', palette: 'champagne', targetHeight: 46, spreadX: -12, scale: 1.05 });
  add(69.8, { bargeIndex: 4, kind: 'palm', palette: 'champagne', targetHeight: 46, spreadX: 12, scale: 1.05 });
  // Second crackling starmine punctuation wave across all 5 barges
  for (let i = 0; i < 5; i++) {
    add(70.5 + i * 0.14, {
      bargeIndex: i,
      kind: 'mine',
      palette: jewelSeq[i],
      targetHeight: 28,
      spreadX: (i - 2) * 10,
      scale: 0.95,
      mineCrackle: i % 2 === 0,
    });
  }

  // Double-decker bursts (low peony + high chrysanthemum simultaneously)
  add(75.5, { bargeIndex: 1, kind: 'peony', palette: 'aurora', targetHeight: 42, spreadX: -6, scale: 0.95 });
  add(75.5, { bargeIndex: 1, kind: 'chrysanthemum', palette: 'sapphire', targetHeight: 62, spreadX: -10, scale: 1.15 });
  add(77.6, { bargeIndex: 3, kind: 'peony', palette: 'ruby', targetHeight: 42, spreadX: 6, scale: 0.95 });
  add(77.6, { bargeIndex: 3, kind: 'chrysanthemum', palette: 'sunset', targetHeight: 62, spreadX: 10, scale: 1.15 });

  // Act II big 5-shell wall
  for (let i = 0; i < 5; i++) {
    add(83.2 + Math.abs(i - 2) * 0.25, {
      bargeIndex: i,
      kind: i === 2 ? 'chrysanthemum' : 'peony',
      palette: jewelSeq[(i + 2) % jewelSeq.length],
      targetHeight: 46 + (2 - Math.abs(i - 2)) * 7,
      spreadX: (i - 2) * 8,
      scale: i === 2 ? 1.25 : 1.05,
    });
  }
  add(87.2, { bargeIndex: 2, kind: 'crackle', palette: 'champagne', targetHeight: 64, scale: 1.25 });

  // =========================================================================
  // ACT III — GOLDEN CASCADE (94s – 142s)
  // =========================================================================
  // Majestic triple golden willows drifting down over the lake
  add(94.8, { bargeIndex: 1, kind: 'willow', palette: 'goldWillow', targetHeight: 58, spreadX: -10, scale: 1.15 });
  add(95.6, { bargeIndex: 3, kind: 'willow', palette: 'goldWillow', targetHeight: 58, spreadX: 10, scale: 1.15 });
  add(96.8, { bargeIndex: 2, kind: 'willow', palette: 'champagne', targetHeight: 68, scale: 1.32 });

  // Romantic floating 3D hearts framed by silver crackles
  add(103.5, { bargeIndex: 1, kind: 'heart', palette: 'ruby', targetHeight: 52, spreadX: -12, scale: 1.05 });
  add(104.2, { bargeIndex: 3, kind: 'heart', palette: 'ruby', targetHeight: 52, spreadX: 12, scale: 1.05 });
  add(105.6, { bargeIndex: 2, kind: 'heart', palette: 'champagne', targetHeight: 62, scale: 1.2 });

  // Sparkling silver willow + crossette canopy
  add(111.5, { bargeIndex: 0, kind: 'willow', palette: 'silver', targetHeight: 56, spreadX: -10, scale: 1.15 });
  add(111.5, { bargeIndex: 4, kind: 'willow', palette: 'silver', targetHeight: 56, spreadX: 10, scale: 1.15 });
  add(113.0, { bargeIndex: 1, kind: 'crackle', palette: 'sapphire', targetHeight: 48, spreadX: -4, scale: 1.05 });
  add(113.6, { bargeIndex: 3, kind: 'crackle', palette: 'aurora', targetHeight: 48, spreadX: 4, scale: 1.05 });

  // Golden palm arch wave
  for (let i = 0; i < 5; i++) {
    add(119.5 + i * 0.45, {
      bargeIndex: i,
      kind: 'palm',
      palette: i % 2 === 0 ? 'goldWillow' : 'sunset',
      targetHeight: 48 + (2 - Math.abs(i - 2)) * 6,
      spreadX: (i - 2) * 7,
      scale: 1.08,
    });
  }

  // Quiet shimmering willow waterfall before Finale
  add(126.8, { bargeIndex: 0, kind: 'willow', palette: 'goldWillow', targetHeight: 54, spreadX: -14, scale: 1.15 });
  add(127.6, { bargeIndex: 2, kind: 'willow', palette: 'goldWillow', targetHeight: 66, scale: 1.28 });
  add(128.4, { bargeIndex: 4, kind: 'willow', palette: 'goldWillow', targetHeight: 54, spreadX: 14, scale: 1.15 });

  // Rising anticipation crackle trio
  add(134.5, { bargeIndex: 1, kind: 'crackle', palette: 'champagne', targetHeight: 52, scale: 1.1 });
  add(135.2, { bargeIndex: 3, kind: 'crackle', palette: 'champagne', targetHeight: 52, scale: 1.1 });
  add(136.0, { bargeIndex: 2, kind: 'crackle', palette: 'silver', targetHeight: 64, scale: 1.25 });

  // =========================================================================
  // ACT IV — GRAND FINALE: HAPPY NEW YEAR 2027 (142s – 192s)
  // =========================================================================
  // Rapid fanfare comet barrages + opening Finale wide starmine
  for (let wave = 0; wave < 2; wave++) {
    for (let i = 0; i < 5; i++) {
      add(142.4 + wave * 2.2 + i * 0.18, {
        bargeIndex: wave % 2 === 0 ? i : 4 - i,
        kind: 'comet',
        palette: wave === 0 ? 'champagne' : 'sapphire',
        targetHeight: 42 + i * 2,
        spreadX: (i - 2) * 10,
        scale: 1.12,
      });
    }
  }
  for (let i = 0; i < 5; i++) {
    add(145.6 + Math.abs(i - 2) * 0.18, {
      bargeIndex: i,
      kind: 'mine',
      palette: i === 2 ? 'champagne' : i % 2 === 1 ? 'ruby' : 'sapphire',
      targetHeight: 30,
      spreadX: (i - 2) * 11,
      scale: 1.05,
      mineCrackle: i === 2,
    });
  }

  // Escalating multi-barge color salvos
  const finalePalettes: Array<keyof typeof PALETTES> = [
    'champagne',
    'ruby',
    'sapphire',
    'emerald',
    'aurora',
    'sunset',
    'goldWillow',
  ];

  // Salvo 1
  for (let i = 0; i < 5; i++) {
    add(147.2 + i * 0.22, {
      bargeIndex: i,
      kind: i % 2 === 0 ? 'chrysanthemum' : 'peony',
      palette: finalePalettes[i],
      targetHeight: 48 + (i % 2) * 9,
      spreadX: (i - 2) * 7,
      scale: 1.12,
    });
  }

  // Salvo 2 — Towering Rings & Crackles
  add(152.0, { bargeIndex: 0, kind: 'ring', palette: 'sapphire', targetHeight: 54, spreadX: -12, scale: 1.15 });
  add(152.0, { bargeIndex: 4, kind: 'ring', palette: 'ruby', targetHeight: 54, spreadX: 12, scale: 1.15 });
  add(152.6, { bargeIndex: 1, kind: 'crackle', palette: 'champagne', targetHeight: 60, spreadX: -6, scale: 1.2 });
  add(152.6, { bargeIndex: 3, kind: 'crackle', palette: 'champagne', targetHeight: 60, spreadX: 6, scale: 1.2 });
  add(153.2, { bargeIndex: 2, kind: 'chrysanthemum', palette: 'aurora', targetHeight: 68, scale: 1.3 });

  // Salvo 3 — Rapid Brocade Volley
  for (let k = 0; k < 10; k++) {
    const b = k % 5;
    add(157.4 + k * 0.42, {
      bargeIndex: b,
      kind: k % 3 === 0 ? 'willow' : k % 3 === 1 ? 'chrysanthemum' : 'crackle',
      palette: finalePalettes[k % finalePalettes.length],
      targetHeight: 48 + (k % 4) * 6,
      spreadX: (b - 2) * 6 + (k % 2 === 0 ? -4 : 4),
      scale: 1.12,
    });
  }

  // Salvo 4 — Wide Starmine Lake Curtain + "2027" Aerial Formation!
  // Sweeping gold & silver-crackle starmine back-and-forth right across the bay surface
  for (let i = 0; i < 5; i++) {
    add(162.8 + i * 0.2, {
      bargeIndex: i,
      kind: 'mine',
      palette: i % 2 === 0 ? 'goldWillow' : 'champagne',
      targetHeight: 30,
      spreadX: (i - 2) * 11,
      scale: 1.08,
      mineCrackle: true,
    });
  }
  add(164.6, { bargeIndex: 0, kind: 'willow', palette: 'goldWillow', targetHeight: 52, spreadX: -16, scale: 1.22 });
  add(164.6, { bargeIndex: 4, kind: 'willow', palette: 'goldWillow', targetHeight: 52, spreadX: 16, scale: 1.22 });
  add(165.4, {
    bargeIndex: 2,
    kind: 'text2027',
    palette: 'champagne',
    targetHeight: 64,
    scale: 1.2,
  });

  // Framing comets & synchronized gold starmine wall beneath "2027"
  for (let i = 0; i < 5; i++) {
    add(166.8, {
      bargeIndex: i,
      kind: 'comet',
      palette: 'champagne',
      targetHeight: 34,
      spreadX: (i - 2) * 14,
      scale: 1.1,
    });
  }
  for (let i = 0; i < 5; i++) {
    add(167.4 + (4 - i) * 0.16, {
      bargeIndex: 4 - i,
      kind: 'mine',
      palette: i % 2 === 0 ? 'sapphire' : 'champagne',
      targetHeight: 30,
      spreadX: (2 - i) * 12,
      scale: 1.05,
      mineCrackle: i === 2,
    });
  }

  // Final thunderous white-gold & rainbow sky crescendo
  for (let i = 0; i < 5; i++) {
    add(171.2 + i * 0.16, {
      bargeIndex: i,
      kind: i === 2 ? 'willow' : 'chrysanthemum',
      palette: i === 2 ? 'goldWillow' : finalePalettes[(i + 1) % finalePalettes.length],
      targetHeight: 54 + (2 - Math.abs(i - 2)) * 7,
      spreadX: (i - 2) * 9,
      scale: 1.22,
    });
  }

  // Simultaneous 5-barge Grand Finale Wide Starmine lighting the entire lake like molten gold!
  for (let i = 0; i < 5; i++) {
    add(174.2, {
      bargeIndex: i,
      kind: 'mine',
      palette: i === 2 ? 'silver' : 'goldWillow',
      targetHeight: 32,
      spreadX: (i - 2) * 13,
      scale: 1.18,
      mineCrackle: true,
    });
  }

  add(174.5, { bargeIndex: 1, kind: 'willow', palette: 'goldWillow', targetHeight: 62, spreadX: -12, scale: 1.3 });
  add(174.5, { bargeIndex: 3, kind: 'willow', palette: 'goldWillow', targetHeight: 62, spreadX: 12, scale: 1.3 });
  add(175.2, { bargeIndex: 0, kind: 'crackle', palette: 'silver', targetHeight: 52, spreadX: -14, scale: 1.18 });
  add(175.2, { bargeIndex: 4, kind: 'crackle', palette: 'silver', targetHeight: 52, spreadX: 14, scale: 1.18 });
  add(175.6, { bargeIndex: 2, kind: 'willow', palette: 'champagne', targetHeight: 72, scale: 1.42 });

  // Final crackle crown
  add(178.4, { bargeIndex: 1, kind: 'crackle', palette: 'champagne', targetHeight: 56, spreadX: -7, scale: 1.2 });
  add(178.4, { bargeIndex: 2, kind: 'crackle', palette: 'silver', targetHeight: 66, scale: 1.3 });
  add(178.4, { bargeIndex: 3, kind: 'crackle', palette: 'champagne', targetHeight: 56, spreadX: 7, scale: 1.2 });

  cues.sort((a, b) => a.time - b.time);
  return cues;
}

export class ShowChoreographer {
  private readonly manager: FireworkManager;
  private readonly cues: ShowCue[];

  private time = 0;
  private nextCueIndex = 0;
  private playing = true;

  constructor(manager: FireworkManager) {
    this.manager = manager;
    this.cues = buildChoreographyCues();
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public setPlaying(playing: boolean): void {
    this.playing = playing;
  }

  public togglePlaying(): boolean {
    this.playing = !this.playing;
    return this.playing;
  }

  public getTime(): number {
    return this.time;
  }

  public getCurrentAct(): ShowAct {
    let current = SHOW_ACTS[0];
    for (const act of SHOW_ACTS) {
      if (this.time >= act.startTime) current = act;
    }
    return current;
  }

  public seekTo(seconds: number, clearExisting = true): void {
    const clamped = Math.max(0, Math.min(SHOW_DURATION - 0.1, seconds));
    if (clearExisting) {
      this.manager.clear();
    }
    this.time = clamped;
    this.nextCueIndex = 0;
    while (this.nextCueIndex < this.cues.length && this.cues[this.nextCueIndex].time < clamped) {
      this.nextCueIndex++;
    }
  }

  public jumpToAct(actId: number): void {
    const act = SHOW_ACTS.find((a) => a.id === actId) ?? SHOW_ACTS[0];
    this.seekTo(act.startTime, true);
    this.playing = true;
  }

  public restart(): void {
    this.seekTo(0, true);
    this.playing = true;
  }

  public update(dt: number): void {
    if (!this.playing) return;

    this.time += Math.min(dt, 0.08);

    while (this.nextCueIndex < this.cues.length && this.cues[this.nextCueIndex].time <= this.time) {
      this.manager.launch(this.cues[this.nextCueIndex].request);
      this.nextCueIndex++;
    }

    // Loop gracefully back to Act I after the finale echoes fade
    if (this.time >= SHOW_DURATION) {
      this.time = 0;
      this.nextCueIndex = 0;
    }
  }
}
