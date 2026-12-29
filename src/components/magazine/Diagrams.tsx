import React from "react";
import type { DiagramId } from "@/data/magazine/types";

export function EngineeringDiagram({ id }: { id: DiagramId }) {
  switch (id) {
    case "capture-point-lipm":
      return (
        <svg viewBox="0 0 720 340" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Linear Inverted Pendulum Model, ZMP support polygon, and Capture Point diagram">
          <title>LIPM, ZMP Support Polygon, and Capture Point (DCM)</title>
          <desc>Schematic showing Center of Mass at height z_c, velocity vector, Capture Point xi, and support polygon with ZMP.</desc>
          <rect x="0" y="0" width="720" height="340" fill="#0B0E14" />
          <line x1="40" y1="280" x2="680" y2="280" stroke="#242D42" strokeWidth="2" />
          <rect x="170" y="272" width="150" height="16" rx="4" fill="#171D2B" stroke="#00E5FF" strokeWidth="2" />
          <text x="245" y="308" textAnchor="middle" fill="#00E5FF" fontSize="12" fontFamily="monospace">Support Polygon (Foot)</text>
          <circle cx="220" cy="280" r="6" fill="#C6FF3D" />
          <text x="220" y="264" textAnchor="middle" fill="#C6FF3D" fontSize="12" fontFamily="monospace">ZMP / CoP (p)</text>
          <line x1="80" y1="90" x2="80" y2="280" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="64" y="190" textAnchor="end" fill="#94A3B8" fontSize="12" fontFamily="monospace">z_c</text>
          <line x1="80" y1="90" x2="640" y2="90" stroke="#242D42" strokeWidth="1" strokeDasharray="6 6" />
          <line x1="220" y1="280" x2="310" y2="90" stroke="#F5F1E8" strokeWidth="3" />
          <circle cx="310" cy="90" r="14" fill="#121722" stroke="#00E5FF" strokeWidth="3" />
          <text x="310" y="64" textAnchor="middle" fill="#F5F1E8" fontSize="13" fontWeight="bold" fontFamily="monospace">CoM (x)</text>
          <line x1="326" y1="90" x2="430" y2="90" stroke="#FF6B1A" strokeWidth="3" />
          <polygon points="430,84 444,90 430,96" fill="#FF6B1A" />
          <text x="385" y="78" textAnchor="middle" fill="#FF6B1A" fontSize="12" fontFamily="monospace">ẋ / ω₀</text>
          <line x1="444" y1="90" x2="444" y2="280" stroke="#FF6B1A" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="444" cy="280" r="7" fill="#FF6B1A" />
          <text x="444" y="308" textAnchor="middle" fill="#FF6B1A" fontSize="12" fontWeight="bold" fontFamily="monospace">Capture Point ξ = x + ẋ/ω₀</text>
          <rect x="405" y="272" width="120" height="16" rx="4" fill="none" stroke="#FF6B1A" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="590" y="254" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">Next footstep must</text>
          <text x="590" y="269" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">capture ξ to stop</text>
          <rect x="480" y="24" width="210" height="54" rx="6" fill="#121722" stroke="#242D42" />
          <text x="494" y="46" fill="#F5F1E8" fontSize="12" fontFamily="monospace">ω₀ = √(g / z_c)</text>
          <text x="494" y="65" fill="#94A3B8" fontSize="11" fontFamily="monospace">ξ̇ = ω₀ (ξ − p)</text>
        </svg>
      );

    case "actuator-reflected-inertia":
      return (
        <svg viewBox="0 0 720 320" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="QDD versus Harmonic Drive reflected inertia and thermal RC model">
          <title>QDD vs. Harmonic Drive: Reflected Inertia &amp; Thermal Path</title>
          <desc>Comparison of gear ratio N squared scaling on reflected inertia and motor stator thermal RC network.</desc>
          <rect x="0" y="0" width="720" height="320" fill="#0B0E14" />
          <rect x="20" y="20" width="330" height="280" rx="10" fill="#121722" stroke="#242D42" />
          <text x="185" y="48" textAnchor="middle" fill="#00E5FF" fontSize="13" fontWeight="bold" fontFamily="monospace">REFLECTED INERTIA: I_ref = N² · I_rotor</text>
          <text x="40" y="95" fill="#F5F1E8" fontSize="12" fontFamily="monospace">QDD (N = 8:1)</text>
          <rect x="40" y="105" width="42" height="26" rx="4" fill="#00E5FF" />
          <text x="92" y="123" fill="#00E5FF" fontSize="12" fontFamily="monospace">64× I_rotor (Backdrivable)</text>
          <text x="40" y="165" fill="#F5F1E8" fontSize="12" fontFamily="monospace">2-Stage Planetary (N = 25:1)</text>
          <rect x="40" y="175" width="120" height="26" rx="4" fill="#C6FF3D" />
          <text x="170" y="193" fill="#C6FF3D" fontSize="12" fontFamily="monospace">625× I_rotor</text>
          <text x="40" y="235" fill="#F5F1E8" fontSize="12" fontFamily="monospace">Harmonic / Strain-Wave (N = 100:1)</text>
          <rect x="40" y="245" width="280" height="26" rx="4" fill="#FF6B1A" />
          <text x="50" y="263" fill="#07090E" fontSize="12" fontWeight="bold" fontFamily="monospace">10,000× I_rotor (High Impact Risk)</text>

          <rect x="370" y="20" width="330" height="280" rx="10" fill="#121722" stroke="#242D42" />
          <text x="535" y="48" textAnchor="middle" fill="#FF6B1A" fontSize="13" fontWeight="bold" fontFamily="monospace">STATOR THERMAL RC MODEL</text>
          <rect x="395" y="95" width="90" height="50" rx="6" fill="#171D2B" stroke="#FF6B1A" strokeWidth="2" />
          <text x="440" y="117" textAnchor="middle" fill="#FF6B1A" fontSize="11" fontFamily="monospace">P_cu = I²R</text>
          <text x="440" y="134" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">(τ / N·K_m)²</text>
          <line x1="485" y1="120" x2="520" y2="120" stroke="#F5F1E8" strokeWidth="2" />
          <circle cx="535" cy="120" r="24" fill="#171D2B" stroke="#00E5FF" strokeWidth="2" />
          <text x="535" y="118" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">T_w</text>
          <text x="535" y="132" textAnchor="middle" fill="#00E5FF" fontSize="9" fontFamily="monospace">C_th</text>
          <line x1="559" y1="120" x2="610" y2="120" stroke="#C6FF3D" strokeWidth="2" strokeDasharray="4 2" />
          <text x="585" y="110" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">R_th</text>
          <rect x="610" y="98" width="70" height="44" rx="6" fill="#171D2B" stroke="#94A3B8" />
          <text x="645" y="124" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">T_amb</text>
          <rect x="395" y="175" width="285" height="100" rx="8" fill="#0B0E14" stroke="#242D42" />
          <text x="410" y="200" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Peak τ (3–5 s): limited by I_max &amp; C_th</text>
          <text x="410" y="222" fill="#00E5FF" fontSize="11" fontFamily="monospace">Cont. τ (∞): limited by R_th &amp; T_max</text>
          <text x="410" y="244" fill="#FF6B1A" fontSize="11" fontFamily="monospace">Class F: 155°C • Class H: 180°C</text>
          <text x="410" y="264" fill="#94A3B8" fontSize="10" fontFamily="monospace">Derate at 115–125°C to protect magnets</text>
        </svg>
      );

    case "sim2real-loop":
      return (
        <svg viewBox="0 0 720 300" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Sim-to-Real transfer loop with domain randomization and system identification">
          <title>Closing the Sim-to-Real Loop</title>
          <desc>Iterative cycle between GPU parallel simulation with domain randomization, real-world deployment, and system identification.</desc>
          <rect x="0" y="0" width="720" height="300" fill="#0B0E14" />
          <rect x="30" y="40" width="200" height="90" rx="8" fill="#121722" stroke="#00E5FF" strokeWidth="2" />
          <text x="130" y="68" textAnchor="middle" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">1. GPU PARALLEL SIM</text>
          <text x="130" y="88" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">4,096–16,384 envs</text>
          <text x="130" y="106" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">μ, mass, Kp/Kd, 15–25ms delay</text>
          <line x1="230" y1="85" x2="265" y2="85" stroke="#F5F1E8" strokeWidth="2" />
          <polygon points="265,80 275,85 265,90" fill="#F5F1E8" />
          <rect x="275" y="40" width="170" height="90" rx="8" fill="#121722" stroke="#C6FF3D" strokeWidth="2" />
          <text x="360" y="68" textAnchor="middle" fill="#C6FF3D" fontSize="12" fontWeight="bold" fontFamily="monospace">2. POLICY + ADAPT</text>
          <text x="360" y="88" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">History encoder / RMA</text>
          <text x="360" y="106" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">Infers latent dynamics z_t</text>
          <line x1="445" y1="85" x2="480" y2="85" stroke="#F5F1E8" strokeWidth="2" />
          <polygon points="480,80 490,85 480,90" fill="#F5F1E8" />
          <rect x="490" y="40" width="200" height="90" rx="8" fill="#121722" stroke="#FF6B1A" strokeWidth="2" />
          <text x="590" y="68" textAnchor="middle" fill="#FF6B1A" fontSize="12" fontWeight="bold" fontFamily="monospace">3. REAL HUMANOID</text>
          <text x="590" y="88" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Zero-shot deployment</text>
          <text x="590" y="106" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">Log q, q̇, τ, IMU, contact</text>
          <path d="M 590 130 L 590 230 L 130 230 L 130 138" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="125,140 130,130 135,140" fill="#94A3B8" />
          <rect x="210" y="200" width="300" height="58" rx="8" fill="#171D2B" stroke="#242D42" />
          <text x="360" y="224" textAnchor="middle" fill="#F5F1E8" fontSize="12" fontWeight="bold" fontFamily="monospace">4. SYSTEM ID / REAL-TO-SIM</text>
          <text x="360" y="244" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">Fit actuator friction, backlash &amp; delta-action model</text>
        </svg>
      );

    case "tendon-capstan-routing":
      return (
        <svg viewBox="0 0 720 320" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Capstan friction equation and 2n versus n+1 tendon routing schematic">
          <title>Capstan Friction and Antagonistic Tendon Routing</title>
          <desc>Left: Tendon wrapping around a fixed guide of angle theta losing tension by exp(mu theta). Right: 2n vs n+1 routing topology.</desc>
          <rect x="0" y="0" width="720" height="320" fill="#0B0E14" />
          <rect x="20" y="20" width="330" height="280" rx="10" fill="#121722" stroke="#242D42" />
          <text x="185" y="48" textAnchor="middle" fill="#00E5FF" fontSize="13" fontWeight="bold" fontFamily="monospace">EULER-EYTELWEIN CAPSTAN</text>
          <circle cx="185" cy="155" r="46" fill="#171D2B" stroke="#94A3B8" strokeWidth="3" />
          <text x="185" y="159" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Guide (μ)</text>
          <path d="M 139 155 A 46 46 0 0 1 185 109" fill="none" stroke="#FF6B1A" strokeWidth="4" />
          <line x1="139" y1="155" x2="139" y2="245" stroke="#FF6B1A" strokeWidth="3" />
          <line x1="185" y1="109" x2="295" y2="109" stroke="#00E5FF" strokeWidth="3" />
          <text x="112" y="220" textAnchor="end" fill="#FF6B1A" fontSize="12" fontFamily="monospace">T_motor</text>
          <text x="270" y="96" textAnchor="middle" fill="#00E5FF" fontSize="12" fontFamily="monospace">T_joint</text>
          <text x="155" y="128" fill="#C6FF3D" fontSize="12" fontFamily="monospace">θ</text>
          <text x="185" y="275" textAnchor="middle" fill="#F5F1E8" fontSize="12" fontFamily="monospace">T_motor = T_joint · exp(μ · θ)</text>

          <rect x="370" y="20" width="330" height="280" rx="10" fill="#121722" stroke="#242D42" />
          <text x="535" y="48" textAnchor="middle" fill="#C6FF3D" fontSize="13" fontWeight="bold" fontFamily="monospace">ANTAGONISTIC ROUTING: 2n vs n+1</text>
          <rect x="395" y="72" width="280" height="92" rx="8" fill="#0B0E14" stroke="#00E5FF" />
          <text x="410" y="96" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">2n Routing (e.g. 40 tendons / 20 DoF)</text>
          <text x="410" y="118" fill="#F5F1E8" fontSize="11" fontFamily="monospace">• Independent flexor + extensor per joint</text>
          <text x="410" y="138" fill="#94A3B8" fontSize="11" fontFamily="monospace">• Simple control, larger forearm volume</text>
          <text x="410" y="155" fill="#94A3B8" fontSize="10" fontFamily="monospace">• Example: Shadow Dexterous Hand</text>

          <rect x="395" y="182" width="280" height="96" rx="8" fill="#0B0E14" stroke="#FF6B1A" />
          <text x="410" y="206" fill="#FF6B1A" fontSize="12" fontWeight="bold" fontFamily="monospace">n+1 Routing (Minimum for n DoF)</text>
          <text x="410" y="228" fill="#F5F1E8" fontSize="11" fontFamily="monospace">• Coupled structure matrix R (n × n+1)</text>
          <text x="410" y="248" fill="#94A3B8" fontSize="11" fontFamily="monospace">• 1D positive nullspace for pretension</text>
          <text x="410" y="266" fill="#94A3B8" fontSize="10" fontFamily="monospace">• Fewer motors, coupled tension limits</text>
        </svg>
      );

    case "tactile-slip-reflex":
      return (
        <svg viewBox="0 0 720 300" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Contact patch incipient slip annulus and multi-rate tactile reflex loop">
          <title>Incipient Slip Physics &amp; Tactile Reflex Loop</title>
          <desc>Contact patch showing central stick zone surrounded by outer micro-slip annulus, feeding a 500 Hz reflex controller.</desc>
          <rect x="0" y="0" width="720" height="300" fill="#0B0E14" />
          <rect x="20" y="20" width="280" height="260" rx="10" fill="#121722" stroke="#242D42" />
          <text x="160" y="48" textAnchor="middle" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">CONTACT PATCH (INCIPIENT SLIP)</text>
          <circle cx="160" cy="155" r="78" fill="#FF6B1A" fillOpacity="0.22" stroke="#FF6B1A" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx="160" cy="155" r="44" fill="#00E5FF" fillOpacity="0.25" stroke="#00E5FF" strokeWidth="2.5" />
          <text x="160" y="152" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontWeight="bold" fontFamily="monospace">STICK</text>
          <text x="160" y="167" textAnchor="middle" fill="#00E5FF" fontSize="10" fontFamily="monospace">ZONE</text>
          <text x="160" y="102" textAnchor="middle" fill="#FF6B1A" fontSize="10" fontWeight="bold" fontFamily="monospace">MICRO-SLIP ANNULUS</text>
          <text x="160" y="260" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">Edge slips first (lower local p_n)</text>

          <rect x="320" y="20" width="380" height="260" rx="10" fill="#121722" stroke="#242D42" />
          <text x="510" y="48" textAnchor="middle" fill="#C6FF3D" fontSize="12" fontWeight="bold" fontFamily="monospace">MULTI-RATE TACTILE CONTROL</text>
          <rect x="345" y="72" width="330" height="52" rx="6" fill="#0B0E14" stroke="#94A3B8" />
          <text x="360" y="94" fill="#94A3B8" fontSize="11" fontWeight="bold" fontFamily="monospace">Visuomotor Policy (10–50 Hz / 20–100 ms)</text>
          <text x="360" y="113" fill="#F5F1E8" fontSize="10" fontFamily="monospace">Too slow to catch a 40 ms slip event</text>

          <rect x="345" y="140" width="330" height="56" rx="6" fill="#0B0E14" stroke="#00E5FF" strokeWidth="2" />
          <text x="360" y="163" fill="#00E5FF" fontSize="11" fontWeight="bold" fontFamily="monospace">Local Slip Reflex (200–1000 Hz / 1–5 ms)</text>
          <text x="360" y="182" fill="#F5F1E8" fontSize="10" fontFamily="monospace">Detects shear spike / vibration → Δf_n = +15–25%</text>

          <rect x="345" y="212" width="330" height="48" rx="6" fill="#0B0E14" stroke="#FF6B1A" />
          <text x="360" y="233" fill="#FF6B1A" fontSize="11" fontWeight="bold" fontFamily="monospace">Tendon Tension + Joint Encoder Loop (1 kHz)</text>
          <text x="360" y="249" fill="#94A3B8" fontSize="10" fontFamily="monospace">Executes smooth Δτ without exciting impact spike</text>
        </svg>
      );

    case "friction-cone-egg":
      return (
        <svg viewBox="0 0 720 320" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Coulomb friction cone and grasp force window between slip floor and crush ceiling">
          <title>Coulomb Friction Cone &amp; The Fragile-Object Force Window</title>
          <desc>Left: Friction cone angle arctan(mu) showing valid contact force vector. Right: Safe grasp force band between slip floor and egg fracture ceiling.</desc>
          <rect x="0" y="0" width="720" height="320" fill="#0B0E14" />
          <rect x="20" y="20" width="330" height="280" rx="10" fill="#121722" stroke="#242D42" />
          <text x="185" y="48" textAnchor="middle" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">COULOMB FRICTION CONE</text>
          <line x1="60" y1="240" x2="310" y2="240" stroke="#94A3B8" strokeWidth="3" />
          <polygon points="185,240 105,95 265,95" fill="#00E5FF" fillOpacity="0.14" stroke="#00E5FF" strokeWidth="2" />
          <line x1="185" y1="240" x2="185" y2="80" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="195" y="88" fill="#94A3B8" fontSize="11" fontFamily="monospace">f_n (normal)</text>
          <line x1="185" y1="240" x2="225" y2="125" stroke="#C6FF3D" strokeWidth="3" />
          <polygon points="220,127 227,118 230,130" fill="#C6FF3D" />
          <text x="242" y="138" fill="#C6FF3D" fontSize="11" fontFamily="monospace">f (No Slip)</text>
          <text x="185" y="272" textAnchor="middle" fill="#F5F1E8" fontSize="12" fontFamily="monospace">‖f_t‖ ≤ μ · f_n   (θ_c = arctan μ)</text>

          <rect x="370" y="20" width="330" height="280" rx="10" fill="#121722" stroke="#242D42" />
          <text x="535" y="48" textAnchor="middle" fill="#FF6B1A" fontSize="12" fontWeight="bold" fontFamily="monospace">THE EGG FORCE WINDOW (60 g EGG)</text>
          <rect x="420" y="80" width="44" height="190" rx="6" fill="#0B0E14" stroke="#242D42" />
          <rect x="420" y="80" width="44" height="45" rx="4" fill="#FF2E88" fillOpacity="0.6" />
          <rect x="420" y="125" width="44" height="95" fill="#C6FF3D" fillOpacity="0.35" />
          <rect x="420" y="220" width="44" height="50" rx="4" fill="#FF6B1A" fillOpacity="0.55" />

          <text x="480" y="106" fill="#FF2E88" fontSize="11" fontWeight="bold" fontFamily="monospace">CRUSH ZONE (~30–40 N eq.)</text>
          <text x="480" y="160" fill="#C6FF3D" fontSize="11" fontWeight="bold" fontFamily="monospace">SAFE IMPEDANCE BAND</text>
          <text x="480" y="178" fill="#F5F1E8" fontSize="10" fontFamily="monospace">Target: 1.5–4.0 N (SF 1.5–2.5×)</text>
          <text x="480" y="196" fill="#94A3B8" fontSize="10" fontFamily="monospace">Soft fingertip spreads pressure</text>
          <text x="480" y="246" fill="#FF6B1A" fontSize="11" fontWeight="bold" fontFamily="monospace">SLIP FLOOR (&lt;0.74 N @ μ=0.4)</text>
        </svg>
      );

    case "vla-vs-modular":
      return (
        <svg viewBox="0 0 720 300" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Modular robotics pipeline compared with end-to-end Vision-Language-Action model">
          <title>Modular Sense-Plan-Act vs. End-to-End VLA</title>
          <desc>Top row shows brittle modular blocks with hand-engineered interfaces; bottom row shows unified VLM backbone co-fine-tuned on action tokens.</desc>
          <rect x="0" y="0" width="720" height="300" fill="#0B0E14" />
          <text x="30" y="38" fill="#94A3B8" fontSize="12" fontWeight="bold" fontFamily="monospace">CLASSICAL MODULAR PIPELINE (HAND-WRITTEN INTERFACES)</text>
          {[
            { x: 30, t: "RGB-D / Seg" },
            { x: 165, t: "6D Pose Est" },
            { x: 300, t: "Task Planner" },
            { x: 435, t: "Motion / IK" },
            { x: 570, t: "Joint Ctrl" },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="52" width="115" height="48" rx="6" fill="#121722" stroke="#242D42" strokeWidth="1.5" />
              <text x={b.x + 57} y="80" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">{b.t}</text>
              {i < 4 && <line x1={b.x + 115} y1="76" x2={b.x + 135} y2="76" stroke="#FF6B1A" strokeWidth="2" />}
            </g>
          ))}
          <text x="360" y="122" textAnchor="middle" fill="#FF6B1A" fontSize="10" fontFamily="monospace">Error compounds across every hand-crafted representation boundary</text>

          <text x="30" y="166" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">END-TO-END VISION-LANGUAGE-ACTION (VLA) POLICY</text>
          <rect x="30" y="182" width="145" height="84" rx="8" fill="#121722" stroke="#00E5FF" />
          <text x="102" y="210" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Multi-View RGB</text>
          <text x="102" y="230" textAnchor="middle" fill="#00E5FF" fontSize="11" fontFamily="monospace">+ Language Goal</text>
          <text x="102" y="250" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">+ Proprioception</text>

          <line x1="175" y1="224" x2="215" y2="224" stroke="#00E5FF" strokeWidth="2" />
          <rect x="215" y="182" width="270" height="84" rx="8" fill="#171D2B" stroke="#00E5FF" strokeWidth="2.5" />
          <text x="350" y="212" textAnchor="middle" fill="#00E5FF" fontSize="13" fontWeight="bold" fontFamily="monospace">Pre-trained VLM Backbone</text>
          <text x="350" y="234" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Co-fine-tuned on Web + Robot Data</text>
          <text x="350" y="252" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">(e.g. RT-2, OpenVLA, π0)</text>

          <line x1="485" y1="224" x2="525" y2="224" stroke="#C6FF3D" strokeWidth="2" />
          <rect x="525" y="182" width="165" height="84" rx="8" fill="#121722" stroke="#C6FF3D" strokeWidth="2" />
          <text x="607" y="212" textAnchor="middle" fill="#C6FF3D" fontSize="12" fontWeight="bold" fontFamily="monospace">Action Head</text>
          <text x="607" y="234" textAnchor="middle" fill="#F5F1E8" fontSize="10" fontFamily="monospace">Tokens / Flow / Diff</text>
          <text x="607" y="252" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">Chunk a_t ... a_t+H</text>
        </svg>
      );

    case "dual-system-timing":
      return (
        <svg viewBox="0 0 720 320" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Dual-system humanoid control timing diagram for System 2, System 1, and torque loop">
          <title>Dual-System Timing Budget (System 2 / System 1 / Torque Loop)</title>
          <desc>Multi-rate timeline showing System 2 VLM at 7-10 Hz, System 1 policy at 120-200 Hz, and low-level whole-body torque loop at 500-1000 Hz.</desc>
          <rect x="0" y="0" width="720" height="320" fill="#0B0E14" />
          <line x1="150" y1="280" x2="680" y2="280" stroke="#94A3B8" strokeWidth="1.5" />
          {[0, 50, 100, 150, 200].map((ms, idx) => (
            <g key={ms}>
              <line x1={150 + idx * 130} y1="275" x2={150 + idx * 130} y2="285" stroke="#94A3B8" />
              <text x={150 + idx * 130} y="302" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">{ms} ms</text>
            </g>
          ))}
          <text x="20" y="75" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">SYSTEM 2 (VLM)</text>
          <text x="20" y="93" fill="#94A3B8" fontSize="10" fontFamily="monospace">7–10 Hz (~100 ms)</text>
          <rect x="150" y="55" width="240" height="44" rx="6" fill="#00E5FF" fillOpacity="0.2" stroke="#00E5FF" strokeWidth="2" />
          <text x="270" y="81" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Vision + Lang → Latent z_1</text>
          <rect x="410" y="55" width="240" height="44" rx="6" fill="#00E5FF" fillOpacity="0.2" stroke="#00E5FF" strokeWidth="2" />
          <text x="530" y="81" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Vision + Lang → Latent z_2</text>

          <text x="20" y="155" fill="#C6FF3D" fontSize="12" fontWeight="bold" fontFamily="monospace">SYSTEM 1 (ACT)</text>
          <text x="20" y="173" fill="#94A3B8" fontSize="10" fontFamily="monospace">120–200 Hz (5–8 ms)</text>
          {Array.from({ length: 16 }).map((_, i) => (
            <rect key={i} x={150 + i * 32.5} y="138" width="27" height="36" rx="4" fill="#C6FF3D" fillOpacity="0.25" stroke="#C6FF3D" strokeWidth="1.2" />
          ))}
          <text x="410" y="192" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">Reads latest z_k asynchronously → outputs continuous joint / hand targets</text>

          <text x="20" y="235" fill="#FF6B1A" fontSize="12" fontWeight="bold" fontFamily="monospace">WBC / TORQUE</text>
          <text x="20" y="253" fill="#94A3B8" fontSize="10" fontFamily="monospace">500–1000 Hz (1–2 ms)</text>
          <rect x="150" y="220" width="520" height="32" rx="4" fill="#FF6B1A" fillOpacity="0.2" stroke="#FF6B1A" strokeWidth="1.5" />
          <text x="410" y="240" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">PD / Impedance + Balance Stabilization + EtherCAT / CAN-FD Bus</text>
        </svg>
      );

    case "action-chunk-flow":
      return (
        <svg viewBox="0 0 720 300" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Action chunking horizon and flow-matching straight ODE trajectory">
          <title>Action Chunking &amp; Conditional Flow Matching</title>
          <desc>Left: Overlapping action chunks with temporal ensembling. Right: Straight flow-matching vector field from Gaussian noise to action chunk.</desc>
          <rect x="0" y="0" width="720" height="300" fill="#0B0E14" />
          <rect x="20" y="20" width="330" height="260" rx="10" fill="#121722" stroke="#242D42" />
          <text x="185" y="48" textAnchor="middle" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">ACTION CHUNKING (H = 50)</text>
          <rect x="45" y="80" width="190" height="30" rx="4" fill="#00E5FF" fillOpacity="0.25" stroke="#00E5FF" />
          <text x="140" y="100" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Chunk t: a_t … a_t+49</text>
          <rect x="115" y="128" width="190" height="30" rx="4" fill="#C6FF3D" fillOpacity="0.25" stroke="#C6FF3D" />
          <text x="210" y="148" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">Chunk t+25: a_t+25 …</text>
          <line x1="145" y1="70" x2="145" y2="172" stroke="#FF6B1A" strokeWidth="2" strokeDasharray="4 3" />
          <text x="185" y="198" textAnchor="middle" fill="#FF6B1A" fontSize="11" fontFamily="monospace">Effective horizon cut by k</text>
          <text x="185" y="220" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">ACT: k=1 (1%) → k=100 (44%)</text>
          <text x="185" y="242" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">π0: execute 25, replan async</text>

          <rect x="370" y="20" width="330" height="260" rx="10" fill="#121722" stroke="#242D42" />
          <text x="535" y="48" textAnchor="middle" fill="#C6FF3D" fontSize="12" fontWeight="bold" fontFamily="monospace">FLOW MATCHING (10 EULER STEPS)</text>
          <circle cx="425" cy="155" r="24" fill="#171D2B" stroke="#94A3B8" strokeWidth="2" />
          <text x="425" y="159" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">ε ~ N</text>
          <circle cx="645" cy="155" r="24" fill="#171D2B" stroke="#C6FF3D" strokeWidth="2.5" />
          <text x="645" y="159" textAnchor="middle" fill="#C6FF3D" fontSize="11" fontWeight="bold" fontFamily="monospace">A_t</text>
          <line x1="449" y1="155" x2="615" y2="155" stroke="#00E5FF" strokeWidth="3" />
          <polygon points="615,149 625,155 615,161" fill="#00E5FF" />
          <text x="535" y="142" textAnchor="middle" fill="#00E5FF" fontSize="11" fontFamily="monospace">u_t = A_t − ε (straight)</text>
          <path d="M 445 138 Q 535 72 625 138" fill="none" stroke="#FF6B1A" strokeWidth="2" strokeDasharray="5 4" />
          <text x="535" y="96" textAnchor="middle" fill="#FF6B1A" fontSize="10" fontFamily="monospace">Curved SDE (more steps)</text>
          <text x="535" y="220" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">A^τ = τ·A + (1 − τ)·ε</text>
          <text x="535" y="242" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">δτ = 0.1 → 10 denoising steps</text>
        </svg>
      );

    case "data-pyramid":
      return (
        <svg viewBox="0 0 720 310" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="The three-tier humanoid data pyramid">
          <title>The Humanoid Data Pyramid</title>
          <desc>Three-tier pyramid from web and egocentric human video at the base, simulation and synthetic trajectories in the middle, to real robot teleoperation at the apex.</desc>
          <rect x="0" y="0" width="720" height="310" fill="#0B0E14" />
          <polygon points="360,26 270,110 450,110" fill="#FF6B1A" fillOpacity="0.28" stroke="#FF6B1A" strokeWidth="2" />
          <text x="360" y="78" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontWeight="bold" fontFamily="monospace">REAL TELEOP</text>
          <text x="360" y="96" textAnchor="middle" fill="#FF6B1A" fontSize="10" fontFamily="monospace">10²–10⁴ hrs</text>

          <polygon points="262,118 458,118 535,196 185,196" fill="#C6FF3D" fillOpacity="0.22" stroke="#C6FF3D" strokeWidth="2" />
          <text x="360" y="152" textAnchor="middle" fill="#F5F1E8" fontSize="12" fontWeight="bold" fontFamily="monospace">SIMULATION &amp; SYNTHETIC DATA</text>
          <text x="360" y="172" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">GPU RL + Trajectory Gen + World Models</text>

          <polygon points="177,204 543,204 625,284 95,284" fill="#00E5FF" fillOpacity="0.18" stroke="#00E5FF" strokeWidth="2" />
          <text x="360" y="238" textAnchor="middle" fill="#F5F1E8" fontSize="12" fontWeight="bold" fontFamily="monospace">WEB &amp; EGOCENTRIC HUMAN VIDEO</text>
          <text x="360" y="260" textAnchor="middle" fill="#00E5FF" fontSize="10" fontFamily="monospace">Ego4D (3,670+ hrs) • Internet VLM Pretraining • Latent Actions</text>

          <text x="645" y="75" textAnchor="middle" fill="#FF6B1A" fontSize="10" fontFamily="monospace">Exact Embodiment</text>
          <text x="645" y="90" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">High $/hr</text>
          <text x="72" y="245" textAnchor="middle" fill="#00E5FF" fontSize="10" fontFamily="monospace">Massive Scale</text>
          <text x="72" y="260" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">No Action Labels</text>
        </svg>
      );

    case "teacher-student-rl":
      return (
        <svg viewBox="0 0 720 300" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Privileged teacher to proprioceptive student distillation architecture">
          <title>Teacher-Student Distillation for Whole-Body RL</title>
          <desc>Stage 1 trains a privileged PPO teacher with terrain heightmap and contact forces; Stage 2 distills via DAgger into a deployable student using IMU and joint encoders.</desc>
          <rect x="0" y="0" width="720" height="300" fill="#0B0E14" />
          <rect x="25" y="25" width="315" height="250" rx="10" fill="#121722" stroke="#00E5FF" strokeWidth="2" />
          <text x="182" y="54" textAnchor="middle" fill="#00E5FF" fontSize="12" fontWeight="bold" fontFamily="monospace">STAGE 1: PRIVILEGED TEACHER (PPO)</text>
          <rect x="45" y="74" width="275" height="74" rx="6" fill="#0B0E14" stroke="#242D42" />
          <text x="60" y="96" fill="#C6FF3D" fontSize="11" fontFamily="monospace">Privileged Sim State s_priv:</text>
          <text x="60" y="114" fill="#F5F1E8" fontSize="10" fontFamily="monospace">• Exact CoM vel, friction μ, link mass</text>
          <text x="60" y="132" fill="#F5F1E8" fontSize="10" fontFamily="monospace">• Ground-truth 2.5D terrain &amp; contacts</text>
          <rect x="45" y="168" width="275" height="84" rx="6" fill="#171D2B" stroke="#00E5FF" />
          <text x="182" y="196" textAnchor="middle" fill="#F5F1E8" fontSize="12" fontWeight="bold" fontFamily="monospace">π_teacher(a | o_t, s_priv)</text>
          <text x="182" y="218" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">4,096+ GPU envs • 100k+ steps/sec</text>
          <text x="182" y="236" textAnchor="middle" fill="#00E5FF" fontSize="10" fontFamily="monospace">Converges in minutes</text>

          <line x1="340" y1="150" x2="375" y2="150" stroke="#C6FF3D" strokeWidth="3" />
          <polygon points="375,144 385,150 375,156" fill="#C6FF3D" />
          <text x="360" y="136" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">DAgger</text>

          <rect x="385" y="25" width="310" height="250" rx="10" fill="#121722" stroke="#FF6B1A" strokeWidth="2" />
          <text x="540" y="54" textAnchor="middle" fill="#FF6B1A" fontSize="12" fontWeight="bold" fontFamily="monospace">STAGE 2: DEPLOYABLE STUDENT</text>
          <rect x="405" y="74" width="270" height="74" rx="6" fill="#0B0E14" stroke="#242D42" />
          <text x="420" y="96" fill="#FF6B1A" fontSize="11" fontFamily="monospace">On-Board Observations o_t-H:t:</text>
          <text x="420" y="114" fill="#F5F1E8" fontSize="10" fontFamily="monospace">• IMU angular vel &amp; projected gravity</text>
          <text x="420" y="132" fill="#F5F1E8" fontSize="10" fontFamily="monospace">• Joint pos/vel history + prev actions</text>
          <rect x="405" y="168" width="270" height="84" rx="6" fill="#171D2B" stroke="#FF6B1A" />
          <text x="540" y="196" textAnchor="middle" fill="#F5F1E8" fontSize="12" fontWeight="bold" fontFamily="monospace">π_student(a | o_t-H:t)</text>
          <text x="540" y="218" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">Min L_KL(π_teacher ‖ π_student)</text>
          <text x="540" y="236" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">Deploys zero-shot at 50–100 Hz</text>
        </svg>
      );

    case "motion-retargeting-pipeline":
      return (
        <svg viewBox="0 0 720 260" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Human motion capture retargeting and feasibility filtering pipeline">
          <title>Human Motion Retargeting Pipeline</title>
          <desc>Four-stage pipeline: Human MoCap (SMPL), Kinematic IK Retargeting, Dynamic Feasibility Filter, and Whole-Body RL Tracking Policy.</desc>
          <rect x="0" y="0" width="720" height="260" fill="#0B0E14" />
          {[
            { x: 24, c: "#00E5FF", t: "1. HUMAN MOCAP", l1: "AMASS / LAFAN1", l2: "SMPL 3D keypoints", l3: "or monocular video" },
            { x: 196, c: "#C6FF3D", t: "2. KINEMATIC IK", l1: "Scale link lengths", l2: "Match end-effectors", l3: "Fix foot skating" },
            { x: 368, c: "#FF6B1A", t: "3. FEASIBILITY", l1: "Check torque/vel", l2: "Reject self-collision", l3: "Curate balanceable" },
            { x: 540, c: "#00E5FF", t: "4. RL TRACKER", l1: "ExBody2 / HOVER", l2: "Physics-valid gait", l3: "Zero-shot on robot" },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x={s.x} y="45" width="154" height="150" rx="8" fill="#121722" stroke={s.c} strokeWidth="2" />
              <text x={s.x + 77} y="74" textAnchor="middle" fill={s.c} fontSize="11" fontWeight="bold" fontFamily="monospace">{s.t}</text>
              <text x={s.x + 77} y="106" textAnchor="middle" fill="#F5F1E8" fontSize="10" fontFamily="monospace">{s.l1}</text>
              <text x={s.x + 77} y="132" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">{s.l2}</text>
              <text x={s.x + 77} y="158" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">{s.l3}</text>
              {i < 3 && (
                <>
                  <line x1={s.x + 154} y1="120" x2={s.x + 170} y2="120" stroke="#F5F1E8" strokeWidth="2" />
                  <polygon points={`${s.x + 168},115 ${s.x + 174},120 ${s.x + 168},125`} fill="#F5F1E8" />
                </>
              )}
            </g>
          ))}
          <text x="360" y="232" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">Kinematic accuracy ≠ dynamic feasibility: physics tracking repairs ZMP &amp; momentum</text>
        </svg>
      );

    case "safety-defense-stack":
      return (
        <svg viewBox="0 0 720 310" className="w-full h-auto rounded-lg bg-[#0B0E14]" role="img" aria-label="Defense-in-depth humanoid safety stack from VLA policy down to hardware Safe Torque Off">
          <title>Defense-in-Depth Humanoid Safety Stack</title>
          <desc>Four concentric/layered safety barriers: VLA policy guardrails, real-time CBF/WBC filter, motor drive current limits, and independent hardware STO under 5 ms.</desc>
          <rect x="0" y="0" width="720" height="310" fill="#0B0E14" />
          {[
            { y: 24, c: "#94A3B8", title: "LAYER 1: LEARNED POLICY & ACTION MONITOR (10–50 Hz)", desc: "OOD detection, stale-latent watchdog, workspace bounding box, chunk abort" },
            { y: 92, c: "#00E5FF", title: "LAYER 2: DETERMINISTIC WBC / CBF SAFETY FILTER (200–1000 Hz)", desc: "Joint position/velocity clamps, self-collision avoidance, ISO/TS 15066 power & force limits" },
            { y: 160, c: "#C6FF3D", title: "LAYER 3: MOTOR DRIVE FIRMWARE LIMITS (10–20 kHz)", desc: "Phase-current ceiling, stator thermal derating (115–125°C), bus over-voltage clamp" },
            { y: 228, c: "#FF6B1A", title: "LAYER 4: INDEPENDENT HARDWARE SAFETY MCU — STO (< 5 ms)", desc: "Dual-channel E-stop + tether/fall interlock cuts MOSFET gate-drive power directly" },
          ].map((layer) => (
            <g key={layer.title}>
              <rect x="30" y={layer.y} width="660" height="56" rx="8" fill="#121722" stroke={layer.c} strokeWidth="2" />
              <text x="50" y={layer.y + 23} fill={layer.c} fontSize="11.5" fontWeight="bold" fontFamily="monospace">{layer.title}</text>
              <text x="50" y={layer.y + 43} fill="#F5F1E8" fontSize="10.5" fontFamily="monospace">{layer.desc}</text>
            </g>
          ))}
        </svg>
      );
  }
}
