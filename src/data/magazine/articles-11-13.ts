import type { MagazineArticle } from "./types";

export const ARTICLES_11_13: MagazineArticle[] = [
  {
    number: "11",
    slug: "whole-body-rl-and-teacher-student-distillation",
    title: "Whole-Body Humanoid Control with RL: Massively Parallel Simulation and Teacher-Student Distillation",
    shortTitle: "Whole-Body RL & Distillation",
    deck: "How GPU physics engines train bipedal controllers in minutes across 4,096+ parallel robots, how reward shaping avoids degenerate gaits, and why privileged teachers distill into proprioceptive students.",
    seoTitle: "Whole-Body Humanoid RL: Massively Parallel Sim, PPO Rewards & Teacher-Student Distillation",
    seoDescription:
      "Lead-engineer guide to whole-body humanoid reinforcement learning: Isaac Lab/MJX GPU simulation, PPO reward shaping, curriculum learning, asymmetric actor-critic, and DAgger teacher-student distillation.",
    category: "Foundation Models & RL",
    tags: ["Whole-Body RL", "Isaac Lab", "PPO", "Teacher-Student", "DAgger", "Asymmetric Actor-Critic"],
    publishedAt: "2026-12-29",
    readingTimeMin: 12,
    heroImage: "/art/i3-panel-08-parallel-sim",
    heroAlt: "Comic panel depicting thousands of parallel simulated ORI humanoids learning whole-body balance simultaneously on GPUs.",
    heroCaption:
      "Stepping 4,096 to 16,384 simulated humanoids in parallel on a single GPU compresses weeks of CPU RL training into minutes, enabling rapid reward iteration and curriculum learning.",
    heroPanelRef: {
      issue: 3,
      panel: 8,
      panelSlug: "panel-08-parallel-sim",
      label: "Issue #3, Panel 8",
    },
    ogImage: "/og/magazine-whole-body-rl-and-teacher-student-distillation.jpg",
    ogAlt: "Humanoid Comic Magazine: Whole-Body RL and Teacher-Student Distillation",
    comicRefs: [
      { issue: 3, panel: 8, panelSlug: "panel-08-parallel-sim", label: "Issue #3, Panel 8 (Whole-Body RL in Massively Parallel Sim)" },
      { issue: 1, panel: 2, panelSlug: "panel-02-sim-confidence", label: "Issue #1, Panel 2 (GPU Parallel Simulation)" },
    ],
    learnHubSlug: "whole-body-control-and-sim-to-real",
    learnHubTitle: "Whole-Body Control and Sim-to-Real Hub",
    keyTakeaways: [
      "GPU-native physics (Isaac Gym / Isaac Lab, MuJoCo MJX) eliminated the CPU-to-GPU bottleneck, letting Rudin et al. (2022) train rough-terrain legged locomotion in under 20 minutes on a single workstation GPU.",
      "Reward shaping for humanoids requires balancing positive task tracking against action-rate, torque-squared, foot-air-time, and symmetry penalties—otherwise PPO discovers high-frequency jittering or hopping exploits.",
      "Privileged Teacher-Student distillation (or Asymmetric Actor-Critic) lets the training phase see exact simulator friction, CoM velocity, and terrain heightmaps while deploying a student that uses only onboard IMU and joint encoders.",
      "Using DAgger (on-policy student rollouts queried against the teacher) instead of pure offline behavioral cloning prevents covariate shift during distillation.",
    ],
    sections: [
      {
        id: "gpu-parallel-simulation",
        heading: "1. Massively Parallel GPU Simulation and PPO Scaling",
        blocks: [
          {
            type: "paragraph",
            text: "Before 2021, training a deep RL locomotion policy required CPU clusters simulating tens or hundreds of robots and shipping observations back and forth to a GPU over PCIe. Rudin et al. (2022, arXiv:2109.11978) showed that keeping both the physics state tensor and the Proximal Policy Optimization (PPO) neural network resident in GPU VRAM enables 4,096+ parallel robots on a single GPU, exceeding 100,000 simulation steps per second. Because on-policy PPO needs millions of environment interactions to explore bipedal balance from scratch without falling into local minima, this 100× throughput jump turned reward-function debugging from a multi-day batch job into an interactive 15-minute engineering loop.",
          },
          {
            type: "equation",
            number: "1",
            title: "PPO Clipped Surrogate Objective & Structured Humanoid Reward",
            mathml:
              "<mrow><msup><mi>ℒ</mi><mtext>CLIP</mtext></msup><mo>(</mo><mi>θ</mi><mo>)</mo><mo>=</mo><msub><mi>𝔼</mi><mi>t</mi></msub><mo>[</mo><mo>min</mo><mo>(</mo><msub><mi>r</mi><mi>t</mi></msub><mo>(</mo><mi>θ</mi><mo>)</mo><msub><mover><mi>A</mi><mo>^</mo></mover><mi>t</mi></msub><mo>,</mo><mspace width='0.3em'/><mtext>clip</mtext><mo>(</mo><msub><mi>r</mi><mi>t</mi></msub><mo>(</mo><mi>θ</mi><mo>)</mo><mo>,</mo><mn>1</mn><mo>−</mo><mi>ϵ</mi><mo>,</mo><mn>1</mn><mo>+</mo><mi>ϵ</mi><mo>)</mo><msub><mover><mi>A</mi><mo>^</mo></mover><mi>t</mi></msub><mo>)</mo><mo>]</mo></mrow>",
            ariaLabel: "PPO clipped surrogate loss equals expectation of minimum of importance ratio r t times advantage A hat t and clipped r t times advantage.",
            variables:
              "r_t(θ) = π_θ(a_t|s_t) / π_{θ_old}(a_t|s_t): policy probability ratio; Â_t: Generalized Advantage Estimate (GAE); ε ≈ 0.2: clip range preventing destabilizing policy updates.",
          },
        ],
      },
      {
        id: "reward-shaping-and-curriculum",
        heading: "2. Reward Engineering and Terrain Curricula",
        blocks: [
          {
            type: "paragraph",
            text: "A bare velocity-tracking reward on a 30-DoF humanoid almost never yields a deployable gait. PPO will happily discover asymmetric peg-leg hopping, 25 Hz ankle oscillation that exploits contact-solver penetration, or locked-hip shuffling that trips over a 5 mm floor seam. Production humanoid RL stacks organize rewards into three strict buckets: task tracking (linear/angular velocity or upper-body pose targets), physical regularization (torque squared, joint acceleration, action-rate ‖a_t − a_{t-1}‖², joint-limit margins), and gait-prior terms (feet air time, clearance height, contact-force caps, and upright torso orientation).",
          },
          {
            type: "table",
            caption: "Table 1: Core Reward Terms for Deployable Humanoid Whole-Body RL",
            headers: ["Reward Category", "Mathematical Form", "Engineering Purpose"],
            rows: [
              ["Velocity / Pose Tracking", "exp(−‖v_cmd − v‖² / σ²)", "Drives commanded walking speed, yaw rate, and torso height"],
              ["Action Smoothness", "−w₁ ‖a_t − a_{t−1}‖² − w₂ ‖a_t − 2a_{t−1} + a_{t−2}‖²", "Eliminates high-frequency motor chatter and gearbox wear"],
              ["Energy / Thermal Proxy", "−w_τ ‖τ‖² − w_p ∑ |τ_i q̇_i|", "Encourages straight-knee stance and prevents stator overheating"],
              ["Foot Air Time & Clearance", "+w_air (t_air − t_target) · 𝟙_touchdown", "Prevents foot-dragging shuffle and enforces clean swing clearance"],
              ["Contact & Torque Safety", "−w_f ∑ max(0, f_i − f_max)²", "Prevents foot-stomping impacts that saturate ankle sensors"],
            ],
          },
          {
            type: "paragraph",
            text: "Curriculum learning is equally decisive: if you spawn a freshly initialized neural network on 18 cm stairs or steep gravel, every episode terminates in 0.4 seconds and gradients vanish. Instead, promote each parallel environment up a terrain-difficulty ladder only when the robot traverses >80% of its commanded distance, and demote it if it falls early—automatically matching task difficulty to current policy competence.",
          },
        ],
      },
      {
        id: "teacher-student-distillation",
        heading: "3. Privileged Teacher-Student Distillation and Asymmetric Actor-Critic",
        blocks: [
          {
            type: "paragraph",
            text: "Real humanoids do not have a ground-truth CoM velocity sensor, an exact friction meter under their soles, or a noise-free 360° heightmap. Yet during simulation, giving the policy access to privileged state s_priv speeds up RL convergence by 3–10×. Two proven patterns bridge this observability gap: (1) Two-Stage Teacher-Student Distillation (used in OmniH2O, ExBody2, and perceptive locomotion), where a privileged teacher π_teacher(a | o_t, s_priv) is trained with PPO and then distilled via DAgger into a student π_student(a | o_{t-H:t}) that sees only onboard proprioception and vision; and (2) Single-Stage Asymmetric Actor-Critic, where the Critic V(o_t, s_priv) sees privileged state during training to produce low-variance advantage estimates while the Actor π(a | o_{t-H:t}) is deployable from step zero.",
          },
          {
            type: "diagram",
            diagramId: "teacher-student-rl",
            caption:
              "Two-stage Teacher-Student distillation: the privileged PPO teacher learns optimal whole-body coordination rapidly, then DAgger trains a deployable student from noisy onboard sensor history.",
          },
          {
            type: "worked-example",
            title: "Worked Example: Throughput & Wall-Clock Budget for 4,096 Parallel Humanoids",
            setup:
              "A 29-DoF humanoid simulation runs on 1× RTX 4090 in Isaac Lab with physics dt = 0.005 s (200 Hz) and policy decimation = 4 (50 Hz control, 0.02 s/step), across N_env = 4,096 parallel robots achieving 80,000 policy steps/sec.",
            steps: [
              "1. Simulated robot-time accumulated per wall-clock second: 80,000 steps/s × 0.02 s/step = 1,600 robot-seconds/sec (1,600× real time).",
              "2. A typical PPO locomotion teacher converges after ~200 million policy steps (about 2,000 PPO iterations × 24 steps/env × 4,096 envs).",
              "3. Total wall-clock training time: 200,000,000 / 80,000 = 2,500 seconds ≈ 41.7 minutes—representing 46.3 days of continuous real-world walking experience.",
              "4. Stage-2 DAgger distillation typically converges in 30–50 million steps (~10 minutes), giving a complete end-to-end teacher+student iteration in under 1 hour.",
            ],
            result:
              "Single-GPU massively parallel simulation turns 46 days of bipedal walking into a 42-minute training run, allowing 5–10 reward and randomization iterations per engineering day.",
          },
          {
            type: "callout",
            tone: "guidance",
            title: "Debugging Checklist When Whole-Body RL Won't Transfer",
            body: "Before tweaking PPO hyperparameters, inspect four physical invariants:",
            points: [
              "Check action scaling and default pose q_0: policies should predict residuals Δq around a comfortable standing pose (q_des = q_0 + scale · a_t) with scale ≈ 0.25–0.5 rad, never raw full-range angles.",
              "Verify observation normalization and clipping: an unclipped IMU spike on real hardware can saturate MLP hidden activations and trigger violent limb flailing.",
              "Test the student in simulation with 2× your expected sensor noise and 1 dropped packet every 20 ticks before ever putting it on the gantry.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Unified multi-skill whole-body policies that seamlessly blend locomotion, bimanual heavy lifting, door opening, and fall recovery without catastrophic interference between skills.",
      "Eliminating manual reward-weight tuning via foundation vision-language reward models or structured physics-based motion priors.",
      "Safe online fine-tuning on real humanoid hardware without risking mechanical damage during exploration.",
    ],
    whatToBuildNext: [
      "Adopt Asymmetric Actor-Critic as your default single-stage baseline for locomotion, and reserve two-stage Teacher-Student DAgger for perceptive vision/heightmap policies where visual rendering slows down PPO.",
      "Add automated left-right symmetry data augmentation to your PPO buffer—it halves sample complexity and eliminates asymmetric limping gaits.",
    ],
    references: [
      {
        id: "rudin2022",
        authors: "N. Rudin, D. Hoeller, P. Reist, M. Hutter",
        year: 2022,
        title: "Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning",
        venue: "CoRL / arXiv:2109.11978",
        url: "https://arxiv.org/abs/2109.11978",
      },
      {
        id: "ross2011dagger",
        authors: "S. Ross, G. J. Gordon, D. Bagnell",
        year: 2011,
        title: "A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning (DAgger)",
        venue: "AISTATS / arXiv:1011.0686",
        url: "https://arxiv.org/abs/1011.0686",
      },
      {
        id: "he2024omnih2o",
        authors: "T. He, Z. Luo, X. He, W. Xiao, C. Zhang, W. Zhang, K. Kitani, C. Liu, G. Shi",
        year: 2024,
        title: "OmniH2O: Universal and Dexterous Human-to-Humanoid Whole-Body Teleoperation and Learning",
        venue: "CoRL / arXiv:2406.08858",
        url: "https://arxiv.org/abs/2406.08858",
      },
      {
        id: "radosavovic2024",
        authors: "I. Radosavovic, T. Xiao, B. Zhang, T. Darrell, J. Malik, K. Sreenath",
        year: 2024,
        title: "Real-world humanoid locomotion with reinforcement learning",
        venue: "Science Robotics / arXiv:2303.03381",
        url: "https://arxiv.org/abs/2303.03381",
      },
    ],
    relatedSlugs: [
      "sim-to-real-and-domain-randomization",
      "human-motion-retargeting-and-imitation",
      "dynamic-balance-and-locomotion",
    ],
  },

  {
    number: "12",
    slug: "human-motion-retargeting-and-imitation",
    title: "Human Motion Retargeting and Imitation: Mapping Human Kinematics to Humanoid Hardware",
    shortTitle: "Human Motion Retargeting & Imitation",
    deck: "Why copying human joint angles directly makes a humanoid topple, how feasibility filtering curates AMASS mocap, and how ExBody2, OmniH2O, HOVER, and BeyondMimic turn human movement into real control.",
    seoTitle: "Human Motion Retargeting for Humanoids: ExBody2, OmniH2O, HOVER & BeyondMimic",
    seoDescription:
      "Research-level guide to human-to-humanoid motion retargeting and imitation: SMPL kinematic IK, foot-skate removal, dynamic feasibility filtering, ExBody2, OmniH2O, HOVER, ASAP, and BeyondMimic.",
    category: "Foundation Models & RL",
    tags: ["Motion Retargeting", "ExBody2", "OmniH2O", "HOVER", "BeyondMimic", "AMASS"],
    publishedAt: "2026-12-29",
    readingTimeMin: 11,
    heroImage: "/art/i3-panel-09-mocap-retarget",
    heroAlt: "Comic panel showing human motion-capture skeleton keypoints mapped onto ORI's humanoid morphology with infeasible poses filtered out.",
    heroCaption:
      "Human motion capture is a goldmine of natural whole-body coordination, but human morphology, mass distribution, and torque limits differ sharply from robot hardware—requiring kinematic IK plus physics-based RL repair.",
    heroPanelRef: {
      issue: 3,
      panel: 9,
      panelSlug: "panel-09-mocap-retarget",
      label: "Issue #3, Panel 9",
    },
    ogImage: "/og/magazine-human-motion-retargeting-and-imitation.jpg",
    ogAlt: "Humanoid Comic Magazine: Human Motion Retargeting and Imitation",
    comicRefs: [
      { issue: 3, panel: 9, panelSlug: "panel-09-mocap-retarget", label: "Issue #3, Panel 9 (Human Motion Imitation & Retargeting)" },
    ],
    learnHubSlug: "motion-retargeting",
    learnHubTitle: "Human Motion Imitation and Retargeting Hub",
    keyTakeaways: [
      "Direct joint-angle copy from human mocap fails because human and humanoid link ratios, joint DoFs (e.g. human 3-DoF spine & clavicles vs. rigid robot torso), and mass distributions differ dramatically.",
      "Kinematic retargeting solves a constrained nonlinear optimization matching scaled 3D keypoints while enforcing joint limits and eliminating foot skating—but kinematic validity does NOT guarantee dynamic balance.",
      "Filtering infeasible clips before RL training (e.g. curating AMASS in ExBody2) prevents policies from wasting capacity or destabilizing on physically impossible backflips and hyper-extensions.",
      "Unified multi-mode controllers like HOVER (He et al., 2024) and guided-diffusion trackers like BeyondMimic (2025) let a single humanoid policy switch seamlessly between root-velocity walking, upper-body teleop, and full-body motion tracking.",
    ],
    sections: [
      {
        id: "kinematic-and-dynamic-mismatch",
        heading: "1. Kinematic Retargeting vs. Dynamic Feasibility",
        blocks: [
          {
            type: "paragraph",
            text: "Large human motion-capture archives like AMASS (thousands of SMPL body sequences) and LAFAN1 capture natural walking, crouching, reaching, dancing, and carrying. Yet playing a human SMPL skeleton directly on a humanoid robot fails immediately for two reasons. First is kinematic mismatch: a human torso has a flexible multi-vertebra spine and mobile scapulae, whereas most humanoids have a 1-to-3-DoF waist and fixed shoulder mounts; link lengths (thigh-to-shin ratio, arm span) also differ. Second is dynamic mismatch: a humanoid's heavy aluminum hip actuators and torso battery place its CoM higher and shift its inertia tensor relative to a human athlete, so a balanced human lean frequently puts the robot's ZMP completely outside its foot sole.",
          },
          {
            type: "equation",
            number: "1",
            title: "Optimization-Based Kinematic Motion Retargeting",
            mathml:
              "<mrow><munder><mo>min</mo><msub><mi>q</mi><mi>t</mi></msub></munder><mspace width='0.3em'/><munder><mo>∑</mo><mrow><mi>k</mi><mo>∈</mo><mi>𝒦</mi></mrow></munder><msub><mi>w</mi><mi>k</mi></msub><msubsup><mrow><mo>‖</mo><msub><mi>p</mi><mi>k</mi></msub><mo>(</mo><msub><mi>q</mi><mi>t</mi></msub><mo>)</mo><mo>−</mo><msubsup><mover><mi>p</mi><mo>˜</mo></mover><mrow><mi>k</mi><mo>,</mo><mi>t</mi></mrow><mtext>human</mtext></msubsup><mo>‖</mo></mrow><mn>2</mn><mn>2</mn></msubsup><mo>+</mo><msub><mi>w</mi><mtext>reg</mtext></msub><msubsup><mrow><mo>‖</mo><msub><mi>q</mi><mi>t</mi></msub><mo>−</mo><msub><mi>q</mi><mrow><mi>t</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>‖</mo></mrow><mn>2</mn><mn>2</mn></msubsup><mspace width='1.2em'/><mtext>s.t.  </mtext><msub><mi>q</mi><mo>min</mo></msub><mo>≤</mo><msub><mi>q</mi><mi>t</mi></msub><mo>≤</mo><msub><mi>q</mi><mo>max</mo></msub></mrow>",
            ariaLabel: "Minimize over robot joint configuration q t the weighted sum of squared keypoint distances plus temporal smoothness regularization, subject to joint limits.",
            variables:
              "q_t: robot floating-base + joint configuration at frame t; p_k(q_t): forward-kinematics 3D position of robot keypoint k (hands, elbows, feet, head, pelvis); p̃_k^human: morphology-scaled human keypoint target; w_k: task priority weights (highest on feet & hands).",
          },
          {
            type: "diagram",
            diagramId: "motion-retargeting-pipeline",
            caption:
              "Four-stage retargeting pipeline: SMPL mocap → morphology-scaled IK with foot-skate cleanup → dynamic feasibility curation → physics-enforced RL tracking policy.",
          },
        ],
      },
      {
        id: "modern-imitation-architectures",
        heading: "2. From ExBody2 and OmniH2O to HOVER and BeyondMimic",
        blocks: [
          {
            type: "paragraph",
            text: "Modern humanoid imitation does not expect kinematic IK to produce dynamically balanced references; instead, it uses RL in parallel physics simulation to turn noisy, kinematically retargeted human references into dynamically feasible, zero-shot deployable whole-body policies. Four recent research milestones define the state of the art:",
          },
          {
            type: "table",
            caption: "Table 1: State-of-the-Art Human-to-Humanoid Imitation & Retargeting Systems",
            headers: ["System", "Year / arXiv", "Core Innovation", "Control Modes Supported"],
            rows: [
              ["OmniH2O", "2024 (2406.08858)", "Universal sim-to-real whole-body teleop & autonomous distillation from VR/RGB/language", "VR headset+hands teleop, RGB mocap, autonomous VLA"],
              ["HOVER", "2024 (2410.21229)", "Multi-mode policy distillation with command-masking into one unified neural WBC", "Seamless switch: root velocity, upper-body IK, full-body tracking"],
              ["ExBody2", "2024 (2412.13196)", "Feasibility-curated dataset + decoupled upper-body expression & lower-body stability", "Expressive whole-body motions without sacrificing balance"],
              ["BeyondMimic", "2025 (2508.08241)", "High-fidelity motion tracking combined with test-time guided diffusion for versatile tasks", "Agile tracking + zero-shot steering, obstacle avoidance, waypoints"],
            ],
          },
          {
            type: "worked-example",
            title: "Worked Example: Why Scaling Only by Height Fails on Arm-Reach Retargeting",
            setup:
              "A 1.78 m human performer (arm length L_h = 0.68 m) reaches forward to place an egg in a bowl 0.55 m ahead of the torso. The target humanoid is 1.65 m tall with a shorter arm length L_r = 0.56 m and a 15° smaller shoulder pitch limit.",
            steps: [
              "1. Uniform height scaling (1.65 / 1.78 = 0.927) places the scaled bowl target at 0.55 × 0.927 = 0.510 m ahead of the shoulder—91% of the robot's full 0.56 m arm extension.",
              "2. At 91% extension, the elbow approaches straight-arm singularity and the 15° shoulder-limit deficit prevents matching the wrist pitch, causing IK to pitch the entire torso forward by 18° to reach the bowl.",
              "3. That 18° torso lean shifts the robot's heavy torso battery CoM forward by ~11 cm—pushing the Capture Point past the toe edge unless the lower-body RL tracker automatically takes a compensating half-step forward.",
            ],
            result:
              "Never treat kinematic IK output as a hard full-body command: give lower-body RL explicit freedom to step and shift pelvis pose while prioritizing accurate hand-to-object end-effector tracking.",
          },
          {
            type: "callout",
            tone: "failure",
            title: "Common Retargeting Artifacts That Degrade Real Hardware",
            body: "Watch out for three dataset artifacts when ingesting AMASS or monocular video mocap:",
            points: [
              "Foot skating & floor penetration: monocular pose estimators float feet ±4 cm vertically and slide stance feet horizontally. Always lock stance-foot contacts during IK optimization before RL training.",
              "Impossible joint velocities: noisy mocap frames contain 1-frame spikes exceeding 15 rad/s that trigger massive torque penalties in RL; apply a zero-phase Butterworth low-pass filter (6–10 Hz cutoff) to retargeted trajectories.",
              "Self-collision on crossed arms or tight squats: humanoids have wider hip/shoulder actuator housings than human joints; run a mesh-collision filter on every retargeted clip before adding it to your training pool.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Real-time (<20 ms) dynamically feasible retargeting directly from monocular RGB video or lightweight consumer VR headsets without specialized optical mocap studios.",
      "Object-centric retargeting: preserving exact hand-object contact forces and functional grasp intent rather than just free-space wrist keypoints.",
      "Automatic cross-morphology transfer so a single curated motion library deploys cleanly across 1.3 m, 1.65 m, and 1.85 m humanoids without re-solving IK and retraining RL per robot.",
    ],
    whatToBuildNext: [
      "Build an automated mocap curation pipeline (zero-phase filter → foot-contact locking → self-collision check → simulation feasibility roll-out) so only physically trackable clips enter your RL dataset.",
      "Adopt HOVER-style command masking in your whole-body controller so the same low-level policy serves both VR teleoperators and autonomous System 1 VLAs without mode-switching glitches.",
    ],
    references: [
      {
        id: "he2024omnih2o",
        authors: "T. He, Z. Luo, X. He, W. Xiao, C. Zhang, W. Zhang, K. Kitani, C. Liu, G. Shi",
        year: 2024,
        title: "OmniH2O: Universal and Dexterous Human-to-Humanoid Whole-Body Teleoperation and Learning",
        venue: "CoRL / arXiv:2406.08858",
        url: "https://arxiv.org/abs/2406.08858",
      },
      {
        id: "he2024hover",
        authors: "T. He, W. Xiao, T. Lin, Z. Luo, Z. Xu, Z. Jiang, J. Kautz, C. Liu, G. Shi, X. Wang, L. Fan, Y. Zhu",
        year: 2024,
        title: "HOVER: Versatile Neural Whole-Body Controller for Humanoid Robots",
        venue: "ICRA / arXiv:2410.21229",
        url: "https://arxiv.org/abs/2410.21229",
      },
      {
        id: "ji2024exbody2",
        authors: "M. Ji, X. Peng, F. Liu, J. Li, G. Yang, X. Cheng, X. Wang",
        year: 2024,
        title: "ExBody2: Advanced Expressive Humanoid Whole-Body Control",
        venue: "arXiv:2412.13196",
        url: "https://arxiv.org/abs/2412.13196",
      },
      {
        id: "beyondmimic2025",
        authors: "Q. Liao, T. E. Truong, X. Huang, G. Tevet, K. Sreenath, C. K. Liu",
        year: 2025,
        title: "BeyondMimic: From Motion Tracking to Versatile Humanoid Control via Guided Diffusion",
        venue: "arXiv:2508.08241",
        url: "https://arxiv.org/abs/2508.08241",
      },
    ],
    relatedSlugs: [
      "whole-body-rl-and-teacher-student-distillation",
      "humanoid-data-pyramid-and-cross-embodiment",
      "sim-to-real-and-domain-randomization",
    ],
  },

  {
    number: "13",
    slug: "safety-hardware-interlocks-and-evaluation",
    title: "Humanoid Safety, Hardware Interlocks, Failure Modes, and Rigorous Evaluation",
    shortTitle: "Safety, Interlocks & Evaluation",
    deck: "Why neural policies can never be your safety layer, how <5 ms hardware Safe Torque Off and ISO standards govern human-robot contact, and how to run statistically honest real-world evaluations.",
    seoTitle: "Humanoid Robot Safety, Hardware Interlocks, ISO Standards & Evaluation Protocols",
    seoDescription:
      "Lead-engineer guide to humanoid safety and evaluation: ISO 10218, ISO/TS 15066, ISO/CD 25785-1, <5 ms hardware STO interlocks, VLA failure modes, SIMPLER, and Wilson confidence intervals.",
    category: "Safety & Systems",
    tags: ["Functional Safety", "STO", "ISO/TS 15066", "ISO 25785-1", "Evaluation", "SIMPLER"],
    publishedAt: "2026-12-29",
    readingTimeMin: 12,
    heroImage: "/art/i3-panel-11-safety-eval",
    heroAlt: "Comic panel illustrating humanoid safety layers, failure-mode guardrails, and multi-trial evaluation boards.",
    heroCaption:
      "Reliable humanoid deployment demands defense-in-depth—from independent <5 ms hardware Safe Torque Off below the motor drives up to statistically rigorous multi-trial evaluation protocols.",
    heroPanelRef: {
      issue: 3,
      panel: 11,
      panelSlug: "panel-11-safety-eval",
      label: "Issue #3, Panel 11",
    },
    ogImage: "/og/magazine-safety-hardware-interlocks-and-evaluation.jpg",
    ogAlt: "Humanoid Comic Magazine: Safety, Hardware Interlocks, and Evaluation",
    comicRefs: [
      { issue: 1, panel: 3, panelSlug: "panel-03-design-studio", label: "Issue #1, Panel 3 (Compliant Soft-Shell Industrial Design)" },
      { issue: 1, panel: 6, panelSlug: "panel-06-cable-snag", label: "Issue #1, Panel 6 (Hardware Safety Interlocks & Tether Hazards)" },
      { issue: 3, panel: 11, panelSlug: "panel-11-safety-eval", label: "Issue #3, Panel 11 (Safety, Failure Modes & Evaluation)" },
    ],
    learnHubSlug: "humanoid-actuators-power-and-safety",
    learnHubTitle: "Humanoid Actuators, Power and Safety Hub",
    keyTakeaways: [
      "A neural VLA or RL policy is non-deterministic and impossible to formally certify on its own; safety must be enforced by a defense-in-depth stack culminating in an independent hardware safety MCU with <5 ms Safe Torque Off (STO).",
      "Cutting torque blindly on a standing 65 kg humanoid creates a secondary falling-mass hazard; safety architectures must distinguish between controlled posture-hold / safe-crouch and immediate STO.",
      "Relevant standards span ISO 10218 (industrial robots), ISO/TS 15066 (collaborative biomechanical force/pressure limits), IEC 61508 (functional safety), and the developing ISO/CD 25785-1 for dynamically stable mobile/legged robots.",
      "Cherry-picked 1-of-1 demo videos hide catastrophic variance: rigorous evaluation reports multi-trial success rates with 95% Wilson confidence intervals, human-intervention counts, and OOD stress tests.",
    ],
    sections: [
      {
        id: "defense-in-depth-and-hardware-interlocks",
        heading: "1. Defense-in-Depth: Hardware Interlocks Below the Neural Stack",
        blocks: [
          {
            type: "paragraph",
            text: "Every humanoid team eventually learns a painful lesson during early lab testing: a high-level Linux process running Python, PyTorch, and ROS 2 WILL freeze, segfault, or emit a NaN action tensor at the worst possible moment. If your emergency stop or tether-snag interlock depends on that same Linux kernel reading a GPIO pin, it is not a safety system. Functional safety principles (IEC 61508) require an independent, deterministic safety microcontroller (e.g. dual-channel lockstep MCU) wired directly to hardware Safe Torque Off (STO) lines that cut MOSFET gate-drive power in under 5 ms whenever a physical E-stop, wireless dead-man switch, tether tension switch, or bus-watchdog times out.",
          },
          {
            type: "figure",
            image: "/art/i1-panel-06-cable-snag",
            alt: "Comic panel of ORI snagging a power tether cable and triggering the independent hardware safety interlock.",
            caption:
              "A snagged tether or runaway motor command must be arrested by a deterministic hardware interlock below the main compute OS—never by a software exception handler.",
            panelRef: {
              issue: 1,
              panel: 6,
              panelSlug: "panel-06-cable-snag",
              label: "Issue #1, Panel 6",
            },
          },
          {
            type: "diagram",
            diagramId: "safety-defense-stack",
            caption:
              "Four-layer humanoid safety stack: learned-policy watchdogs, deterministic WBC/CBF force & collision filters, motor-drive current/thermal ceilings, and independent <5 ms hardware STO.",
          },
          {
            type: "paragraph",
            text: "Mechanical industrial design is the passive fifth layer. As shown in Issue #1 Panel 3, compliant elastomeric soft shells over rigid aluminum frames round off pinch points around the hip, knee, and shoulder joints—spreading transient contact force over a larger area to stay within ISO/TS 15066 biomechanical pressure thresholds while making human coworkers dramatically more comfortable around a moving biped.",
          },
        ],
      },
      {
        id: "standards-and-biomechanical-limits",
        heading: "2. Standards Landscape and The Bipedal Fall Dilemma",
        blocks: [
          {
            type: "paragraph",
            text: "Humanoid safety sits at an evolving regulatory frontier. Traditional industrial robot arms are governed by ISO 10218 and collaborative power-and-force-limiting (PFL) guidelines in ISO/TS 15066:2016, which tabulates maximum permissible quasi-static and transient contact forces and pressures across 29 human body regions (for example, strict limits on the skull/face and neck, higher tolerances on shoulders and thighs). However, a dynamically balanced biped introduces a hazard absent from bolted arms: if an E-stop cuts torque instantaneously, a 65 kg robot collapses under gravity with ~600 J of potential energy. Recognizing this gap, ISO/TC 299 is actively developing ISO/CD 25785-1 specifically for dynamically stable industrial mobile robots (including legged and humanoid platforms).",
          },
          {
            type: "table",
            caption: "Table 1: Key Safety Standards Applicable to Humanoid Engineering",
            headers: ["Standard", "Scope", "Key Engineering Impact on Humanoids"],
            rows: [
              ["IEC 61508", "Functional safety of E/E/PE systems", "Defines SIL ratings, independent safety MCUs, dual-channel STO"],
              ["ISO 10218-1 / -2", "Industrial robot & cell safety", "E-stop categories, workspace safeguarding, speed & separation monitoring"],
              ["ISO/TS 15066:2016", "Collaborative robots (PFL)", "Biomechanical pain/injury force & pressure limits; effective moving mass calculation"],
              ["ISO/CD 25785-1", "Dynamically stable mobile/legged robots (in dev)", "Addresses fall-energy mitigation, dynamic balance loss, and safe-stop transitions"],
            ],
          },
          {
            type: "equation",
            number: "1",
            title: "ISO/TS 15066 Transient Contact Velocity Ceiling & Effective Mass",
            mathml:
              "<mrow><msub><mi>v</mi><mtext>rel,max</mtext></msub><mo>=</mo><mfrac><msub><mi>F</mi><mtext>max</mtext></msub><msqrt><mi>k</mi><mo>·</mo><mi>μ</mi></msqrt></mfrac><mo>,</mo><mspace width='1.8em'/><mi>μ</mi><mo>=</mo><msup><mrow><mo>(</mo><mfrac><mn>1</mn><msub><mi>m</mi><mi>H</mi></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>m</mi><mi>R</mi></msub></mfrac><mo>)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow>",
            ariaLabel: "Maximum relative contact velocity equals F max divided by square root of body spring constant k times reduced mass mu.",
            variables:
              "v_rel,max: maximum safe approach velocity (m/s); F_max: permissible transient contact force for the target body region (N); k: effective human body-region spring constant (N/m); m_H: effective human body-region mass (kg); m_R: effective reflected robot mass along the contact normal (kg).",
          },
        ],
      },
      {
        id: "rigorous-evaluation-protocols",
        heading: "3. Rigorous Evaluation: Counting Interventions and Confidence Intervals",
        blocks: [
          {
            type: "paragraph",
            text: "The robotics industry has a chronic evaluation problem: a single edited 45-second video of a humanoid folding a shirt or placing an egg proves existence (n = 1), not engineering readiness. Because real-world evaluation is expensive, teams often test only 5 or 10 trials—where random luck easily masks a 25% regression between model checkpoints. Statistically honest evaluation requires: (1) locked, pre-registered initial-state distributions (including OOD lighting and distractor sweeps), (2) blind A/B testing between policy checkpoints so operators cannot subtly nudge object placement, (3) reporting both task completion rate AND human-intervention count / safety violations, and (4) scalable real-correlated simulation suites like SIMPLER (Li et al., 2024, arXiv:2405.05941) to screen checkpoints before burning real robot hours.",
          },
          {
            type: "worked-example",
            title: "Worked Example: Why 10 Trials Cannot Distinguish a 70% Policy from a 90% Policy",
            setup:
              "Policy A scores 8/10 (80%) and Policy B scores 9/10 (90%) on a real-world bowl-delivery benchmark. Compute the 95% Wilson score confidence intervals for both.",
            steps: [
              "1. Wilson interval formula for p̂ = k/n with z = 1.96: (p̂ + z²/(2n) ± z √(p̂(1−p̂)/n + z²/(4n²))) / (1 + z²/n).",
              "2. For Policy A (8/10, p̂ = 0.80): 95% CI is [49.0%, 94.3%]—a massive 45-percentage-point uncertainty band!",
              "3. For Policy B (9/10, p̂ = 0.90): 95% CI is [59.6%, 98.2%]—heavily overlapping Policy A's interval (p > 0.5, completely indistinguishable).",
              "4. To separate an 80% policy from a 90% policy with 80% statistical power (α = 0.05), you need ~200 real-world trials per policy—or a high-correlation sim evaluator (SIMPLER) for fast screening followed by 50–100 blind real-world trials for release gates.",
            ],
            result:
              "Never ship a VLA or WBC checkpoint based on a 10-trial delta. Report exact k/n counts, 95% Wilson intervals, intervention rates, and worst-case failure modes on every release.",
          },
          {
            type: "callout",
            tone: "guidance",
            title: "Release-Gate Checklist Before Untethered Humanoid Deployment",
            body: "Require every firmware and policy release to pass five gates:",
            points: [
              "Hardware STO latency verified <5 ms on an oscilloscope across E-stop, wireless dead-man, and bus-timeout triggers.",
              "Deterministic WBC/joint-limit wrapper tested against injected NaN, ±∞, and 100 Hz step-impulse policy outputs.",
              "System 2 stale-latent watchdog tested by pausing the VLM process mid-reach—robot must freeze smoothly within 250 ms.",
              "Minimum 30–50 blind real-world trials spanning nominal + OOD distractors, logging task success, cycle time, peak contact force, and safety interventions.",
              "Full black-box flight-recorder ring buffer (last 5 minutes of 500 Hz joint/IMU/bus state + compressed camera frames) saved automatically on every fault.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Controlled-fall policies that actively tuck arms, protect the head/battery, and steer a falling 65 kg humanoid away from nearby humans when balance recovery is impossible.",
      "Formal runtime verification of Control Barrier Functions (CBFs) wrapped around non-deterministic flow-matching VLAs without overly constraining dexterous contact tasks.",
      "Shared, reproducible open real-world humanoid evaluation benchmarks that prevent lab-specific lighting and table overfitting.",
    ],
    whatToBuildNext: [
      "Add an automatic flight-recorder ring buffer and a structured trial-scoring CLI (auto-computing Wilson 95% CIs and intervention rates) to your lab workflow this week.",
      "Build a deterministic C++ safety filter between your neural policy and EtherCAT master that clamps joint positions, velocities, torques, and self-collision distances at 1 kHz.",
    ],
    references: [
      {
        id: "iec61508",
        authors: "International Electrotechnical Commission (IEC)",
        year: 2010,
        title: "IEC 61508: Functional Safety of Electrical/Electronic/Programmable Electronic Safety-Related Systems",
        venue: "IEC International Standard",
        url: "https://www.iec.ch/functional-safety",
      },
      {
        id: "iso10218",
        authors: "International Organization for Standardization (ISO)",
        year: 2025,
        title: "ISO 10218: Robotics — Safety requirements for industrial robots",
        venue: "ISO Standard",
        url: "https://www.iso.org/standard/73933.html",
      },
      {
        id: "iso15066",
        authors: "International Organization for Standardization (ISO)",
        year: 2016,
        title: "ISO/TS 15066:2016 Robots and robotic devices — Collaborative robots",
        venue: "ISO Technical Specification",
        url: "https://www.iso.org/obp/ui/en?_escaped_fragment_=iso:std:62996:en",
      },
      {
        id: "iso25785",
        authors: "International Organization for Standardization (ISO/TC 299)",
        year: 2026,
        title: "ISO/CD 25785-1: Robotics — Safety requirements for dynamically stable industrial mobile robots (legged, wheeled, or other forms of locomotion)",
        venue: "ISO Committee Draft",
        url: "https://www.iso.org/standard/91469.html",
      },
      {
        id: "li2024simpler",
        authors: "X. Li, K. Hsu, J. Gu, K. Pertsch, O. Mees, H. R. Walke, C. Fu, I. Lunawat, et al.",
        year: 2024,
        title: "Evaluating Real-World Robot Manipulation Policies in Simulation (SIMPLER)",
        venue: "CoRL / arXiv:2405.05941",
        url: "https://arxiv.org/abs/2405.05941",
      },
    ],
    relatedSlugs: [
      "dual-system-architectures-and-latency",
      "humanoid-actuator-design",
      "vision-language-action-models",
    ],
  },
];
