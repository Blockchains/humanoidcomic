export interface SeriesIssue {
  id: string;
  number: number;
  title: string;
  status: "live" | "coming-soon";
  cover: string;
  alt: string;
  tagline: string;
  summary: string;
  topics: string[];
  specNote: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  tagline: string;
  image: string;
  alt: string;
  accent: "cyan" | "orange" | "lime" | "magenta";
  favoriteFailure: string;
  signatureTool: string;
  stats: { label: string; value: number }[];
  evolution?: { stage: string; desc: string }[];
}

export interface BlueprintHotspot {
  id: string;
  label: string;
  category: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  panelIndex: number; // 0-based index in Issue #1
  summary: string;
  options: string[];
  specLabel: string;
}

export interface TimelineStop {
  year: string;
  title: string;
  capability: string;
  image: string;
  alt: string;
  summary: string;
  milestone: string;
  isConcept: boolean;
}

export interface BuildNoteItem {
  id: string;
  issueRef: string;
  title: string;
  subtitle: string;
  summary: string;
  tradeoffs: { pro: string; con: string }[];
  diagramType: "qdd-vs-harmonic" | "tendon-vs-direct" | "sim2real-loop";
}

export interface FailOfMonthItem {
  id: string;
  code: string;
  title: string;
  subsystem: string;
  image: string;
  alt: string;
  whatHappened: string;
  lesson: string;
}

export const FUTURE_SPECS_TICKER = [
  "CONCEPT // 40+ DoF DUAL-HAND MANIPULATION",
  "CONCEPT // 8-HOUR HOT-SWAP TORSO BATTERY",
  "CONCEPT // WHOLE-BODY FOUNDATION POLICY",
  "CONCEPT // <5 ms HARDWARE SAFETY INTERLOCK",
  "CONCEPT // SUB-MILLIMETER TACTILE FINGERTIP SKIN",
  "CONCEPT // QUASI-DIRECT-DRIVE BACKDRIVABLE HIPS",
  "CONCEPT // 2-LATCH FIELD-REPAIRABLE SOFT SHELL",
];

export const SERIES_ISSUES: SeriesIssue[] = [
  {
    id: "issue-1",
    number: 1,
    title: "First Steps",
    status: "live",
    cover: "/art/p01-cover-issue1",
    alt: "Issue #1 First Steps cover: six-person diverse engineering team around half-assembled humanoid ORI on a steel gantry.",
    tagline: "Torque, tears, and tolerances.",
    summary: "The team pulls ORI off the gantry to walk outdoors on wet gravel—fighting ankle chatter, a 118°C hip stator alert, and a rogue power cable.",
    topics: ["QDD Actuators", "Sim-to-Real", "Thermal Limits"],
    specNote: "12 panels • Dev Mode annotations included",
  },
  {
    id: "issue-2",
    number: 2,
    title: "Hands Down",
    status: "live",
    cover: "/art/i2-panel-12-egg-lifted",
    alt: "Issue #2 Hands Down cover: ORI lifts a brown egg between its tendon-driven fingers while the engineering crew cheers.",
    tagline: "Twenty-two joints. One egg. Zero margin for error.",
    summary: "Dexterous hands, tactile fingertip skin, and the midnight lab showdown over forearm tendon routing versus miniature direct-drive.",
    topics: ["22-DoF Hands", "Tactile Skin", "Tendon Routing"],
    specNote: "12 panels • Dev Mode and lesson notes included",
  },
  {
    id: "issue-3",
    number: 3,
    title: "Two Speeds",
    status: "live",
    cover: "/art/i3-panel-12-bowl-delivered",
    alt: "Issue #3 Two Speeds cover: ORI walks across the robotics lab carrying a bowl with the egg inside while the engineering crew cheers.",
    tagline: "Slow plan, fast body.",
    summary: "ORI must understand \"put the egg in the bowl and bring it to Sam\" and stay balanced doing it: vision-language-action models, slow and fast systems, action chunks, robot data and whole-body control.",
    topics: ["VLA Models", "Action Chunking", "Whole-Body Control"],
    specNote: "12 panels • Dev Mode and lesson notes included",
  },
  {
    id: "issue-4",
    number: 4,
    title: "The Fleet",
    status: "coming-soon",
    cover: "/art/p06-fleet-control",
    alt: "Issue #4 The Fleet cover: fleet control room with a curved wall of screens showing 100 humanoids coordinating in a warehouse.",
    tagline: "One robot is a demo. A hundred is an ops problem.",
    summary: "Fleet learning, optical safety light curtains, human-robot handoffs, and keeping 100 humanoids running smoothly on a live floor.",
    topics: ["Fleet Ops", "Safety Zones", "Shared Autonomy"],
    specNote: "Coming soon • Preview teaser",
  },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: "ada",
    name: "Ada Okafor",
    role: "Lead Mechatronics",
    tagline: "Pragmatic builder who never walks past a loose bolt without a torque wrench.",
    image: "/art/p11-char-ada",
    alt: "Character turnaround sheet for Ada Okafor, Lead Mechatronics engineer, holding a steel torque wrench.",
    accent: "orange",
    favoriteFailure: "Stripped an M6 titanium hip carrier 20 minutes before an investor walk-through—machined a steel spline insert by midnight.",
    signatureTool: "18 N·m click-type torque wrench",
    stats: [
      { label: "Structural Intuition", value: 96 },
      { label: "Patience for Loose Wires", value: 18 },
      { label: "Field-Repair Speed", value: 94 },
    ],
  },
  {
    id: "kenji",
    name: "Kenji Mori",
    role: "Controls & RL",
    tagline: "Caffeinated policy researcher who trusts the simulator about 12% too much.",
    image: "/art/p11-char-kenji",
    alt: "Character turnaround sheet for Kenji Mori, Controls and RL researcher, holding a coffee mug and tablet.",
    accent: "cyan",
    favoriteFailure: "Reward-hacked a bipedal sprint policy that learned to launch itself horizontally into the drywall at 3.2 m/s.",
    signatureTool: "4,096 parallel GPU envs + double espresso",
    stats: [
      { label: "Reward Shaping", value: 93 },
      { label: "Sim Optimism", value: 99 },
      { label: "Sleep Hygiene", value: 24 },
    ],
  },
  {
    id: "priya",
    name: "Priya Raman",
    role: "Perception & Foundation Models",
    tagline: "The team's calm voice—sees the world in 60 Hz depth maps and grounded affordances.",
    image: "/art/p11-char-priya",
    alt: "Character turnaround sheet for Priya Raman, Perception and Foundation Models lead, holding a multi-camera depth rig.",
    accent: "cyan",
    favoriteFailure: "Early vision-language planner misclassified a glossy floor reflection as a second staircase and politely paused for 11 minutes.",
    signatureTool: "Calibrated stereo RGB-D + IMU fusion rig",
    stats: [
      { label: "Sensor Calibration", value: 97 },
      { label: "Calm Under Smoke", value: 95 },
      { label: "Sim-Gap Skepticism", value: 91 },
    ],
  },
  {
    id: "leo",
    name: "Leo Vargas",
    role: "Industrial Design",
    tagline: "Fights relentlessly for human-centered form, readable posture, and zero uncanny valley.",
    image: "/art/p11-char-leo",
    alt: "Character turnaround sheet for Leo Vargas, Industrial Designer, holding a clay humanoid head maquette.",
    accent: "lime",
    favoriteFailure: "Printed a gorgeous matte-ivory chest cowl that looked amazing—until it blocked 80% of the torso cooling intake.",
    signatureTool: "Clay sculpting rakes & quarter-turn latches",
    stats: [
      { label: "Ergonomic Empathy", value: 96 },
      { label: "Uncanny-Valley Radar", value: 98 },
      { label: "Fastener Tolerance", value: 30 },
    ],
  },
  {
    id: "sam",
    name: 'Sam "Fuse" Delacroix',
    role: "Embedded & Power Systems",
    tagline: "Fearless hardware tinkerer who thinks in watts, bus inductance, and clean E-stop relays.",
    image: "/art/p11-char-sam",
    alt: "Character turnaround sheet for Sam Fuse Delacroix, Embedded and Power Systems engineer, holding a swappable battery pack.",
    accent: "magenta",
    favoriteFailure: "Earned the nickname \"Fuse\" after a regenerative braking spike popped three bench supplies in a single afternoon.",
    signatureTool: "Differential scope probe & CO₂ extinguisher",
    stats: [
      { label: "Power Density", value: 95 },
      { label: "E-Stop Reflexes", value: 98 },
      { label: "Labeling Cables", value: 42 },
    ],
  },
  {
    id: "ori",
    name: "ORI",
    role: "Humanoid Prototype (Mk I → Mk III)",
    tagline: "Learns, wobbles, overheats, and grows across every issue alongside the crew.",
    image: "/art/p11-char-ori",
    alt: "Character evolution sheet showing humanoid prototype ORI across three stages from tethered aluminum frame to sleek matte-white modular humanoid.",
    accent: "cyan",
    favoriteFailure: "Snagged its own umbilical cord on step four—immediately motivating the crew to finish the swappable torso battery.",
    signatureTool: "34-DoF body (concept target) + cyan gaze bar",
    stats: [
      { label: "Gait Resilience", value: 78 },
      { label: "Egg-Holding Nerve", value: 64 },
      { label: "Dry Humor", value: 89 },
    ],
    evolution: [
      { stage: "Stage 1 — Tethered Frame", desc: "Bare aluminum skeleton, bench power umbilical, raw encoder telemetry." },
      { stage: "Stage 2 — Lab Prototype", desc: "Half-shelled torso, glowing cyan visor bar, untethered 48V pack." },
      { stage: "Stage 3 — Field Concept", desc: "Repairable soft-touch modular panels, 22-DoF tactile hands (concept)." },
    ],
  },
];

export const BLUEPRINT_HOTSPOTS: BlueprintHotspot[] = [
  {
    id: "perception",
    label: "Perception Head",
    category: "SENSORS",
    x: 50,
    y: 13,
    panelIndex: 9,
    summary: "Wide-baseline stereo RGB-D cameras, low-light IMU-synced global shutter, and directional microphone array for human speech localization.",
    options: ["Multi-camera 60 Hz depth", "Audio beamforming", "Cyan gaze-intent bar"],
    specLabel: "CONCEPT // 60 Hz RGB-D + AUDIO",
  },
  {
    id: "compute",
    label: "Onboard Compute & Safety MCU",
    category: "AVIONICS",
    x: 50,
    y: 28,
    panelIndex: 5,
    summary: "Split architecture: high-throughput AI accelerator runs vision-language and RL policies while an isolated real-time safety MCU enforces torque limits and <5 ms E-stop.",
    options: ["Onboard AI accelerator", "Isolated safety MCU", "Deterministic 500 Hz CAN-FD"],
    specLabel: "CONCEPT // DUAL-DOMAIN COMPUTE",
  },
  {
    id: "power",
    label: "Swappable Battery Torso",
    category: "POWER",
    x: 50,
    y: 42,
    panelIndex: 7,
    summary: "Center-of-mass 48V quick-swap battery cartridge with capacitor hot-swap bridge and ducted aluminum thermal path.",
    options: ["15-sec cartridge swap", "Hot-swap compute bridge", "Ducted thermal channel"],
    specLabel: "CONCEPT // 48V HOT-SWAP PACK",
  },
  {
    id: "skin",
    label: "Soft-Touch Modular Shell",
    category: "INDUSTRIAL DESIGN",
    x: 34,
    y: 35,
    panelIndex: 2,
    summary: "Compliant polymer outer panels designed to eliminate pinch points, signal approachable intent, and pop off with quarter-turn latches for 2-minute repairs.",
    options: ["Pinch-safe joint covers", "Quarter-turn service latches", "Washable modular panels"],
    specLabel: "CONCEPT // FIELD-REPAIRABLE",
  },
  {
    id: "hands",
    label: "Dexterous Tactile Hands",
    category: "MANIPULATION",
    x: 75,
    y: 52,
    panelIndex: 11,
    summary: "Concept 22-DoF forearm-tendon hands paired with multi-axis tactile fingertip arrays for compliant grasping of fragile objects like eggs or glassware.",
    options: ["Braided tendon routing", "Fingertip force heat map", "Compliant silicone pads"],
    specLabel: "CONCEPT // 22-DoF TACTILE",
  },
  {
    id: "actuators",
    label: "Hip & Knee Actuators",
    category: "MECHATRONICS",
    x: 54,
    y: 66,
    panelIndex: 0,
    summary: "Quasi-direct-drive (QDD) planetary modules for high-impact transparency at hips and knees, compared against series-elastic options for energy storage.",
    options: ["Quasi-direct-drive (6:1–10:1)", "Series-elastic trade-off", "Active stator thermistors"],
    specLabel: "CONCEPT // QDD & SEA OPTIONS",
  },
];

export const TIMELINE_STOPS: TimelineStop[] = [
  {
    year: "2026",
    title: "Robust Outdoor Balance",
    capability: "Locomotion",
    image: "/art/p02-walking-breakthrough",
    alt: "ORI walking outdoors on wet gravel outside the lab.",
    summary: "Untethered bipedal walking across wet gravel, curbs, and unexpected slips using proprioceptive RL policies.",
    milestone: "Zero-tether outdoor traversal",
    isConcept: true,
  },
  {
    year: "2027",
    title: "Fragile Manipulation",
    capability: "Dexterous Hands",
    image: "/art/p03-hand-closeup",
    alt: "22-DoF tendon-driven hand delicately holding a raw egg.",
    summary: "High-DoF tendon and direct-drive hands with closed-loop tactile feedback handling deformable and brittle objects.",
    milestone: "Closed-loop force grasping",
    isConcept: true,
  },
  {
    year: "2028",
    title: "Approachable Form & Safety",
    capability: "Industrial Design",
    image: "/art/p08-design-studio",
    alt: "Industrial designer sketching friendly soft-shell humanoid forms.",
    summary: "Soft-touch, pinch-safe modular shells and legible gaze/posture cues built for close human collaboration.",
    milestone: "Human-centered soft shells",
    isConcept: true,
  },
  {
    year: "2029",
    title: "Language-to-Action",
    capability: "Foundation Models",
    image: "/art/p04-exploded-view",
    alt: "Exploded view of onboard perception and compute stack.",
    summary: "Onboard vision-language-action policies translating plain spoken instructions into grounded multi-step manipulation.",
    milestone: "Real-time onboard VLA",
    isConcept: true,
  },
  {
    year: "2031",
    title: "Long-Horizon Autonomy",
    capability: "Self-Sustaining Ops",
    image: "/art/t-2031-autonomy",
    alt: "ORI autonomously swapping its own battery pack at a charging dock.",
    summary: "Multi-hour task recovery, self-diagnostics, and autonomous hot-swap battery docking without human babysitting.",
    milestone: "Autonomous shift handoff",
    isConcept: true,
  },
  {
    year: "2032",
    title: "Fleet Learning",
    capability: "Shared Intelligence",
    image: "/art/p06-fleet-control",
    alt: "Fleet control room monitoring 100 humanoids in a warehouse.",
    summary: "Verified policy updates shared across hundred-unit fleets with human supervisors overseeing edge cases.",
    milestone: "100-unit coordinated ops",
    isConcept: true,
  },
  {
    year: "2033",
    title: "Mass Manufacturing",
    capability: "Industrial Scale",
    image: "/art/p10-factory-future",
    alt: "Humanoids and humans working together on a gigafactory assembly line.",
    summary: "Standardized modular actuators and safety light-curtain cells bring unit costs down through repeatable manufacturing.",
    milestone: "Modular high-volume lines",
    isConcept: true,
  },
  {
    year: "2035",
    title: "Trusted Home Deployment",
    capability: "Everyday Assistance",
    image: "/art/p09-home-future",
    alt: "Humanoid ORI helping an older adult in a sunlit kitchen.",
    summary: "Quiet, low-force, privacy-respecting household assistants supporting aging-in-place and daily chores.",
    milestone: "Certified home safety",
    isConcept: true,
  },
];

export const BUILD_NOTES: BuildNoteItem[] = [
  {
    id: "note-actuators",
    issueRef: "Issue #1 • Panels 1, 5 & 7",
    title: "Why Quasi-Direct-Drive Beats High Gearing on Concrete",
    subtitle: "Reflected inertia scales with the square of the gear ratio (N²).",
    summary: "A 100:1 harmonic drive delivers huge static torque in a tiny package, but its reflected rotor inertia makes every heel strike feel like a sledgehammer to the gear teeth. Low-ratio 6:1–10:1 QDD actuators let the motor backdrive naturally—at the cost of higher copper I²R heat during deep crouches.",
    tradeoffs: [
      { pro: "Transparent impact absorption & accurate motor-current torque sensing", con: "Higher continuous current draw when holding bent-knee poses" },
      { pro: "Fewer fragile teeth & simpler planetary serviceability", con: "Larger motor diameter needed at hips and knees" },
    ],
    diagramType: "qdd-vs-harmonic",
  },
  {
    id: "note-hands",
    issueRef: "Issue #2 Preview • Panel 12",
    title: "Why Hands Are Still the Hardest 5% of the Robot",
    subtitle: "Packing 20+ degrees of freedom, force sensing, and heat rejection into human palm volume.",
    summary: "Put motors inside the fingers and they become bulky and weak; move motors into the forearm via braided tendons and you immediately inherit capstan friction, tendon creep, and wrist-routing headaches. Real teams constantly trade dexterity against reliability.",
    tradeoffs: [
      { pro: "Tendon drive keeps fingers slim, light, and compliant on contact", con: "Tendon stretch, hysteresis, and tricky field replacement" },
      { pro: "Direct/linkage drive stays calibrated and crisp", con: "Heavier fingertips and fewer independent joints" },
    ],
    diagramType: "tendon-vs-direct",
  },
  {
    id: "note-sim2real",
    issueRef: "Issue #1 • Panels 2 & 9",
    title: "The Sim-to-Real Gap Is Mostly Latency and Friction",
    subtitle: "Why a policy that clears 4 million simulated steps still slips on spilled espresso.",
    summary: "Perfect physics engines rarely include 18 ms CAN-bus jitter, cold rubber sole durometer shifts, or unmodeled cable drag. Domain randomization bridges the gap—provided you randomize the things that actually break on hardware instead of turning the gait into a stiff shuffle.",
    tradeoffs: [
      { pro: "Randomized friction & delay produces fast ankle-recovery reflexes", con: "Excessive randomization wastes energy and lowers peak speed" },
      { pro: "System identification narrows the gap cleanly", con: "Hardware wear drifts parameters every few hundred hours" },
    ],
    diagramType: "sim2real-loop",
  },
];

export const FAIL_OF_MONTH: FailOfMonthItem[] = [
  {
    id: "fail-1",
    code: "INC-042",
    title: "The 118°C Espresso Crouch",
    subsystem: "Hip Actuator Thermal",
    image: "/art/p07-failure-thermal",
    alt: "Thermal-overload alert and smoke wisps rising from an overheated hip actuator.",
    whatHappened: "Left the current limit at 45 A while ORI held a deep 38° crouch waiting for a camera calibration script. Stator thermistors tripped right as the magic smoke appeared.",
    lesson: "Enforce hardware-level I²t thermal derating on the motor controller—never rely solely on the high-level policy.",
  },
  {
    id: "fail-2",
    code: "INC-039",
    title: "Self-Tripped by the Umbilical",
    subsystem: "Lab Tether Ops",
    image: "/art/i1-panel-06-cable-snag",
    alt: "ORI pitching forward after a power cable snags its ankle.",
    whatHappened: "Bench power cable looped cleanly around the left ankle encoder housing on step four. Hardware safety MCU cut gate-drive power in 3.2 ms.",
    lesson: "Overhead swivel booms or untethered hot-swap packs pay for themselves on day one.",
  },
  {
    id: "fail-3",
    code: "INC-031",
    title: "MuJoCo Doesn't Model Spilled Coffee",
    subsystem: "Controls & RL",
    image: "/art/p05-sim2real-split",
    alt: "Split panel showing digital twin vs real robot slipping on spilled coffee.",
    whatHappened: "Policy trained with minimum friction μ = 0.6 met a freshly mopped concrete patch plus espresso at μ ≈ 0.18. Dramatic split-step ensued.",
    lesson: "Always include low-friction impulse patches and asymmetric foot-slip curricula in locomotion training.",
  },
];

export const NEXT_ARC_OPTIONS = [
  { id: "arc-tactile-skin", label: "Full-Body Tactile Skin & Safe Hugging", detail: "Capacitive + piezoresistive arrays across arms and torso" },
  { id: "arc-thermal-summer", label: "40°C Warehouse Heatwave Test", detail: "Liquid vs. air cooling loops under continuous 8-hour duty" },
  { id: "arc-repair-bay", label: "The 10-Minute Field Repair Challenge", detail: "Swapping a knee actuator with one hex key and zero recalibration" },
  { id: "arc-voice-vla", label: "Kitchen Chaos: Ambiguous Human Prompts", detail: "When \"hand me that thing\" tests multimodal grounding" },
];
