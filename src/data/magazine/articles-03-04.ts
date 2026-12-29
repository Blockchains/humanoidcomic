import type { MagazineArticle } from "./types";

export const ARTICLES_03_04: MagazineArticle[] = [
  {
    number: "03",
    slug: "sim-to-real-and-domain-randomization",
    title: "Closing the Sim-to-Real Gap: Domain Randomization, System Identification, and Latency Modeling",
    shortTitle: "Closing the Sim-to-Real Gap",
    deck: "Why policies that score 99.8% in GPU simulation fall over on a real lab floor, how action-delay buffers and RMA close the gap, and why over-randomizing destroys peak agility.",
    seoTitle: "Sim-to-Real Transfer for Humanoids: Domain Randomization, System ID & RMA",
    seoDescription:
      "Lead-engineer guide to closing the sim-to-real gap in humanoid locomotion and dexterous grasping: contact dynamics, actuator hysteresis, 15-25 ms latency randomization, RMA, and real-to-sim delta models.",
    category: "Locomotion & Hardware",
    tags: ["Sim-to-Real", "Domain Randomization", "System ID", "RMA", "Action Latency", "ASAP"],
    publishedAt: "2026-12-29",
    readingTimeMin: 11,
    heroImage: "/art/p05-sim2real-split",
    heroAlt: "Split-screen panel comparing clean GPU simulation on the left against wet, uneven real-world terrain on the right.",
    heroCaption:
      "The reality gap is rarely one big error—it is the compounding of 15–25 ms transport latency, unmodeled gearbox friction, foot-sole compliance, and surface friction variation.",
    heroPanelRef: {
      issue: 1,
      panel: 9,
      panelSlug: "panel-09-sim2real-split",
      label: "Issue #1, Panel 9",
    },
    ogImage: "/og/magazine-sim-to-real-and-domain-randomization.jpg",
    ogAlt: "Humanoid Comic Magazine: Closing the Sim-to-Real Gap",
    comicRefs: [
      { issue: 1, panel: 2, panelSlug: "panel-02-sim-confidence", label: "Issue #1, Panel 2 (Domain Randomization vs. Unmodeled Dynamics)" },
      { issue: 1, panel: 9, panelSlug: "panel-09-sim2real-split", label: "Issue #1, Panel 9 (Closing the Friction & Latency Gap)" },
      { issue: 2, panel: 11, panelSlug: "panel-11-sim-to-real", label: "Issue #2, Panel 11 (Sim-to-Real for Dexterous Grasping)" },
    ],
    learnHubSlug: "whole-body-control-and-sim-to-real",
    learnHubTitle: "Whole-Body Control and Sim-to-Real Hub",
    keyTakeaways: [
      "The dominant sim-to-real killers on humanoids are actuator dynamics (backlash, viscous damping, current saturation) and unmodeled sensor-to-actuator transport delay (typically 15–25 ms).",
      "Blindly widening domain randomization produces overly conservative, sluggish policies; pair tight system identification of known hardware parameters with targeted randomization of uncertain environment parameters.",
      "Online adaptation architectures like RMA (Rapid Motor Adaptation) let a student policy infer a latent dynamics vector z_t from a 0.5–1.0 s proprioceptive history, recovering near-oracle agility.",
      "For contact-rich grasping (like lifting an egg), contact-patch compliance and object friction variance matter more than visual realism when policies rely on proprioception and tactile feedback.",
    ],
    sections: [
      {
        id: "anatomy-of-the-reality-gap",
        heading: "1. Anatomy of the Humanoid Reality Gap",
        blocks: [
          {
            type: "paragraph",
            text: "Modern GPU rigid-body simulators—Isaac Gym, Isaac Lab, and MuJoCo MJX—step thousands of humanoid robots faster than real time, letting RL policies accumulate years of walking experience in an afternoon. Yet a policy that achieves 99.8% success in nominal simulation routinely vibrates, trips, or drops objects on its first real-world trial. As surveyed by Zhao et al. (2020) and demonstrated in Hwangbo et al. (2019), the reality gap is not a mysterious flaw in neural networks; it is a measurable mismatch across four physical layers: rigid-body contact resolution, actuator electromechanical dynamics, observation noise/drift, and discrete transport latency.",
          },
          {
            type: "paragraph",
            text: "Consider actuator torque tracking. Most simulators default to an ideal PD torque law τ = K_p (q_des − q) − K_d q̇ applied instantaneously at the next physics substep. Real actuators exhibit gear-mesh Coulomb friction, velocity-dependent viscous losses, rotor-to-link backlash, phase-current slew limits, and a 15–25 ms end-to-end transport delay from encoder sampling through EtherCAT/CAN-FD framing, policy inference, and motor-drive PWM update. If the policy never experienced that delay during training, its learned feedback gains have insufficient phase margin on hardware and immediately burst into self-excited oscillation.",
          },
          {
            type: "figure",
            image: "/art/i1-panel-02-sim-confidence",
            alt: "Engineers inspecting thousands of simulated ORI robots walking on a wall of monitors.",
            caption:
              "High reward in nominal simulation is a necessary condition, never a sufficient one: policies exploit simulator contact artifacts unless dynamics, friction, and latency are explicitly perturbed.",
            panelRef: {
              issue: 1,
              panel: 2,
              panelSlug: "panel-02-sim-confidence",
              label: "Issue #1, Panel 2",
            },
          },
        ],
      },
      {
        id: "dr-vs-sysid-vs-rma",
        heading: "2. Domain Randomization, System Identification, and Online Adaptation",
        blocks: [
          {
            type: "paragraph",
            text: "Domain Randomization (DR) formulates sim-to-real as robust control over a distribution of simulator parameters ξ ~ P(ξ), maximizing expected return E_ξ [ J(π, ξ) ]. OpenAI et al. (2018) famously used aggressive DR—randomizing object mass, friction, tendon stiffness, and lighting—to transfer an in-hand Rubik's cube / block-reorientation policy zero-shot onto the Shadow Dexterous Hand. However, pure DR optimizes a single fixed policy to survive the worst-case corners of P(ξ). If you randomize friction from μ = 0.1 to 1.5 and payload from 0 to 15 kg without giving the policy memory, the optimal memoryless policy walks stiffly and cautiously on every surface.",
          },
          {
            type: "equation",
            number: "1",
            title: "Robust DR Objective vs. Latent-Conditioned Adaptation (RMA)",
            mathml:
              "<mrow><munder><mo>max</mo><mi>π</mi></munder><mspace width='0.3em'/><msub><mi>𝔼</mi><mrow><mi>ξ</mi><mo>∼</mo><mi>P</mi><mo>(</mo><mi>ξ</mi><mo>)</mo></mrow></msub><mo>[</mo><mi>J</mi><mo>(</mo><mi>π</mi><mo>,</mo><mi>ξ</mi><mo>)</mo><mo>]</mo><mspace width='1.5em'/><mo>⇒</mo><mspace width='1.5em'/><msub><mi>z</mi><mi>t</mi></msub><mo>=</mo><msub><mi>ϕ</mi><mtext>adapt</mtext></msub><mo>(</mo><msub><mi>o</mi><mrow><mi>t</mi><mo>−</mo><mi>H</mi><mo>:</mo><mi>t</mi></mrow></msub><mo>,</mo><msub><mi>a</mi><mrow><mi>t</mi><mo>−</mo><mi>H</mi><mo>:</mo><mi>t</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>)</mo></mrow>",
            ariaLabel: "Maximize over pi the expected return over xi sampled from P of xi; with RMA, adaptation module phi computes latent z t from history of observations and actions.",
            variables:
              "ξ: vector of randomized physics parameters (friction, mass, CoM offset, motor strength, delay); z_t: low-dimensional extrinsics latent inferred online from H steps of proprioceptive history (typically H = 20–50 ticks).",
          },
          {
            type: "paragraph",
            text: "Kumar et al. (2021) solved the conservatism trap with Rapid Motor Adaptation (RMA): in Phase 1, a base policy is trained with an encoder that compresses exact simulator parameters ξ into a compact extrinsics vector z_t. In Phase 2, a 1D-CNN or temporal encoder is trained by supervised regression to predict z_t solely from recent joint positions, velocities, IMU readings, and past actions. At deployment, the robot adapts within a fraction of a second when stepping from dry concrete onto wet gravel or picking up a heavier payload.",
          },
          {
            type: "diagram",
            diagramId: "sim2real-loop",
            caption:
              "Closed-loop sim-to-real engineering: combine GPU parallel randomization and online adaptation (RMA) with real-world telemetry logging to refine actuator models and delta-action residuals (ASAP).",
          },
          {
            type: "table",
            caption: "Table 1: Recommended Humanoid Domain Randomization Ranges (Starting Baseline)",
            headers: ["Parameter", "Typical Randomization Range", "Why It Matters"],
            rows: [
              ["Ground / fingertip friction μ", "0.25 – 1.25 (uniform)", "Covers wet tile, dusty concrete, rubber-on-eggshell"],
              ["Action / observation latency", "10 – 30 ms (1–2 ticks @ 50 Hz)", "Prevents phase-margin instability and ankle chatter"],
              ["Actuator torque scale & Kp/Kd", "±15% torque, ±20% Kp/Kd", "Absorbs hot stator K_m drop and bus voltage sag"],
              ["Link mass & torso CoM offset", "±10% mass, ±3 cm CoM XYZ", "Handles battery swap tolerance & payload shifts"],
              ["Joint friction & armature", "0.01–0.1 N·m + ±20% armature", "Captures planetary gear drag and reflected inertia"],
              ["External push disturbances", "0.3–0.8 m/s impulse every 5–10 s", "Forces genuine step recovery rather than static balance"],
            ],
          },
        ],
      },
      {
        id: "real-to-sim-and-grasping",
        heading: "3. Real-to-Sim Delta Models and Dexterous Grasping Transfer",
        blocks: [
          {
            type: "paragraph",
            text: "For extreme agile motions—jumping, fast kicks, or dynamic whole-body manipulation—even well-tuned DR hits a ceiling because rigid-body physics engines miss nonlinearities like structural flex in carbon-fiber shins or cable stretch in tendon hands. Recent real-to-sim approaches such as ASAP (He et al., 2025, arXiv:2502.01143) roll out a pre-trained policy on the real humanoid, record the state-trajectory discrepancy between sim and real, and train a lightweight delta-action model Δa(s, a) in simulation so the simulator's next-state distribution matches real hardware. Fine-tuning the RL policy inside this aligned simulator dramatically raises real-world agility without needing to hand-model every mechanical flex mode.",
          },
          {
            type: "figure",
            image: "/art/i2-panel-11-sim-to-real",
            alt: "Split panel showing simulated tendon hand grasping randomized eggs and real robot hand matching the grasp.",
            caption:
              "For fragile grasping, randomizing object mass, friction, tendon hysteresis, and fingertip compliance in simulation teaches the hand to rely on gentle closed-loop force modulation instead of brittle open-loop positions.",
            panelRef: {
              issue: 2,
              panel: 11,
              panelSlug: "panel-11-sim-to-real",
              label: "Issue #2, Panel 11",
            },
          },
          {
            type: "worked-example",
            title: "Worked Example: Phase-Lag Budget from 20 ms Unmodeled Latency",
            setup:
              "An ankle impedance controller on a standing humanoid has a closed-loop crossover frequency f_c = 6 Hz. In simulation, control latency is 0 ms; on real hardware, total loop delay (encoder → EtherCAT → policy → PWM) is τ_d = 20 ms.",
            steps: [
              "1. Compute the phase lag introduced by a pure time delay τ_d at frequency f_c: Δφ = −360° × f_c × τ_d.",
              "2. Substitute f_c = 6 Hz and τ_d = 0.020 s: Δφ = −360° × 6 × 0.020 = −43.2°.",
              "3. A well-damped mechanical controller typically has 45°–60° of nominal phase margin. Losing 43.2° to unmodeled transport delay shrinks phase margin to ~2°–17°, pushing the ankle directly into sustained ringing on stiff floors.",
              "4. Injecting a 1-to-2-tick (20–40 ms at 50 Hz) ring-buffer delay into the simulator during RL training forces the policy to adopt lower effective crossover stiffness and predictive velocity damping, restoring >45° phase margin on hardware.",
            ],
            result:
              "20 ms of unmodeled loop delay erases ~43° of phase margin at 6 Hz. Modeling exact transport delay with a randomized FIFO buffer is the single highest-ROI sim-to-real fix.",
          },
          {
            type: "callout",
            tone: "guidance",
            title: "System ID Before Randomization",
            body: "Never randomize what you can measure in an afternoon on the bench:",
            points: [
              "Measure end-to-end transport latency with a logic analyzer or timestamped step-response test—don't guess.",
              "Run chirp sine-sweeps on an unloaded joint to identify actual armature (reflected inertia), viscous damping, and Coulomb friction.",
              "Weigh every sub-assembly and compare against CAD URDF/MJCF masses; wiring harnesses, fasteners, and thermal pads routinely add 8–12% unaccounted mass.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Accurate, GPU-parallel differentiable simulation of soft elastomeric fingertips, granular media (gravel/sand), and deformable cloth at >50,000 FPS.",
      "Automated closed-loop real-to-sim calibration that updates simulator physics continuously from fleet telemetry without human-in-the-loop system ID.",
      "Bridging visual sim-to-real for transparent, reflective, and specular objects without massive photorealistic rendering overhead.",
    ],
    whatToBuildNext: [
      "Add a deterministic latency-injection FIFO buffer (10–30 ms randomized per episode) and an actuator-network or torque-slew limiter to your RL training config before running your next training sweep.",
      "Instrument a 'sim-replay' script that feeds real logged joint commands into your simulator and plots joint-tracking error—any joint with >5° divergence reveals a URDF, friction, or delay bug immediately.",
    ],
    references: [
      {
        id: "openai2018",
        authors: "OpenAI, M. Andrychowicz, B. Baker, M. Chociej, R. Józefowicz, B. McGrew, et al.",
        year: 2018,
        title: "Learning Dexterous In-Hand Manipulation",
        venue: "IJRR / arXiv:1808.00177",
        url: "https://arxiv.org/abs/1808.00177",
      },
      {
        id: "hwangbo2019",
        authors: "J. Hwangbo, J. Lee, A. Dosovitskiy, D. Bellicoso, V. Tsounis, V. Koltun, M. Hutter",
        year: 2019,
        title: "Learning agile and dynamic motor skills for legged robots",
        venue: "Science Robotics / arXiv:1901.08652",
        url: "https://arxiv.org/abs/1901.08652",
      },
      {
        id: "zhao2020",
        authors: "W. Zhao, J. P. Queralta, T. Westerlund",
        year: 2020,
        title: "Sim-to-Real Transfer in Deep Reinforcement Learning for Robotics: a Survey",
        venue: "IEEE SSCI / arXiv:2009.13303",
        url: "https://arxiv.org/abs/2009.13303",
      },
      {
        id: "kumar2021",
        authors: "A. Kumar, Z. Fu, D. Pathak, J. Malik",
        year: 2021,
        title: "RMA: Rapid Motor Adaptation for Legged Robots",
        venue: "RSS / arXiv:2107.04034",
        url: "https://arxiv.org/abs/2107.04034",
      },
      {
        id: "he2025asap",
        authors: "T. He, J. Gao, W. Xiao, Y. Zhang, Z. Wang, J. Wang, Z. Luo, G. He, et al.",
        year: 2025,
        title: "ASAP: Aligning Simulation and Real-World Physics for Learning Agile Humanoid Whole-Body Skills",
        venue: "arXiv:2502.01143",
        url: "https://arxiv.org/abs/2502.01143",
      },
    ],
    relatedSlugs: [
      "whole-body-rl-and-teacher-student-distillation",
      "dynamic-balance-and-locomotion",
      "human-motion-retargeting-and-imitation",
    ],
  },

  {
    number: "04",
    slug: "dexterous-hands-and-tendon-mechanics",
    title: "Dexterous Humanoid Hands and Tendon Mechanics: Capstan Friction, Pretension, and 2n vs. n+1 Routing",
    shortTitle: "Dexterous Hands & Tendon Mechanics",
    deck: "Why 22 degrees of freedom cannot all fit motors inside the phalanges, how exponential capstan losses eat forearm torque, and how postural synergies simplify control.",
    seoTitle: "Dexterous Humanoid Hands & Tendon Mechanics: Capstan Friction, Pretension & Synergies",
    seoDescription:
      "Research-level guide to 22-DoF humanoid hand design: remote tendon drive vs. in-joint direct drive, Euler-Eytelwein capstan equation, UHMWPE creep & pretension, 2n vs. n+1 routing structure matrices, and Santello postural synergies.",
    category: "Dexterous Manipulation",
    tags: ["22-DoF Hand", "Tendon Drive", "Capstan Equation", "Pretension", "n+1 Routing", "Postural Synergies"],
    publishedAt: "2026-12-29",
    readingTimeMin: 13,
    heroImage: "/art/i2-panel-03-tendon-routing",
    heroAlt: "Close-up comic illustration of tendon cables wrapping around wrist and finger pulleys inside ORI's forearm.",
    heroCaption:
      "Every fixed guide a tendon slides across multiplies required motor tension exponentially via the Euler-Eytelwein capstan law—making low-friction rolling pulleys or PTFE-lined sheaths critical.",
    heroPanelRef: {
      issue: 2,
      panel: 3,
      panelSlug: "panel-03-tendon-routing",
      label: "Issue #2, Panel 3",
    },
    ogImage: "/og/magazine-dexterous-hands-and-tendon-mechanics.jpg",
    ogAlt: "Humanoid Comic Magazine: Dexterous Hands and Tendon Mechanics",
    comicRefs: [
      { issue: 2, panel: 1, panelSlug: "panel-01-morning-brief", label: "Issue #2, Panel 1 (Why 22 Degrees of Freedom)" },
      { issue: 2, panel: 2, panelSlug: "panel-02-tendon-vs-direct", label: "Issue #2, Panel 2 (Tendon vs. In-Joint Direct Drive)" },
      { issue: 2, panel: 3, panelSlug: "panel-03-tendon-routing", label: "Issue #2, Panel 3 (Capstan Friction)" },
      { issue: 2, panel: 4, panelSlug: "panel-04-slack-pretension", label: "Issue #2, Panel 4 (Pretension, Slack & Creep)" },
      { issue: 2, panel: 5, panelSlug: "panel-05-antagonistic-pair", label: "Issue #2, Panel 5 (2n vs. n+1 Antagonistic Routing)" },
      { issue: 2, panel: 6, panelSlug: "panel-06-underactuation-synergy", label: "Issue #2, Panel 6 (Underactuation & Synergies)" },
    ],
    learnHubSlug: "dexterous-hands-and-tendon-actuation",
    learnHubTitle: "Dexterous Hands and Tendon Actuation Hub",
    keyTakeaways: [
      "Human-scale dexterous hands require ~20–24 DoF (4 per finger + 4–5 for the opposable thumb + palm/wrist), leaving far too little volume inside human-sized phalanges for high-torque direct motors.",
      "Remote forearm tendon routing keeps the hand light and fast, but introduces exponential capstan friction losses T_in = T_out exp(μ θ) across every sliding guide.",
      "Because tendons can only pull (f_i > 0), controlling n joints requires at least n + 1 tendons (with a strictly positive nullspace vector in the routing matrix R) or 2n independent flexor/extensor pairs.",
      "Santello et al. (1998) proved that just the first two principal components of human hand posture explain >80% of grasp variance, enabling smart underactuation without sacrificing everyday dexterity.",
    ],
    sections: [
      {
        id: "why-22-dof-and-actuation-placement",
        heading: "1. Counting to 22 DoF and the Forearm-vs-Finger Trade-Off",
        blocks: [
          {
            type: "paragraph",
            text: "A canonical anthropomorphic hand model assigns 4 DoF to each of the four fingers—2 DoF at the metacarpophalangeal (MCP) knuckle for flexion and abduction/adduction, 1 DoF at the proximal interphalangeal (PIP) joint, and 1 DoF at the distal interphalangeal (DIP) joint—plus 4 to 5 DoF for the opposable thumb and 1–2 DoF for palm arch or wrist coupling, landing at 20–24 DoF (for reference, the Shadow Dexterous Hand E-series exposes 24 joints with 20 actuated DoF, coupling the distal DIP and PIP joints). Packing 20+ motors, gearboxes, encoders, and thermal paths inside a 190 mm × 85 mm human-sized hand envelope runs straight into physics: miniature 8–10 mm motors have tiny air-gap radii and terrible motor constants K_m, limiting fingertip pinch force or forcing bulky, heavy fingers that penalize arm inertia.",
          },
          {
            type: "figure",
            image: "/art/i2-panel-02-tendon-vs-direct",
            alt: "Comparison panel between remote forearm tendon actuation and in-joint direct motors.",
            caption:
              "Forearm tendon routing (like the human flexor digitorum profundus and Shadow Hand) moves motor mass proximally near the elbow; in-joint drives (like DLR Hand II or compact linkage hands) simplify wrist pass-through at the cost of finger bulk or lower DoF.",
            panelRef: {
              issue: 2,
              panel: 2,
              panelSlug: "panel-02-tendon-vs-direct",
              label: "Issue #2, Panel 2",
            },
          },
          {
            type: "table",
            caption: "Table 1: Dexterous Hand Actuation Architectures",
            headers: ["Architecture", "Examples", "Active DoF", "Strengths", "Primary Failure Modes"],
            rows: [
              ["Remote Forearm Tendons", "Shadow Hand, Utah/MIT Hand", "16–20", "Human-sized fingers, low distal inertia, high speed", "Capstan friction, cable creep/fraying, complex wrist routing"],
              ["In-Palm / In-Finger Micro-Motors", "DLR Hand II, Allegro, Leap", "12–16", "Modular wrist swap, zero tendon creep, simpler assembly", "Higher distal mass, thermal crowding, bulkier palm/links"],
              ["Hybrid (Linkage + Tendon)", "Commercial humanoid hands (6–16 DoF)", "6–16", "High pinch force on thumb/index, lower BOM cost", "Reduced in-hand reorientation dexterity"],
            ],
          },
        ],
      },
      {
        id: "capstan-friction-and-pretension",
        heading: "2. The Capstan Equation, Tendon Creep, and Pretension",
        blocks: [
          {
            type: "paragraph",
            text: "Whenever a tendon slides over a stationary guide pin or through a curved Bowden sheath, normal contact pressure builds along the arc of contact, creating an exponential friction loss described by the Euler–Eytelwein capstan equation. Worse, friction acts against motion in BOTH directions: when flexing a finger, the motor must overcome T_joint · exp(μ θ); when relaxing or sensing external contact force back at the forearm, friction attenuates the transmitted force by exp(−μ θ), creating a wide hysteresis deadband that blinds motor-current force estimation.",
          },
          {
            type: "equation",
            number: "1",
            title: "Euler–Eytelwein Capstan Law & Tendon Axial Stiffness",
            mathml:
              "<mrow><msub><mi>T</mi><mtext>in</mtext></msub><mo>=</mo><msub><mi>T</mi><mtext>out</mtext></msub><msup><mi>e</mi><mrow><mi>μ</mi><mi>θ</mi></mrow></msup><mo>,</mo><mspace width='1.8em'/><mi>Δ</mi><mi>L</mi><mo>=</mo><mfrac><mrow><mi>T</mi><mo>·</mo><mi>L</mi></mrow><mrow><mi>E</mi><mi>A</mi></mrow></mfrac></mrow>",
            ariaLabel: "T in equals T out times e to the mu theta. Elongation delta L equals T times L over E A.",
            variables:
              "T_in, T_out: tendon tensions before and after a sliding guide (N); μ: dynamic friction coefficient (0.04–0.10 for PTFE-coated Dyneema, 0.15–0.25 for dry steel-on-steel); θ: cumulative wrap angle (rad); L: tendon length (m); E: effective cable modulus; A: cross-sectional area.",
          },
          {
            type: "worked-example",
            title: "Worked Example: Cumulative Capstan Loss Across Wrist + 3 Finger Joints",
            setup:
              "A tendon runs from a forearm winch across a flexed wrist (45°), MCP (60°), PIP (60°), and DIP (30°)—total sliding wrap angle θ = 195° = 3.40 rad—to deliver T_out = 25 N at the fingertip.",
            steps: [
              "1. Case A (unlubricated fixed steel pins, μ = 0.20): exp(0.20 × 3.40) = exp(0.68) = 1.974. Required motor tension T_in = 25 × 1.974 = 49.4 N—nearly half the motor's output is wasted as heat and wear!",
              "2. Case B (PTFE-lined guides + UHMWPE/Dyneema braid, μ = 0.06): exp(0.06 × 3.40) = exp(0.204) = 1.226. Required motor tension drops to T_in = 25 × 1.226 = 30.7 N (81.5% transmission efficiency).",
              "3. Case C (miniature ball-bearing idlers at every joint, rolling μ_eff ≈ 0.015): exp(0.015 × 3.40) = 1.052. Required motor tension is 26.3 N (95% efficiency) and force-reflection hysteresis shrinks dramatically.",
            ],
            result:
              "Replacing sliding guides with miniature ball-bearing pulleys cuts required forearm motor torque by ~47% at deep finger flexion and preserves backdrivable tactile sensitivity.",
          },
          {
            type: "figure",
            image: "/art/i2-panel-04-slack-pretension",
            alt: "Comic panel illustrating slack tendon backlash versus properly pretensioned cables.",
            caption:
              "A slack tendon transmits zero force and introduces immediate positional backlash. Maintaining 5–15 N of baseline pretension eliminates deadband but accelerates UHMWPE creep unless tensioners or periodic zero-homing are built in.",
            panelRef: {
              issue: 2,
              panel: 4,
              panelSlug: "panel-04-slack-pretension",
              label: "Issue #2, Panel 4",
            },
          },
        ],
      },
      {
        id: "routing-matrix-and-synergies",
        heading: "3. 2n vs. n+1 Routing Structure Matrices and Postural Synergies",
        blocks: [
          {
            type: "paragraph",
            text: "Salisbury and Roth (1983) proved the foundational linear-algebraic condition for tendon-driven mechanisms: for an n-DoF finger driven by m tendons with moment-arm routing matrix R ∈ ℝ^{n × m}, joint torques obey τ = R f with f > 0 (strictly positive tensions). To generate arbitrary positive and negative torques on all n joints while keeping every tendon taut, R must have rank n AND possess a strictly positive nullspace vector f_null ∈ ker(R) with every entry > 0. The minimum number of tendons is m = n + 1 (e.g. 5 tendons for a 4-DoF finger), whereas an antagonistic 2n layout uses 2 tendons per joint (8 tendons for 4 DoF).",
          },
          {
            type: "equation",
            number: "2",
            title: "Tendon Force-to-Torque Mapping & Nullspace Pretension",
            mathml:
              "<mrow><mi>τ</mi><mo>=</mo><mi>R</mi><mi>f</mi><mo>,</mo><mspace width='1.5em'/><mi>f</mi><mo>=</mo><msup><mi>R</mi><mo>+</mo></msup><mi>τ</mi><mo>+</mo><mi>α</mi><msub><mi>f</mi><mtext>null</mtext></msub><mo>&gt;</mo><mn>0</mn><mo>,</mo><mspace width='1.5em'/><mi>R</mi><msub><mi>f</mi><mtext>null</mtext></msub><mo>=</mo><mn>0</mn></mrow>",
            ariaLabel: "Joint torque tau equals routing matrix R times tendon tension vector f. f equals pseudoinverse R plus tau plus scalar alpha times positive nullspace vector f null.",
            variables:
              "τ ∈ ℝⁿ: joint torque vector; R ∈ ℝ^{n×m}: pulley moment-arm matrix; f ∈ ℝᵐ: tendon tension vector (strictly positive); f_null > 0: internal pretension mode that stiffens joints without producing net motion; α > 0: pretension scalar.",
          },
          {
            type: "diagram",
            diagramId: "tendon-capstan-routing",
            caption:
              "Left: Capstan exponential tension loss over wrap angle θ. Right: Trade-off between decoupled 2n routing (simpler control, more motors) and minimal n+1 routing (coupled tension space, compact forearm).",
          },
          {
            type: "paragraph",
            text: "Do humanoid hands always need 20 independent actuators? Santello, Flanders, and Soechting (1998) recorded human subjects grasping 57 everyday objects and applied Principal Component Analysis (PCA) to 15 hand joint angles. Remarkably, the first two principal components—called postural synergies—accounted for over 80% of all hand posture variance, and the first three accounted for ~87%. Underactuated hands exploit this by mechanically coupling DIP and PIP flexion (either with a fixed-ratio tendon linkage or a compliant differential) so a single actuator closes a finger smoothly around irregular shapes while reserving full independent actuation for the thumb and index finger.",
          },
          {
            type: "callout",
            tone: "failure",
            title: "Tendon Hand Reliability Traps",
            body: "Three mechanical issues kill tendon hands after a few hundred hours of teleoperation:",
            points: [
              "UHMWPE (Dyneema/Spectra) cold-flow creep under continuous pretension: cables elongate 1–3% over days, shifting zero positions. Pre-stretch cables under 50% breaking load for 24 hours, use spring-loaded tensioners, or switch to stranded tungsten/stainless wire where bend radius permits.",
              "Minimum bend-radius fatigue: bending stranded steel cable around a pulley smaller than 15–20× cable diameter causes rapid strand breakage; Dyneema tolerates tighter radii (~6–8×) but abrades on sharp aluminum edges.",
              "Wrist cross-coupling: routing 20–40 tendons across a 2-DoF wrist changes tendon path length whenever the wrist flexes unless tendons pass strictly through the wrist's instantaneous center of rotation or are compensated in software.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Achieving 10,000-hour fatigue life on human-scale 20-DoF tendon hands without field re-tensioning or forearm teardown.",
      "Designing waterproof, dust-sealed tendon pass-throughs at the wrist and MCP knuckles for kitchen, lab, and factory environments.",
      "High-speed, zero-backlash thumb CMC opposition joints that match human thumb strength (>40 N key pinch) in a human-sized palm.",
    ],
    whatToBuildNext: [
      "Build an automated 100,000-cycle single-finger fatigue rig with inline load cells to measure cable creep and capstan friction drift before committing to a full 5-finger forearm.",
      "Use joint-side magnetic encoders (not just motor-side encoders) on every tendon-driven joint so your controller observes true joint angles directly despite cable stretch and capstan hysteresis.",
    ],
    references: [
      {
        id: "salisbury1983",
        authors: "J. K. Salisbury, B. Roth",
        year: 1983,
        title: "Kinematic and Force Analysis of Articulated Mechanical Hands",
        venue: "ASME Journal of Mechanisms, Transmissions, and Automation in Design, 105(1), 35–41",
        url: "https://asmedigitalcollection.asme.org/mechanicaldesign/article/105/1/35/433931/Kinematic-and-Force-Analysis-of-Articulated",
      },
      {
        id: "jacobsen1986",
        authors: "S. C. Jacobsen, E. K. Iversen, D. F. Knutti, R. T. Johnson, K. B. Biggers",
        year: 1986,
        title: "Design of the Utah/M.I.T. Dextrous Hand",
        venue: "IEEE ICRA",
        url: "https://people.csail.mit.edu/edsinger/raw/jacobsen_design_utah_hand.pdf",
      },
      {
        id: "santello1998",
        authors: "M. Santello, M. Flanders, J. F. Soechting",
        year: 1998,
        title: "Postural Hand Synergies for Tool Use",
        venue: "Journal of Neuroscience, 18(23), 10105–10115",
        url: "https://pubmed.ncbi.nlm.nih.gov/9822764/",
      },
      {
        id: "shadow2024",
        authors: "Shadow Robot Company",
        year: 2024,
        title: "Shadow Dexterous Hand E-Series Technical Specification",
        venue: "Technical Specification",
        url: "https://www.shadowrobot.com/wp-content/uploads/2024/06/20240610-UPDATED-shadow_dexterous_hand_e_technical_specification.pdf",
      },
      {
        id: "dlrhand2",
        authors: "DLR Institute of Robotics and Mechatronics",
        year: 2024,
        title: "DLR Hand II Technical Datasheet",
        venue: "DLR Specification",
        url: "https://www.dlr.de/de/rm/forschung/robotersysteme/hande/hand-ii/data-sheet-of-dlr-hand-ii",
      },
    ],
    relatedSlugs: [
      "tactile-sensing-and-slip-detection",
      "grasp-force-control-and-the-egg-problem",
      "humanoid-actuator-design",
    ],
  },
];
