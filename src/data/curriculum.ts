import issue1 from "../../content/issues/issue-1.json";
import issue2 from "../../content/issues/issue-2.json";
import issue3 from "../../content/issues/issue-3.json";

export const SITE = "https://humanoidcomic.com";

export interface Balloon {
  speaker: string;
  text: string;
  position?: string;
  style?: string;
}

export interface Panel {
  id: string;
  number: number;
  image: string;
  alt: string;
  sfx?: string;
  balloons: Balloon[];
  devNote: {
    title: string;
    summary: string;
    tradeoff: string;
    reading: { label: string; url: string };
  };
  transcript: string;
  lesson?: string;
  nextIssue?: { label: string; href: string };
}

export interface Issue {
  number: 1 | 2 | 3;
  title: string;
  subtitle: string;
  tagline: string;
  publishedAt: string;
  coverImage: string;
  coverAlt: string;
  teaser: string;
  panels: Panel[];
  recap?: { title: string; items: string[] };
  /** Short keyword phrase used in titles and descriptions. */
  topic: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  ogAlt: string;
  teaches: string[];
}

type RawIssue = {
  title: string;
  subtitle: string;
  publishedAt: string;
  coverImage: string;
  coverAlt: string;
  teaser: string;
  panels: unknown[];
  recap?: { title: string; items: string[] };
};

function makeIssue(raw: RawIssue, extra: Pick<Issue, "number" | "tagline" | "topic" | "seoTitle" | "seoDescription" | "ogImage" | "ogAlt" | "teaches">): Issue {
  return {
    ...extra,
    title: raw.title,
    subtitle: raw.subtitle,
    publishedAt: raw.publishedAt,
    coverImage: raw.coverImage,
    coverAlt: raw.coverAlt,
    teaser: raw.teaser,
    panels: raw.panels as Panel[],
    recap: raw.recap,
  };
}

export const ISSUES: Issue[] = [
  makeIssue(issue1 as RawIssue, {
    number: 1,
    tagline: "Torque, tears, and tolerances.",
    topic: "Humanoid Locomotion, Actuators and Sim-to-Real",
    seoTitle: "Issue #1: First Steps — Humanoid Locomotion, QDD Actuators and Sim-to-Real",
    seoDescription:
      "Read Issue #1 of HUMANOID COMIC: a 12-panel lesson in humanoid robot locomotion and hardware, from quasi-direct-drive hip actuators, ankle impedance and thermal limits to safety interlocks, sim-to-real transfer and terrain perception.",
    ogImage: "/og/issue-1.jpg",
    ogAlt: "HUMANOID COMIC Issue #1: First Steps — humanoid locomotion, actuators and sim-to-real.",
    teaches: [
      "Quasi-direct-drive actuators",
      "Domain randomization",
      "Contact impedance",
      "Actuator thermal limits",
      "Hardware safety interlocks",
      "Sim-to-real transfer",
      "Elevation mapping",
    ],
  }),
  makeIssue(issue2 as RawIssue, {
    number: 2,
    tagline: "Twenty-two joints. One egg. Zero margin for error.",
    topic: "Dexterous Humanoid Hands and Tendon Actuation",
    seoTitle: "Issue #2: Hands Down — The 22-DoF Tendon Hand and the Egg",
    seoDescription:
      "Read Issue #2 of HUMANOID COMIC: a 12-panel lesson in dexterous humanoid hand design, from degrees of freedom, tendon routing and the capstan equation to tactile slip detection and the grip force that lifts an egg.",
    ogImage: "/og/issue-2.jpg",
    ogAlt: "HUMANOID COMIC Issue #2: Hands Down — dexterous tendon-driven humanoid hands.",
    teaches: [
      "Degrees of freedom",
      "Tendon-driven actuation",
      "Capstan equation",
      "Antagonistic tendons",
      "Underactuation and postural synergies",
      "Tactile sensing and slip detection",
      "Friction cone and grip force",
    ],
  }),
  makeIssue(issue3 as RawIssue, {
    number: 3,
    tagline: "Slow plan, fast body.",
    topic: "Humanoid Foundation Models and Whole-Body Control",
    seoTitle: "Issue #3: Two Speeds — Humanoid Foundation Models and Whole-Body Control",
    seoDescription:
      "Read Issue #3 of HUMANOID COMIC: a 12-panel lesson in humanoid robot foundation models and whole-body control, from vision-language-action models, dual-system designs and action chunking to flow matching, FAST tokens, the data pyramid, parallel RL and retargeting.",
    ogImage: "/og/issue-3.jpg",
    ogAlt: "HUMANOID COMIC Issue #3: Two Speeds — humanoid foundation models and whole-body control.",
    teaches: [
      "Vision-language-action models",
      "Dual-system control",
      "Action chunking",
      "Flow matching",
      "FAST action tokenization",
      "Cross-embodiment training",
      "Whole-body reinforcement learning",
      "Motion retargeting",
    ],
  }),
];

export function getIssue(n: number): Issue {
  const issue = ISSUES.find((i) => i.number === n);
  if (!issue) throw new Error(`Unknown issue ${n}`);
  return issue;
}

export function issuePath(n: number): string {
  return `/issue-${n}/`;
}

const SLUG_WORDS: Record<string, string> = {};

export function panelSlug(panel: Panel): string {
  const base = panel.image.replace("/art/", "");
  const topic = base.replace(/^i\d-panel-\d+-/, "").replace(/^p\d+-/, "");
  void SLUG_WORDS;
  return `panel-${String(panel.number).padStart(2, "0")}-${topic}`;
}

export function panelPath(issueNumber: number, panel: Panel): string {
  return `/issue-${issueNumber}/${panelSlug(panel)}/`;
}

export function panelAnchor(panel: Panel): string {
  return `panel-${panel.number}`;
}

/** Short scene name taken from the transcript heading, e.g. "Dawn in the robotics garage". */
export function panelScene(panel: Panel): string {
  const m = panel.transcript.match(/^Panel \d+ \(([^)]+)\)/);
  return m ? m[1] : `Panel ${panel.number}`;
}

export interface PanelRef {
  issue: Issue;
  panel: Panel;
}

export function findPanel(issueNumber: number, panelNumber: number): PanelRef {
  const issue = getIssue(issueNumber);
  const panel = issue.panels.find((p) => p.number === panelNumber);
  if (!panel) throw new Error(`Unknown panel ${issueNumber}/${panelNumber}`);
  return { issue, panel };
}

export function allPanels(): PanelRef[] {
  return ISSUES.flatMap((issue) => issue.panels.map((panel) => ({ issue, panel })));
}

export function lessonText(panel: Panel): string {
  return panel.lesson ?? panel.devNote.summary;
}

export interface Topic {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  panels: [number, number][];
  ogImage: string;
  ogAlt: string;
  art: string;
  artAlt: string;
}

export const TOPICS: Topic[] = [
  {
    slug: "humanoid-locomotion-and-balance",
    name: "Humanoid Locomotion and Balance",
    seoTitle: "Humanoid Locomotion and Balance: Actuators, Ankle Impedance and Terrain",
    description:
      "How a humanoid robot learns to stand, walk and recover: quasi-direct-drive actuators, ankle stiffness and contact impedance, knee posture, thermal limits, elevation mapping and compliant foot strikes, taught panel by panel in Issue #1.",
    panels: [[1, 1], [1, 4], [1, 5], [1, 7], [1, 10], [1, 11]],
    ogImage: "/og/topic-humanoid-locomotion-and-balance.jpg",
    ogAlt: "Humanoid locomotion and balance lessons from HUMANOID COMIC Issue #1.",
    art: "/art/p02-walking-breakthrough",
    artAlt: "Bipedal humanoid robot ORI taking its first outdoor steps on wet gravel outside a glass-walled lab while the engineering team cheers behind the glass.",
  },
  {
    slug: "humanoid-actuators-power-and-safety",
    name: "Humanoid Actuators, Power and Safety",
    seoTitle: "Humanoid Actuators, Power and Safety: QDD Drives, Thermal Limits and E-Stops",
    description:
      "The hardware underneath a walking humanoid: quasi-direct-drive hip actuators, continuous versus peak torque and stator heating, swappable torso batteries, hardware safety interlocks, tether hazards and serviceable soft-shell industrial design.",
    panels: [[1, 1], [1, 3], [1, 5], [1, 6], [1, 7], [1, 8]],
    ogImage: "/og/topic-humanoid-actuators-power-and-safety.jpg",
    ogAlt: "Humanoid actuators, power and safety lessons from HUMANOID COMIC Issue #1.",
    art: "/art/p07-failure-thermal",
    artAlt: "Comic-relief thermal-overload failure panel showing glowing magenta heat and smoke rising from an overheated hip actuator while a mortified Sam holds a fire extinguisher.",
  },
  {
    slug: "dexterous-hands-and-tendon-actuation",
    name: "Dexterous Hands and Tendon Actuation",
    seoTitle: "Dexterous Humanoid Hands: Degrees of Freedom, Tendon Drives and the Capstan Equation",
    description:
      "Dexterous humanoid hand design from Issue #2: why a hand needs 22 degrees of freedom, tendon drive versus motors in the joints, tendon routing and the capstan equation, pretension, antagonistic 2n and n+1 tendons, underactuation and postural synergies.",
    panels: [[2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [2, 12]],
    ogImage: "/og/topic-dexterous-hands-and-tendon-actuation.jpg",
    ogAlt: "Dexterous humanoid hands and tendon actuation lessons from HUMANOID COMIC Issue #2.",
    art: "/art/i2-panel-03-tendon-routing",
    artAlt: "Close-up of Sam threading a glowing tendon through the pulleys of a cutaway robotic finger and forearm with tweezers and a magnifier.",
  },
  {
    slug: "tactile-sensing-and-grip-force",
    name: "Tactile Sensing and Grip Force",
    seoTitle: "Humanoid Tactile Sensing and Grip Force: Slip Detection and the Friction Cone",
    description:
      "How a humanoid hand holds a fragile object: joint encoders and tendon tension sensing, fingertip tactile arrays, incipient slip detection and grip-force reflexes, and the friction cone that sets the minimum grip force for lifting an egg.",
    panels: [[2, 7], [2, 8], [2, 9], [2, 10], [2, 12], [1, 12]],
    ogImage: "/og/topic-tactile-sensing-and-grip-force.jpg",
    ogAlt: "Humanoid tactile sensing and grip force lessons from HUMANOID COMIC Issue #2.",
    art: "/art/p03-hand-closeup",
    artAlt: "Macro close-up of a 22-DoF tendon-driven humanoid hand delicately holding a raw egg with glowing cyan and orange tactile pressure heat-map overlays on the fingertips.",
  },
  {
    slug: "humanoid-foundation-models",
    name: "Humanoid Foundation Models and VLAs",
    seoTitle: "Humanoid Foundation Models: VLA Policies, Dual Systems, Action Chunking and Flow Matching",
    description:
      "The robot brain of current humanoids, from Issue #3: end-to-end policies, vision-language-action models, slow System 2 and fast System 1 designs, action chunking, diffusion and flow-matching action heads, FAST action tokens, the data pyramid and latency budgets.",
    panels: [[3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [3, 7], [3, 10], [3, 12]],
    ogImage: "/og/topic-humanoid-foundation-models.jpg",
    ogAlt: "Humanoid foundation model and VLA lessons from HUMANOID COMIC Issue #3.",
    art: "/art/i3-panel-03-dual-system",
    artAlt: "Dual-system robot brain: a calm glowing cyan brain hologram above ORI's head takes in the scene and a speech ribbon, and a single beam of light streams down into a fast orange control module in ORI's chest that pulses out to the limbs, while Kenji and Priya point.",
  },
  {
    slug: "whole-body-control-and-sim-to-real",
    name: "Whole-Body Control and Sim-to-Real",
    seoTitle: "Humanoid Whole-Body Control and Sim-to-Real: Parallel RL, Domain Randomization and Distillation",
    description:
      "Training humanoid whole-body controllers that survive the real world: reinforcement learning across thousands of parallel simulated robots, domain randomization, teacher-student distillation, the sim-to-real gap, and safety layers and evaluation.",
    panels: [[1, 2], [1, 9], [2, 11], [3, 8], [3, 11]],
    ogImage: "/og/topic-whole-body-control-and-sim-to-real.jpg",
    ogAlt: "Humanoid whole-body control and sim-to-real lessons from HUMANOID COMIC.",
    art: "/art/p05-sim2real-split",
    artAlt: "Vertical split-panel illustration: on the left, a glowing cyan digital twin sprints across a perfect simulation grid; on the right, the real humanoid ORI slips on a spilled coffee puddle.",
  },
  {
    slug: "motion-retargeting",
    name: "Human Motion Imitation and Retargeting",
    seoTitle: "Humanoid Motion Retargeting: Turning Human Motion Capture into Robot Motion",
    description:
      "How human motion capture becomes whole-body motion a humanoid can perform: retargeting human keypoints and joint rotations onto the robot's morphology, filtering infeasible motions, and tracking the retargeted references with a learned controller.",
    panels: [[3, 9], [3, 8], [3, 12]],
    ogImage: "/og/topic-motion-retargeting.jpg",
    ogAlt: "Humanoid motion retargeting lessons from HUMANOID COMIC Issue #3.",
    art: "/art/i3-panel-09-mocap-retarget",
    artAlt: "Sam in a black motion-capture suit with reflective markers holds a dynamic pose with one leg lifted, while ORI mirrors the same pose beside Sam, with glowing cyan skeleton lines mapping Sam's joints onto ORI's joints; Leo watches with a tablet.",
  },
];

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function topicsForPanel(issueNumber: number, panelNumber: number): Topic[] {
  return TOPICS.filter((t) => t.panels.some(([i, p]) => i === issueNumber && p === panelNumber));
}

export function topicPanels(topic: Topic): PanelRef[] {
  return topic.panels.map(([i, p]) => findPanel(i, p));
}

export interface Reference {
  label: string;
  url: string;
  panels: PanelRef[];
}

export function allReferences(): Reference[] {
  const map = new Map<string, Reference>();
  for (const ref of allPanels()) {
    const { label, url } = ref.panel.devNote.reading;
    const existing = map.get(url);
    if (existing) existing.panels.push(ref);
    else map.set(url, { label, url, panels: [ref] });
  }
  return [...map.values()];
}

export function referencesFor(panels: PanelRef[]): Reference[] {
  const map = new Map<string, Reference>();
  for (const ref of panels) {
    const { label, url } = ref.panel.devNote.reading;
    const existing = map.get(url);
    if (existing) existing.panels.push(ref);
    else map.set(url, { label, url, panels: [ref] });
  }
  return [...map.values()];
}
