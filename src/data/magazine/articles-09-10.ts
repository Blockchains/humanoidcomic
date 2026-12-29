import type { MagazineArticle } from "./types";

export const ARTICLES_09_10: MagazineArticle[] = [
  {
    number: "09",
    slug: "action-representations-chunking-diffusion-fast",
    title: "Action Representations for High-Frequency Control: Action Chunking, Diffusion, Flow Matching, and FAST Tokenization",
    shortTitle: "Action Chunking, Flow Matching & FAST",
    deck: "Why single-step behavioral cloning collapses quadratically, why naive per-step binning fails at 50 Hz, and how ACT, Diffusion Policy, π0 Flow Matching, and FAST DCT tokens solve continuous control.",
    seoTitle: "Robot Action Representations: ACT Chunking, Diffusion Policy, π0 Flow Matching & FAST",
    seoDescription:
      "Deep technical guide to action representations in humanoid VLAs: covariate shift O(εT²), ACT action chunking, Diffusion Policy, Conditional Flow Matching (π0), and FAST DCT+BPE tokenization.",
    category: "Foundation Models & RL",
    tags: ["Action Chunking", "ACT", "Diffusion Policy", "Flow Matching", "π0", "FAST Tokenization"],
    publishedAt: "2026-12-29",
    readingTimeMin: 13,
    heroImage: "/art/i3-panel-05-flow-matching",
    heroAlt: "Comic panel illustrating conditional flow matching integrating Gaussian noise into a smooth 50-step action chunk.",
    heroCaption:
      "Conditional flow matching learns straight velocity vectors u = A − ε from noise to continuous action chunks, letting π0 denoise 50-step dexterous trajectories in just 10 Euler steps.",
    heroPanelRef: {
      issue: 3,
      panel: 5,
      panelSlug: "panel-05-flow-matching",
      label: "Issue #3, Panel 5",
    },
    ogImage: "/og/magazine-action-representations-chunking-diffusion-fast.jpg",
    ogAlt: "Humanoid Comic Magazine: Action Chunking, Diffusion, Flow Matching, and FAST",
    comicRefs: [
      { issue: 3, panel: 4, panelSlug: "panel-04-action-chunking", label: "Issue #3, Panel 4 (ACT Action Chunking)" },
      { issue: 3, panel: 5, panelSlug: "panel-05-flow-matching", label: "Issue #3, Panel 5 (Diffusion & Flow-Matching Heads)" },
      { issue: 3, panel: 6, panelSlug: "panel-06-fast-tokens", label: "Issue #3, Panel 6 (Action Tokenization & FAST)" },
    ],
    learnHubSlug: "humanoid-foundation-models",
    learnHubTitle: "Humanoid Foundation Models and VLAs Hub",
    keyTakeaways: [
      "Single-step Behavioral Cloning suffers O(ε T²) compounding covariate shift (Ross et al., 2011) and fails on human pauses; predicting a k-step chunk cuts effective horizon by k—raising ACT real-world bimanual success from 1% at k=1 to 44% at k=100.",
      "Mean-squared-error (L2) regression averages multimodal human demonstrations (e.g. going left vs. right around an obstacle), steering straight into the obstacle; generative heads (Diffusion Policy, Flow Matching) sample sharp single modes.",
      "Conditional Flow Matching (π0) interpolates linearly between noise ε and action chunk A via A^τ = τ A + (1−τ)ε with target velocity A − ε, generating smooth 50-step chunks in 10 Euler steps.",
      "Per-timestep, per-dimension discrete binning breaks at 50+ Hz because adjacent timesteps are nearly identical (zero marginal information); FAST (Pertsch et al., 2025) applies DCT + Byte-Pair Encoding to compress chunks ~10× into dense autoregressive tokens.",
    ],
    sections: [
      {
        id: "compounding-errors-and-act",
        heading: "1. Compounding Errors and Action Chunking (ACT)",
        blocks: [
          {
            type: "paragraph",
            text: "In imitation learning, a policy trained to predict a single next action a_t = π(o_t) suffers two fatal failure modes on dexterous tasks. First, Ross, Gordon, and Bagnell (2011) proved that if a single-step policy makes an error with probability ε at each step, tiny state drifts push the robot outside the training distribution, causing expected total error to grow quadratically as O(ε T²) over a T-step horizon. Second, human teleoperators pause, hesitate, and vary their speed—so a single-step Markov policy observing a nearly static frame predicts zero velocity and freezes indefinitely.",
          },
          {
            type: "paragraph",
            text: "Zhao et al. (2023, ACT, arXiv:2304.13705) resolved both issues with Action Chunking with Transformers: instead of predicting one action, the policy predicts an entire sequence of k future actions A_t = (a_t, a_{t+1}, ..., a_{t+k-1}) using a Conditional Variational Autoencoder (CVAE) Transformer, optionally blending overlapping predictions with exponential temporal ensembling w_i = exp(−m · i). Cutting the effective decision horizon from T to T/k produced a dramatic jump in ACT's ablation: on fine-grained bimanual manipulation, success rose from 1% at k = 1 to 44% at k = 100.",
          },
          {
            type: "figure",
            image: "/art/i3-panel-04-action-chunking",
            alt: "Comic panel demonstrating how predicting a chunk of k future moves prevents compounding errors.",
            caption:
              "Action chunking collapses a 500-step horizon into 10–20 macro-decisions and eliminates teleoperator pause-freezing, though overly long chunks reduce closed-loop reactivity to sudden perturbations.",
            panelRef: {
              issue: 3,
              panel: 4,
              panelSlug: "panel-04-action-chunking",
              label: "Issue #3, Panel 4",
            },
          },
        ],
      },
      {
        id: "diffusion-and-flow-matching",
        heading: "2. Multimodal Actions: Diffusion Policy and Conditional Flow Matching (π0)",
        blocks: [
          {
            type: "paragraph",
            text: "Even with action chunking, an L1/L2 regression loss collapses when human demonstrations are multimodal—for instance, picking up a bowl from the left rim half the time and the right rim the other half. The MSE-optimal prediction is the mean of the two modes, which drives the fingers straight into the center of the bowl. Chi et al. (2023, Diffusion Policy, arXiv:2303.04137) solved multimodality by modeling p(A_t | o_t) with a conditional denoising diffusion model (DDPM/DDIM), iteratively denoising Gaussian noise into a coherent, single-mode action chunk.",
          },
          {
            type: "paragraph",
            text: "Black et al. (2024, π0, arXiv:2410.24164) replaced curved diffusion SDEs with Conditional Flow Matching inside a 300M-parameter Action Expert attached to a 3B PaliGemma VLM. Because optimal-transport flow trajectories are straight lines from Gaussian noise ε ~ N(0, I) to ground-truth action chunk A_t, the velocity network v_θ learns a constant target vector u = A_t − ε, allowing crisp continuous 50-step chunks (H = 50) to be integrated at inference time in just 10 forward Euler steps (δτ = 0.1).",
          },
          {
            type: "equation",
            number: "1",
            title: "Conditional Flow Matching Objective & Euler Integration (π0)",
            mathml:
              "<mrow><msubsup><mi>A</mi><mi>t</mi><mi>τ</mi></msubsup><mo>=</mo><mi>τ</mi><msub><mi>A</mi><mi>t</mi></msub><mo>+</mo><mo>(</mo><mn>1</mn><mo>−</mo><mi>τ</mi><mo>)</mo><mi>ϵ</mi><mo>,</mo><mspace width='1.5em'/><msup><mi>ℒ</mi><mi>τ</mi></msup><mo>(</mo><mi>θ</mi><mo>)</mo><mo>=</mo><msub><mi>𝔼</mi><mrow><mi>p</mi><mo>(</mo><msub><mi>A</mi><mi>t</mi></msub><mo>∣</mo><msub><mi>o</mi><mi>t</mi></msub><mo>)</mo><mo>,</mo><mi>q</mi><mo>(</mo><mi>ϵ</mi><mo>)</mo></mrow></msub><msubsup><mrow><mo>‖</mo><msub><mi>v</mi><mi>θ</mi></msub><mo>(</mo><msubsup><mi>A</mi><mi>t</mi><mi>τ</mi></msubsup><mo>,</mo><msub><mi>o</mi><mi>t</mi></msub><mo>)</mo><mo>−</mo><mo>(</mo><msub><mi>A</mi><mi>t</mi></msub><mo>−</mo><mi>ϵ</mi><mo>)</mo><mo>‖</mo></mrow><mn>2</mn><mn>2</mn></msubsup></mrow>",
            ariaLabel: "Interpolated chunk A tau equals tau times A t plus 1 minus tau times epsilon. Flow matching loss minimizes squared L2 norm of predicted velocity v theta minus A t minus epsilon.",
            variables:
              "A_t ∈ ℝ^{H × D}: H-step continuous action chunk (D DoF); ε ~ N(0, I): Gaussian noise; τ ∈ [0, 1]: flow time; v_θ: Action Expert velocity field; at inference: A^{τ+δ} = A^τ + δ · v_θ(A^τ, o_t) with δ = 0.1 (10 steps).",
          },
          {
            type: "diagram",
            diagramId: "action-chunk-flow",
            caption:
              "Left: Overlapping 50-step action chunks cut effective horizon while keeping control smooth. Right: Straight conditional flow paths integrate cleanly in 10 Euler steps versus curved diffusion trajectories.",
          },
        ],
      },
      {
        id: "fast-tokenization",
        heading: "3. Why Naive Binning Breaks at 50 Hz—and How FAST Fixes It",
        blocks: [
          {
            type: "paragraph",
            text: "Autoregressive VLAs (like RT-2 and OpenVLA) are attractive because they use a single standard cross-entropy transformer loss with zero separate diffusion head. Why did naive 256-bin per-timestep tokenization fail when researchers scaled up to 50 Hz dexterous bimanual robots? Pertsch et al. (2025, FAST, arXiv:2501.09747) diagnosed the exact information-theoretic failure: at 50–200 Hz, a_t and a_{t+1} are nearly identical! Copying the previous token already achieves near-zero cross-entropy loss, so gradients vanish and the VLA learns to output flat, sluggish trajectories—while burning 50 × 14 = 700 tokens for a single 1-second bimanual chunk.",
          },
          {
            type: "figure",
            image: "/art/i3-panel-06-fast-tokens",
            alt: "Comic panel illustrating FAST compressing a high-frequency action waveform with DCT and BPE into compact tokens.",
            caption:
              "FAST transforms smooth action chunks into the frequency domain via the Discrete Cosine Transform (DCT), quantizes the sparse coefficients, and compresses them with Byte-Pair Encoding—cutting sequence length by ~10×.",
            panelRef: {
              issue: 3,
              panel: 6,
              panelSlug: "panel-06-fast-tokens",
              label: "Issue #3, Panel 6",
            },
          },
          {
            type: "table",
            caption: "Table 1: Action Representation Trade-Offs for Humanoid Control",
            headers: ["Representation", "Handles Multimodality?", "50+ Hz Dexterity", "Inference Speed", "Best Fit"],
            rows: [
              ["256-Bin Per-Step Tokens (RT-2, OpenVLA)", "Yes (categorical)", "Poor (token redundancy)", "Slow for chunks (O(H·D) steps)", "Low-rate (3–10 Hz) end-effector tasks"],
              ["ACT (CVAE + Transformer)", "Moderate (latent z)", "Strong (100-step chunks)", "Very fast (single forward pass)", "Single-task / low-cost bimanual teleop"],
              ["Diffusion Policy (DDIM)", "Excellent", "Strong", "Moderate (10–16 denoising steps)", "Contact-rich multimodal manipulation"],
              ["Flow Matching (π0, GR00T N1)", "Excellent", "Excellent (50–120 Hz)", "Fast (4–10 Euler steps)", "Generalist high-DoF humanoid VLAs"],
              ["FAST (DCT + BPE Tokens)", "Yes (categorical)", "Excellent (10× compressed)", "Fast training; ~30–60 tokens/chunk", "Unified autoregressive VLM + action training"],
            ],
          },
          {
            type: "worked-example",
            title: "Worked Example: Token Compression Ratio of FAST on a 16-DoF Humanoid Chunk",
            setup:
              "A bimanual humanoid upper-body + hand controller runs at 50 Hz with D = 16 active action dimensions and chunk horizon H = 50 (1.0 second).",
            steps: [
              "1. Naive per-step, per-dimension binning requires H × D = 50 × 16 = 800 autoregressive tokens per second of motion. At 80 tokens/sec decode speed on an embedded GPU, generating one chunk would take 10 seconds—completely unusable.",
              "2. Smooth physical trajectories have >95% of their spectral energy in the lowest 5–8 DCT frequency modes per dimension. Quantizing and dropping near-zero high-frequency coefficients leaves ~100–120 non-zero symbols.",
              "3. Applying BPE (Byte-Pair Encoding) across correlated joint/frequency patterns compresses the chunk further to ~40–60 tokens—a 13×–20× reduction in sequence length, while making every single token carry high marginal information for cross-entropy training.",
            ],
            result:
              "FAST turns an intractable 800-token autoregressive problem into a ~50-token problem, matching flow-matching training speed (5× faster convergence in Pertsch et al., 2025) while keeping a pure token-prediction architecture.",
          },
        ],
      },
    ],
    openProblems: [
      "Fast decoding of autoregressive FAST tokens on embedded GPUs: flow-matching heads still beat autoregressive token decoding on raw wall-clock inference latency for 100–200 Hz loops.",
      "Adaptive chunk horizons: predicting long chunks (H = 50–100) during free-space reach while automatically shortening to H = 5–10 during delicate tactile contact.",
      "Combining discrete FAST pretraining (for fast convergence) with continuous flow-matching fine-tuning (for sub-millimeter precision and low latency).",
    ],
    whatToBuildNext: [
      "Default to Conditional Flow Matching (10 Euler steps, H = 32–50) for continuous 50+ Hz humanoid control; use FAST tokenization when you want pure cross-entropy co-training inside a unified VLM backbone.",
      "Always benchmark action chunk length k on your real hardware (test k ∈ {10, 25, 50})—the optimal k sits right where compounding drift is suppressed without dulling disturbance rejection.",
    ],
    references: [
      {
        id: "ross2011dagger",
        authors: "S. Ross, G. J. Gordon, D. Bagnell",
        year: 2011,
        title: "A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning (DAgger)",
        venue: "AISTATS / arXiv:1011.0686",
        url: "https://arxiv.org/abs/1011.0686",
      },
      {
        id: "zhao2023act",
        authors: "T. Z. Zhao, V. Kumar, S. Levine, C. Finn",
        year: 2023,
        title: "Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware (ACT)",
        venue: "RSS / arXiv:2304.13705",
        url: "https://arxiv.org/abs/2304.13705",
      },
      {
        id: "chi2023diffusion",
        authors: "C. Chi, S. Feng, Y. Du, Z. Xu, E. Cousineau, B. Burchfiel, S. Song",
        year: 2023,
        title: "Diffusion Policy: Visuomotor Policy Learning via Action Diffusion",
        venue: "RSS / arXiv:2303.04137",
        url: "https://arxiv.org/abs/2303.04137",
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
        id: "pertsch2025fast",
        authors: "K. Pertsch, K. Stachowicz, B. Ichter, D. Driess, S. Nair, Q. Vuong, O. Mees, C. Finn, S. Levine",
        year: 2025,
        title: "FAST: Efficient Action Tokenization for Vision-Language-Action Models",
        venue: "arXiv:2501.09747",
        url: "https://arxiv.org/abs/2501.09747",
      },
    ],
    relatedSlugs: [
      "vision-language-action-models",
      "dual-system-architectures-and-latency",
      "humanoid-data-pyramid-and-cross-embodiment",
    ],
  },

  {
    number: "10",
    slug: "humanoid-data-pyramid-and-cross-embodiment",
    title: "The Humanoid Data Pyramid: Teleoperation, Egocentric Human Video, Synthetic Data, and Cross-Embodiment Learning",
    shortTitle: "The Humanoid Data Pyramid",
    deck: "Why robotics lacks an internet-sized dataset of motor trajectories, how Open X-Embodiment, DROID, Ego4D, and GR00T N1 stack three tiers of data, and how to avoid negative transfer across embodiments.",
    seoTitle: "The Humanoid Data Pyramid: Teleoperation, Human Video, Synthetic Data & Open X-Embodiment",
    seoDescription:
      "Lead-engineer guide to humanoid training data scaling: the 3-tier data pyramid, Open X-Embodiment (22 embodiments, 21 institutions), DROID, Ego4D, UMI, latent actions, and co-training ratios.",
    category: "Foundation Models & RL",
    tags: ["Data Pyramid", "Open X-Embodiment", "DROID", "Ego4D", "UMI", "Cross-Embodiment"],
    publishedAt: "2026-12-29",
    readingTimeMin: 11,
    heroImage: "/art/i3-panel-07-data-pyramid",
    heroAlt: "Comic diagram of the three-tier humanoid data pyramid from human video at the base to teleoperation at the apex.",
    heroCaption:
      "Real humanoid teleoperation is exact in embodiment but expensive per hour; scaling generalist policies requires combining it with synthetic simulation and massive web/egocentric human video.",
    heroPanelRef: {
      issue: 3,
      panel: 7,
      panelSlug: "panel-07-data-pyramid",
      label: "Issue #3, Panel 7",
    },
    ogImage: "/og/magazine-humanoid-data-pyramid-and-cross-embodiment.jpg",
    ogAlt: "Humanoid Comic Magazine: The Humanoid Data Pyramid",
    comicRefs: [
      { issue: 3, panel: 7, panelSlug: "panel-07-data-pyramid", label: "Issue #3, Panel 7 (The Data Pyramid & Cross-Embodiment)" },
    ],
    learnHubSlug: "humanoid-foundation-models",
    learnHubTitle: "Humanoid Foundation Models and VLAs Hub",
    keyTakeaways: [
      "Language models trained on trillions of scraped web tokens; robotics has no free internet archive of joint torques and action trajectories—making data collection the central bottleneck in humanoid AI.",
      "The Data Pyramid (formalized in NVIDIA GR00T N1) layers abundant action-free web & egocentric human video at the base, scalable synthetic/sim trajectories in the middle, and high-fidelity real robot teleoperation at the apex.",
      "Open X-Embodiment (2023) pooled 1M+ trajectories across 22 robot embodiments from 21 institutions, proving positive cross-embodiment transfer—provided action spaces and camera conventions are carefully aligned.",
      "Hardware-free handheld collection tools like UMI (Chi et al., 2024) drastically lower the cost per diverse real-world scene compared to moving a 65 kg humanoid into 50 kitchens.",
    ],
    sections: [
      {
        id: "the-three-tier-pyramid",
        heading: "1. The Three Tiers of the Humanoid Data Pyramid",
        blocks: [
          {
            type: "paragraph",
            text: "Every serious humanoid AI team quickly hits the same wall: teleoperating a single bipedal robot with dexterous hands yields roughly 2 to 5 clean, usable hours of manipulation data per operator-shift once resets, battery swaps, and failed episodes are stripped out. Collecting 100,000 hours of pure real-world humanoid teleoperation at that rate requires a massive fleet and tens of millions of dollars. Rather than relying solely on teleoperation, modern foundation pipelines (exemplified by NVIDIA GR00T N1, arXiv:2503.14734) structure training as a three-tier Data Pyramid.",
          },
          {
            type: "diagram",
            diagramId: "data-pyramid",
            caption:
              "Volume decreases and embodiment fidelity increases as you climb from action-free human video through simulation/synthetic trajectories to real-robot teleoperation.",
          },
          {
            type: "table",
            caption: "Table 1: Comparing the Three Tiers of Humanoid Training Data",
            headers: ["Data Tier", "Representative Sources", "Scale Available", "Action Labels?", "Primary Role in Training"],
            rows: [
              ["Base: Web & Egocentric Human Video", "Internet VQA, Ego4D (3,670+ hrs, Grauman et al. 2022)", "10⁴ – 10⁶+ hrs", "No (infer via latent actions / hand pose)", "Semantic grounding, physical priors, task structure"],
              ["Middle: Simulation & Synthetic", "Isaac Lab / MuJoCo RL, neural world models, MimicGen", "10⁴ – 10⁶ hrs (compute-bound)", "Exact sim states & actions", "Locomotion, whole-body balance, spatial diversity"],
              ["Apex: Real Robot Teleop & Handheld", "Open X-Embodiment, DROID (76k demos), UMI, internal fleet", "10² – 10⁴ hrs", "Exact real proprioception & actions", "Contact physics, exact embodiment calibration"],
            ],
          },
        ],
      },
      {
        id: "cross-embodiment-and-latent-actions",
        heading: "2. Cross-Embodiment Transfer and Latent Action Pretraining",
        blocks: [
          {
            type: "paragraph",
            text: "Open X-Embodiment (Padalkar et al., 2023, arXiv:2310.08864) united 21 institutions to aggregate over 1 million trajectories across 22 distinct robot embodiments (from Franka and WidowX arms to mobile manipulators) and showed that co-trained RT-X models outperformed single-robot baselines across multiple labs. DROID (Khazatsky et al., 2024, arXiv:2403.12945) complemented that breadth with 76,000 real-world demonstrations collected across 564 diverse scenes and 86 tasks, proving that scene diversity beats repeating the same lab tabletop 10,000 times.",
          },
          {
            type: "paragraph",
            text: "How do you extract motor knowledge from human video (like Ego4D) that has ZERO robot joint labels? GR00T N1 and related latent-action frameworks train an inverse dynamics model (VQ-VAE) on pairs of consecutive video frames (I_t, I_{t+k}) to discover a discrete vocabulary of 'latent actions' representing visual changes in the world. Pretraining the VLA to predict these latent actions across thousands of hours of human video and cross-embodiment robot clips builds a shared visuomotor representation before fine-tuning the continuous action head on target humanoid teleoperation.",
          },
          {
            type: "equation",
            number: "1",
            title: "Inverse-Dynamics Latent Action Extraction from Action-Free Video",
            mathml:
              "<mrow><msub><mi>z</mi><mi>t</mi></msub><mo>=</mo><msub><mi>E</mi><mtext>IDM</mtext></msub><mo>(</mo><msub><mi>I</mi><mi>t</mi></msub><mo>,</mo><msub><mi>I</mi><mrow><mi>t</mi><mo>+</mo><mi>k</mi></mrow></msub><mo>)</mo><mo>,</mo><mspace width='1.8em'/><msub><mover><mi>I</mi><mo>^</mo></mover><mrow><mi>t</mi><mo>+</mo><mi>k</mi></mrow></msub><mo>=</mo><msub><mi>D</mi><mtext>FDM</mtext></msub><mo>(</mo><msub><mi>I</mi><mi>t</mi></msub><mo>,</mo><msub><mi>z</mi><mi>t</mi></msub><mo>)</mo></mrow>",
            ariaLabel: "Latent action z t equals inverse dynamics encoder E IDM of frames I t and I t plus k; forward dynamics decoder D FDM reconstructs I t plus k from I t and z t.",
            variables:
              "I_t, I_{t+k}: video frames k steps apart; E_IDM: inverse-dynamics encoder with vector-quantized bottleneck; z_t: embodiment-agnostic latent action token; D_FDM: forward-dynamics decoder trained to reconstruct frame transitions.",
          },
          {
            type: "worked-example",
            title: "Worked Example: Data Collection Economics — Humanoid Teleop vs. Handheld UMI",
            setup:
              "An engineering team needs 500 hours of diverse kitchen manipulation demonstrations across 25 real homes.",
            steps: [
              "1. Full humanoid VR teleoperation: transporting a 65 kg humanoid, safety gantry/spotter, and operator yields ~3 usable hours/day/robot. Reaching 500 hours requires ~167 robot-days across 25 homes (heavy logistics, hardware repairs, and transport overhead).",
              "2. Handheld Universal Manipulation Interface (UMI, Chi et al., 2024, arXiv:2402.10329): a <$500 3D-printed handheld gripper with a wrist GoPro + SLAM tracking collects ~5 usable hours/day/collector in a backpack—reaching 500 hours in 100 collector-days with zero robot downtime.",
              "3. Co-training strategy: collect 450 hours of broad scene/object diversity with handheld UMI/human video + 50 hours of exact on-robot humanoid teleoperation (plus 5,000 simulated hours) to align embodiment kinematics and contact feel.",
            ],
            result:
              "Combining handheld/egocentric scene diversity with targeted on-robot teleoperation cuts real-world data cost by 3–5× while dramatically improving out-of-lab visual generalization.",
          },
          {
            type: "callout",
            tone: "failure",
            title: "Data Engineering Pitfalls That Silently Poison VLA Training",
            body: "More data does not automatically improve policy performance if the mixture is dirty:",
            points: [
              "Action-frame inconsistency: mixing end-effector delta poses in world frame, base frame, and camera frame without canonicalizing creates negative transfer across datasets.",
              "Failed / hesitant teleop episodes: keeping 15% sloppy teleop recoveries where the operator fumbled or paused teaches the flow-matching model to reproduce fumbling modes.",
              "Dataset dominance imbalance: letting one repetitive 500,000-episode single-lab dataset swamp a 5,000-episode high-diversity dataset destroys generalization; always use temperature-balanced dataset sampling.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Closing the human-hand to robot-hand retargeting gap in egocentric video when human fingers occlude the object during dexterous manipulation.",
      "Quantitative data-scaling laws for robotics: predicting exactly how much real teleop vs. synthetic video is needed to push task reliability from 95% to 99.9%.",
      "Automated data quality scoring that filters out suboptimal teleoperator episodes and flags missing visual/spatial coverage before training begins.",
    ],
    whatToBuildNext: [
      "Standardize your internal episode format (synchronized multi-view MP4/Parquet, exact camera intrinsics/extrinsics, joint pos/vel/torque, language annotation, and pass/fail quality tags) from day one.",
      "Invest in data diversity over raw episode count: 200 demonstrations across 20 lighting/clutter variations consistently beat 2,000 demonstrations on one fixed table.",
    ],
    references: [
      {
        id: "grauman2022ego4d",
        authors: "K. Grauman, A. Westbury, E. Byrne, Z. Chavis, A. Furnari, R. Girdhar, et al.",
        year: 2022,
        title: "Ego4D: Around the World in 3,000 Hours of Egocentric Video",
        venue: "CVPR / arXiv:2110.07058",
        url: "https://arxiv.org/abs/2110.07058",
      },
      {
        id: "oxe2023",
        authors: "Open X-Embodiment Collaboration, A. Padalkar, A. Pooley, A. Jain, A. Bewley, et al.",
        year: 2023,
        title: "Open X-Embodiment: Robotic Learning Datasets and RT-X Models",
        venue: "ICRA / arXiv:2310.08864",
        url: "https://arxiv.org/abs/2310.08864",
      },
      {
        id: "chi2024umi",
        authors: "C. Chi, Z. Xu, C. Pan, E. Cousineau, B. Burchfiel, S. Feng, R. Tedrake, S. Song",
        year: 2024,
        title: "Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots",
        venue: "RSS / arXiv:2402.10329",
        url: "https://arxiv.org/abs/2402.10329",
      },
      {
        id: "khazatsky2024droid",
        authors: "A. Khazatsky, K. Pertsch, S. Nair, A. Balakrishna, S. Dasari, S. Karamcheti, et al.",
        year: 2024,
        title: "DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset",
        venue: "RSS / arXiv:2403.12945",
        url: "https://arxiv.org/abs/2403.12945",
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
      "vision-language-action-models",
      "action-representations-chunking-diffusion-fast",
      "human-motion-retargeting-and-imitation",
    ],
  },
];
