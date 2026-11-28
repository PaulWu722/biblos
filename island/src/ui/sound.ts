// All sound is synthesized with Web Audio: no audio files to download or cache.
const KEY = 'sound-muted';
let ctx: AudioContext | null = null, master: GainNode, music: GainNode;
let muted = localStorage.getItem(KEY) === '1';
const last: Record<string, number> = {};

/** Browsers only allow audio after a user gesture, so the context starts on the first tap. */
export function initSound(): void {
  const unlock = () => {
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
      music = ctx.createGain(); music.gain.value = 0.35; music.connect(master);
      startMusic();
    }
    void ctx.resume();
  };
  addEventListener('pointerdown', unlock, { capture: true });
  document.addEventListener('visibilitychange', () => { if (ctx) void (document.hidden ? ctx.suspend() : ctx.resume()); });
}

export const isMuted = () => muted;
export function setMuted(m: boolean): void {
  muted = m; localStorage.setItem(KEY, m ? '1' : '0');
  if (ctx) master.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.05);
}

/** One note: frequency glides from f to f2 over dur, with a quick attack and fade. */
function tone(f: number, dur: number, o: { type?: OscillatorType; vol?: number; f2?: number; at?: number; out?: AudioNode } = {}): void {
  if (!ctx) return;
  const t = ctx.currentTime + (o.at ?? 0), osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = o.type ?? 'sine';
  osc.frequency.setValueAtTime(f, t);
  if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.2, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(o.out ?? master);
  osc.start(t); osc.stop(t + dur + 0.02);
}

const notes = (fs: number[], step: number, vol = 0.15, type: OscillatorType = 'triangle') =>
  fs.forEach((f, i) => tone(f, step * 2.5, { type, vol, at: i * step }));

let chain = 0, chainAt = 0;
const SFX = {
  dash: () => tone(300, 0.18, { f2: 900, vol: 0.12, type: 'triangle' }),
  aim: () => tone(180, 0.25, { f2: 420, vol: 0.08, type: 'sawtooth' }),
  launch: () => tone(500, 0.12, { f2: 1400, vol: 0.18 }),
  /** Pinball: each bump in a quick run sounds a step higher. */
  bump: () => {
    const now = performance.now();
    chain = now - chainAt < 800 ? Math.min(chain + 1, 12) : 0; chainAt = now;
    const f = 330 * 2 ** (chain / 12 * 2);
    tone(f, 0.15, { f2: f * 0.6, vol: 0.2 });
  },
  wall: () => tone(700, 0.05, { vol: 0.06, type: 'square' }),
  fall: () => tone(800, 0.6, { f2: 120, vol: 0.12, type: 'triangle' }),
  land: () => tone(160, 0.12, { f2: 70, vol: 0.3 }),
  crack: () => [0, 0.07, 0.15].forEach((at) => tone(1800 + Math.random() * 600, 0.04, { vol: 0.08, type: 'square', at })),
  hatch: () => notes([523, 659, 784, 1047], 0.09, 0.16),
  ding: () => { tone(1319, 0.6, { vol: 0.15 }); tone(1976, 0.5, { vol: 0.06, at: 0.02 }); },
  egg: () => notes([784, 988, 1175], 0.08, 0.14),
  levelUp: () => notes([523, 659, 784, 659, 1047], 0.08, 0.14),
  move: () => notes([392, 523, 659, 784, 659, 784, 1047], 0.13, 0.16, 'square'),
};

/** gap: the same sound can't repeat faster than this many ms, so a big pile-up doesn't turn into noise. */
export function sfx(name: keyof typeof SFX, gap = 60): void {
  if (!ctx || muted) return;
  const now = performance.now();
  if (now - (last[name] ?? 0) < gap) return;
  last[name] = now; SFX[name]();
}

// ---- Background music: 椰林木琴, a marimba loop of 8 bars × 8 eighth-note steps at 104 bpm.
const N = (s: string) => 440 * 2 ** ((({ C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 } as Record<string, number>)[s[0]!]! + (Number(s.slice(1)) - 4) * 12) / 12);
const words = (s: string) => s.trim().split(/\s+/);

/** One marimba note: a sine that fades quickly, plus a short bright overtone for the mallet hit. */
function marimba(f: number, at: number, vol: number): void {
  const c = ctx!, t = c.currentTime + at;
  ([[1, vol, 0.7, 0.003], [4, vol * 0.35, 0.08, 0.002]] as const).forEach(([k, v, dur, attack]) => {
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = f * k;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(music); o.start(t); o.stop(t + dur + 0.02);
  });
}

const CHORDS: Record<string, string[]> = { C: words('C3 E4 G4'), F: words('F3 A4 C5'), G: words('G3 B4 D5'), Am: words('A3 C5 E5') };
const BARS = words('C F G C Am F G C');
const MELODY = words('G5 E5 G5 A5 G5 E5 C5 -  A5 - A5 G5 F5 - A5 -  G5 - B5 - D6 - B5 -  C6 - G5 - E5 - - -  E5 - C5 E5 A5 - G5 -  F5 - A5 - C6 - A5 -  G5 F5 E5 D5 B4 - D5 -  C5 - - - - - - -');

function startMusic(): void {
  const step = 60 / 104 / 2;
  let i = 0, next = ctx!.currentTime + 0.1;
  setInterval(() => {
    if (!ctx || ctx.state !== 'running') return;
    next = Math.max(next, ctx.currentTime); // after a pause, pick up from now instead of rushing the missed notes
    while (next < ctx.currentTime + 0.3) {
      const at = next - ctx.currentTime, ch = CHORDS[BARS[Math.floor(i / 8) % 8]!]!, b = i % 8, m = MELODY[i % MELODY.length]!;
      if (b === 0 || b === 4) marimba(N(ch[0]!), at, 0.12); // bass on the beat
      if (b === 2 || b === 6) ch.slice(1).forEach((n) => marimba(N(n), at, 0.05)); // chord on the off-beat
      if (m !== '-') marimba(N(m), at, 0.09);
      i++; next += step;
    }
  }, 100);
}
