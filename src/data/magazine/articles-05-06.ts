import type { MagazineArticle } from "./types";

export const ARTICLES_05_06: MagazineArticle[] = [
  {
    number: "05",
    slug: "tactile-sensing-and-slip-detection",
    title: "Tactile Sensing, Joint Encoders, and Incipient Slip Detection for Dexterous Manipulation",
    shortTitle: "Tactile Sensing & Slip Detection",
    deck: "Why vision is blind at the moment of contact, how visuotactile, magnetic, and piezoresistive skins trade spatial density for bandwidth, and how 500 Hz incipient-slip reflexes prevent drops.",
    seoTitle: "Humanoid Tactile Sensing & Incipient Slip Detection: GelSight, DIGIT, Taxels & Reflexes",
    seoDescription:
      "Engineering deep dive into humanoid fingertip tactile arrays (visuotactile GelSight/DIGIT, Hall-effect, piezoresistive, capacitive), dual joint+motor encoders, Cattaneo-Mindlin incipient slip, and high-rate reflex loops.",
    category: "Dexterous Manipulation",
    tags: ["Tactile Arrays", "GelSight", "DIGIT", "Incipient Slip", "Joint Encoders", "Tactile Reflex"],
    publishedAt: "2026-12-29",
    readingTimeMin: 11,
    heroImage: "/art/i2-panel-08-tactile-fingertips",
    heroAlt: "Close-up of ORI's fingertip tactile array illuminating pressure distribution across taxels.",
    heroCaption:
      "Once fingers close around an object, cameras lose line of sight to the contact patch. High-rate tactile sensing turns blind position commands into closed-loop force and shear control.",
    heroPanelRef: {
      issue: 2,
      panel: 8,
      panelSlug: "panel-08-tactile-fingertips",
      label: "Issue #2, Panel 8",
    },
    ogImage: "/og/magazine-tactile-sensing-and-slip-detection.jpg",
    ogAlt: "Humanoid Comic Magazine: Tactile Sensing and Slip Detection",
    comicRefs: [
      { issue: 2, panel: 7, panelSlug: "panel-07-joint-encoders", label: "Issue #2, Panel 7 (Joint Encoders & Tendon Tension)" },
      { issue: 2, panel: 8, panelSlug: "panel-08-tactile-fingertips", label: "Issue #2, Panel 8 (Fingertip Tactile Arrays)" },
      { issue: 2, panel: 9, panelSlug: "panel-09-slip-detected", label: "Issue #2, Panel 9 (Slip Detection & Grip Reflexes)" },
    ],
    learnHubSlug: "tactile-sensing-and-grip-force",
    learnHubTitle: "Tactile Sensing and Grip Force Hub",
    keyTakeaways: [
      "On tendon-driven hands, motor-side encoders alone cannot observe true finger posture due to cable stretch and capstan hysteresis; dual sensing (joint-side Hall/optical encoders + tendon tension load cells) closes both position and force loops.",
      "Visuotactile sensors (GelSight, DIGIT) offer sub-millimeter 3D contact geometry and optical-flow shear, but run at 30–60 Hz and require thicker elastomeric domes than thin piezoresistive or magnetic skins.",
      "Incipient slip begins at the low-pressure periphery of an elastic contact patch before the center moves (Cattaneo–Mindlin mechanics), giving a 20–50 ms early warning before gross object drop.",
      "Visuomotor VLAs running at 10–50 Hz are too slow to arrest a sudden slip; pair them with a local 200–1000 Hz spinal reflex loop that increments normal force by 15–25% upon micro-slip detection.",
    ],
    sections: [
      {
        id: "proprioception-encoders-and-tension",
        heading: "1. Closing the Tendon Loop: Joint Encoders and Tension Sensing",
        blocks: [
          {
            type: "paragraph",
            text: "Before adding a single tactile taxel to a fingertip, a dexterous hand must know where its own joints are and how hard its tendons are pulling. In a direct-drive arm, the motor encoder and joint angle are rigidly coupled. In a forearm tendon hand, 300–450 mm of polymer or steel cable sits between the motor shaft and the distal phalanx. Under a 25 N grasp load, elastic elongation ΔL = TL/(EA) plus capstan friction produces 2°–8° of angular discrepancy between motor-predicted angle and true joint angle. Placing miniature 12-to-14-bit magnetic Hall encoders directly at each finger joint (as in the Shadow Hand) measures true q, while inline strain-gauge tensioners or motor-side load cells measure tendon tension f.",
          },
          {
            type: "figure",
            image: "/art/i2-panel-07-joint-encoders",
            alt: "Schematic comic panel showing magnetic joint encoders and forearm tendon tension sensors on ORI.",
            caption:
              "Combining joint-side magnetic encoders with tendon tension sensors decouples kinematic pose estimation from cable stretch and lets the controller enforce strictly positive pretension.",
            panelRef: {
              issue: 2,
              panel: 7,
              panelSlug: "panel-07-joint-encoders",
              label: "Issue #2, Panel 7",
            },
          },
        ],
      },
      {
        id: "tactile-transduction-modalities",
        heading: "2. Fingertip Tactile Modalities: Resolution vs. Bandwidth vs. Durability",
        blocks: [
          {
            type: "paragraph",
            text: "Fingertip tactile sensing must survive thousands of abrasive contacts, fit inside a curved ~15 mm × 20 mm human fingertip volume, route minimal wiring across three moving joints, and measure both normal pressure (f_n) and tangential shear (f_t). Four transduction families dominate humanoid research and production today, each occupying a distinct corner of the resolution-bandwidth-durability Pareto frontier.",
          },
          {
            type: "table",
            caption: "Table 1: Fingertip Tactile Sensing Modalities Compared",
            headers: ["Modality", "Representative Sensors", "Spatial Res.", "Bandwidth", "3-Axis Shear?", "Key Trade-Off"],
            rows: [
              ["Visuotactile (Optical)", "GelSight (Yuan 2017), DIGIT (Lambeta 2020)", "Very high (0.05–0.1 mm)", "30–60 Hz (camera)", "Yes (marker tracking)", "Richest geometry/texture, but thicker dome & gel tear/wear"],
              ["Magnetic / Hall-Effect", "3-axis Hall elastomer (e.g. uSkin, ReSkin)", "Moderate (2–5 mm)", "200–1000 Hz", "Yes (native 3D B-field)", "Fast & durable elastomer; sensitive to ferrous objects/motors"],
              ["Capacitive", "Multi-layer dielectric arrays", "Moderate (1–3 mm)", "100–500 Hz", "With structured cells", "Thin & conformable; susceptible to EMI & stray hand capacitance"],
              ["Piezoresistive / Piezo", "FSR matrices, PVDF vibration films", "Moderate (2–4 mm)", "200–2000 Hz (piezo)", "Normal (PVDF: AC slip)", "Cheap, thin & ultra-fast AC slip; DC drift & hysteresis"],
            ],
          },
          {
            type: "paragraph",
            text: "Visuotactile sensors such as GelSight (Yuan et al., 2017) and DIGIT (Lambeta et al., 2020) illuminate a reflective elastomeric gel with RGB LEDs from distinct angles and image the surface with a compact CMOS camera, reconstructing micron-scale 3D surface normals via photometric stereo while tracking printed surface markers to measure tangential shear and torsional slip. By contrast, piezoresistive and magnetic arrays sacrifice micron-level surface texture to achieve 500–1000 Hz sampling rates, tiny I²C/SPI wire counts, and field-replaceable silicone pads.",
          },
        ],
      },
      {
        id: "incipient-slip-physics",
        heading: "3. Incipient Slip Physics and Multi-Rate Reflex Loops",
        blocks: [
          {
            type: "paragraph",
            text: "Waiting until an object visibly slides in a camera frame—or even until the entire fingertip slips—is already too late for a fragile object like an egg or a glass beaker. Under Hertzian elastic contact between a curved elastomeric fingertip and a rigid object, normal pressure p_n(r) peaks at the center of the circular contact patch (radius a) and tapers smoothly to zero at the outer boundary r = a. When a tangential load f_t is applied, local Coulomb friction μ p_n(r) is exceeded first at the outer edge, creating an annular micro-slip zone surrounding a shrinking central stick zone of radius c (the Cattaneo–Mindlin partial-slip solution).",
          },
          {
            type: "equation",
            number: "1",
            title: "Cattaneo–Mindlin Stick-Zone Radius & Incipient Slip Ratio",
            mathml:
              "<mrow><mfrac><mi>c</mi><mi>a</mi></mfrac><mo>=</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mfrac><mrow><mo>‖</mo><msub><mi>f</mi><mi>t</mi></msub><mo>‖</mo></mrow><mrow><mi>μ</mi><msub><mi>f</mi><mi>n</mi></msub></mrow></mfrac><mo>)</mo></mrow><mrow><mn>1</mn><mo>/</mo><mn>3</mn></mrow></msup><mo>,</mo><mspace width='1.8em'/><mi>η</mi><mo>=</mo><mfrac><mrow><mo>‖</mo><msub><mi>f</mi><mi>t</mi></msub><mo>‖</mo></mrow><mrow><mi>μ</mi><msub><mi>f</mi><mi>n</mi></msub></mrow></mfrac><mo>∈</mo><mo>[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>)</mo></mrow>",
            ariaLabel: "Stick radius c over contact radius a equals 1 minus tangential force norm over mu times normal force, all to the one-third power.",
            variables:
              "a: total Hertzian contact patch radius (m); c: inner stick-zone radius (m); f_t, f_n: tangential and normal contact forces (N); μ: static friction coefficient; η: incipient slip utilization ratio (gross slip occurs at η → 1, c → 0).",
          },
          {
            type: "diagram",
            diagramId: "tactile-slip-reflex",
            caption:
              "Left: Under tangential load, micro-slip starts in the outer annulus while the central stick core still holds the object. Right: A 200–1000 Hz local tactile reflex arrests slip before a 10–50 Hz VLA even finishes one frame.",
          },
          {
            type: "figure",
            image: "/art/i2-panel-09-slip-detected",
            alt: "Comic panel showing ORI's tactile fingertip detecting micro-slip on an egg and triggering a fast grip reflex.",
            caption:
              "Detecting edge marker divergence or high-frequency (40–200 Hz) stick-slip micro-vibrations lets the hand boost normal force by 15–25% inside 10 ms—catching the egg before it accelerates downward.",
            panelRef: {
              issue: 2,
              panel: 9,
              panelSlug: "panel-09-slip-detected",
              label: "Issue #2, Panel 9",
            },
          },
          {
            type: "worked-example",
            title: "Worked Example: Why a 20 Hz Vision Loop Drops a Slipping Object",
            setup:
              "An object begins gross slip at t = 0 under gravity g = 9.81 m/s² with kinetic friction leaving net downward acceleration a_slip = 4.0 m/s². Compare a 20 Hz visuomotor loop (50 ms period + 40 ms inference = 90 ms total reaction) against a 500 Hz tactile reflex (2 ms sampling + 6 ms tendon ramp = 8 ms reaction).",
            steps: [
              "1. Distance slipped under the 20 Hz vision loop before force rises: d_vis = 0.5 × a_slip × t² = 0.5 × 4.0 × (0.090)² = 16.2 mm—already sliding off a 18 mm fingertip pad! Downward velocity is v = 4.0 × 0.090 = 0.36 m/s, requiring a huge arrest impulse that risks crushing a fragile shell.",
              "2. Distance slipped under the 500 Hz tactile reflex (triggered at incipient slip η = 0.85, before gross slip even starts, or within 8 ms of onset): d_tac = 0.5 × 4.0 × (0.008)² = 0.13 mm, with velocity v = 0.032 m/s.",
              "3. Kinetic energy to absorb scales as v²: the tactile reflex absorbs (0.36 / 0.032)² = 126× less kinetic energy than the slow vision loop.",
            ],
            result:
              "Running slip detection on a 500 Hz microcontroller inside the hand/forearm reduces slip displacement by >100× and keeps arrest forces gentle enough for fragile objects.",
          },
          {
            type: "callout",
            tone: "guidance",
            title: "Designing Tactile Hardware That Survives the Field",
            body: "Most lab tactile demos fail in production because of wiring and calibration drift, not algorithm quality:",
            points: [
              "Put a local I²C/SPI-to-CAN-FD or RS-485 aggregator PCB in the palm so only 4–6 flex-rated conductors cross the wrist instead of 40 raw analog wires.",
              "Make elastomeric fingertip domes snap-on replaceable in <60 seconds and store per-tip calibration LUTs in a tiny EEPROM on the fingertip PCB.",
              "Fuse low-frequency normal/shear force (0–50 Hz) with a high-pass band (40–300 Hz) vibration detector: slow drift in FSRs never triggers false positives in the AC vibration channel.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Standardizing a universal tactile representation so policies trained on DIGIT, uSkin, or piezoresistive arrays transfer across hands without retraining from scratch.",
      "High-durability, oil- and heat-resistant elastomeric gels that maintain optical clarity and shear calibration across >100,000 grasps.",
      "Whole-hand tactile skin (palm + phalanges + fingertips) with <50 mW power per finger and zero dead zones at curved joint creases.",
    ],
    whatToBuildNext: [
      "Implement a decoupled 500 Hz tactile reflex daemon on the hand MCU that monitors shear-to-normal ratio and 40–200 Hz band energy, outputting an additive normal-force bias Δf_n below your VLA's action loop.",
      "Collect synchronized RGB + tactile + joint-torque trajectories during teleoperation so your next visuomotor policy learns to use touch natively during occluded in-hand reorientation.",
    ],
    references: [
      {
        id: "yuan2017",
        authors: "W. Yuan, S. Dong, E. H. Adelson",
        year: 2017,
        title: "GelSight: High-Resolution Robot Tactile Sensors for Estimating Geometry and Force",
        venue: "Sensors, 17(12), 2762",
        url: "https://www.ri.cmu.edu/publications/gelsight-high-resolution-robot-tactile-sensors-for-estimating-geometry-and-force/",
      },
      {
        id: "lambeta2020",
        authors: "M. Lambeta, P.-W. Chou, S. Tian, B. Yang, B. Maloon, V. R. Most, et al.",
        year: 2020,
        title: "DIGIT: A Novel Design for a Low-Cost Compact High-Resolution Tactile Sensor with Application to In-Hand Manipulation",
        venue: "IEEE RA-L / arXiv:2005.14679",
        url: "https://arxiv.org/abs/2005.14679",
      },
      {
        id: "shadow2024",
        authors: "Shadow Robot Company",
        year: 2024,
        title: "Shadow Dexterous Hand E-Series Technical Specification",
        venue: "Technical Specification",
        url: "https://www.shadowrobot.com/wp-content/uploads/2024/06/20240610-UPDATED-shadow_dexterous_hand_e_technical_specification.pdf",
      },
    ],
    relatedSlugs: [
      "dexterous-hands-and-tendon-mechanics",
      "grasp-force-control-and-the-egg-problem",
      "dual-system-architectures-and-latency",
    ],
  },

  {
    number: "06",
    slug: "grasp-force-control-and-the-egg-problem",
    title: "Grasp Force Control: Coulomb Friction Cones, Impedance Control, and the Fragile-Object Problem",
    shortTitle: "Grasp Force Control & The Egg Problem",
    deck: "How the grasp matrix separates object motion from internal squeeze, why pure position control shatters fragile shells, and how impedance control holds an egg through dynamic acceleration.",
    seoTitle: "Grasp Force Control for Humanoids: Friction Cones, Impedance Control & Fragile Objects",
    seoDescription:
      "Research-level guide to humanoid grasp force control: grasp matrix G and internal force nullspace, Coulomb friction cones, Hogan impedance control, eggshell fracture mechanics, and contact-impact damping.",
    category: "Dexterous Manipulation",
    tags: ["Grasp Matrix", "Friction Cone", "Impedance Control", "Force Closure", "Fragile Grasping"],
    publishedAt: "2026-12-29",
    readingTimeMin: 11,
    heroImage: "/art/i2-panel-10-friction-cone",
    heroAlt: "Comic diagram panel showing Coulomb friction cones and minimum grip force on an egg held between fingertips.",
    heroCaption:
      "Holding an egg without slipping or cracking requires keeping every contact force vector strictly inside its Coulomb friction cone while capping peak normal stress well below shell fracture.",
    heroPanelRef: {
      issue: 2,
      panel: 10,
      panelSlug: "panel-10-friction-cone",
      label: "Issue #2, Panel 10",
    },
    ogImage: "/og/magazine-grasp-force-control-and-the-egg-problem.jpg",
    ogAlt: "Humanoid Comic Magazine: Grasp Force Control and the Egg Problem",
    comicRefs: [
      { issue: 2, panel: 10, panelSlug: "panel-10-friction-cone", label: "Issue #2, Panel 10 (Friction Cone & Minimum Grip Force)" },
      { issue: 2, panel: 12, panelSlug: "panel-12-egg-lifted", label: "Issue #2, Panel 12 (Putting It Together: Lifting the Egg)" },
    ],
    learnHubSlug: "tactile-sensing-and-grip-force",
    learnHubTitle: "Tactile Sensing and Grip Force Hub",
    keyTakeaways: [
      "Contact forces decompose into a particular solution that balances gravity/inertia (G⁺ w_ext) and a homogeneous internal squeeze force (N_G λ) that pushes all contact vectors deeper inside their friction cones.",
      "Pure stiff position control fails on fragile objects because a 1 mm pose error against a stiff shell (k ≈ 10⁴–10⁵ N/m) generates 10–100 N of crushing force instantaneously.",
      "Impedance control (Hogan, 1985) regulates the dynamic relationship between displacement and force, letting soft fingertips and controlled virtual stiffness absorb approach velocity without impact spikes.",
      "Avian eggshells withstand ~30–50 N under quasi-static distributed compression (Liu et al., Acta Biomaterialia 2024), but localized point loads or rigid-fingertip impacts fracture them at a fraction of that load.",
    ],
    sections: [
      {
        id: "grasp-matrix-and-friction-cones",
        heading: "1. The Grasp Matrix, Force Closure, and Coulomb Friction Cones",
        blocks: [
          {
            type: "paragraph",
            text: "As established in Mason & Salisbury (1985) and reviewed by Bicchi & Kumar (2000), a multi-finger grasp balances an external object wrench w_ext ∈ ℝ⁶ (weight, inertial acceleration, external task forces) using contact forces f = [f₁ᵀ, ..., f_kᵀ]ᵀ mapped through the Grasp Matrix G ∈ ℝ^{6 × 3k}. Because a multi-finger grasp is statically indeterminate, infinitely many contact force vectors satisfy G f = −w_ext. The nullspace of G—spanned by columns of N_G—parameterizes internal grasp forces: opposing squeeze forces that cancel out on the object's net acceleration but increase normal force f_n so every contact stays safely inside its Coulomb friction cone.",
          },
          {
            type: "equation",
            number: "1",
            title: "Grasp Force Decomposition & Friction Cone Constraint",
            mathml:
              "<mrow><mi>f</mi><mo>=</mo><mo>−</mo><msup><mi>G</mi><mo>+</mo></msup><msub><mi>w</mi><mtext>ext</mtext></msub><mo>+</mo><msub><mi>N</mi><mi>G</mi></msub><mi>λ</mi><mo>,</mo><mspace width='1.8em'/><msub><mrow><mo>‖</mo><msub><mi>f</mi><mrow><mi>t</mi><mo>,</mo><mi>i</mi></mrow></msub><mo>‖</mo></mrow><mn>2</mn></msub><mo>≤</mo><msub><mi>μ</mi><mi>i</mi></msub><msub><mi>f</mi><mrow><mi>n</mi><mo>,</mo><mi>i</mi></mrow></msub><mo>,</mo><mspace width='1.2em'/><msub><mi>f</mi><mrow><mi>n</mi><mo>,</mo><mi>i</mi></mrow></msub><mo>&gt;</mo><mn>0</mn></mrow>",
            ariaLabel: "Contact force f equals minus G pseudoinverse w ext plus nullspace N G times lambda, subject to tangential force norm less than or equal to mu i times normal force f n i.",
            variables:
              "G: 6×3k Grasp Matrix mapping contact forces to object wrench; G⁺: Moore–Penrose pseudoinverse; N_G: basis of ker(G); λ: internal squeeze force coordinates; μ_i: static friction coefficient at finger i.",
          },
          {
            type: "diagram",
            diagramId: "friction-cone-egg",
            caption:
              "Left: Coulomb friction cone with half-angle θ_c = arctan(μ). Right: The feasible force window for a 60 g chicken egg—above the slip floor, well below the equatorial fracture ceiling.",
          },
          {
            type: "worked-example",
            title: "Worked Example: Minimum & Target Grip Force for Lifting a 60 g Egg",
            setup:
              "ORI lifts a m = 0.060 kg chicken egg vertically with a two-finger opposing pinch (thumb + index) at upward acceleration a_z = 2.0 m/s². Elastomeric fingertip on dry eggshell has conservative friction μ = 0.40.",
            steps: [
              "1. Total vertical inertial + gravity load: F_z = m (g + a_z) = 0.060 × (9.81 + 2.0) = 0.709 N.",
              "2. Shared symmetrically across two opposing fingers, each finger carries tangential shear f_t = 0.709 / 2 = 0.354 N.",
              "3. Minimum normal force at the Coulomb slip boundary: f_n,min = f_t / μ = 0.354 / 0.40 = 0.886 N per finger.",
              "4. Apply a dynamic safety factor SF = 2.0 (to cover wet/dusty shell μ dropping to 0.25 and wrist acceleration transients): f_n,target ≈ 1.8–2.5 N per finger.",
              "5. Compare against shell strength: Liu et al. (Acta Biomaterialia, 2024) document chicken eggshell quasi-static fracture loads around 30–50 N (lower equatorially than along the major axis). Holding at 2.0 N with a compliant silicone pad (contact area ~80 mm²) keeps peak local stress at ~25 kPa—giving >15× safety margin against crushing while staying 2× above slip.",
            ],
            result:
              "For a 60 g egg lifted at 2 m/s², the sweet spot is 1.8–3.0 N per finger. The danger is not the steady-state 2 N hold—it is an undamped rigid-finger contact impact spike during closing.",
          },
        ],
      },
      {
        id: "impedance-control",
        heading: "2. Why Position Control Crushes Eggs—and How Impedance Control Fixes It",
        blocks: [
          {
            type: "paragraph",
            text: "When a position-controlled finger closes onto an egg whose diameter is uncertain by ±2 mm, the finger drives straight into the shell until the position error reaches 2 mm. Against a stiff object (effective contact stiffness k_obj ≈ 20,000 N/m), 2 mm of penetration creates 40 N of force in milliseconds—shattering the shell before any high-level loop reacts. Hogan (1985) introduced Impedance Control specifically for physical interaction: rather than commanding pure position or pure force (which becomes unstable in free space), the controller commands a virtual spring-damper relationship between fingertip pose error and contact force.",
          },
          {
            type: "equation",
            number: "2",
            title: "Task-Space Impedance Control Law Mapped to Joint Torques",
            mathml:
              "<mrow><mi>τ</mi><mo>=</mo><msup><mi>J</mi><mi>T</mi></msup><mo>(</mo><mi>q</mi><mo>)</mo><mo>[</mo><msub><mi>K</mi><mi>p</mi></msub><mo>(</mo><msub><mi>x</mi><mi>d</mi></msub><mo>−</mo><mi>x</mi><mo>)</mo><mo>+</mo><msub><mi>K</mi><mi>d</mi></msub><mo>(</mo><msub><mover><mi>x</mi><mo>˙</mo></mover><mi>d</mi></msub><mo>−</mo><mover><mi>x</mi><mo>˙</mo></mover><mo>)</mo><mo>+</mo><msub><mi>f</mi><mi>d</mi></msub><mo>]</mo><mo>+</mo><msub><mi>τ</mi><mtext>grav</mtext></msub><mo>(</mo><mi>q</mi><mo>)</mo></mrow>",
            ariaLabel: "Joint torque tau equals J transpose times K p times x d minus x plus K d times x dot d minus x dot plus feedforward force f d, plus gravity compensation.",
            variables:
              "J(q): finger fingertip Jacobian; K_p, K_d: Cartesian virtual stiffness (N/m) and damping (N·s/m) matrices; x_d − x: fingertip position error; f_d: feedforward internal grasp force (N); τ_grav: gravity compensation.",
          },
          {
            type: "table",
            caption: "Table 1: Grasp Control Laws Compared on Fragile Objects",
            headers: ["Control Strategy", "Behavior on ±2 mm Object Uncertainty", "Impact Spike Risk", "Best Use Case"],
            rows: [
              ["Stiff Position Control", "Force spikes to k_obj · Δx (crushes egg)", "Very high", "Known rigid fixtures only"],
              ["Pure Force Control", "Unstable / runaway in free space before contact", "High at touchdown", "Only after confirmed contact"],
              ["Cartesian Impedance Control", "Force bounded by K_p · Δx (e.g. 200 N/m × 2 mm = 0.4 N)", "Low (with K_d damping)", "General dexterous grasping & fragile objects"],
              ["Hybrid Position/Force + Slip Reflex", "Tracks trajectory in tangent plane, regulates f_n online", "Very low", "Dynamic carry, pouring, in-hand manipulation"],
            ],
          },
          {
            type: "figure",
            image: "/art/i2-panel-12-egg-lifted",
            alt: "ORI cleanly lifting a brown egg between compliant tendon-driven fingertips while the crew celebrates.",
            caption:
              "Gentle, stable lifting is the product of four layers working together: low distal finger inertia, soft elastomeric pads, bounded Cartesian impedance (K_p ≈ 150–300 N/m), and a fast tactile slip reflex.",
            panelRef: {
              issue: 2,
              panel: 12,
              panelSlug: "panel-12-egg-lifted",
              label: "Issue #2, Panel 12",
            },
          },
          {
            type: "callout",
            tone: "failure",
            title: "Three Subtle Failure Modes in Grasp Force Control",
            body: "Even with impedance control, fragile grasps fail in three predictable ways:",
            points: [
              "Uncompensated finger inertia at high closing speed: closing at 0.3 m/s slams fingertip mass into the shell before K_p matters. Always enforce a slow tactile-approach speed (<20 mm/s) within 15 mm of contact.",
              "Torsional slip around the contact normal: a 2-finger pinch on a heavy off-center object generates torque around the contact axis. Soft-finger contact models resist some torsion via patch area, but adding a 3rd stabilizing finger (tripod grasp) multiplies torsional margin.",
              "Static friction stiction in tendons: if capstan stiction exceeds 1.5 N, the finger cannot smoothly modulate a 2.0 N grasp—use low-friction rolling pulleys or joint-side torque/tactile feedback.",
            ],
          },
        ],
      },
    ],
    openProblems: [
      "Online friction-coefficient estimation from a single gentle exploratory micro-shear before lifting unknown wet, greasy, or powdery objects.",
      "Coordinating whole-body arm/torso acceleration with fingertip grasp-force feedforward so walking impacts never exceed the friction cone while carrying open or fragile payloads.",
      "Differentiable soft-finger contact models that run fast enough inside 50 Hz MPC or GPU RL loops.",
    ],
    whatToBuildNext: [
      "Set a two-phase grasp state machine: fast visual pre-shape to 15 mm clearance, then low-stiffness impedance close (K_p = 200 N/m, v ≤ 15 mm/s) switching to slip-modulated force hold upon first tactile contact.",
      "Feed arm-wrist IMU linear acceleration directly into your grasp-force feedforward term f_d = SF · m (g + a_wrist) / (n · μ) so the hand tightens preemptively during fast arm swings.",
    ],
    references: [
      {
        id: "hogan1985",
        authors: "N. Hogan",
        year: 1985,
        title: "Impedance Control: An Approach to Manipulation (Parts I–III)",
        venue: "ASME Journal of Dynamic Systems, Measurement, and Control, 107(1), 1–24",
        url: "https://asmedigitalcollection.asme.org/dynamicsystems/article-abstract/107/1/1/424739/Impedance-Control-An-Approach-to-Manipulation-Part",
      },
      {
        id: "mason1985",
        authors: "M. T. Mason, J. K. Salisbury",
        year: 1985,
        title: "Robot Hands and the Mechanics of Manipulation",
        venue: "MIT Press",
        url: "https://www.ri.cmu.edu/publications/robot-hands-and-the-mechanics-of-manipulation/",
      },
      {
        id: "bicchi2000",
        authors: "A. Bicchi, V. Kumar",
        year: 2000,
        title: "Robotic Grasping and Contact: A Review",
        venue: "IEEE ICRA",
        url: "https://ieeexplore.ieee.org/abstract/document/844081",
      },
      {
        id: "liu2024egg",
        authors: "Y. Liu et al.",
        year: 2024,
        title: "Mechanical design principles of avian eggshells",
        venue: "Acta Biomaterialia, 178",
        url: "https://www.stonybrook.edu/commcms/wanglf/_pdf/072-ActaBio-2024.pdf",
      },
    ],
    relatedSlugs: [
      "tactile-sensing-and-slip-detection",
      "dexterous-hands-and-tendon-mechanics",
      "sim-to-real-and-domain-randomization",
    ],
  },
];
