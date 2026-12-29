import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "public/og";
fs.mkdirSync(OUT_DIR, { recursive: true });

const CARDS = [
  {
    out: "magazine.jpg",
    art: "public/art/i3-panel-03-dual-system.jpg",
    kicker: "HUMANOID COMIC MAGAZINE • VOL. 01",
    title: "13 Research-Level Deep Dives for Humanoid Engineers",
    sub: "Locomotion • Actuators • Tendon Hands • Tactile • VLAs • Whole-Body RL • Safety",
  },
  {
    out: "magazine-dynamic-balance-and-locomotion.jpg",
    art: "public/art/p02-walking-breakthrough.jpg",
    kicker: "MAGAZINE NO. 01 • LOCOMOTION & HARDWARE",
    title: "Dynamic Balance & Bipedal Locomotion",
    sub: "ZMP, Capture Point (DCM), Centroidal MPC vs. RL & Granular Terrain",
  },
  {
    out: "magazine-humanoid-actuator-design.jpg",
    art: "public/art/i1-panel-01-gantry-wake.jpg",
    kicker: "MAGAZINE NO. 02 • LOCOMOTION & HARDWARE",
    title: "Humanoid Actuator Design & Thermal Limits",
    sub: "QDD vs. Harmonic Drives, Reflected Inertia N²I_m & Stator Thermal RC",
  },
  {
    out: "magazine-sim-to-real-and-domain-randomization.jpg",
    art: "public/art/p05-sim2real-split.jpg",
    kicker: "MAGAZINE NO. 03 • LOCOMOTION & HARDWARE",
    title: "Closing the Sim-to-Real Gap",
    sub: "Domain Randomization, System ID, 15–25 ms Latency Buffers & RMA",
  },
  {
    out: "magazine-dexterous-hands-and-tendon-mechanics.jpg",
    art: "public/art/i2-panel-03-tendon-routing.jpg",
    kicker: "MAGAZINE NO. 04 • DEXTEROUS MANIPULATION",
    title: "Dexterous Hands & Tendon Mechanics",
    sub: "22-DoF Kinematics, Capstan Friction, Pretension & 2n vs. n+1 Routing",
  },
  {
    out: "magazine-tactile-sensing-and-slip-detection.jpg",
    art: "public/art/i2-panel-08-tactile-fingertips.jpg",
    kicker: "MAGAZINE NO. 05 • DEXTEROUS MANIPULATION",
    title: "Tactile Sensing & Incipient Slip Detection",
    sub: "GelSight, DIGIT, Hall/Piezo Taxels & 500 Hz Spinal Grip Reflexes",
  },
  {
    out: "magazine-grasp-force-control-and-the-egg-problem.jpg",
    art: "public/art/i2-panel-10-friction-cone.jpg",
    kicker: "MAGAZINE NO. 06 • DEXTEROUS MANIPULATION",
    title: "Grasp Force Control & The Egg Problem",
    sub: "Grasp Matrix Nullspace, Coulomb Friction Cones & Impedance Control",
  },
  {
    out: "magazine-vision-language-action-models.jpg",
    art: "public/art/i3-panel-02-vla-model.jpg",
    kicker: "MAGAZINE NO. 07 • FOUNDATION MODELS & RL",
    title: "Vision-Language-Action (VLA) Models",
    sub: "From Modular Pipelines to RT-2, OpenVLA, Octo, π0 & GR00T N1",
  },
  {
    out: "magazine-dual-system-architectures-and-latency.jpg",
    art: "public/art/i3-panel-03-dual-system.jpg",
    kicker: "MAGAZINE NO. 08 • FOUNDATION MODELS & RL",
    title: "Dual-System Architectures & Latency Budgets",
    sub: "System 2 (7–10 Hz) + System 1 (120–200 Hz) in Helix, GR00T N1 & π0",
  },
  {
    out: "magazine-action-representations-chunking-diffusion-fast.jpg",
    art: "public/art/i3-panel-05-flow-matching.jpg",
    kicker: "MAGAZINE NO. 09 • FOUNDATION MODELS & RL",
    title: "Action Chunking, Flow Matching & FAST",
    sub: "ACT, Diffusion Policy, π0 Flow Matching & DCT+BPE Tokenization",
  },
  {
    out: "magazine-humanoid-data-pyramid-and-cross-embodiment.jpg",
    art: "public/art/i3-panel-07-data-pyramid.jpg",
    kicker: "MAGAZINE NO. 10 • FOUNDATION MODELS & RL",
    title: "The Humanoid Data Pyramid",
    sub: "Teleop, Ego4D Human Video, Synthetic Sim & Open X-Embodiment",
  },
  {
    out: "magazine-whole-body-rl-and-teacher-student-distillation.jpg",
    art: "public/art/i3-panel-08-parallel-sim.jpg",
    kicker: "MAGAZINE NO. 11 • FOUNDATION MODELS & RL",
    title: "Whole-Body RL & Teacher-Student Distillation",
    sub: "4,096+ GPU Envs, PPO Reward Shaping & DAgger Privileged Distillation",
  },
  {
    out: "magazine-human-motion-retargeting-and-imitation.jpg",
    art: "public/art/i3-panel-09-mocap-retarget.jpg",
    kicker: "MAGAZINE NO. 12 • FOUNDATION MODELS & RL",
    title: "Human Motion Retargeting & Imitation",
    sub: "SMPL IK, Feasibility Filtering, ExBody2, OmniH2O, HOVER & BeyondMimic",
  },
  {
    out: "magazine-safety-hardware-interlocks-and-evaluation.jpg",
    art: "public/art/i3-panel-11-safety-eval.jpg",
    kicker: "MAGAZINE NO. 13 • SAFETY & SYSTEMS",
    title: "Humanoid Safety, Interlocks & Evaluation",
    sub: "ISO/TS 15066, ISO 25785-1, <5 ms Hardware STO & Wilson CI Protocols",
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

for (const c of CARDS) {
  const bg = await sharp(c.art)
    .resize(1200, 630, { fit: "cover", position: "center" })
    .modulate({ brightness: 0.45 })
    .toBuffer();

  const overlaySvg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#07090E" stop-opacity="0.92"/>
        <stop offset="55%" stop-color="#0B0E14" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#0B0E14" stop-opacity="0.35"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="44" y="44" width="1112" height="542" rx="18" fill="none" stroke="#00E5FF" stroke-opacity="0.45" stroke-width="3"/>
    <text x="80" y="128" fill="#00E5FF" font-family="monospace" font-size="22" font-weight="bold" letter-spacing="2">${esc(c.kicker)}</text>
    <text x="80" y="245" fill="#F5F1E8" font-family="sans-serif" font-size="52" font-weight="900">${esc(c.title.slice(0, 36))}</text>
    ${c.title.length > 36 ? `<text x="80" y="310" fill="#F5F1E8" font-family="sans-serif" font-size="52" font-weight="900">${esc(c.title.slice(36))}</text>` : ""}
    <text x="80" y="385" fill="#CBD5E1" font-family="sans-serif" font-size="26">${esc(c.sub)}</text>
    <rect x="80" y="495" width="330" height="48" rx="8" fill="#00E5FF"/>
    <text x="245" y="527" text-anchor="middle" fill="#07090E" font-family="monospace" font-size="20" font-weight="bold">humanoidcomic.com/magazine</text>
  </svg>`);

  await sharp(bg)
    .composite([{ input: overlaySvg, top: 0, left: 0 }])
    .jpeg({ quality: 88 })
    .toFile(path.join(OUT_DIR, c.out));
}
console.log(`Generated ${CARDS.length} magazine OG images in ${OUT_DIR}/`);
