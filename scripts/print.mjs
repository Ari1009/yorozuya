// Turns a picture into two ink layers, like a risograph print. Run: node scripts/print.mjs
import sharp from "sharp";

const NAVY = [27, 31, 92];
const inks = { pink: [255, 92, 122], yellow: [255, 194, 26], teal: [30, 168, 150], blue: [77, 124, 254] };
// Picture, second ink, the part to keep (left, top, width, height as shares), and how dark a spot must be to print navy
const prints = [
  ["shops", "pink", [0.13, 0.075, 0.8, 0.86], { width: 1000, dark: 0.3 }],
  ["bridge", "blue", [0.06, 0.36, 0.88, 0.59], { dark: 0.36 }],
  ["line", "yellow", [0.19, 0.09, 0.57, 0.854], { dark: 0.38 }],
  ["gate", "teal", [0.36, 0.08, 0.6, 0.88], { dark: 0.34 }],
  ["cats", "pink", [0.35, 0.2, 0.3, 0.604], { dark: 0.4 }],
  ["storm", "yellow", [0.37, 0.06, 0.59, 0.875], { dark: 0.3 }],
  ["snow", "blue", [0.06, 0.36, 0.88, 0.574], { dark: 0.3 }],
  ["inn", "yellow", [0.3, 0.16, 0.56, 0.816], { dark: 0.32 }],
  ["fireworks", "pink", [0.06, 0.14, 0.88, 0.581], { dark: 0.33 }],
  ["lake", "teal", [0.22, 0.16, 0.55, 0.754], { dark: 0.32 }],
  ["river", "blue", [0.1, 0.14, 0.56, 0.82], { dark: 0.36 }],
  ["night", "teal", [0.3, 0.05, 0.6, 0.925], { dark: 0.3 }],
  ["parade", "pink", [0.12, 0.34, 0.8, 0.541], { dark: 0.3 }],
  ["panorama", "pink", [0.02, 0.05, 0.96, 0.9], { width: 1700, dark: 0.3 }],
  ["moon", "blue", [0.05, 0.36, 0.88, 0.613], { dark: 0.34 }],
];

for (const [name, ink, [l, t, w, h], { width = 760, dark }] of prints) {
  const src = sharp(`art/${name}.jpg`);
  const m = await src.metadata();
  const box = { left: Math.round(l * m.width), top: Math.round(t * m.height), width: Math.floor(w * m.width), height: Math.floor(h * m.height) };
  const { data, info } = await src.extract(box).resize({ width }).greyscale().normalise({ lower: 2, upper: 96 }).sharpen({ sigma: 1.2 }).raw().toBuffer({ resolveWithObject: true });
  const layer = (rgb, alpha) => {
    const out = Buffer.alloc(info.width * info.height * 4);
    for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
      const i = y * info.width + x;
      out.set([...rgb, alpha(data[i * info.channels] / 255, x, y)], i * 4);
    }
    return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 70, alphaQuality: 45 });
  };
  const soft = (v) => Math.round(255 * Math.min(1, Math.max(0, v)));
  // Dark parts print in navy. Everything between is dots of the second ink, bigger where it is darker.
  await layer(NAVY, (v) => soft((dark - v) * 9)).toFile(`public/covers/${name}-navy.webp`);
  const size = 7, turn = Math.PI / 5;
  await layer(inks[ink], (v, x, y) => {
    const a = (x * Math.cos(turn) - y * Math.sin(turn)) / size, b = (x * Math.sin(turn) + y * Math.cos(turn)) / size;
    const r = Math.hypot(a - Math.round(a), b - Math.round(b));
    return soft((Math.sqrt(Math.max(0, 0.97 - v)) * 0.98 - r) * 5);
  }).toFile(`public/covers/${name}-ink.webp`);
  console.log(name, info.width, info.height);
}
