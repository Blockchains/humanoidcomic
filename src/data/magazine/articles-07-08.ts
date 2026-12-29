import type { MagazineArticle } from "./types";

export const ARTICLES_07_08: MagazineArticle[] = [
  {
    number: "07",
    slug: "vision-language-action-models",
    title: "Vision-Language-Action (VLA) Models: From Modular Robotics Pipelines to End-to-End Foundation Policies",
    shortTitle: "Vision-Language-Action (VLA) Models",
    deck: "Why hand-written perception-planning-control stacks break on open-world tasks, how co-fine-tuning VLM backbones transfers internet semantics into motor control, and where VLAs still hallucinate.",
    seoTitle: "Vision-Language-Action (VLA) Models for Humanoids: RT-2, OpenVLA, Octo & π0",
    seoDescription:
      "Research-level engineering guide to Vision-Language-Action (VLA) models: modular pipelines vs. end-to-end policies, RT-2 co-fine-tuning, OpenVLA, Octo, π0, emergent semantic grounding, and OOD failure modes.",
    category: "Foundation Models & RL",
    tags: ["VLA", "RT-2", "OpenVLA", "Octo", "π0", "Foundation Models"],
    publishedAt: "2026-12-29",
    readingTimeMin: 12,
    heroImage: "/art/i3-panel-02-vla-model",
    heroAlt: "Comic diagram illustrating a Vision-Language-Action model ingesting camera views and spoken text to output motor tokens.",
    heroCaption:
      "A VLA turns a pre-trained Vision-Language Model directly into a robot policy: the same transformer weights that know what a bowl, an egg, and 'bring it to Sam' mean also emit continuous or tokenized motor commands.",
    heroPanelRef: {
      issue: 3,
      panel: 2,
      panelSlug: "panel-02-vla-model",
      label: "Issue #3, Panel 2",
    },
    ogImage: "/og/magazine-vision-language-action-models.jpg",
    ogAlt: "Humanoid Comic Magazine: Vision-Language-Action Models",
    comicRefs: [
      { issue: 3, panel: 1, panelSlug: "panel-01-new-brief", label: "Issue #3, Panel 1 (From Modular Pipelines to End-to-End Policies)" },
      { issue: 3, panel: 2, panelSlug: "panel-02-vla-model", label: "Issue #3, Panel 2 (Vision-Language-Action Models & RT-2)" },
    ],
    learnHubSlug: "humanoid-foundation-models",
    learnHubTitle: "Humanoid Foundation Models and VLAs Hub",
    keyTakeaways: [
      "Classical modular Sense-Plan-Act stacks fail on unstructured tasks because hand-crafted intermediate interfaces (6D object poses, rigid bounding boxes) discard contact geometry and deformability.",
      "RT-2 (Brohan et al., 2023) proved that co-fine-tuning a VLM on web VQA data alongside tokenized robot trajectories transfers internet-scale semantic reasoning directly into zero-shot robotic manipulation.",
      "Co-training with web vision-language data is essential: fine-tuning exclusively on narrow robot datasets causes catastrophic forgetting of open-world object concepts.",
      "Modern VLAs (OpenVLA, Octo, π0, GR00T N1) separate semantic reasoning from high-rate continuous action generation, replacing naive discrete binning with flow-matching or diffusion action heads.",
    ],
    sections: [
      {
        id: "why-modular-pipelines-break",
        heading: "1. Why Modular Robotics Pipelines Hit a Ceiling",
        blocks: [
          {
            type: "paragraph",
            text: "For four decades, robotic manipulation relied on a clean modular cascade: an RGB-D detector segments objects, a 6D pose estimator fits a CAD mesh, a symbolic task planner orders subgoals, a collision-free motion planner solves inverse kinematics, and a joint controller tracks waypoints. That pipeline excels in fixed automotive workcells where every bracket has a CAD model and lighting is constant. In a kitchen, warehouse, or home, it collapses. How do you represent the 6D pose of a crumpled towel, a half-open cardboard flap, or an unseen ceramic bowl? Worse, small errors at each interface compound: a 12 mm pose-estimation error under glare turns into a missed grasp, and the downstream motion planner has no visual feedback channel to notice or recover.",
          },
          {
            type: "figure",
            image: "/art/i3-panel-01-new-brief",
            alt: "Engineering crew giving ORI a spoken instruction to put the egg in the bowl and bring it to Sam.",
            caption:
              "A single natural instruction—'Put the egg in the bowl and bring it to Sam'—couples open-vocabulary visual grounding, fragile manipulation, and whole-body navigation in one task.",
            panelRef: {
              issue: 3,
              panel: 1,
              panelSlug: "panel-01-new-brief",
              label: "Issue #3, Panel 1",
            },
          },
          {
            type: "diagram",
            diagramId: "vla-vs-modular",
            caption:
              "Classical modular robotics passes narrow, hand-crafted state abstractions across brittle boundaries. End-to-end VLAs map multi-view images, language, and proprioception directly into action chunks.",
          },
        ],
      },
      {
        id: "vla-formulation-and-co-finetuning",
        heading: "2. The VLA Formulation: Turning VLMs into Policies",
        blocks: [
          {
            type: "paragraph",
            text: "Google DeepMind's RT-2 (Brohan et al., 2023, arXiv:2307.15818) coined the term Vision-Language-Action (VLA) model by observing that a pre-trained Vision-Language Model (such as PaLI-X 55B or PaLM-E 12B) already maps images and text prompts to output token sequences. By discretizing each continuous robot action dimension into 256 uniform bins and mapping them onto the least-used tokens in the LLM vocabulary, robot control becomes next-token prediction. Crucially, RT-2 co-fine-tuned the model simultaneously on internet-scale vision-language tasks and robot trajectory data—preserving web knowledge so the robot could execute instructions involving objects, symbols, and concepts never seen in teleoperation data (such as 'move the banana to the sum of two plus one').",
          },
          {
            type: "equation",
            number: "1",
            title: "Co-Fine-Tuning Objective for Autoregressive & Continuous VLAs",
            mathml:
              "<mrow><mi>ℒ</mi><mo>(</mo><mi>θ</mi><mo>)</mo><mo>=</mo><mo>−</mo><msub><mi>𝔼</mi><mrow><mo>(</mo><mi>I</mi><mo>,</mo><mi>l</mi><mo>,</mo><mi>A</mi><mo>)</mo><mo>∼</mo><msub><mi>𝒟</mi><mtext>robot</mtext></msub></mrow></msub><mo>[</mo><mo>log</mo><msub><mi>π</mi><mi>θ</mi></msub><mo>(</mo><mi>A</mi><mo>∣</mo><msub><mi>I</mi><mi>t</mi></msub><mo>,</mo><mi>l</mi><mo>,</mo><msub><mi>q</mi><mi>t</mi></msub><mo>)</mo><mo>]</mo><mo>+</mo><mi>λ</mi><mspace width='0.2em'/><msub><mi>ℒ</mi><mtext>VLM</mtext></msub><mo>(</mo><mi>θ</mi><mo>;</mo><msub><mi>𝒟</mi><mtext>web</mtext></msub><mo>)</mo></mrow>",
            ariaLabel: "Total loss equals negative log likelihood of robot action chunk A given images I, language l, and proprioception q, plus lambda times VLM web pretraining loss.",
            variables:
              "I_t: multi-view RGB frames (head + wrist cameras); l: natural-language instruction; q_t: robot proprioceptive state; A: future action chunk (discrete tokens or continuous flow/diffusion target); λ: web co-training weight preventing semantic forgetting.",
          },
          {
            type: "table",
            caption: "Table 1: Landmark Open & Proprietary VLA Architectures (Verified Specs)",
            headers: ["Model", "Backbone & Scale", "Action Head", "Training Data", "Control Rate / Notable Property"],
            rows: [
              ["RT-2 (2023)", "PaLI-X (55B) / PaLM-E (12B)", "256-bin discrete tokens", "Web VQA + RT-1 robot data", "1–5 Hz; first web-to-action semantic transfer"],
              ["Octo (2024)", "Custom Transformer (27M / 93M)", "Diffusion action head", "800k trajectories (Open X-Embodiment)", "Fast lightweight generalist; flexible obs/action spaces"],
              ["OpenVLA (2024)", "Prismatic 7B (DINOv2 + SigLIP + Llama 2)", "256-bin discrete tokens", "970k episodes (Open X-Embodiment)", "Open-source 7B; outperforms RT-2-X on multi-task evals"],
              ["π0 (2024)", "PaliGemma (3B) + 300M Action Expert", "Conditional Flow Matching (H=50)", "10k+ hrs multi-robot + OXE", "50 Hz dexterous control; 73 ms on-board inference"],
              ["GR00T N1 (2025)", "Eagle-2 VLM (System 2) + DiT (System 1)", "Flow-matching Diffusion Transformer", "Real + synthetic + human video", "10 Hz S2 / 120 Hz S1 dual-system open humanoid model"],
            ],
          },
        ],
      },
      {
        id: "practical-engineering-and-grounding-limits",
        heading: "3. Architectural Choices That Make or Break Real-World VLAs",
        blocks: [
          {
            type: "paragraph",
            text: "Deploying a VLA onto a real humanoid exposes engineering details that rarely appear in benchmark tables. First, vision encoder choice dominates spatial precision: OpenVLA (Kim et al., 2024, arXiv:2406.09246) fuses BOTH SigLIP (strong semantic alignment with language) and DINOv2 (strong dense geometric/spatial correspondence) because CLIP-family encoders alone lose fine 3D localization needed for millimeter-accurate grasping. Second, wrist-mounted cameras are non-negotiable for dexterous manipulation: head cameras suffer self-occlusion from the humanoid's own arms right as the fingers approach the object, whereas a wide-FOV wrist camera preserves millimeter-level visual servoing up to contact.",
          },
          {
            type: "worked-example",
            title: "Worked Example: Token Budget & KV-Cache Footprint of a Multi-View VLA",
            setup:
              "A 3B-parameter VLA (28 layers, hidden dim d = 2048, 8 KV heads × 256 head_dim in BF16) ingests 3 camera views (head + left wrist + right wrist), each encoded at 224×224 with patch size 14 (256 visual tokens per view), plus 32 language tokens and 16 proprioception/action tokens.",
            steps: [
              "1. Total sequence length per forward pass: L = 3 × 256 + 32 + 16 = 816 tokens.",
              "2. KV-cache size per token across 28 layers (K and V in BF16 = 2 bytes): 28 × 2 × (8 × 256) × 2 bytes = 229,376 bytes ≈ 224 KB/token.",
              "3. Total KV-cache for one 816-token step: 816 × 224 KB ≈ 183 MB—easily fitting in L2/HBM on a Jetson AGX Orin (64 GB) or RTX 4090.",
              "4. However, scaling input resolution to 448×448 (1,024 tokens/view → L ≈ 3,120 tokens) quadruples prefill FLOPs and pushes attention prefill latency from ~25 ms to >110 ms, blowing a 50 Hz control budget unless visual tokens are pooled or split into a slower System 2.",
            ],
            result:
              "Visual token count (not language length) dominates VLA latency. Keep wrist/head feeds at 224×224–336×336 or decouple high-res VLM reasoning into an asynchronous System 2.",
          },
          {
            type: "callout",
            tone: "failure",
            title: "Where Current VLAs Still Fail in Production",
            body: "Lead engineers should explicitly test for four recurring VLA failure modes:",
            points: [
              "Visual-shortcut memorization: policies fine-tuned on narrow lab lighting latch onto table color or background clutter rather than the target object. Always evaluate with swapped tablecloths, novel lighting, and distractor objects.",
              "Spatial-counting & long-horizon state amnesia: single-frame VLAs forget whether they already placed two items or three, looping endlessly. Pair VLAs with episodic memory tokens or a stateful System 2 task tracker.",
              "Proprioception domination (causal confusion): when teleoperation trajectories are repetitive, the policy ignores camera images and blindly replays joint velocities from proprioception. Inject proprioceptive dropout or noise during training.",
              "Unverified semantic hallucination: a VLM can confidently execute 'pick up the safe bottle' on the wrong container; never rely on a VLA alone for safety-critical workspace boundaries.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Long-horizon episodic memory (minutes to hours) inside VLAs without quadratic attention blowup.",
      "True 3D metric spatial reasoning—knowing exact reachability, clearance, and collision geometry from monocular/stereo RGB without brittle external depth pipelines.",
      "Sample-efficient post-training: adapting a base VLA to a brand-new factory task in <20 demonstrations with >99.5% reliability.",
    ],
    whatToBuildNext: [
      "Start with an open-weights VLA baseline (OpenVLA or GR00T N1 / π0-style PaliGemma + flow-matching head) fine-tuned with LoRA on 100–200 clean, diverse wrist+head demonstrations of your core task.",
      "Build a standardized OOD stress-test suite (lighting shift, novel distractors, moved object start poses) before trusting any validation loss curve.",
    ],
    references: [
      {
        id: "brohan2023rt2",
        authors: "A. Brohan, N. Brown, J. Carbajal, Y. Chebotar, X. Chen, K. Choromanski, et al.",
        year: 2023,
        title: "RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control",
        venue: "CoRL / arXiv:2307.15818",
        url: "https://arxiv.org/abs/2307.15818",
      },
      {
        id: "octo2024",
        authors: "Octo Model Team, D. Ghosh, H. Walke, K. Pertsch, K. Black, O. Mees, S. Dasari, et al.",
        year: 2024,
        title: "Octo: An Open-Source Generalist Robot Policy",
        venue: "RSS / arXiv:2405.12213",
        url: "https://arxiv.org/abs/2405.12213",
      },
      {
        id: "kim2024openvla",
        authors: "M. J. Kim, K. Pertsch, S. Karamcheti, T. Xiao, A. Balakrishna, S. Nair, et al.",
        year: 2024,
        title: "OpenVLA: An Open-Source Vision-Language-Action Model",
        venue: "CoRL / arXiv:2406.09246",
        url: "https://arxiv.org/abs/2406.09246",
      },
      {
        id: "black2024pi0",
        authors: "K. Black, N. Brown, D. Driess, A. Esmail, M. Equi, C. Finn, et al.",
        year: 2024,
        title: "π0: A Vision-Language-Action Flow Model for General Robot Control",
        venue: "arXiv:2410.24164",
        url: "https://arxiv.org/abs/2410.24164",
      },
      {
        id: "groot2025",
        authors: "NVIDIA, J. Bjorck, F. Castañeda, N. Cherniadev, X. Da, R. Ding, L. Fan, et al.",
        year: 2025,
        title: "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots",
        venue: "arXiv:2503.14734",
        url: "https://arxiv.org/abs/2503.14734",
      },
    ],
    relatedSlugs: [
      "dual-system-architectures-and-latency",
      "action-representations-chunking-diffusion-fast",
      "humanoid-data-pyramid-and-cross-embodiment",
    ],
  },

  {
    number: "08",
    slug: "dual-system-architectures-and-latency",
    title: "Dual-System Humanoid Architectures and Real-Time Latency Budgets: System 2 Planning Meets System 1 Control",
    shortTitle: "Dual-System Architectures & Latency",
    deck: "Why a 7B VLM cannot run a 200 Hz motor loop directly, how Helix and GR00T N1 decouple slow semantic reasoning from fast visuomotor control, and how to budget every millisecond on board.",
    seoTitle: "Dual-System Humanoid Control & Latency Budgets: Helix, GR00T N1 & π0 Timing",
    seoDescription:
      "Engineering analysis of dual-system humanoid control architectures (Figure Helix 7-9 Hz / 200 Hz, NVIDIA GR00T N1 10 Hz / 120 Hz, π0 73 ms on-board inference), real-time latency budgets, stale-latent drift, and on-board compute.",
    category: "Foundation Models & RL",
    tags: ["Dual-System VLA", "Helix", "GR00T N1", "Latency Budget", "Real-Time Control", "On-Board Compute"],
    publishedAt: "2026-12-29",
    readingTimeMin: 12,
    heroImage: "/art/i3-panel-03-dual-system",
    heroAlt: "Comic architecture panel showing slow System 2 VLM feeding latent plans to a fast 200 Hz System 1 motor policy.",
    heroCaption:
      "Splitting cognition across two clocks—a 7–10 Hz System 2 VLM for scene understanding and a 120–200 Hz System 1 visuomotor policy for continuous joint targets—resolves the speed-vs-intelligence deadlock.",
    heroPanelRef: {
      issue: 3,
      panel: 3,
      panelSlug: "panel-03-dual-system",
      label: "Issue #3, Panel 3",
    },
    ogImage: "/og/magazine-dual-system-architectures-and-latency.jpg",
    ogAlt: "Humanoid Comic Magazine: Dual-System Architectures and Latency Budgets",
    comicRefs: [
      { issue: 3, panel: 3, panelSlug: "panel-03-dual-system", label: "Issue #3, Panel 3 (Dual-System VLAs: System 2 & System 1)" },
      { issue: 3, panel: 10, panelSlug: "panel-10-latency-compute", label: "Issue #3, Panel 10 (Latency Budgets & On-Board Compute)" },
      { issue: 3, panel: 12, panelSlug: "panel-12-bowl-delivered", label: "Issue #3, Panel 12 (Foundation Model on a Whole Body)" },
    ],
    learnHubSlug: "humanoid-foundation-models",
    learnHubTitle: "Humanoid Foundation Models and VLAs Hub",
    keyTakeaways: [
      "A single monolithic 7B+ VLM cannot close a 100–200 Hz dexterous control loop within humanoid onboard power limits (60–150 W compute envelope); decoupling System 2 (7–10 Hz) from System 1 (120–200 Hz) is the prevailing industry architecture.",
      "Figure's Helix runs a 7B VLM System 2 at 7–9 Hz passing a continuous latent vector to an 80M-parameter System 1 policy at 200 Hz; NVIDIA's GR00T N1 runs System 2 at 10 Hz and a Diffusion Transformer System 1 at 120 Hz.",
      "Every tick has a hard period T = 1/f (20 ms at 50 Hz, 5 ms at 200 Hz). Physical Intelligence's π0 takes 73 ms on board, so it predicts 50-step chunks and runs inference every 25 steps on 50 Hz robots.",
      "Asynchronous execution introduces 'stale-latent drift' if the scene changes mid-chunk; engineers must bound latent age and add high-rate tactile/WBC overrides below System 1.",
    ],
    sections: [
      {
        id: "the-speed-intelligence-deadlock",
        heading: "1. The Speed-vs-Intelligence Deadlock on Humanoid Hardware",
        blocks: [
          {
            type: "paragraph",
            text: "Humanoid robots face a brutal real-time systems constraint that cloud LLMs never confront: intelligence needs billions of parameters, while physical stability needs millisecond responsiveness. Running a 7B-parameter VLM at FP8/INT8 on an embedded GPU (such as an NVIDIA Jetson AGX Orin at 60 W or dual-Orin / Thor modules) takes 80–150 ms per forward pass—roughly 7–12 Hz. That is plenty fast to understand a spoken request, locate a bowl on a cluttered table, and decide which hand should grasp it. It is hopelessly slow for stabilizing 22 tendon-driven finger joints, arresting a slipping egg, or keeping a 65 kg biped upright on uneven flooring, which require 100–1000 Hz closed-loop updates.",
          },
          {
            type: "paragraph",
            text: "The field converged on a clean architectural solution inspired by cognitive dual-process theory: Dual-System VLAs. System 2 is a multi-billion-parameter VLM running asynchronously at 7–10 Hz that ingests cameras and language and emits a compact continuous latent representation z_t. System 1 is a lightweight visuomotor policy (typically 50M–300M parameters) running at 120–200 Hz that conditions on the latest cached latent z_t alongside fresh high-rate images and proprioception, outputting smooth continuous actions to a 500–1000 Hz Whole-Body Control (WBC) and torque layer.",
          },
          {
            type: "diagram",
            diagramId: "dual-system-timing",
            caption:
              "Three-tier real-time humanoid stack: asynchronous System 2 VLM (7–10 Hz), fast System 1 visuomotor policy (120–200 Hz), and deterministic 500–1000 Hz WBC/torque loop over EtherCAT or CAN-FD.",
          },
          {
            type: "table",
            caption: "Table 1: Verified Dual-System & High-Rate VLA Timing Specifications",
            headers: ["System", "System 2 (Slow)", "System 1 (Fast)", "Action Horizon / Rate", "On-Board Compute Note"],
            rows: [
              ["Figure Helix (2025)", "7B VLM @ 7–9 Hz", "80M Transformer @ 200 Hz", "Continuous 35-DoF upper body + fingers", "Dual embedded GPUs on-robot; end-to-end trained"],
              ["NVIDIA GR00T N1 (2025)", "Eagle-2 VLM @ 10 Hz", "Diffusion Transformer (DiT) @ 120 Hz", "Continuous action chunks", "Open weights; 2.2B total params (N1-2B)"],
              ["Physical Intelligence π0 (2024)", "PaliGemma 3B backbone", "300M Flow-Matching Action Expert", "H = 50 chunk @ 50 Hz (replan every 25)", "73 ms total inference on board (Appendix D)"],
            ],
          },
        ],
      },
      {
        id: "end-to-end-latency-budget",
        heading: "2. Accounting for Every Millisecond: The End-to-End Latency Budget",
        blocks: [
          {
            type: "paragraph",
            text: "A common rookie mistake in robotics systems engineering is treating neural network inference time as total system latency. In reality, GPU inference is often less than half of the true photon-to-torque delay. Camera exposure and rolling-shutter readout, ISP/debayering, USB/GMSL2 serialization, image preprocessing and host-to-device copy, neural inference, action-chunk queuing, EtherCAT/CAN-FD bus framing, and motor-drive current-loop rise time all stack linearly.",
          },
          {
            type: "equation",
            number: "1",
            title: "End-to-End Photon-to-Torque Latency Budget",
            mathml:
              "<mrow><msub><mi>T</mi><mtext>total</mtext></msub><mo>=</mo><msub><mi>T</mi><mtext>cam</mtext></msub><mo>+</mo><msub><mi>T</mi><mtext>pre</mtext></msub><mo>+</mo><msub><mi>T</mi><mtext>infer</mtext></msub><mo>+</mo><msub><mi>T</mi><mtext>queue</mtext></msub><mo>+</mo><msub><mi>T</mi><mtext>bus</mtext></msub><mo>+</mo><msub><mi>T</mi><mtext>act</mtext></msub><mo>,</mo><mspace width='1.5em'/><msub><mi>T</mi><mtext>tick</mtext></msub><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac></mrow>",
            ariaLabel: "Total latency equals camera plus preprocessing plus inference plus queue plus bus plus actuator latency. Control tick period equals 1 over frequency f.",
            variables:
              "T_cam: exposure + GMSL2/USB capture (8–20 ms); T_pre: resize/normalize + H2D copy (2–5 ms); T_infer: GPU forward pass; T_queue: chunk-buffer wait; T_bus: EtherCAT/CAN-FD cycle (0.5–2 ms); T_act: motor electrical/mechanical rise (2–5 ms).",
          },
          {
            type: "figure",
            image: "/art/i3-panel-10-latency-compute",
            alt: "Comic panel breaking down millisecond latency budgets and onboard GPU thermal limits inside ORI's torso.",
            caption:
              "At 50 Hz, one control tick is 20 ms. When inference takes 73 ms (like π0 on board), asynchronous action chunking hides the latency—executing 25 buffered actions (500 ms) while computing the next chunk.",
            panelRef: {
              issue: 3,
              panel: 10,
              panelSlug: "panel-10-latency-compute",
              label: "Issue #3, Panel 10",
            },
          },
          {
            type: "worked-example",
            title: "Worked Example: Scheduling π0's 73 ms Inference on a 50 Hz Humanoid",
            setup:
              "Per Black et al. (2024, arXiv:2410.24164, Appendix D), π0 requires 73 ms total on-board inference (vision + language prefill + 10 Euler flow-matching steps) and predicts a chunk of H = 50 actions at f = 50 Hz (1.0 second of motion). Add T_cam + T_pre = 15 ms and T_bus = 2 ms.",
            steps: [
              "1. Total pipeline latency from camera shutter to new chunk arrival: T_pipe = 15 + 73 + 2 = 90 ms = 4.5 control ticks at 50 Hz.",
              "2. If executed synchronously (stop-and-wait), the robot would freeze for 90 ms every time it replans, causing jerky motion and dynamic balance loss.",
              "3. Instead, run asynchronously with a 25-step (500 ms) replan cadence: trigger inference at step k = 20 of the current chunk using the latest image. At k = 24.5 (90 ms later), the fresh chunk arrives before step 25 executes.",
              "4. To avoid a discontinuity at the boundary between old chunk step 25 and new chunk step 0 (which was computed from an observation 90 ms earlier), discard the first 5 actions of the new chunk (aligning timestamps to 'now') and apply a 3-to-5-step exponential blend across the splice.",
            ],
            result:
              "Timestamp-aligned asynchronous chunking eliminates stop-and-wait pauses and bounds open-loop age to 90 ms at splice time (and ≤590 ms by the end of a 25-step segment).",
          },
        ],
      },
      {
        id: "whole-body-integration",
        heading: "3. Coupling Upper-Body VLAs with Whole-Body Balance",
        blocks: [
          {
            type: "figure",
            image: "/art/i3-panel-12-bowl-delivered",
            alt: "ORI walking smoothly across the lab delivering the bowl with the egg inside to Sam.",
            caption:
              "Walking while carrying a bowl with an egg inside unites all three timescales: System 2 tracks the goal ('bring it to Sam'), System 1 coordinates arms and hands, and the 500 Hz WBC keeps the CoM balanced.",
            panelRef: {
              issue: 3,
              panel: 12,
              panelSlug: "panel-12-bowl-delivered",
              label: "Issue #3, Panel 12",
            },
          },
          {
            type: "callout",
            tone: "failure",
            title: "Asynchronous Systems Bugs That Break Dual-System Humanoids",
            body: "Multi-rate neural control introduces subtle real-time software hazards:",
            points: [
              "Stale-latent drift: if System 2 stalls for 400 ms due to GPU thermal throttling or OS scheduling jitter, System 1 keeps executing an outdated semantic latent z_t (e.g. reaching toward where the bowl used to be). Enforce a hard latent-age watchdog (e.g. >250 ms → hold posture safely).",
              "Clock-domain desync: camera timestamps, IMU packets, and joint encoders running on unsynchronized clocks create artificial velocity spikes. Use hardware PTP (IEEE 1588) or hardware trigger pulses across cameras and EtherCAT master.",
              "Shared GPU contention: running System 2 prefill and System 1 denoising on the same CUDA stream causes System 1 jitter spikes. Pin System 1 to a dedicated GPU or high-priority MPS/MIG partition with TensorRT FP8/FP16 static graphs.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Unified end-to-end training of System 2 and System 1 across variable asynchronous delays so System 1 gracefully handles jittery latent arrival times.",
      "Sub-50 W onboard inference accelerators capable of running 7B+ VLMs at 30 Hz alongside 200 Hz diffusion/flow heads without noisy fans or heavy heat sinks.",
      "Dynamic interruptibility: letting a fast tactile or balance reflex preempt an in-flight System 1 action chunk and notify System 2 to replan cleanly.",
    ],
    whatToBuildNext: [
      "Build a hardware-timestamped latency profiler that logs exact shutter → ISP → TensorRT → EtherCAT → encoder-motion histograms (p50, p95, p99.9); optimize p99.9 jitter, not just average FPS.",
      "Implement timestamp-aligned chunk splicing with a 250 ms System 2 watchdog before running any dynamic pick-and-carry trial on hardware.",
    ],
    references: [
      {
        id: "helix2025",
        authors: "Figure AI",
        year: 2025,
        title: "Helix: A Vision-Language-Action Model for Generalist Humanoid Control",
        venue: "Figure AI Technical Report",
        url: "https://www.figure.ai/news/helix",
      },
      {
        id: "groot2025",
        authors: "NVIDIA, J. Bjorck, F. Castañeda, N. Cherniadev, X. Da, R. Ding, L. Fan, et al.",
        year: 2025,
        title: "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots",
        venue: "arXiv:2503.14734",
        url: "https://arxiv.org/abs/2503.14734",
      },
      {
        id: "black2024pi0",
        authors: "K. Black, N. Brown, D. Driess, A. Esmail, M. Equi, C. Finn, et al.",
        year: 2024,
        title: "π0: A Vision-Language-Action Flow Model for General Robot Control (Appendix D: Inference Timing)",
        venue: "arXiv:2410.24164",
        url: "https://arxiv.org/abs/2410.24164",
      },
    ],
    relatedSlugs: [
      "vision-language-action-models",
      "action-representations-chunking-diffusion-fast",
      "safety-hardware-interlocks-and-evaluation",
    ],
  },
];
