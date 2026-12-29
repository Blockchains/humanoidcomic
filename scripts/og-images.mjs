import sharp from "sharp";
import fs from "node:fs";

fs.mkdirSync("public/og", { recursive: true });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function wrap(text, max) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max) { lines.push(cur.trim()); cur = w; }
    else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

async function card({ out, art, kicker, title, sub, portrait }) {
  const W = 1200, H = 630;
  const artW = portrait ? 440 : 560;
  const img = await sharp(art).resize(artW, H, { fit: "cover", position: "attention" }).toBuffer();
  const x0 = artW + 50;
  const titleLines = wrap(title.toUpperCase(), portrait ? 17 : 15);
  const size = titleLines.length > 3 ? 62 : 76;
  const subLines = wrap(sub, portrait ? 40 : 34);
  let y = 200;
  const titleSvg = titleLines.map((l) => { const t = `<text x="${x0}" y="${y}" font-family="Bangers" font-size="${size}" fill="#F5F1E8" letter-spacing="2">${esc(l)}</text>`; y += size + 6; return t; }).join("");
  y += 18;
  const subSvg = subLines.map((l) => { const t = `<text x="${x0}" y="${y}" font-family="DejaVu Sans" font-weight="bold" font-size="26" fill="#C6FF3D">${esc(l)}</text>`; y += 36; return t; }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
0B0E14"/>
#0B0E14"/>
    <text x="${x0}" y="90" font-family="Bangers" font-size="44" fill="#F5F1E8" letter-spacing="2">HUMANOID <tspan fill="#00E5FF">COMIC</tspan></text>
    <text x="${x0}" y="135" font-family="DejaVu Sans" font-weight="bold" font-size="22" fill="#FF6B1A" letter-spacing="2">${esc(kicker.toUpperCase())}</text>
    ${titleSvg}
    ${subSvg}
    <text x="${x0}" y="590" font-family="DejaVu Sans" font-weight="bold" font-size="22" fill="#94A3B8">humanoidcomic.com</text>
    <rect x="${artW - 6}" y="0" width="6" height="${H}" fill="#07090E"/>
  </svg>`;
  await sharp({ create: { width: W, height: H, channels: 3, background: "#0B0E14" } })
    .composite([{ input: img, left: 0, top: 0 }, { input: Buffer.from(svg), left: 0, top: 0 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out);
  console.log(out, fs.statSync(out).size);
}

const p = (i, n) => {
  const d = JSON.parse(fs.readFileSync(`content/issues/issue-${i}.json`, "utf8"));
  return "public" + d.panels[n - 1].image + ".jpg";
};

const cards = [
  { out: "public/og/issue-1.jpg", art: p(1, 11), kicker: "Issue #1 · 12 panels", title: "First Steps", sub: "Humanoid locomotion, QDD actuators and sim-to-real", portrait: false },
  { out: "public/og/issue-2.jpg", art: p(2, 12), kicker: "Issue #2 · 12 panels", title: "Hands Down", sub: "Dexterous 22-DoF tendon hands and grip force", portrait: true },
  { out: "public/og/issue-3.jpg", art: p(3, 12), kicker: "Issue #3 · 12 panels", title: "Two Speeds", sub: "Humanoid foundation models and whole-body control", portrait: true },
  { out: "public/og/learn.jpg", art: "public/art/p04-exploded-view.jpg", kicker: "Learning hub", title: "Humanoid R&D Topics", sub: "Locomotion, hands, foundation models, whole-body control", portrait: true },
  { out: "public/og/glossary.jpg", art: p(3, 2), kicker: "Glossary", title: "Humanoid Robotics Glossary", sub: "DoF, capstan equation, VLA, action chunking, flow matching", portrait: true },
  { out: "public/og/references.jpg", art: p(2, 10), kicker: "References", title: "Papers and Sources", sub: "The research cited in every HUMANOID COMIC issue", portrait: true },
  { out: "public/og/topic-humanoid-locomotion-and-balance.jpg", art: "public/art/p02-walking-breakthrough.jpg", kicker: "Topic", title: "Locomotion and Balance", sub: "Actuators, ankle impedance, knee posture, terrain", portrait: false },
  { out: "public/og/topic-humanoid-actuators-power-and-safety.jpg", art: "public/art/p07-failure-thermal.jpg", kicker: "Topic", title: "Actuators, Power and Safety", sub: "QDD drives, thermal limits, batteries, E-stops", portrait: false },
  { out: "public/og/topic-dexterous-hands-and-tendon-actuation.jpg", art: p(2, 3), kicker: "Topic", title: "Dexterous Hands and Tendons", sub: "Degrees of freedom, tendon routing, capstan equation", portrait: true },
  { out: "public/og/topic-tactile-sensing-and-grip-force.jpg", art: "public/art/p03-hand-closeup.jpg", kicker: "Topic", title: "Tactile Sensing and Grip Force", sub: "Tactile arrays, slip detection, friction cone", portrait: true },
  { out: "public/og/topic-humanoid-foundation-models.jpg", art: p(3, 3), kicker: "Topic", title: "Foundation Models and VLAs", sub: "Dual systems, action chunks, flow matching, FAST", portrait: true },
  { out: "public/og/topic-whole-body-control-and-sim-to-real.jpg", art: "public/art/p05-sim2real-split.jpg", kicker: "Topic", title: "Whole-Body Control and Sim-to-Real", sub: "Parallel RL, domain randomization, distillation", portrait: true },
  { out: "public/og/topic-motion-retargeting.jpg", art: p(3, 9), kicker: "Topic", title: "Motion Retargeting", sub: "Human motion capture mapped onto humanoids", portrait: true },
];
for (const c of cards) await card(c);
