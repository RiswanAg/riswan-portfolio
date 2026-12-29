// Draws the SignSpeak BIM artwork: MediaPipe's 21 hand landmarks, joined the
// way the library joins them. Run: node scripts/gen-signspeak-art.mjs
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const W = 1600;
const H = 900;

// Landmark order follows MediaPipe Hands: 0 wrist, then thumb, index, middle,
// ring and pinky from base to tip.
const POINTS = [
  [800, 800],
  [668, 729], [572, 633], [500, 541], [436, 465],
  [676, 463], [644, 334], [626, 247], [612, 168],
  [776, 440], [774, 296], [774, 197], [774, 110],
  [872, 460], [896, 325], [910, 236], [922, 156],
  [960, 511], [1012, 410], [1044, 343], [1072, 279],
];

const BONES = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [9, 10], [10, 11], [11, 12],
  [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];

const TIPS = new Set([4, 8, 12, 16, 20]);

const grid = [];
for (let x = 0; x <= W; x += 80) grid.push(`<path d="M${x} 0V${H}"/>`);
for (let y = 40; y <= H; y += 80) grid.push(`<path d="M0 ${y}H${W}"/>`);

const bones = BONES.map(([a, b]) => {
  const [x1, y1] = POINTS[a];
  const [x2, y2] = POINTS[b];
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}).join("");

const joints = POINTS.map(([x, y], i) =>
  TIPS.has(i)
    ? `<circle cx="${x}" cy="${y}" r="30" fill="#ffb703" opacity="0.16"/><circle cx="${x}" cy="${y}" r="15" fill="#ffb703"/>`
    : `<circle cx="${x}" cy="${y}" r="13" fill="#011a29" stroke="#8ecae6" stroke-width="6"/>`,
).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#063149"/><stop offset="1" stop-color="#011a29"/></linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.52" r="0.5"><stop offset="0" stop-color="#219ebc" stop-opacity="0.5"/><stop offset="1" stop-color="#219ebc" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g stroke="#8ecae6" stroke-opacity="0.07" stroke-width="1.5">${grid.join("")}</g>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <g stroke="#2bb3d3" stroke-width="9" stroke-linecap="round">${bones}</g>
  ${joints}
</svg>`;

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/projects/signspeak-bim/thumbnail.webp");
mkdirSync(path.dirname(out), { recursive: true });
await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(out);
console.log("wrote", path.relative(root, out));
