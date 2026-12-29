import type { MagazineArticle } from "./types";

export const ARTICLES_01_02: MagazineArticle[] = [
  {
    number: "01",
    slug: "dynamic-balance-and-locomotion",
    title: "Dynamic Balance and Bipedal Locomotion: From ZMP and Capture Point to Centroidal MPC and RL",
    shortTitle: "Dynamic Balance & Bipedal Locomotion",
    deck: "Why quiet standing is harder than it looks, how the Divergent Component of Motion governs step recovery, and where model-based centroidal MPC hands off to reinforcement learning.",
    seoTitle: "Dynamic Balance & Bipedal Locomotion: ZMP, Capture Point, Centroidal MPC vs. RL",
    seoDescription:
      "A research-grade engineering guide to humanoid balance and walking: LIPM, Zero Moment Point, Capture Point (DCM), Centroidal MPC vs. RL, ankle impedance, knee singularity, and granular terrain locomotion.",
    category: "Locomotion & Hardware",
    tags: ["ZMP", "Capture Point", "Centroidal MPC", "Bipedal RL", "Ankle Impedance", "Elevation Mapping"],
    publishedAt: "2026-12-29",
    readingTimeMin: 12,
    heroImage: "/art/p02-walking-breakthrough",
    heroAlt: "ORI walking outdoors on wet gravel with compliant foot-strike while the engineering team watches.",
    heroCaption:
      "Compliant foot-strike on wet gravel requires fusing proprioceptive contact estimation with local elevation mapping so the ankle yields before the support polygon tips.",
    heroPanelRef: {
      issue: 1,
      panel: 11,
      panelSlug: "panel-11-walking-breakthrough",
      label: "Issue #1, Panel 11",
    },
    ogImage: "/og/magazine-dynamic-balance-and-locomotion.jpg",
    ogAlt: "Humanoid Comic Magazine: Dynamic Balance and Bipedal Locomotion",
    comicRefs: [
      { issue: 1, panel: 4, panelSlug: "panel-04-first-stand", label: "Issue #1, Panel 4 (Ankle Stiffness & Quiet Standing)" },
      { issue: 1, panel: 7, panelSlug: "panel-07-postmortem", label: "Issue #1, Panel 7 (Knee Singularity & Efficiency)" },
      { issue: 1, panel: 10, panelSlug: "panel-10-doorway-threshold", label: "Issue #1, Panel 10 (Elevation Mapping)" },
      { issue: 1, panel: 11, panelSlug: "panel-11-walking-breakthrough", label: "Issue #1, Panel 11 (Granular Terrain Foot-Strike)" },
    ],
    learnHubSlug: "humanoid-locomotion-and-balance",
    learnHubTitle: "Humanoid Locomotion and Balance Hub",
    keyTakeaways: [
      "The Linear Inverted Pendulum Model (LIPM) splits center-of-mass dynamics into one stable mode and one exponentially unstable mode—the Capture Point (DCM)—whose time constant depends solely on CoM height.",
      "Ankle torque alone can only reject disturbances whose Capture Point remains inside the foot's support polygon; once the Capture Point exits the sole, the robot must use angular momentum (hip/arm lunge) or take a recovery step.",
      "Straight-knee walking cuts static knee torque and Cost of Transport dramatically, but approaches kinematic singularity where inverse-kinematics joint velocities diverge.",
      "Modern production humanoids combine RL's contact-rich robustness with physics-informed regularization (or hybrid MPC/RL) to handle unmodeled granular terrain like wet gravel.",
    ],
    sections: [
      {
        id: "why-bipeds-fall",
        heading: "1. The Underactuated Physics of Bipedal Balance",
        blocks: [
          {
            type: "paragraph",
            text: "A standing humanoid is a floating-base, multi-body inverted pendulum whose only interaction with the world happens through unilateral, friction-limited foot contacts. Unlike a fixed-base industrial arm bolted to a concrete floor, a humanoid cannot pull on the ground. Every ground reaction force (GRF) must satisfy two hard physical inequalities: the normal force must remain non-negative, and the tangential shear force must stay inside the Coulomb friction cone. If the robot attempts to generate a stabilizing torque at the ankle that exceeds what the foot geometry and normal load can sustain, the heel or toe lifts off, the contact becomes a line hinge, and the system loses an actuated degree of freedom instantaneously.",
          },
          {
            type: "paragraph",
            text: "This unilateral constraint is why quiet standing on low-gearing, backdrivable actuators is deceptively hard. A high-stiffness position controller fighting a 10–20 ms sensor-to-actuator delay excites a resonant ankle limit cycle—the classic 'ankle chatter' seen during first gantry drop-offs. Conversely, setting ankle proportional gains too low leaves the robot unable to counter gravity's destabilizing toppling torque m g l sin(theta). Engineering a stable standing and walking stack therefore begins with reduced-order models that expose the exact unstable dynamics before scaling up to full centroidal dynamics or reinforcement learning.",
          },
          {
            type: "figure",
            image: "/art/i1-panel-04-first-stand",
            alt: "ORI standing off the gantry for the first time while engineers monitor ankle impedance telemetry.",
            caption:
              "First unassisted stand: balancing ankle stiffness against contact chatter requires tuning impedance below the mechanical resonance of the foot-ground loop while keeping enough restoring torque to hold the CoM inside the sole.",
            panelRef: {
              issue: 1,
              panel: 4,
              panelSlug: "panel-04-first-stand",
              label: "Issue #1, Panel 4",
            },
          },
        ],
      },
      {
        id: "lipm-zmp-dcm",
        heading: "2. LIPM, Zero Moment Point, and the Capture Point (DCM)",
        blocks: [
          {
            type: "paragraph",
            text: "The foundational abstraction in bipedal control is the 3D Linear Inverted Pendulum Model (LIPM), introduced for walking pattern generation by Kajita et al. (2003). By constraining the center of mass (CoM) to move on a horizontal plane of constant height z_c and assuming zero net rate of change of centroidal angular momentum, the horizontal CoM acceleration decouples into two linear second-order equations driven by the Center of Pressure (CoP), which coincides with the Zero Moment Point (ZMP) on flat ground.",
          },
          {
            type: "equation",
            number: "1",
            title: "Linear Inverted Pendulum & Capture Point (DCM)",
            mathml:
              "<mrow><mover><mi>x</mi><mo>¨</mo></mover><mo>=</mo><msubsup><mi>ω</mi><mn>0</mn><mn>2</mn></msubsup><mo>(</mo><mi>x</mi><mo>−</mo><mi>p</mi><mo>)</mo><mo>,</mo><mspace width='1.5em'/><msub><mi>ω</mi><mn>0</mn></msub><mo>=</mo><msqrt><mfrac><mi>g</mi><msub><mi>z</mi><mi>c</mi></msub></mfrac></msqrt><mo>,</mo><mspace width='1.5em'/><mi>ξ</mi><mo>=</mo><mi>x</mi><mo>+</mo><mfrac><mover><mi>x</mi><mo>˙</mo></mover><msub><mi>ω</mi><mn>0</mn></msub></mfrac></mrow>",
            ariaLabel: "x double dot equals omega zero squared times x minus p, where omega zero equals square root of g over z c, and capture point xi equals x plus x dot over omega zero.",
            variables:
              "x: horizontal CoM position (m); p: ZMP/CoP position on the ground (m); z_c: CoM height (m); g = 9.81 m/s²; ω₀: natural pendulum frequency (rad/s); ξ: Instantaneous Capture Point / Divergent Component of Motion (m).",
          },
          {
            type: "paragraph",
            text: "Pratt et al. (2006) showed that factoring the LIPM into first-order coordinates reveals a remarkably clean control structure. Differentiating the Capture Point ξ gives ξ̇ = ω₀ (ξ − p), while the CoM tracks the Capture Point passively via ẋ = −ω₀ (x − ξ). All of the instability lives in ξ: if the robot places its ZMP p behind ξ, ξ accelerates away exponentially with time constant 1/ω₀. Physically, ξ is the exact point on the ground where the robot must step and place its ZMP to come to a complete stop without taking another step.",
          },
          {
            type: "diagram",
            diagramId: "capture-point-lipm",
            caption:
              "LIPM geometry: the CoM at height z_c projects forward by ẋ/ω₀ to define the Instantaneous Capture Point ξ. Whenever ξ exits the stance foot's support polygon, pure ankle torque cannot recover balance.",
          },
          {
            type: "worked-example",
            title: "Worked Example: Push-Recovery Capture Point for a 1.70 m Humanoid",
            setup:
              "Consider a 65 kg humanoid with CoM height z_c = 0.92 m and foot length 0.24 m (support polygon extends ±0.12 m from ankle center). While standing quietly (x = 0, ẋ = 0), an unexpected horizontal impulse imparts a forward CoM velocity ẋ = 0.65 m/s.",
            steps: [
              "1. Compute the pendulum natural frequency: ω₀ = √(9.81 / 0.92) = 3.265 rad/s (time constant τ = 1/ω₀ ≈ 306 ms).",
              "2. Compute the Instantaneous Capture Point immediately after the push: ξ = 0 + 0.65 / 3.265 = 0.199 m.",
              "3. Compare ξ against the stance foot's forward boundary (+0.12 m): ξ exceeds the toe edge by 7.9 cm. Pure ankle strategy (shifting p to +0.12 m) cannot stop the fall because ξ̇ = 3.265 × (0.199 − 0.12) = +0.258 m/s > 0.",
              "4. Suppose the swing leg needs T_step = 0.25 s to execute a recovery step while the stance ankle pins p at +0.12 m. At touchdown, the Capture Point has grown to ξ(T_step) = p + (ξ₀ − p)·exp(ω₀ T_step) = 0.12 + 0.079 × exp(3.265 × 0.25) = 0.12 + 0.079 × 2.262 = 0.299 m.",
              "5. Therefore, the recovery foot must land at x_foot ≥ 0.30 m forward of the stance ankle (accounting for sole length) within 250 ms—or combine a 20–30 N·m·s forward torso/arm angular momentum lunge to pull the capture region inward.",
            ],
            result:
              "A modest 0.65 m/s push already defeats pure ankle balance on a full-size humanoid and demands a 30 cm step within 250 ms. Every 50 ms of perception or control latency adds exp(0.163) ≈ 17.7% to the required step length.",
          },
        ],
      },
      {
        id: "centroidal-mpc-vs-rl",
        heading: "3. Centroidal Dynamics, MPC, and Whole-Body RL",
        blocks: [
          {
            type: "paragraph",
            text: "Real humanoids do not keep their CoM at constant height, nor is their angular momentum zero during fast turns, stair climbing, or heavy payload lifting. Orin, Goswami, and Lee (2013) formalized the exact projection of all link momenta onto the CoM via the Centroidal Momentum Matrix A_G(q), giving the 6-DoF centroidal wrench equation ḣ_G = [f_net; τ_net], where net linear and angular momentum rates equal the sum of contact wrenches plus gravity. Model Predictive Control (MPC) optimizes contact forces over a 0.5–1.5 s receding horizon using this centroidal model, then hands the resulting desired forces and accelerations to a Whole-Body Control (WBC) Quadratic Program (QP) running at 500–1000 Hz.",
          },
          {
            type: "equation",
            number: "2",
            title: "Centroidal Momentum Dynamics",
            mathml:
              "<mrow><msub><mover><mi>h</mi><mo>˙</mo></mover><mi>G</mi></msub><mo>=</mo><msub><mi>A</mi><mi>G</mi></msub><mo>(</mo><mi>q</mi><mo>)</mo><mover><mi>q</mi><mo>¨</mo></mover><mo>+</mo><msub><mover><mi>A</mi><mo>˙</mo></mover><mi>G</mi></msub><mo>(</mo><mi>q</mi><mo>,</mo><mover><mi>q</mi><mo>˙</mo></mover><mo>)</mo><mover><mi>q</mi><mo>˙</mo></mover><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><msub><mi>n</mi><mi>c</mi></msub></munderover><mrow><mo>[</mo><mtable><mtr><mtd><msub><mi>f</mi><mi>i</mi></msub></mtd></mtr><mtr><mtd><mo>(</mo><msub><mi>r</mi><mi>i</mi></msub><mo>−</mo><msub><mi>r</mi><mi>G</mi></msub><mo>)</mo><mo>×</mo><msub><mi>f</mi><mi>i</mi></msub><mo>+</mo><msub><mi>τ</mi><mi>i</mi></msub></mtd></mtr></mtable><mo>]</mo></mrow><mo>+</mo><mrow><mo>[</mo><mtable><mtr><mtd><mi>m</mi><mi>g</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable><mo>]</mo></mrow></mrow>",
            ariaLabel: "Centroidal momentum rate h dot G equals sum of contact forces f i and moments r i minus r G cross f i plus tau i, plus gravity.",
            variables:
              "h_G ∈ ℝ⁶: centroidal linear and angular momentum; A_G(q): Centroidal Momentum Matrix; f_i, τ_i: contact force and moment at contact i; r_i − r_G: lever arm from CoM to contact i; m: total robot mass.",
          },
          {
            type: "paragraph",
            text: "Over the past three years, deep reinforcement learning (RL) has overtaken pure MPC for rough-terrain and agile humanoid locomotion—demonstrated in real-world deployments by Radosavovic et al. (2024) on Digit and across Unitree H1/G1, Figure, and Agility fleets. The reason is not that MPC's physics are wrong, but that MPC relies on accurate contact-schedule specification, crisp state estimation, and clean terrain models. On shifting wet gravel or unmodeled curbs, a state estimator's contact-boolean misfire breaks the QP's active-set constraints. An RL policy trained across thousands of randomized terrains and friction regimes implicitly learns compliant foot-strike, slip recovery, and continuous contact transitions without brittle mode switching.",
          },
          {
            type: "table",
            caption: "Table 1: Bipedal Locomotion Control Paradigms — Engineering Trade-Offs",
            headers: ["Criterion", "LIPM / DCM + WBC", "Centroidal MPC + QP-WBC", "End-to-End / Hybrid RL"],
            rows: [
              ["Compute per tick", "< 0.5 ms (closed-form + small QP)", "2–10 ms (NLP/SQP) + 0.5 ms QP", "0.2–1.5 ms (MLP/CNN/Transformer)"],
              ["Constraint guarantees", "Explicit ZMP & torque bounds", "Explicit friction cone & momentum bounds", "Soft via rewards; needs safety filter"],
              ["Unmodeled / granular terrain", "Poor (contact mode mismatch)", "Moderate (depends on heightmap/estimator)", "High (domain-randomized implicit adaptation)"],
              ["Whole-body agility & arm swing", "Limited (fixed height, zero L_dot)", "Strong (explicit angular momentum)", "Very strong (emergent multi-contact)"],
              ["Tuning & interpretability", "High (physical gains & margins)", "High (cost weights & constraints)", "Lower (reward shaping & curriculum)"],
            ],
          },
        ],
      },
      {
        id: "knee-singularity-and-terrain",
        heading: "4. Knee Singularity, Energy Efficiency, and Granular Terrain",
        blocks: [
          {
            type: "paragraph",
            text: "Early humanoid robots like Honda ASIMO walked with perpetually bent knees because keeping the leg away from full extension avoided the kinematic Jacobian singularity where det(J) → 0 and required knee velocity diverges. However, bent-knee walking exacts a severe energetic penalty: the knee actuator must continuously resist a large gravitational moment arm (τ_knee ≈ m g l_thigh sin θ_knee) throughout stance, heating the stator windings via copper loss P_cu = (τ / (N K_m))². Humans walk with nearly straight stance legs so skeletal compression carries vertical load with near-zero muscle torque, achieving a mechanical Cost of Transport (CoT = P / (m g v)) around 0.2–0.3, whereas bent-knee humanoids historically ran at CoT > 1.0.",
          },
          {
            type: "figure",
            image: "/art/i1-panel-07-postmortem",
            alt: "Engineering postmortem comparing bent-knee thermal load against straight-knee walking efficiency.",
            caption:
              "Knee posture is an explicit trade-off between singularity avoidance in analytical IK and stator I²R heating during stance. RL policies naturally discover near-straight heel-strike when rewarded for minimizing torque squared.",
            panelRef: {
              issue: 1,
              panel: 7,
              panelSlug: "panel-07-postmortem",
              label: "Issue #1, Panel 7",
            },
          },
          {
            type: "paragraph",
            text: "When the robot steps outdoors onto uneven or granular surfaces, proprioception alone is reactive—it only senses a drop or rock after impact. Fusing stereo RGB-D or LiDAR with IMU odometry into a robot-centric 2.5D elevation map (as shown in perceptive legged locomotion by Miki et al., Science Robotics 2022) lets the controller adjust foot clearance and touchdown pitch before contact. Crucially, the elevation map must be treated as noisy and potentially stale on compliant surfaces: on wet gravel, the visual surface height is 1–3 cm higher than the load-bearing height after foot sinkage. Combining perceptive preview with compliant ankle impedance (moderate Kp, tuned Kd, and torque saturation) prevents the foot from slamming into or bouncing off loose stones.",
          },
          {
            type: "callout",
            tone: "failure",
            title: "Production Failure Modes in Bipedal Locomotion",
            body: "Three failure modes dominate real-world humanoid field testing outside the lab:",
            points: [
              "Ankle limit-cycle chatter on high-stiffness floors: caused by excessive PD gains combined with 10–25 ms bus/estimator lag. Fix by lowering ankle Kp during stance, adding velocity-loop filtering, or training RL with randomized action delay.",
              "State-estimator velocity drift during foot slip: kinematics-based contact odometry assumes zero slip at the stance foot. On wet gravel or dust, foot slide injects false CoM velocity into the DCM controller. Mitigate with Mahalanobis-gated contact rejection and visual-inertial fusion.",
              "Sim-to-real stiffness mismatch in the sole: rigid-body simulators treat foot contact as an impulse; real rubber soles add 3–8 mm of viscoelastic compliance that shifts phase lag.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Formal stability certificates (Control Barrier Functions or Lyapunov guarantees) for neural RL locomotion policies operating under severe external pushes and unmodeled terrain.",
      "Seamless single-policy transitions between bipedal walking, kneeling, crawling, and bracing against walls/tables using multi-contact hand support.",
      "Zero-slip state estimation on deformable, wet, or icy surfaces where both foot-contact kinematics and visual features degrade simultaneously.",
    ],
    whatToBuildNext: [
      "Build a hybrid stack: run a 50–100 Hz RL policy trained with randomized terrain compliance and action latency, wrapped inside a 1 kHz deterministic torque/joint-limit and foot-wrench safety filter.",
      "Log synchronized CoM velocity, ankle torque, IMU gyro, and contact-switch telemetry on every real-world slip event so you can replay and inject real foot-sinkage dynamics back into your GPU simulator.",
    ],
    references: [
      {
        id: "kajita2003",
        authors: "S. Kajita, F. Kanehiro, K. Kaneko, K. Fujiwara, K. Harada, K. Yokoi, H. Hirukawa",
        year: 2003,
        title: "Biped Walking Pattern Generation by using Preview Control of Zero-Moment Point",
        venue: "IEEE ICRA",
        url: "https://ieeexplore.ieee.org/document/1241826",
      },
      {
        id: "pratt2006",
        authors: "J. Pratt, J. Carff, S. Drakunov, A. Goswami",
        year: 2006,
        title: "Capture Point: A Step toward Humanoid Push Recovery",
        venue: "IEEE-RAS International Conference on Humanoid Robots",
        url: "https://scispace.com/papers/capture-point-a-step-toward-humanoid-push-recovery-12jssfk8t5",
      },
      {
        id: "orin2013",
        authors: "D. E. Orin, A. Goswami, S.-H. Lee",
        year: 2013,
        title: "Centroidal dynamics of a humanoid robot",
        venue: "Autonomous Robots, 35(2–3), 161–176",
        url: "https://link.springer.com/article/10.1007/s10514-013-9341-4",
      },
      {
        id: "miki2022",
        authors: "T. Miki, J. Lee, J. Hwangbo, L. Wellhausen, V. Koltun, M. Hutter",
        year: 2022,
        title: "Learning robust perceptive locomotion for quadrupedal robots in the wild",
        venue: "Science Robotics, 7(62)",
        url: "https://www.science.org/doi/10.1126/scirobotics.abk2822",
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
      "humanoid-actuator-design",
      "sim-to-real-and-domain-randomization",
      "whole-body-rl-and-teacher-student-distillation",
    ],
  },

  {
    number: "02",
    slug: "humanoid-actuator-design",
    title: "Humanoid Actuator Design: Quasi-Direct-Drive vs. Harmonic Drives, Reflected Inertia, and Thermal Envelopes",
    shortTitle: "Humanoid Actuator Design & Thermal Limits",
    deck: "How gear ratio squared governs impact survival, why motor constant K_m matters more than peak torque marketing numbers, and how stator thermal RC dynamics dictate real duty cycles.",
    seoTitle: "Humanoid Actuator Design: QDD vs. Harmonic Drives, Reflected Inertia & Thermal Limits",
    seoDescription:
      "Deep engineering analysis of humanoid actuators: QDD vs. strain-wave/harmonic vs. linear roller-screw drives, reflected inertia N²I_m, motor constant K_m, copper losses, stator thermal RC models, and battery mass placement.",
    category: "Locomotion & Hardware",
    tags: ["QDD", "Harmonic Drive", "Reflected Inertia", "Thermal RC", "Motor Constant", "Battery Packaging"],
    publishedAt: "2026-12-29",
    readingTimeMin: 12,
    heroImage: "/art/i1-panel-01-gantry-wake",
    heroAlt: "ORI waking up on the steel gantry showing exposed quasi-direct-drive hip actuators.",
    heroCaption:
      "Low-ratio quasi-direct-drive (6:1–10:1) hip actuators trade some static torque density for backdrivability, impact survival, and clean proprioceptive torque control without fragile joint torque sensors.",
    heroPanelRef: {
      issue: 1,
      panel: 1,
      panelSlug: "panel-01-gantry-wake",
      label: "Issue #1, Panel 1",
    },
    ogImage: "/og/magazine-humanoid-actuator-design.jpg",
    ogAlt: "Humanoid Comic Magazine: Humanoid Actuator Design",
    comicRefs: [
      { issue: 1, panel: 1, panelSlug: "panel-01-gantry-wake", label: "Issue #1, Panel 1 (QDD Hip Actuators)" },
      { issue: 1, panel: 5, panelSlug: "panel-05-failure-thermal", label: "Issue #1, Panel 5 (118°C Hip Stator Thermal Alert)" },
      { issue: 1, panel: 8, panelSlug: "panel-08-battery-swap", label: "Issue #1, Panel 8 (Torso Battery & Thermal Path)" },
    ],
    learnHubSlug: "humanoid-actuators-power-and-safety",
    learnHubTitle: "Humanoid Actuators, Power and Safety Hub",
    keyTakeaways: [
      "Reflected rotor inertia scales with the square of the gear ratio (I_ref = N² I_m): jumping from an 8:1 QDD to a 100:1 harmonic drive multiplies reflected inertia by 156×, turning foot impacts into gear-shattering shock loads.",
      "Copper loss P_cu = (τ / (N K_m))² is determined by the motor constant K_m = K_t / √R, which scales favorably with large gap radius (pancake outrunner topology).",
      "Peak torque is an electromagnetic and short-duration thermal-capacitance spec (3–5 s); continuous torque is strictly governed by thermal resistance R_th and insulation/magnet temperature ceilings.",
      "Placing the battery pack close to the torso CoM minimizes limb rotational inertia and reduces hip pitch torque during every swing phase, while freeing a dedicated conduction path for heat rejection.",
    ],
    sections: [
      {
        id: "reflected-inertia-and-backdrivability",
        heading: "1. The N² Law: Reflected Inertia and Impact Mitigation",
        blocks: [
          {
            type: "paragraph",
            text: "Every humanoid leg joint sits at the intersection of two competing mechanical demands: it must deliver 100–300 N·m of torque to stand up from a crouch or climb stairs, yet it must survive repetitive foot-strike impacts and unexpected collisions without shearing gear teeth. In classical industrial robotics, high-ratio strain-wave (harmonic) drives (N = 80:1 to 160:1) pair a small, high-speed motor with a compact zero-backlash reducer. That architecture works brilliantly when a robot arm never slams into concrete—but on a dynamic biped, the N² scaling of reflected rotor inertia turns the actuator into a rigid hammer.",
          },
          {
            type: "equation",
            number: "1",
            title: "Reflected Rotor Inertia & Impact Mitigation Factor",
            mathml:
              "<mrow><msub><mi>I</mi><mtext>ref</mtext></msub><mo>=</mo><msup><mi>N</mi><mn>2</mn></msup><msub><mi>I</mi><mi>m</mi></msub><mo>,</mo><mspace width='1.8em'/><mtext>IMF</mtext><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><msub><mi>I</mi><mtext>ref</mtext></msub><mrow><msub><mi>I</mi><mtext>link</mtext></msub><mo>+</mo><msub><mi>I</mi><mtext>ref</mtext></msub></mrow></mfrac></mrow>",
            ariaLabel: "Reflected inertia equals N squared times rotor inertia I m. Impact mitigation factor equals 1 minus I ref over I link plus I ref.",
            variables:
              "N: gear reduction ratio; I_m: motor rotor inertia (kg·m²); I_ref: rotor inertia reflected to the output shaft (kg·m²); I_link: physical inertia of the driven limb (kg·m²); IMF: Impact Mitigation Factor from Wensing et al. (2017) (0 = rigid, 1 = transparent).",
          },
          {
            type: "paragraph",
            text: "Wensing et al. (2017) formalized this in the MIT Cheetah proprioceptive actuator design: a Quasi-Direct-Drive (QDD) pairs a large-diameter, high-torque-density brushless pancake motor with a low-ratio single-stage planetary transmission (typically N = 6:1 to 10:1). Because friction and reflected inertia stay tiny, external ground reaction forces backdrive the rotor smoothly during touchdown, and output joint torque can be estimated directly from phase current (τ ≈ N K_t i_q) with >90% mechanical transparency—eliminating expensive, shock-sensitive strain-gauge torque sensors at the joint.",
          },
          {
            type: "diagram",
            diagramId: "actuator-reflected-inertia",
            caption:
              "Left: Quadratic growth of reflected rotor inertia with gear ratio N. Right: Lumped-parameter stator thermal RC model linking copper loss P_cu to winding temperature T_w.",
          },
        ],
      },
      {
        id: "motor-constant-and-topology",
        heading: "2. Motor Constant K_m and Actuator Topology Trade-Offs",
        blocks: [
          {
            type: "paragraph",
            text: "Lead hardware engineers never size a humanoid actuator from peak torque alone. The figure of merit that governs both efficiency and continuous thermal rating is the motor constant K_m = K_t / √R (in N·m / √W), which is independent of how many turns of wire you wind onto the stator teeth (winding more turns increases K_t proportionally to turns n, while resistance R increases as n², leaving K_t / √R invariant for a fixed copper fill factor). Maximizing K_m requires maximizing the air-gap radius r_gap, because torque scales roughly as r_gap² L while copper mass scales as r_gap L—which is why modern humanoid QDD actuators are wide, flat 'pancake' outrunners.",
          },
          {
            type: "equation",
            number: "2",
            title: "Joule Copper Loss & First-Order Thermal RC Dynamics",
            mathml:
              "<mrow><msub><mi>P</mi><mtext>cu</mtext></msub><mo>=</mo><msup><mrow><mo>(</mo><mfrac><mi>τ</mi><mrow><mi>N</mi><msub><mi>K</mi><mi>m</mi></msub></mrow></mfrac><mo>)</mo></mrow><mn>2</mn></msup><mo>,</mo><mspace width='1.8em'/><msub><mi>C</mi><mtext>th</mtext></msub><mfrac><mrow><mi>d</mi><msub><mi>T</mi><mi>w</mi></msub></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><msub><mi>P</mi><mtext>cu</mtext></msub><mo>(</mo><msub><mi>T</mi><mi>w</mi></msub><mo>)</mo><mo>−</mo><mfrac><mrow><msub><mi>T</mi><mi>w</mi></msub><mo>−</mo><msub><mi>T</mi><mtext>amb</mtext></msub></mrow><msub><mi>R</mi><mtext>th</mtext></msub></mfrac></mrow>",
            ariaLabel: "Copper loss P cu equals tau over N K m squared. Thermal capacitance C th times d T w over dt equals P cu minus T w minus T amb over thermal resistance R th.",
            variables:
              "τ: output joint torque (N·m); K_m: motor constant (N·m/√W); C_th: stator thermal capacitance (J/K); R_th: winding-to-ambient thermal resistance (K/W); T_w: winding temperature (°C); note copper resistance rises ~0.39%/K with T_w.",
          },
          {
            type: "table",
            caption: "Table 1: Humanoid Actuator Architectures Compared",
            headers: ["Architecture", "Typical Ratio N", "Backdrivability", "Torque Density", "Best Humanoid Joints"],
            rows: [
              ["Quasi-Direct-Drive (QDD)", "6:1 – 10:1", "Excellent (transparent)", "Moderate (high K_m pancake)", "Hip pitch/roll, dynamic knees, shoulders"],
              ["2-Stage Planetary", "15:1 – 36:1", "Moderate", "High", "High-torque knees, waist pitch/yaw"],
              ["Harmonic / Strain-Wave", "80:1 – 160:1", "Poor (needs torque sensor)", "Very high (compact)", "Upper-arm wrists, neck, high-precision arms"],
              ["Linear Roller/Ball Screw", "Lead 2–5 mm", "Moderate (lead-dependent)", "Very high peak force", "Ankles (parallel 2-DoF), high-force knees"],
            ],
          },
          {
            type: "paragraph",
            text: "Notice why production humanoids rarely use a single actuator topology everywhere. Hips and shoulders benefit enormously from QDD transparency and impact survival; ankles often use dual parallel linear actuators (ball or planetary roller screws) mounted up in the shin to keep distal foot mass tiny; and wrists or forearm joints frequently use compact harmonic drives where impact loads are lower and zero backlash matters for manipulation precision.",
          },
        ],
      },
      {
        id: "thermal-envelopes",
        heading: "3. Thermal Envelopes: Why Peak Torque Lasts Seconds",
        blocks: [
          {
            type: "figure",
            image: "/art/p07-failure-thermal",
            alt: "Thermal alert showing a 118 degree Celsius hip stator warning during sustained stance load.",
            caption:
              "A 118°C stator alert is a classic warning sign of sustained static torque: copper resistance rises ~39% between 25°C and 125°C, creating positive thermal feedback unless firmware derates phase current.",
            panelRef: {
              issue: 1,
              panel: 5,
              panelSlug: "panel-05-failure-thermal",
              label: "Issue #1, Panel 5",
            },
          },
          {
            type: "worked-example",
            title: "Worked Example: Time-to-Thermal-Derate on a QDD Hip Actuator",
            setup:
              "A QDD hip actuator has gear ratio N = 8, motor constant K_m = 0.25 N·m/√W at 25°C, stator thermal capacitance C_th = 420 J/K, and thermal resistance to ambient R_th = 1.6 K/W (T_amb = 25°C). Firmware derates current at T_w = 120°C.",
            steps: [
              "1. Steady-state continuous power ceiling at T_w = 120°C: P_cont = (120 − 25) / 1.6 = 59.4 W.",
              "2. Accounting for copper resistance increase at 120°C (R_120 / R_25 = 1 + 0.00393 × 95 = 1.373), effective K_m drops to 0.25 / √1.373 = 0.213 N·m/√W.",
              "3. Continuous output torque rating: τ_cont = N · K_m(120°C) · √P_cont = 8 × 0.213 × √59.4 = 13.1 N·m (or ~26 N·m with forced airflow cutting R_th to 0.4 K/W).",
              "4. Now command a sustained peak crouch torque τ_peak = 90 N·m. At nominal K_m = 0.25, P_cu = (90 / (8 × 0.25))² = 45² = 2,025 W!",
              "5. Adiabatic heating rate dT/dt ≈ P_cu / C_th = 2,025 / 420 = 4.82 K/s. Starting from a warm 70°C stator, the actuator hits the 120°C derate ceiling in roughly (120 − 70) / 4.82 ≈ 10.4 seconds (even faster as R rises with temperature).",
            ],
            result:
              "A 90 N·m peak QDD hip can hold a deep crouch for only ~10 seconds before thermal derating. Straight-knee posture and active stator cooling (aluminum housing conduction or forced air) are essential for multi-hour operation.",
          },
        ],
      },
      {
        id: "battery-and-mass-distribution",
        heading: "4. Torso Battery Placement, Mass Distribution, and Serviceability",
        blocks: [
          {
            type: "figure",
            image: "/art/i1-panel-08-battery-swap",
            alt: "Engineer swapping a modular torso battery pack into ORI's chest bay.",
            caption:
              "Mounting a hot-swappable battery pack inside the torso keeps high mass close to the CoM, minimizing distal limb inertia while enabling rapid turnaround in lab and factory shifts.",
            panelRef: {
              issue: 1,
              panel: 8,
              panelSlug: "panel-08-battery-swap",
              label: "Issue #1, Panel 8",
            },
          },
          {
            type: "paragraph",
            text: "A 1.5–2.5 kWh lithium-ion pack (typically 48 V to 72 V nominal, 13S–20S NMC or high-rate 21700 cells) weighs 8–14 kg—often 15–20% of total humanoid mass. Placing that mass in the torso near the CoM rather than in the pelvis or limbs keeps leg rotational inertia low, which directly lowers swing-leg energy and increases maximum step frequency. High-discharge transients during push recovery or jumping can draw 60–120 A bursts; bus capacitors and regenerative braking dump resistors (or bidirectional BMS charge paths) are mandatory so back-EMF during hard landings does not trip over-voltage faults on the motor drives.",
          },
          {
            type: "callout",
            tone: "guidance",
            title: "Practical Actuator Engineering Checklist",
            body: "Before freezing an actuator BOM for a humanoid prototype, verify four numbers on a dynamometer:",
            points: [
              "Measure K_m hot (at 100°C), not just cold room-temperature datasheet values; expect a 15–20% torque-per-watt drop at operating temperature.",
              "Verify demagnetization margin for rotor NdFeB magnets (use N42SH/UH grades rated ≥150–180°C so a 120°C stator fault does not permanently weaken K_t).",
              "Characterize cogging torque and gear backlash across 10,000 impact cycles; QDD planetary carriers must be preloaded cleanly to avoid backlash-induced chatter.",
              "Instrument every high-load stator with an NTC thermistor embedded directly in the end-windings—housing temperature lags winding temperature by 20–40°C during a 10-second burst.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Achieving >150 N·m continuous torque density in a <1.5 kg package without liquid cooling leaks or high-ratio harmonic impact fragility.",
      "Co-designing actuator gear ratios and link lengths jointly with RL locomotion policies rather than treating mechanics and control as separate stages.",
      "Standardizing quiet (<55 dBA) high-torque transmissions for home and hospital environments where planetary gear whine is unacceptable.",
    ],
    whatToBuildNext: [
      "Implement a real-time 2-node thermal observer (winding + housing) inside motor-drive firmware that smoothly derates I_q above 115°C instead of hard-faulting mid-step.",
      "Build a hardware-in-the-loop (HIL) actuator test rig that replays logged walking torque/speed profiles for 4 continuous hours to validate steady-state R_th before full-robot assembly.",
    ],
    references: [
      {
        id: "wensing2017",
        authors: "P. M. Wensing, A. Wang, S. Seok, D. Otten, J. Lang, S. Kim",
        year: 2017,
        title: "Proprioceptive Actuator Design in the MIT Cheetah: Impact Mitigation and High-Bandwidth Physical Interaction for Dynamic Legged Robots",
        venue: "IEEE Transactions on Robotics, 33(3), 509–522",
        url: "https://ieeexplore.ieee.org/document/7989376",
      },
      {
        id: "thermal2019",
        authors: "IEEE / Actuator Thermal Modeling Literature",
        year: 2019,
        title: "Thermal Modeling and Online Temperature Estimation of Electric Motor Actuators",
        venue: "IEEE Xplore",
        url: "https://ieeexplore.ieee.org/document/8794132",
      },
      {
        id: "cot2022",
        authors: "Energy-Efficient Bipedal Locomotion Survey",
        year: 2022,
        title: "Energy-Efficient Bipedal Locomotion: Mechanics, Actuation, and Control",
        venue: "arXiv:2204.02311",
        url: "https://arxiv.org/abs/2204.02311",
      },
    ],
    relatedSlugs: [
      "dynamic-balance-and-locomotion",
      "dexterous-hands-and-tendon-mechanics",
      "safety-hardware-interlocks-and-evaluation",
    ],
  },
];
