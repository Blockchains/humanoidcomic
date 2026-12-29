// Generates sitemap.xml, RSS, Atom, JSON Feed, llms.txt and llms-full.txt from the issue content.
import fs from "node:fs";

const SITE = "https://humanoidcomic.com";
const LASTMOD = "2026-12-29";
const issues = [1, 2, 3].map((n) => JSON.parse(fs.readFileSync(`content/issues/issue-${n}.json`, "utf8")));
const issueMeta = {
  1: { topic: "Humanoid Locomotion, Actuators and Sim-to-Real", og: "/og/issue-1.jpg" },
  2: { topic: "Dexterous Humanoid Hands and Tendon Actuation", og: "/og/issue-2.jpg" },
  3: { topic: "Humanoid Foundation Models and Whole-Body Control", og: "/og/issue-3.jpg" },
};

const magazineArticles = [
  ["dynamic-balance-and-locomotion", "Dynamic Balance and Bipedal Locomotion: From ZMP and Capture Point to Centroidal MPC and RL", "LIPM, ZMP, Capture Point (DCM), Centroidal MPC vs. RL, ankle impedance, knee singularity, and granular terrain locomotion."],
  ["humanoid-actuator-design", "Humanoid Actuator Design: Quasi-Direct-Drive vs. Harmonic Drives, Reflected Inertia, and Thermal Envelopes", "QDD vs. strain-wave/harmonic vs. linear roller-screw drives, reflected inertia N^2 I_m, motor constant K_m, copper losses, and stator thermal RC limits."],
  ["sim-to-real-and-domain-randomization", "Closing the Sim-to-Real Gap: Domain Randomization, System Identification, and Latency Modeling", "Reality gap taxonomy, 15-25 ms latency randomization, RMA online adaptation, system ID, and real-to-sim delta models."],
  ["dexterous-hands-and-tendon-mechanics", "Dexterous Humanoid Hands and Tendon Mechanics: Capstan Friction, Pretension, and 2n vs. n+1 Routing", "22-DoF hand kinematics, remote tendon vs. direct drive, Euler-Eytelwein capstan friction, pretension, 2n vs. n+1 routing, and postural synergies."],
  ["tactile-sensing-and-slip-detection", "Tactile Sensing, Joint Encoders, and Incipient Slip Detection for Dexterous Manipulation", "GelSight, DIGIT, Hall-effect and piezoresistive tactile arrays, joint encoders, Cattaneo-Mindlin incipient slip, and 500 Hz grip reflexes."],
  ["grasp-force-control-and-the-egg-problem", "Grasp Force Control: Coulomb Friction Cones, Impedance Control, and the Fragile-Object Problem", "Grasp matrix nullspace, Coulomb friction cones, Hogan impedance control, and avian eggshell fracture mechanics."],
  ["vision-language-action-models", "Vision-Language-Action (VLA) Models: From Modular Robotics Pipelines to End-to-End Foundation Policies", "Modular Sense-Plan-Act limits, RT-2 co-fine-tuning, OpenVLA, Octo, pi0, and semantic grounding failure modes."],
  ["dual-system-architectures-and-latency", "Dual-System Humanoid Architectures and Real-Time Latency Budgets: System 2 Planning Meets System 1 Control", "Figure Helix (7-9 Hz / 200 Hz), NVIDIA GR00T N1 (10 Hz / 120 Hz), pi0 (73 ms inference), end-to-end latency budgets, and stale-latent watchdogs."],
  ["action-representations-chunking-diffusion-fast", "Action Representations for High-Frequency Control: Action Chunking, Diffusion, Flow Matching, and FAST Tokenization", "Covariate shift O(eT^2), ACT chunking, Diffusion Policy, pi0 Conditional Flow Matching, and FAST DCT+BPE tokenization."],
  ["humanoid-data-pyramid-and-cross-embodiment", "The Humanoid Data Pyramid: Teleoperation, Egocentric Human Video, Synthetic Data, and Cross-Embodiment Learning", "3-tier data pyramid, Open X-Embodiment, DROID, Ego4D, UMI handheld collection, and inverse-dynamics latent action pretraining."],
  ["whole-body-rl-and-teacher-student-distillation", "Whole-Body Humanoid Control with RL: Massively Parallel Simulation and Teacher-Student Distillation", "Isaac Lab/MJX 4,096+ GPU parallel envs, PPO reward shaping, terrain curricula, Asymmetric Actor-Critic, and DAgger distillation."],
  ["human-motion-retargeting-and-imitation", "Human Motion Retargeting and Imitation: Mapping Human Kinematics to Humanoid Hardware", "SMPL kinematic IK, foot-skate removal, AMASS feasibility curation, ExBody2, OmniH2O, HOVER, and BeyondMimic."],
  ["safety-hardware-interlocks-and-evaluation", "Humanoid Safety, Hardware Interlocks, Failure Modes, and Rigorous Evaluation", "IEC 61508, ISO 10218, ISO/TS 15066, ISO/CD 25785-1, <5 ms hardware STO interlocks, SIMPLER, and Wilson 95% confidence intervals."],
];

const topics = [
  ["humanoid-locomotion-and-balance", "Humanoid Locomotion and Balance"],
  ["humanoid-actuators-power-and-safety", "Humanoid Actuators, Power and Safety"],
  ["dexterous-hands-and-tendon-actuation", "Dexterous Hands and Tendon Actuation"],
  ["tactile-sensing-and-grip-force", "Tactile Sensing and Grip Force"],
  ["humanoid-foundation-models", "Humanoid Foundation Models and VLAs"],
  ["whole-body-control-and-sim-to-real", "Whole-Body Control and Sim-to-Real"],
  ["motion-retargeting", "Human Motion Imitation and Retargeting"],
];
const slug = (p) => `panel-${String(p.number).padStart(2, "0")}-${p.image.replace("/art/", "").replace(/^i\d-panel-\d+-/, "").replace(/^p\d+-/, "")}`;
const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lesson = (p) => p.lesson ?? p.devNote.summary;

// ---------- sitemap ----------
const urls = [];
urls.push({ loc: "/", pri: "1.0", images: [["/og-cover.jpg", "HUMANOID COMIC cover: the engineering team around humanoid prototype ORI on a gantry"], ...issues.map((d) => [d.panels[0].image + ".jpg", d.panels[0].alt])] });
for (const d of issues) {
  urls.push({ loc: `/issue-${d.number}/`, pri: "0.9", images: [[issueMeta[d.number].og, `HUMANOID COMIC Issue #${d.number}: ${d.title}`], ...d.panels.map((p) => [p.image + ".jpg", p.alt])] });
  for (const p of d.panels) urls.push({ loc: `/issue-${d.number}/${slug(p)}/`, pri: "0.7", images: [[p.image + ".jpg", p.alt]] });
}
urls.push({ loc: "/magazine/", pri: "0.9", images: [["/og/magazine.jpg", "HUMANOID COMIC MAGAZINE"]] });
for (const [s, title] of magazineArticles) urls.push({ loc: `/magazine/${s}/`, pri: "0.85", images: [[`/og/magazine-${s}.jpg`, title]] });
urls.push({ loc: "/learn/", pri: "0.8", images: [["/og/learn.jpg", "HUMANOID COMIC learning hub"]] });
for (const [s, name] of topics) urls.push({ loc: `/learn/${s}/`, pri: "0.8", images: [[`/og/topic-${s}.jpg`, name]] });
urls.push({ loc: "/glossary/", pri: "0.7", images: [["/og/glossary.jpg", "Humanoid robotics glossary"]] });
urls.push({ loc: "/references/", pri: "0.6", images: [["/og/references.jpg", "HUMANOID COMIC references"]] });
urls.push({ loc: "/press/", pri: "0.5" }, { loc: "/accessibility/", pri: "0.3" }, { loc: "/license/", pri: "0.3" });

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE}${u.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <priority>${u.pri}</priority>${(u.images ?? [])
      .map(([src, alt]) => `
    <image:image>
      <image:loc>${SITE}${src}</image:loc>
      <image:title>${xml(alt)}</image:title>
    </image:image>`)
      .join("")}
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync("public/sitemap.xml", sitemap);

// ---------- feeds ----------
const magFeedItems = magazineArticles.map(([s, title, summary], idx) => ({
  title: `Magazine #${String(idx + 1).padStart(2, "0")}: ${title}`,
  url: `${SITE}/magazine/${s}/`,
  id: `humanoidcomic-magazine-${s}`,
  date: new Date(`${LASTMOD}T12:${String(10 + idx).padStart(2, "0")}:00Z`),
  summary,
  image: `${SITE}/og/magazine-${s}.jpg`,
  html: `<p>${xml(summary)}</p><p><a href="${SITE}/magazine/${s}/">Read full research article in HUMANOID COMIC MAGAZINE</a></p>`,
}));
const items = [...magFeedItems.reverse(), ...issues
  .map((d) => ({
    title: `Issue #${d.number}: ${d.title} — ${issueMeta[d.number].topic}`,
    url: `${SITE}/issue-${d.number}/`,
    id: `humanoidcomic-issue-${d.number}`,
    date: new Date(`${d.publishedAt}T${String(8 + d.number).padStart(2, "0")}:30:00Z`),
    summary: `${d.subtitle} ${d.teaser}`,
    image: `${SITE}${issueMeta[d.number].og}`,
    html: `<p>${xml(d.subtitle)}</p><ol>${d.panels.map((p) => `<li><a href="${SITE}/issue-${d.number}/${slug(p)}/">${xml(p.devNote.title)}</a></li>`).join("")}</ol>`,
  }))
  .reverse()];
const rfc = (d) => d.toUTCString().replace("GMT", "GMT");
const iso = (d) => d.toISOString().replace(".000", "");
const desc = "Humanoid robot research and development taught through comics: locomotion, actuators, dexterous tendon hands, tactile sensing, foundation models and whole-body control.";

fs.writeFileSync(
  "public/feed.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>HUMANOID COMIC — Humanoid Robot Research &amp; Development, Panel by Panel</title>
    <link>${SITE}/</link>
    <description>${xml(desc)}</description>
    <language>en</language>
    <lastBuildDate>${rfc(items[0].date)}</lastBuildDate>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (it) => `    <item>
      <title>${xml(it.title)}</title>
      <link>${it.url}</link>
      <guid isPermaLink="false">${it.id}</guid>
      <pubDate>${rfc(it.date)}</pubDate>
      <description>${xml(it.summary)}</description>
      <media:content url="${it.image}" medium="image" width="1200" height="630"/>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>
`
);

fs.writeFileSync(
  "public/atom.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>HUMANOID COMIC — Humanoid Robot Research &amp; Development, Panel by Panel</title>
  <subtitle>${xml(desc)}</subtitle>
  <link href="${SITE}/atom.xml" rel="self"/>
  <link href="${SITE}/"/>
  <id>${SITE}/</id>
  <updated>${iso(items[0].date)}</updated>
  <author><name>HUMANOID COMIC</name></author>
${items
  .map(
    (it) => `  <entry>
    <title>${xml(it.title)}</title>
    <link href="${it.url}"/>
    <id>${it.url}</id>
    <published>${iso(it.date)}</published>
    <updated>${iso(it.date)}</updated>
    <summary>${xml(it.summary)}</summary>
    <content type="html">${xml(it.html)}</content>
  </entry>`
  )
  .join("\n")}
</feed>
`
);

fs.writeFileSync(
  "public/feed.json",
  JSON.stringify(
    {
      version: "https://jsonfeed.org/version/1.1",
      title: "HUMANOID COMIC — Humanoid Robot Research & Development, Panel by Panel",
      home_page_url: `${SITE}/`,
      feed_url: `${SITE}/feed.json`,
      description: desc,
      language: "en",
      items: items.map((it) => ({
        id: it.url,
        url: it.url,
        title: it.title,
        summary: it.summary,
        content_html: it.html,
        image: it.image,
        date_published: iso(it.date),
      })),
    },
    null,
    2
  ) + "\n"
);

// ---------- llms ----------
const glossarySrc = fs.readFileSync("src/data/glossary.ts", "utf8");
const terms = [...glossarySrc.matchAll(/\{ term: "((?:[^"\\]|\\.)*)", definition: "((?:[^"\\]|\\.)*)", taught: \[([^\]]*(?:\][^\]]*)*?)\] \}/g)].map((m) => ({
  term: m[1],
  definition: m[2],
  taught: [...m[3].matchAll(/\[(\d+), (\d+)\]/g)].map((t) => [Number(t[1]), Number(t[2])]),
}));

let llms = `# HUMANOID COMIC

> ${desc} Three 12-panel issues, each a lesson in advanced humanoid design and development, with engineering notes, full transcripts and cited sources.

## Issues

`;
for (const d of issues) {
  llms += `- [Issue #${d.number}: ${d.title} — ${issueMeta[d.number].topic}](${SITE}/issue-${d.number}/): ${d.subtitle}\n`;
}
llms += `\n## Engineering Magazine\n\n- [HUMANOID COMIC MAGAZINE (All 13 Research Articles)](${SITE}/magazine/)\n`;
for (const [s, title, summary] of magazineArticles) llms += `- [${title}](${SITE}/magazine/${s}/): ${summary}\n`;
llms += `\n## Topics\n\n- [All topics](${SITE}/learn/)\n`;
for (const [s, name] of topics) llms += `- [${name}](${SITE}/learn/${s}/)\n`;
llms += `\n## Reference\n\n- [Glossary of humanoid R&D terms](${SITE}/glossary/)\n- [References cited in every issue](${SITE}/references/)\n- [RSS feed](${SITE}/feed.xml)\n- [Atom feed](${SITE}/atom.xml)\n- [JSON feed](${SITE}/feed.json)\n\n## Lessons by panel\n\n`;
for (const d of issues) {
  llms += `### Issue #${d.number}: ${d.title}\n\n`;
  for (const p of d.panels) llms += `- [Panel ${p.number}: ${p.devNote.title}](${SITE}/issue-${d.number}/${slug(p)}/)\n`;
  llms += "\n";
}
fs.writeFileSync("public/llms.txt", llms);

let full = llms + `\n---\n\n# Full curriculum\n\n`;
for (const d of issues) {
  full += `## Issue #${d.number}: ${d.title} — ${issueMeta[d.number].topic}\n\n${d.subtitle}\n\n`;
  for (const p of d.panels) {
    full += `### Panel ${p.number}: ${p.devNote.title}\n\nURL: ${SITE}/issue-${d.number}/${slug(p)}/\n\n`;
    full += `Dialogue:\n${p.balloons.map((b) => `- ${b.speaker}: ${b.text}`).join("\n")}\n\n`;
    full += `Transcript: ${p.transcript}\n\nLesson: ${lesson(p)}\n\n`;
    if (p.lesson && p.lesson !== p.devNote.summary) full += `Engineering note: ${p.devNote.summary}\n\n`;
    full += `Trade-off: ${p.devNote.tradeoff}\n\nSource: [${p.devNote.reading.label}](${p.devNote.reading.url})\n\n`;
  }
  if (d.recap) full += `### ${d.recap.title}\n\n${d.recap.items.map((i) => `- ${i}`).join("\n")}\n\n`;
}
full += `## Glossary\n\n`;
for (const t of terms.sort((a, b) => a.term.localeCompare(b.term))) {
  full += `- **${t.term}**: ${t.definition} (Taught in ${t.taught.map(([i, p]) => `Issue #${i} Panel ${p}`).join(", ")})\n`;
}
fs.writeFileSync("public/llms-full.txt", full);
console.log("urls", urls.length, "glossary terms", terms.length);
