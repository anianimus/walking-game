/**
 * Mr Sparkles as a ghost light (ADR 0018): a dome of moonlight whose hem ends in three soft flames,
 * seen from the side, facing right, in a 64 × 64 box with his foot at (32, 63). His body and his
 * light say how he feels (he leans, stretches, glows, sinks, wobbles), and his eyes, small mouth and
 * blush say the rest. The walker layer draws him on a canvas (puckLayer.ts); the start screen in
 * index.html repeats his walking pose as static markup.
 *
 * The walker may pick another character for him (ADR 0022): a moon moth or a lantern snail. They
 * share his moments and faces, each with his own body, face position, light and shadow (WALKERS).
 */

/** His colours: body, eyes and mouth, blush, and his light. */
export interface GhostInk {
  body: string;
  eye: string;
  rose: string;
  moon: string;
}

export type Feeling = 'walk' | 'claim' | 'still' | 'sleep' | 'tap';

export type Walker = 'ghost' | 'moth' | 'snail';

/** One mark of his face: a path filled in `fill`, or stroked in his eye colour `line` units wide. */
export interface Mark {
  d: string;
  fill?: 'eye' | 'rose';
  line?: number;
}

/** His body and light at a moment; the hem's sway comes from the layer, which keeps its phase. */
export interface Pose {
  dx: number;
  dy: number;
  /** Degrees, his top forward, about (32, 52). */
  rot: number;
  /** Scale about his foot. */
  sx: number;
  sy: number;
  /** How bright his light is, 0..about 1.6. */
  glow: number;
  /** His body toward white, 0..1. */
  bright: number;
  /** How far and how fast the hem sways (units, rad/s). */
  hemAmp: number;
  hemSpeed: number;
  face: Mark[];
}

/** How long a new street and a tap show (s); standing still, he dozes off after SLEEP_S. */
export const CLAIM_S = 1.9;
export const TAP_S = 1.4;
export const SLEEP_S = 9;

const EX = [34.4, 39.8], EY = 36, RX = 1.55, RY = 2.15;
const f = (n: number) => +n.toFixed(2);
const sm = (x: number) => {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
};

const dot = (x: number, y: number, rx: number, ry: number): Mark => {
  ry = Math.max(0.18, ry);
  return { d: `M${f(x - rx)} ${f(y)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2 * rx)} 0Z`, fill: 'eye' };
};
const line = (d: string, w = 1.25): Mark => ({ d, line: w });
const happy = (x: number, y: number) => line(`M${f(x - 1.8)} ${f(y + 1)}Q${f(x)} ${f(y - 2.1)} ${f(x + 1.8)} ${f(y + 1)}`);
const shut = (x: number, y: number) => line(`M${f(x - 1.8)} ${f(y)}Q${f(x)} ${f(y + 1.7)} ${f(x + 1.8)} ${f(y)}`);
const gt = (x: number, y: number) => line(`M${f(x - 1.2)} ${f(y - 1.5)}L${f(x + 1)} ${f(y)}L${f(x - 1.2)} ${f(y + 1.5)}`);
const lt = (x: number, y: number) => line(`M${f(x + 1.2)} ${f(y - 1.5)}L${f(x - 1)} ${f(y)}L${f(x + 1.2)} ${f(y + 1.5)}`);

/** Blinks now and then: 1 open, 0.12 shut. */
const blink = (now: number) => (now % 3.3 < 0.13 ? 0.12 : 1);
/** Standing still: he looks back over his shoulder, then ahead, every 4.4 s. */
function look(t: number): number {
  t %= 4.4;
  if (t < 1) return 0;
  if (t < 1.3) return -1.4 * sm((t - 1) / 0.3);
  if (t < 1.9) return -1.4;
  if (t < 2.3) return -1.4 + 2.4 * sm((t - 1.9) / 0.4);
  if (t < 3.2) return 1;
  return 1 - sm((t - 3.2) / 0.3);
}

function faceAt(kind: Feeling, dx: number, dy: number, bl: number, now: number, calm: boolean): Mark[] {
  const a = EX[0] + dx, b = EX[1] + dx, y = EY + dy, mx = (a + b) / 2, my = y + 4.3;
  const dots = (rx: number, ry: number) => [dot(a, y, rx, ry * bl), dot(b, y, rx, ry * bl)];
  const blush: Mark[] = [
    { ...dot(a - 1.8, y + 3.2, 1.5, 0.85), fill: 'rose' },
    { ...dot(b + 2.2, y + 3.2, 1.2, 0.85), fill: 'rose' },
  ];
  const smile = line(`M${f(mx - 1.1)} ${f(my)}Q${f(mx)} ${f(my + 1.1)} ${f(mx + 1.1)} ${f(my)}`, 0.9);
  switch (kind) {
    case 'claim':
      return [happy(a, y), happy(b, y), ...blush, { d: `M${f(mx - 1.6)} ${f(my - 0.7)}Q${f(mx)} ${f(my + 3.4)} ${f(mx + 1.6)} ${f(my - 0.7)}Z`, fill: 'eye' }];
    case 'still':
      return [...dots(RX, RY), line(`M${f(mx - 0.8)} ${f(my)}H${f(mx + 0.8)}`, 0.9)];
    case 'sleep':
      return [shut(a, y), shut(b, y), dot(mx, my + 0.5, 0.6, 0.55 + (calm ? 0 : 0.3 * Math.sin(now * 1.1)))];
    case 'tap':
      return [gt(a, y), lt(b, y), line(`M${f(mx - 1.5)} ${f(my + 0.4)}Q${f(mx - 0.75)} ${f(my - 0.5)} ${f(mx)} ${f(my + 0.4)}Q${f(mx + 0.75)} ${f(my + 1.3)} ${f(mx + 1.5)} ${f(my + 0.4)}`, 0.9)];
    default:
      return [...dots(RX, RY), smile];
  }
}

/**
 * How he looks `t` s into a moment (`now`: s on any clock, for his float and blinks). With `calm`
 * (reduced motion) his face still changes, but he does not float, lean, wobble or look around.
 */
export function poseAt(kind: Feeling, t: number, now: number, calm: boolean, who: Walker = 'ghost'): Pose {
  const float = (amp = 1.6, speed = 2.4) => (calm ? 0 : Math.sin(now * speed) * amp);
  const [ox, oy] = WALKERS[who].eyes;
  const face = (k: Feeling, dx: number, dy: number, bl: number, n: number, c: boolean) => faceAt(k, dx + ox, dy + oy, bl, n, c);
  const p: Pose = { dx: 0, dy: float(), rot: 0, sx: 1, sy: 1, glow: 0.6, bright: 0, hemAmp: 1.6, hemSpeed: 6, face: [] };
  const bl = blink(now);
  if (kind === 'walk') {
    p.rot = calm ? 0 : 7;
    p.hemAmp = 2.4;
    p.hemSpeed = 9;
    p.face = face('walk', 0.3, 0, bl, now, calm);
  } else if (kind === 'claim') {
    // He stretches up and glows brighter, then settles back over the rest of the moment.
    const k = t < 0.35 ? sm(t / 0.35) : 1 - sm((t - 0.35) / (CLAIM_S - 0.35));
    p.rot = calm ? 0 : 7 * (1 - k);
    p.sy = 1 + 0.17 * k;
    p.sx = 1 - 0.07 * k;
    p.dy -= 4 * k;
    p.glow = 0.6 + 0.95 * k;
    p.bright = k;
    p.hemAmp = 2.4 + 1.6 * k;
    p.hemSpeed = 9;
    p.face = face('claim', 0.3, -0.4 * k, bl, now, calm);
  } else if (kind === 'still') {
    p.sy = 1 + (calm ? 0 : 0.025 * Math.sin(now * 2));
    p.hemAmp = 0.8;
    p.hemSpeed = 2.5;
    const u = t % 4.4;
    p.face = face('still', calm ? 0 : look(t), 0, Math.abs(u - 0.5) < 0.07 || Math.abs(u - 3.9) < 0.07 ? 0.12 : 1, now, calm);
  } else if (kind === 'sleep') {
    // He sinks, spreads a little and dims.
    p.dy = float(0.5, 1) + 4;
    p.sy = 0.9;
    p.sx = 1.05;
    p.glow = 0.2;
    p.hemAmp = 0.4;
    p.hemSpeed = 1.2;
    p.face = face('sleep', 0, 0.8, 1, now, calm);
  } else {
    // A tap: he squashes and wobbles, dizzy.
    const k = calm ? 0 : Math.exp(-t * 3.2), q = Math.exp(-t * 7);
    p.rot = 16 * Math.sin(t * 13) * k;
    p.sy = 1 - 0.14 * q;
    p.sx = 1 + 0.08 * q;
    p.glow = 0.6 + 0.3 * k;
    p.face = face('tap', 0, 0, 1, now, calm);
  }
  return p;
}

/** His body, with the hem's three flames swayed `s` units back. */
export function hemPath(s: number): string {
  return `M20 34A12 12 0 0 1 44 34L44 45Q44 51 ${f(39 + s * 0.3)} 55Q36 51 33 51Q31 55 ${f(28 + s * 0.6)} 57Q26 51 24 51Q21 54 ${f(18 + s)} 58Q20 51 20 45Z`;
}

/** Halfway from pose a to pose b by k, his face from b: a change of moment never jolts him. */
export function mixPose(a: Pose, b: Pose, k: number): Pose {
  if (k >= 1) return b;
  const m = (x: number, y: number) => x + (y - x) * k;
  return { ...b, dx: m(a.dx, b.dx), dy: m(a.dy, b.dy), rot: m(a.rot, b.rot), sx: m(a.sx, b.sx), sy: m(a.sy, b.sy), glow: m(a.glow, b.glow), bright: m(a.bright, b.bright), hemAmp: m(a.hemAmp, b.hemAmp) };
}

/** Mixes a #rrggbb colour toward white by k. */
const toWhite = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16), c = (v: number) => Math.round(v + (255 - v) * k);
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

const DEG = Math.PI / 180;

/** Colours of one walker: his body, eyes and mouth, blush, light, and the snail's shell. */
export interface WalkerInk extends GhostInk {
  shell?: string;
  spiral?: string;
}

/** One walker: his name, where his face sits from the ghost's, how he floats and leans, his light, and his body. */
interface WalkerShape {
  name: string;
  eyes: [number, number];
  /** How much of the float and the lean he takes, 0..1. */
  lift: number;
  lean: number;
  /** The middle of his light, and how wide his shadow is. */
  light: [number, number];
  shadow: number;
  /** His own colours over theme.puck. */
  ink?: Partial<WalkerInk>;
  /** Draws his body in `body`; `s` is how far his hem, wings or feelers sway now. */
  body(c: CanvasRenderingContext2D, s: number, body: string, ink: WalkerInk): void;
}

const fillStroke = (c: CanvasRenderingContext2D, d: string, w: number) => {
  const p = new Path2D(d);
  c.fill(p);
  c.lineWidth = w;
  c.stroke(p);
};

export const WALKERS: Record<Walker, WalkerShape> = {
  ghost: {
    name: 'Ghost light',
    eyes: [0, 0],
    lift: 1,
    lean: 1,
    light: [32, 42],
    shadow: 9,
    body(c, s) {
      fillStroke(c, hemPath(s), 2.6);
    },
  },
  // A moth made of moonlight: a round body, two wings of light that flutter, two feelers.
  moth: {
    name: 'Moon moth',
    eyes: [1.2, 5],
    lift: 1,
    lean: 1,
    light: [31, 40],
    shadow: 9,
    body(c, s) {
      c.lineWidth = 3.2;
      c.stroke(new Path2D('M29 52L28 61M37 52L38 61'));
      for (const [d, a, w] of [['M31 37C23 17 7 19 9 32C10 41 22 43 31 41Z', 0.55, 1.4], ['M30 44C19 44 12 53 18 56C23 58 28 52 31 47Z', 0.4, 1.2]] as const) {
        c.save();
        c.translate(31, 41);
        c.rotate(-s * 2.2 * DEG);
        c.translate(-31, -41);
        c.globalAlpha = a;
        c.fill(new Path2D(d));
        c.globalAlpha = 1;
        c.lineWidth = w;
        c.stroke(new Path2D(d));
        c.restore();
      }
      c.lineWidth = 1.3;
      c.stroke(new Path2D(`M38 31Q40 24 ${f(46 + s * 0.3)} 21M41 32Q46 27 ${f(51 + s * 0.3)} 27`));
      c.fill(new Path2D(`M${f(44.8 + s * 0.3)} 21a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M${f(49.6 + s * 0.3)} 27a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0`));
      c.fill(new Path2D('M24.5 43a9.5 11 0 1 0 19 0a9.5 11 0 1 0 -19 0'));
    },
  },
  // A snail whose shell is a lantern: the shell glows, he takes his time.
  snail: {
    name: 'Lantern snail',
    eyes: [13.6, 6],
    lift: 0.25,
    lean: 0,
    light: [26, 42],
    shadow: 21,
    ink: { body: '#d6f0f1', moon: '#d6f0f1', shell: '#f2fbfb', spiral: '#9ccfd2' },
    body(c, s, body, ink) {
      c.fill(new Path2D('M10 60Q11 55 19 55L41 55Q44 55 44 49L44 40Q44 32 50.5 32Q57 32 57 40L57 52Q57 61 46 61L13 61Q9 61 10 60Z'));
      c.lineWidth = 2;
      const a = f(46.5 + s * 0.4), b = f(56 + s * 0.4);
      c.stroke(new Path2D(`M48.5 33L${a} 26M53.5 33L${b} 27`));
      c.fill(new Path2D(`M${f(a - 2.2)} 25.5a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0M${f(b - 2.2)} 26.4a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0`));
      c.fillStyle = ink.shell ?? body;
      c.fill(new Path2D('M12.5 42a13.5 13.5 0 1 0 27 0a13.5 13.5 0 1 0 -27 0'));
      c.strokeStyle = ink.spiral ?? ink.eye;
      c.lineWidth = 1.6;
      c.stroke(new Path2D('M26 39a3 3 0 1 1-3 3 6 6 0 0 1 6-6 9 9 0 0 1 9 9 12 12 0 0 1-12 12'));
    },
  },
};

/**
 * Draws a walker on a canvas whose transform maps his 64-unit box, his light behind him, his
 * shadow under him. `sway` is where his hem, wings or feelers are, −1..1.
 */
export function drawWalker(c: CanvasRenderingContext2D, who: Walker, p: Pose, sway: number, base: GhostInk): void {
  const w = WALKERS[who], ink: WalkerInk = { ...base, ...w.ink };
  const dy = p.dy * w.lift, g = Math.max(0, p.glow), lift = Math.max(-6, Math.min(5, dy));
  // His light.
  const r = 15 + 11 * g, hx = w.light[0] + p.dx, hy = w.light[1] + dy;
  const halo = c.createRadialGradient(hx, hy, 0, hx, hy, r);
  halo.addColorStop(0, ink.moon + '8c');
  halo.addColorStop(1, ink.moon + '00');
  c.globalAlpha = Math.min(1, g);
  c.fillStyle = halo;
  c.fillRect(hx - r, hy - r, 2 * r, 2 * r);
  // His shadow, smaller as he floats up.
  c.globalAlpha = 0.55;
  c.fillStyle = '#05050f';
  c.beginPath();
  c.ellipse(32, 63, w.shadow * (1 + lift / 24), 1.6, 0, 0, 2 * Math.PI);
  c.fill();
  c.globalAlpha = 1;
  c.save();
  c.translate(p.dx, dy);
  c.translate(32, 52);
  c.rotate((p.rot * w.lean * Math.PI) / 180);
  c.translate(0, 6);
  c.scale(p.sx, p.sy);
  c.translate(-32, -58);
  const body = p.bright > 0.02 ? toWhite(ink.body, p.bright) : ink.body;
  c.fillStyle = c.strokeStyle = body;
  c.lineJoin = c.lineCap = 'round';
  w.body(c, sway * p.hemAmp, body, ink);
  for (const m of p.face) {
    const path = new Path2D(m.d);
    if (m.fill) {
      c.fillStyle = m.fill === 'rose' ? ink.rose : ink.eye;
      c.globalAlpha = m.fill === 'rose' ? 0.85 : 1;
      c.fill(path);
      c.globalAlpha = 1;
    }
    if (m.line) {
      c.strokeStyle = ink.eye;
      c.lineWidth = m.line;
      c.stroke(path);
    }
  }
  c.restore();
}
