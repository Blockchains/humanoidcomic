import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const manifest = [
  {
    "slug": "p01-cover-issue1",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/7c8503d8ea1c2e5f55d7267c0a9890a89bfb55d8aeecde94044f5f76f6430680.jpg",
    "alt": "Six-person diverse robotics engineering team gathered around half-assembled humanoid prototype ORI suspended on an overhead steel gantry, with sparks and holographic cyan schematics.",
    "prompt": "Full-bleed comic cover splash: diverse five-person robotics engineering team: Ada (Black woman, short braids, charcoal jumpsuit with orange trim, torque wrench), Kenji (Japanese man, round glasses, messy hair, dark hoodie, coffee mug), Priya (South Asian woman, low bun, graphite turtleneck, cyan-accented jacket), Leo (Latino man, wavy hair, olive overshirt), Sam (tousled copper-red hair, safety goggles on forehead, insulated apron) gathered around half-assembled ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents suspended on an overhead steel gantry in a gritty-bright robotics lab, welding sparks flying, glowing cyan holographic schematics floating in the air, dramatic low angle, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p02-walking-breakthrough",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/3cfd99bef6147a5b12295aa467bcdefeea1d028b46e9ded3c0f820903e58ea28.jpg",
    "alt": "Bipedal humanoid robot ORI taking its first outdoor steps on wet gravel outside a glass-walled lab while the engineering team cheers behind the glass.",
    "prompt": "Bipedal humanoid robot ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents taking its first confident outdoor steps on rain-wet gravel outside a modern glass-walled robotics lab, diverse five-person robotics engineering team: Ada (Black woman, short braids, charcoal jumpsuit with orange trim, torque wrench), Kenji (Japanese man, round glasses, messy hair, dark hoodie, coffee mug), Priya (South Asian woman, low bun, graphite turtleneck, cyan-accented jacket), Leo (Latino man, wavy hair, olive overshirt), Sam (tousled copper-red hair, safety goggles on forehead, insulated apron) cheering enthusiastically behind the glass window, dynamic comic motion lines around the robot feet, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p03-hand-closeup",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/20480c1c5edd9114d12fd582c4be3c011bd3d133265f6958d0aadc8b3352111f.jpg",
    "alt": "Macro close-up of a 22-DoF tendon-driven humanoid hand delicately holding a raw egg with glowing cyan and orange tactile pressure heat-map overlays on the fingertips.",
    "prompt": "Dramatic macro close-up comic panel of a 22-DoF tendon-driven robotic humanoid hand in matte white and titanium delicately holding a raw white chicken egg, glowing cyan and signal-orange tactile pressure sensor heat-map overlay shimmering on the fingertips, exposed braided micro-tendons in the wrist, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p04-exploded-view",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/3d1b8e8a63a7daafc299e69e6299f0c03c4af09b88cd8563e4727b03fb06068f.jpg",
    "alt": "Full-body exploded technical blueprint diagram of humanoid robot ORI showing separated actuators, tendon hands, multi-camera head, swappable battery torso, compute core, cooling fins, and modular shell.",
    "prompt": "Full-body humanoid robot ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents centered in a dramatic exploded-view engineering diagram against a deep graphite #0B0E14 blueprint background, separated floating modules showing titanium quasi-direct-drive hip and knee actuators, tendon-driven hands, multi-camera optical head, swappable battery torso cartridge, AI compute core with copper cooling fins, and soft-touch modular outer shell panels, crisp cyan dimension lines and callout leader lines without any text, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p05-sim2real-split",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/77f54a2858ca4442e94a7ec9d8ec064110b4e70869f3860c1095f52ef1d71ff5.jpg",
    "alt": "Vertical split-panel illustration: on the left, a glowing cyan digital twin sprints across a perfect simulation grid; on the right, the real humanoid ORI slips on a spilled coffee puddle.",
    "prompt": "Dynamic vertical split-panel graphic novel cover: left half shows a glowing cyan holographic digital twin of ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents sprinting effortlessly on a pristine neon wireframe simulation grid; right half shows the real physical ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents slipping comically backward with flailing arms on a spilled dark coffee puddle on a cluttered lab floor, magenta warning sparks, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p06-fleet-control",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/d082c327a98329626ade5d262697aaadce355225ab16329f4f6398d969eb57ba.jpg",
    "alt": "Fleet control room with a curved wall of glowing screens showing 100 humanoids coordinating in a warehouse while a human supervisor and ORI wave in the foreground.",
    "prompt": "Futuristic robotics fleet control room with a massive curved wall of glowing cyan monitoring screens showing a hundred humanoid robots coordinating smoothly across a bright automated warehouse, human supervisor Priya and humanoid ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents waving side-by-side in the foreground, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p07-failure-thermal",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/4b57e111fd36cfe11d214f1ad080ec6ac6c96b3e028ef0757286347d6bb14e3e.jpg",
    "alt": "Comic-relief thermal-overload failure panel showing glowing magenta heat and smoke rising from an overheated hip actuator while a mortified Sam holds a fire extinguisher.",
    "prompt": "Comic-relief robotics lab failure panel: magenta and orange thermal-overload warning glow radiating from an overheated humanoid hip actuator on a test bench, curling gray smoke wisps rising, mortified engineer Sam with copper-red hair and safety goggles holding a red fire extinguisher ready to spray, exaggerated graphic-novel expression, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p11-char-ada",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/80c7ce43321a94733703a58e51e6789260eb715ba815e1b29d7a355990b2f407.jpg",
    "alt": "Character turnaround sheet for Ada Okafor, Lead Mechatronics engineer, in a charcoal jumpsuit with orange trim carrying a steel torque wrench against a blueprint grid.",
    "prompt": "Graphic novel character turnaround sheet of Ada Okafor: Black woman in her early 30s, Lead Mechatronics engineer, short braided hair, charcoal utility jumpsuit with signal-orange shoulder trim, holding a steel torque wrench over her shoulder, pragmatic confident expression, full-body front and three-quarter study against a dark graphite technical blueprint grid with subtle cyan measurement lines, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p11-char-kenji",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/049eaa3c7aa5a312be113041179e9e615cf5583aa541b3d6d2caba6d52aefe8d.jpg",
    "alt": "Character turnaround sheet for Kenji Mori, Controls and RL researcher, in round glasses and a dark hoodie holding a coffee mug and tablet against a blueprint grid.",
    "prompt": "Graphic novel character turnaround sheet of Kenji Mori: Japanese man in his late 20s, Controls and RL researcher, messy dark hair, round glasses, dark hoodie under a technical lab vest, holding a steaming oversized coffee mug and glowing tablet with cyan wireframe waveforms, energetic caffeinated grin, against a dark graphite technical blueprint grid, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p11-char-priya",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/48a8af162793f64e814c26f8156def21489572b51fd339ee52ce9defa8f57f53.jpg",
    "alt": "Character turnaround sheet for Priya Raman, Perception and Foundation Models lead, holding a multi-camera depth sensor rig with cyan point-cloud holograms.",
    "prompt": "Graphic novel character turnaround sheet of Priya Raman: South Asian woman in her early 30s, Perception and Foundation Models lead, dark hair in a neat low bun, sleek graphite turtleneck and cyan-accented lab jacket, calm focused expression, holding a multi-camera depth sensor rig with faint cyan point-cloud holograms floating beside her, against a dark graphite technical blueprint grid, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p11-char-leo",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/cffd248a17621c5c48d45139c2a0e746ccaac86fba5c88eaf18f9b4ee2e37ad1.jpg",
    "alt": "Character turnaround sheet for Leo Vargas, Industrial Designer, holding a sculpted clay humanoid head maquette against a blueprint grid.",
    "prompt": "Graphic novel character turnaround sheet of Leo Vargas: Latino man in his late 20s, Industrial Designer, wavy dark hair, warm olive overshirt with digital stylus tucked in chest pocket, holding a sleek sculptural clay humanoid head maquette, expressive creative posture, against a dark graphite technical blueprint grid with organic curve callouts, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p11-char-sam",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/7995c15a4fc8402336fb185985beb4b903cf0702117d5e90e4a19d8176609b95.jpg",
    "alt": "Character turnaround sheet for Sam Fuse Delacroix, Embedded and Power Systems engineer, in safety goggles and insulated apron holding a swappable battery module.",
    "prompt": "Graphic novel character turnaround sheet of Sam Fuse Delacroix: androgynous French-Canadian Embedded and Power Systems engineer in their late 20s, tousled copper-red hair, safety goggles pushed up on forehead, insulated heavy-duty workshop apron with multimeter probes and a glowing cyan swappable battery pack module, mischievous tinkerer grin, against a dark graphite technical blueprint grid, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p11-char-ori",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/7a4fc199c3341e4d4bc64d28df117158a5bd33cd3387ac52af4024afb8eb6e7f.jpg",
    "alt": "Character evolution sheet showing humanoid prototype ORI in three side-by-side stages: skeletal tethered biped, half-shelled lab prototype, and finished matte-white modular humanoid.",
    "prompt": "Graphic novel character evolution sheet of humanoid robot ORI shown in three full-body standing stages side-by-side from left to right: Stage 1 bare raw aluminum skeletal bipedal frame on a tether cable; Stage 2 half-shelled lab prototype with glowing cyan horizontal visor and exposed titanium joints; Stage 3 sleek finished matte-white and dark-graphite modular humanoid with warm orange accent seams, against a dark graphite technical blueprint grid, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p08-design-studio",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/37ee58b4d0d40fa33bd536a91afcc359cd76381cdbee4104efffdd776e2a65d1.jpg",
    "alt": "Industrial designer Leo Vargas sketching soft-shell humanoid concepts beside sculpted clay models and sticky notes comparing friendly and uncanny silhouettes.",
    "prompt": "Sunlit robotics industrial design studio: Leo Vargas (Latino man, wavy dark hair, olive overshirt) sketching sleek soft-shell humanoid curves on a drafting pad beside smooth sculpted clay head and torso maquettes, glass wall behind covered in colorful orange and cyan sticky notes comparing friendly rounded silhouettes against stiff uncanny robots, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p09-home-future",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/90f373a3af84833e4972c0d22121d1bbd19c5d6c37fbe841bae2d7fa7cd1a8e3.jpg",
    "alt": "Humanoid robot ORI gently helping an older adult with a ceramic teapot in a warm sunlit kitchen.",
    "prompt": "Warm sunlit home kitchen in 2035: finished sleek matte-white humanoid ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents with gentle glowing cyan optical visor carefully handing a warm ceramic teapot to a smiling older woman at a wooden counter, morning sunbeams, lush houseplants, warm trust-focused palette balanced with subtle cyan rim lighting, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "p10-factory-future",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/cc8be61dd7253325ea9bce0dd82b44012fa0698ff6f370354e8e6e78a5540c64.jpg",
    "alt": "Humanoid robots and human technicians working side-by-side on a bright gigafactory assembly line with glowing cyan safety light curtains and marked floor zones.",
    "prompt": "Bright high-tech gigafactory assembly line in 2033: multiple sleek matte-white humanoids ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents working harmoniously alongside human technicians in orange safety vests, vertical glowing cyan optical safety light curtains and crisp yellow-and-black floor work zones clearly separating heavy tooling, wide architectural perspective, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "i1-panel-01-gantry-wake",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/183fc5c8998f5fbac4bff4eeb25912a5a06472a32311d8aeb8ae4c387149ccbe.jpg",
    "alt": "Dawn in the robotics garage as humanoid ORI hangs on a steel gantry and its cyan visor flickers awake while Ada tightens a hip bolt.",
    "prompt": "Dawn inside a gritty-bright robotics garage lab: ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents suspended on an overhead steel gantry crane as its cyan optical visor flickers awake with a bright lens flare, Ada Okafor (Black woman, short braids, charcoal jumpsuit with orange trim) tightening a titanium hip bolt with a steel torque wrench, blueprint diagrams pinned on the wall, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "i1-panel-02-sim-confidence",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/52bb45880081ea65cfd940d700afe3393c9626e5552479fe9bf729f28172a057.jpg",
    "alt": "Kenji Mori leaning back with coffee cups while pointing at a monitor showing a digital-twin humanoid effortlessly clearing obstacles in simulation.",
    "prompt": "Inside a robotics control bay: Kenji Mori (Japanese man, round glasses, messy hair, dark hoodie) leaning back confidently with two coffee cups while pointing at a huge curved monitor showing a glowing cyan digital-twin humanoid effortlessly leaping over obstacles on a neat wireframe simulation grid, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "i1-panel-04-first-stand",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/91702b5db30f403e297203d4a643688725c56e646dc9e2dee6a2156b7726a702.jpg",
    "alt": "ORI lowered onto the concrete lab floor on a slack safety tether with wobbling knees while Priya monitors live lidar depth overlays on her tablet.",
    "prompt": "Dramatic wide comic panel: ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents lowered onto a concrete robotics lab floor on a slack overhead safety tether, titanium knees slightly wobbling under its own weight as subtle orange strain arcs shimmer at the ankles, Priya Raman (South Asian woman, low bun, cyan-accented lab jacket) calmly monitoring live cyan lidar depth overlays on her tablet, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "i1-panel-06-cable-snag",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/be7738e5d49685e5e95a1d23f217649b4f1ee5eabd7c48107284079348262c17.jpg",
    "alt": "Low-angle action panel of ORI pitching forward after a loose power cable snags its ankle while Ada lunges for the gantry safety winch amid sparks.",
    "prompt": "High-energy low-angle action comic panel: ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents pitching dramatically forward mid-stride after a thick black power cable snags around its titanium ankle, bright orange and magenta electrical sparks popping, Ada Okafor lunging forward to grab the steel gantry safety winch, bold comic speed lines, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "i1-panel-07-postmortem",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/3c4517dee8d5e2751532370a3f118b0a386f84d8d2a51e654f720f679793a92e.jpg",
    "alt": "Late-night engineering postmortem huddle with all five team members gathered around a disassembled titanium hip actuator, calipers, and copper stator coils.",
    "prompt": "Late-night engineering postmortem huddle under warm overhead desk lamps: diverse five-person robotics engineering team: Ada (Black woman, short braids, charcoal jumpsuit with orange trim, torque wrench), Kenji (Japanese man, round glasses, messy hair, dark hoodie, coffee mug), Priya (South Asian woman, low bun, graphite turtleneck, cyan-accented jacket), Leo (Latino man, wavy hair, olive overshirt), Sam (tousled copper-red hair, safety goggles on forehead, insulated apron) gathered closely around a disassembled titanium hip actuator spread across a workbench with digital calipers, copper stator coils, and cyan blueprint sketches on a whiteboard behind them, focused determined mood, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "t-2031-autonomy",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/47bb22a41714fbf23c4028d16fb202f5061b0445265a0bb7c943344081fc210d.jpg",
    "alt": "Concept illustration of humanoid ORI autonomously docking at a glowing cyan fast-swap battery station in an evening logistics bay.",
    "prompt": "Graphic novel concept panel of long-horizon autonomy in 2031: humanoid ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents independently docking at a glowing cyan fast-swap battery station inside a dim evening logistics bay, swapping its own depleted battery pack while a fresh cartridge clicks into place, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "i1-panel-08-battery-swap",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/48ffd9ccfa27810a3f4ace5a2aee485e23876315e6ddae3998ad4469d352a8c9.jpg",
    "alt": "Close-up of Sam Fuse Delacroix locking a glowing cyan-trimmed swappable battery cartridge into ORI's dorsal torso bay.",
    "prompt": "Tight mechanical action close-up: Sam Fuse Delacroix (copper-red hair, safety goggles on forehead, insulated apron) sliding a sleek graphite-and-cyan swappable battery pack cartridge into the open dorsal torso bay of humanoid ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents, bright cyan status light bar illuminating as mechanical latches snap shut, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  },
  {
    "slug": "i1-panel-10-doorway-threshold",
    "srcPath": "/cursor/stores/user/grok-bot/agents/40bbe88c-fc93-46c0-8a2b-8a94ac0c5f75/assets/b34762aef3d83c1b43d01e5e6236a7fb299302a3ee4b35de2723e56aea1527aa.jpg",
    "alt": "Silhouette of untethered humanoid ORI standing at the open roll-up garage door facing sunlit wet gravel as the five engineers watch from inside.",
    "prompt": "Cinematic dramatic silhouette from behind: humanoid ORI, a sleek matte-white and dark-graphite bipedal humanoid robot prototype with a friendly rounded head, glowing cyan horizontal optical visor, and exposed titanium joints with subtle orange cable accents standing untethered at the threshold of a wide open roll-up garage door facing rain-slicked gravel and dramatic sunlit clouds outside, safety cable unclipped and hanging loose behind it, diverse five-person robotics engineering team: Ada (Black woman, short braids, charcoal jumpsuit with orange trim, torque wrench), Kenji (Japanese man, round glasses, messy hair, dark hoodie, coffee mug), Priya (South Asian woman, low bun, graphite turtleneck, cyan-accented jacket), Leo (Latino man, wavy hair, olive overshirt), Sam (tousled copper-red hair, safety goggles on forehead, insulated apron) watching intently from the shadows of the lab, modern graphic novel, bold ink linework, halftone shading, cel colors, cyan and orange rim lighting, technical blueprint overlays, dynamic angle, high detail, consistent character design, no text, no words, no letters, no speech bubbles, no watermarks"
  }
];
const outDir = path.resolve("public/art");
fs.mkdirSync(outDir, { recursive: true });

for (const item of manifest) {
  const meta = await sharp(item.srcPath).metadata();
  const isPortrait = (meta.height || 0) > (meta.width || 0);
  const fullW = isPortrait ? 900 : 1280;
  const smW = 640;

  await Promise.all([
    sharp(item.srcPath).resize({ width: fullW, withoutEnlargement: true }).avif({ quality: 62, effort: 4 }).toFile(path.join(outDir, item.slug + ".avif")),
    sharp(item.srcPath).resize({ width: fullW, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(outDir, item.slug + ".webp")),
    sharp(item.srcPath).resize({ width: fullW, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(outDir, item.slug + ".jpg")),
    sharp(item.srcPath).resize({ width: smW, withoutEnlargement: true }).avif({ quality: 58, effort: 4 }).toFile(path.join(outDir, item.slug + "-640.avif")),
    sharp(item.srcPath).resize({ width: smW, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(outDir, item.slug + "-640.webp")),
  ]);
}

// OG Cover 1200x630
const heroSrc = manifest.find((m) => m.slug === "p01-cover-issue1").srcPath;
await sharp(heroSrc).resize(1200, 630, { fit: "cover", position: "center" }).jpeg({ quality: 86, mozjpeg: true }).toFile(path.resolve("public/og-cover.jpg"));

// Generate PNG favicons from an inline SVG brand badge
const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="#0B0E14"/>
  <rect x="20" y="20" width="472" height="472" rx="76" fill="none" stroke="#00E5FF" stroke-width="18"/>
  <rect x="96" y="136" width="320" height="240" rx="56" fill="#171D2B" stroke="#F5F1E8" stroke-width="18"/>
  <rect x="148" y="218" width="216" height="56" rx="28" fill="#00E5FF"/>
  <circle cx="420" cy="96" r="28" fill="#FF6B1A"/>
</svg>`;
fs.writeFileSync(path.resolve("public/favicon.svg"), svgIcon);
const svgBuf = Buffer.from(svgIcon);
await Promise.all([
  sharp(svgBuf).resize(32, 32).png().toFile(path.resolve("public/favicon-32x32.png")),
  sharp(svgBuf).resize(180, 180).png().toFile(path.resolve("public/apple-touch-icon.png")),
  sharp(svgBuf).resize(192, 192).png().toFile(path.resolve("public/icon-192.png")),
  sharp(svgBuf).resize(512, 512).png().toFile(path.resolve("public/icon-512.png")),
]);

// Write minimal ICO wrapping the 32x32 PNG
const png32 = fs.readFileSync(path.resolve("public/favicon-32x32.png"));
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
icoHeader.writeUInt8(32, 6);
icoHeader.writeUInt8(32, 7);
icoHeader.writeUInt8(0, 8);
icoHeader.writeUInt8(0, 9);
icoHeader.writeUInt16LE(1, 10);
icoHeader.writeUInt16LE(32, 12);
icoHeader.writeUInt32LE(png32.length, 14);
icoHeader.writeUInt32LE(22, 18);
fs.writeFileSync(path.resolve("public/favicon.ico"), Buffer.concat([icoHeader, png32]));

console.log("Converted", manifest.length, "illustrations to AVIF, WebP, JPG + responsive 640w + OG + favicons!");
