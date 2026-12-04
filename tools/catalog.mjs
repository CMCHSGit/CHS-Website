// Content for every product category except patient monitoring (see products.mjs) and the A9 (custom page in build.mjs).
// Source: the existing chsnz.co.nz product pages and their brochure graphics, migrated 01-Dec-2026.
// Items marked "needs content" are thin because the source pages only had images. Edit here, then run `node tools/build.mjs`.

const P = 'assets/img/products/';

export const CATEGORIES = [
  {
    id: 'anaesthesia',
    dir: 'anaesthesia',
    hubFile: 'anaesthesia.html',
    title: 'Anaesthesia',
    brand: 'Mindray',
    description: 'Mindray A9, A7, A5 and A3 anaesthesia systems from Connected Healthcare Systems, the New Zealand distributor.',
    intro: 'A range of Mindray anaesthesia systems, from the A9 with Automatic Controlled Anaesthesia to the flexible A3, commissioned and supported by our New Zealand team.',
    products: [
      {
        slug: 'mindray-a7',
        name: 'Mindray A7',
        short: 'New A7 with an 18.5-inch touchscreen',
        tagline: 'The new A7: an 18.5-inch rotating touchscreen, electronic flow control and integrated HFNC and jet ventilation.',
        image: P + 'a7-new.jpg',
        imageAlt: 'Mindray A7 anaesthesia workstation with an 18.5-inch touchscreen',
        summary: 'The new Mindray A7 brings the A9/A8-style interface to a compact workstation: an 18.5-inch rotating touchscreen, electronic flow control, a classic breathing system and integrated tools for tubeless anaesthesia.',
        glance: [
          ['Screen', '18.5-inch capacitive, 1920 × 1080, rotates 360° and tilts 60°'],
          ['Fresh gas', 'Electronic flow control (digital mixer)'],
          ['Vaporisers', 'Mechanical V60 and V80 (desflurane)'],
          ['Ventilation modes', 'VC, PC, PS, SIMV, PCV-VG, SIMV-VG and CPAP/PS, with APRV and AMV'],
          ['Tubeless anaesthesia', 'HFNC (2–100 L/min) and jet ventilation'],
          ['Monitoring modules', 'CO₂, AG, BIS and NMT']
        ],
        features: [
          'Integrated ventilation for tubeless anaesthesia: high flow nasal cannula (2–100 L/min, adjustable FiO₂) and high-frequency jet ventilation (HFJV) with a double jet channel and Paw/CO₂ monitoring.',
          'AnaeSight for combined intravenous and inhalation anaesthesia: an integrated ecosystem of anaesthesia system, infusion pumps and patient monitor, with control of the infusion pumps from the anaesthesia system.',
          'Low-flow assistant tools: Optimizer, per-case agent consumption, Flow Pause and agent prediction.',
          'Lung-protective tools: recruitment manoeuvre, Vt/IBW, inspiratory and expiratory hold, driving pressure and mechanical power.',
          '18.5-inch capacitive touchscreen (1920 × 1080 HD) that rotates 360° and tilts 60° for a better angle of view, in the A9/A8 interface style.',
          'Ventilation modes: VC, PC, PS, SIMV, PCV-VG, SIMV-VG and CPAP/PS, with APRV and AMV as advanced modes.',
          'Plug-in-and-play CO₂, AG, BIS and NMT modules that can be shared between the patient monitor and the anaesthesia system, reducing purchase cost.',
          'Advanced parameters including MVleak and ΔVt, plus mini-trends and a compliance/PEEP trend (30 minutes), with customisable waveform style.',
          'Electronic flow control (digital mixer), with mechanical V60 and V80 (desflurane) vaporisers.',
          'Classic breathing system with bellows, driven by O₂ or air, with a quick-release APL valve, visible inspiratory and expiratory check valves, autoclavable flow sensors and a CO₂ canister with bypass.',
          'Up to 5 waveforms on one page, up to 10 customised profiles, and up to 10,000 events and 50 screenshots stored.',
          'Smaller footprint with a larger workspace, cable management, a standard rail, and floor, pendant or wall mounting. Compatible with M-IoT.',
        ],
        sections: [
          {
            id: 'hfjv',
            kicker: 'Jet ventilation (HFJV)',
            title: 'Ventilation when the airway is shared with the surgeon',
            intro: 'Jet ventilation keeps the patient oxygenated through a thin catheter, so the airway stays open for the surgeon. The A7 has it built in, with a high-frequency channel and the same monitoring as conventional ventilation.',
            items: [
              ['Where it is used', 'Shared airway surgery such as rigid bronchoscopy, laryngeal and tracheal surgery and carinal resection, and emergency airway situations where the patient cannot be intubated or oxygenated.'],
              ['Conventional ventilation and an open airway', 'With an open airway the leak is large, so ventilation can be inadequate, airway pressure and the capnography curve are unreliable, and ventilation and surgery cannot go on at the same time.'],
              ['A better surgical field', 'A thin jet catheter gives the surgeon a clearer view than a tracheal tube, while oxygenation carries on.'],
              ['High-frequency and normal-frequency channels', 'Two independent channels deliver a high-frequency and a normal-frequency jet at the same time, which improves effective ventilation and addresses the CO₂ retention seen with single-channel jet ventilation.'],
              ['Monitored, not blind', 'Airway pressure and CO₂ are monitored during jet ventilation, with BIS and NMT available on the same platform.'],
              ['One system instead of two', 'Jet ventilation is built into the anaesthesia system, so there is no separate jet ventilator, fewer cables and a clearer room, and the team can switch between conventional and jet ventilation without interrupting the operation.'],
              ['Accessories', 'Accessories include an adaptor for rigid bronchoscopy, tubes and a jet needle.']
            ]
          }
        ]
      },
      {
        slug: 'mindray-a5',
        name: 'Mindray A5',
        short: 'Diversified ventilation, professional care',
        tagline: 'A range of ventilation methods covering both intubated and non-intubated anaesthesia, including HFNC and jet ventilation.',
        image: P + 'a5-new.jpg',
        imageAlt: 'Mindray A5 anaesthesia workstation',
        summary: 'With an ageing population and rising obesity, perioperative ventilation is more demanding. The A5 offers a range of ventilation methods, covering both intubated and non-intubated anaesthesia.',
        glance: [
          ['Screen', '15.6-inch capacitive, 1920 × 1080'],
          ['Flow control', 'Mechanical flowmeter with digital display'],
          ['HFNC', 'Maximum flow up to 100 L/min'],
          ['Jet ventilation', 'HFJV, with quick switching to conventional ventilation'],
          ['Patients', 'Intubated and non-intubated anaesthesia']
        ],
        features: [
          '15.6-inch capacitive touchscreen (1920 × 1080 HD) that rotates 360° and tilts 60°, with a mechanical flowmeter and digital display.',
          'High flow nasal cannula (HFNC) extends safe apnoeic oxygenation, especially for patients with poor oxygen saturation, such as bariatric, paediatric, critically ill or difficult-airway patients.',
          'HFNC: direct setting of total flow and O₂ concentration, with maximum flow up to 100 L/min.',
          'HFNC is built in, with no additional gas or power source required, saving space and minimising clutter.',
          'Jet ventilation (HFJV) can be used in shared airway surgeries and difficult airway cases, maintaining oxygenation while creating a better surgical field.',
          'Improved safety: superimposed jet ventilation maintains patient oxygenation while avoiding CO₂ retention.',
          'Smoother operation: quickly switch between jet and conventional ventilation.',
          'More environmentally friendly: compact design and a space-saving cluster.'
        ]
      },
      {
        slug: 'mindray-a3',
        name: 'Mindray A3',
        short: 'Flexible anaesthesia for every setting',
        tagline: 'Built for flexibility across clinical settings, including anaesthesia outside the operating room.',
        image: P + 'a3b.jpg',
        imageAlt: 'Mindray A3 anaesthesia workstation',
        summary: 'Anaesthesia is moving into non-operating-room settings (NORA). The A3 offers flexibility across clinical settings, precise management tools and a lean workflow to improve the quality and efficiency of care.',
        glance: [
          ['Screen', '12.1-inch capacitive HD touchscreen'],
          ['Waveforms', 'Up to 3 ventilation waveforms plus a spirometry loop'],
          ['Profiles', '10 customised profiles']
        ],
        features: [
          'Electronic flow measurement, with a virtual flowmeter on the main screen, for accurate and fast setting of O₂ concentration and fresh gas flow.',
          '12.1-inch high-resolution capacitive touchscreen.',
          'Shows up to 3 ventilation waveforms (etCO₂, anaesthetic agent, pressure, and flow and volume as optional) and a spirometry loop at the same time.',
          'Screen contents can be configured for individual procedures, with 10 customised profiles.',
          'Graphical instruction on screen.'
        ]
      }
    ]
  },
  {
    id: 'defibrillators',
    dir: 'defibrillators',
    hubFile: 'defibrillators.html',
    title: 'Defibrillators and AEDs',
    brand: 'Mindray',
    description: 'Mindray BeneHeart C series and D1 Pro AEDs, and the BeneHeart D30 and D60 defibrillators, from Connected Healthcare Systems.',
    intro: 'Mindray AEDs for public access and for life support teams, and BeneHeart D Series defibrillator/monitors for hospital and emergency care teams.',
    products: [
      {
        slug: 'beneheart-c-series',
        name: 'BeneHeart C Series',
        short: 'C1A and C2 AEDs',
        tagline: 'AEDs that reach the first shock in under 8 seconds, with guidance in English and Te Reo Māori.',
        image: P + 'defib-c2.jpg',
        imageFit: 'contain',
        imageAlt: 'Mindray BeneHeart C2 and C1A AEDs with their lids open',
        summary: 'Mindray AEDs for public access, with rescue instructions tailored to the user. CHS is the exclusive distributor of Mindray AEDs in New Zealand, with stock held in our Auckland warehouse.',
        glance: [
          ['First shock', 'Under 8 seconds'],
          ['Power on', '2 seconds'],
          ['ECG analysis', '5 seconds'],
          ['Warranty', '5 years'],
          ['Battery and pads', 'Five-year life cycle'],
          ['Durability', '1.5 m drop tested, IP55']
        ],
        features: [
          'Under 8 seconds to first shock: powers on in 2 seconds, analyses the ECG in 5 seconds, with no extra charging time.',
          '5-year device warranty. Battery and pad life is a five-year life cycle.',
          'ResQNavi technology gives rescue instructions tailored to the ability of the user.',
          '360 J BTE (biphasic truncated exponential) waveform with automatic compensation for patient impedance.',
          'Drop tested from 1.5 m, and rated IP55 for water and dust.',
          'Automatic daily self-test.',
          'Available as a semi-automatic or fully automatic AED. Open the lid to power on.',
          'Audible CPR guidance that complies with AHA/ERC guidelines.',
          'Adult/child switch, with a CPR ratio of 30:2 for adults and 15:2 for children, and pre-connected adult/child electrodes.',
          'Language switch between English and Te Reo Māori.',
          'Optional Wi-Fi or 4G connectivity, with AED Alert 2.0 remote management.',
          'Optional 7-inch colour TFT screen with animated guidance.',
          'Follows AHA/ERC guidelines: 200 J first shock, 300 J second shock, 360 J third shock.',
        ],
        notes: 'Re-seller enquiries are welcome.'
      },
      {
        slug: 'beneheart-d1-pro',
        name: 'BeneHeart D1 Pro',
        short: 'Compact AED with manual mode for BLS and ALS teams',
        tagline: 'A lightweight, compact and durable AED for Immediate Life Support teams, with energy escalation to 360 J.',
        image: P + 'defib-d1.jpg',
        imageAlt: 'Mindray BeneHeart D1 Pro AED showing animated guidance on its screen',
        summary: 'A lightweight, compact and durable AED with a manual mode, designed for BLS and ALS teams, with voice prompts and animated guidance.',
        glance: [
          ['Energy', 'Biphasic, escalating to 300 J and 360 J'],
          ['Patients', 'Adult and paediatric, switched with one button'],
          ['Electrodes', 'Pre-connected pads that adjust energy to the patient type']
        ],
        features: [
          'Lightweight, compact and durable, with a manual mode, designed for BLS and ALS teams.',
          'Voice prompts and animated guidance.',
          'A single button switches between adult and paediatric modes.',
          'Pre-connected pads adjust the shock energy to the patient type.',
          'Biphasic defibrillation. Energy can be escalated to 300 J and 360 J for hard-to-defibrillate patients, and users can raise the energy of later shocks.'
        ]
      },
      {
        slug: 'beneheart-d30',
        name: 'BeneHeart D30',
        short: 'Capacitive touchscreen defibrillator/monitor',
        tagline: 'Less than 5 seconds from power on to shock, with CPR feedback on both process and effect.',
        image: P + 'defib-d30.jpg',
        imageFit: 'cover',
        imageAlt: 'A clinician using the touchscreen of a Mindray BeneHeart D30 defibrillator',
        summary: 'A defibrillator/monitor with a capacitive full-touch screen, QShock technology that takes less than 5 seconds from power on to shock, and CPR feedback on both process and effect.',
        glance: [
          ['Display', '8-inch, 1024 × 768, auto-brightness'],
          ['Power on to shock', 'Less than 5 seconds'],
          ['Power on', '2 seconds'],
          ['Charging to 200 J', '3 seconds'],
          ['ECG recovery', '2.5 seconds']
        ],
        features: [
          'Capacitive full-touch screen: 8-inch display with 1024 × 768 resolution and auto-brightness.',
          'Gesture-control touchscreen, with a physical knob and buttons kept for key operations.',
          'Works even if the screen is spilled with liquid, or when the user is wearing up to 5 layers of gloves.',
          'QShock technology: less than 5 seconds from power on to shock. After compressions, ECG recovery takes 2.5 s.',
          'Filters out compression interference for both ALS and BLS, to reduce pauses in recognising heart rhythm. Available when CPR is performed using defib pads or the CPR sensor.',
          'CPR feedback on process (rate, depth, recoil, interruption time and CCF) and on effect, using the CQI index based on Mindray SpO₂.'
        ]
      },
      {
        slug: 'beneheart-d60',
        name: 'BeneHeart D60',
        short: 'Tough defibrillator/monitor',
        tagline: 'A lightweight, compact and sturdy defibrillator/monitor designed for demanding environments.',
        image: P + 'defib-d60b.jpg',
        imageFit: 'cover',
        imageAlt: 'Mindray BeneHeart D60 defibrillator/monitor with a gloved hand on its touchscreen',
        summary: 'Mindray’s high-end defibrillator/monitor: lightweight, compact and sturdy, and designed to withstand demanding environmental conditions.',
        glance: [
          ['Temperature', '−20 °C to +55 °C'],
          ['Protection', 'IP55 water and dust proof'],
          ['Drop protection', '1.5 m without carry case, 3 m with carry case'],
          ['Defib cable', 'More than 400,000 bending tests']
        ],
        features: [
          'Meets all standards for helicopter and other transport.',
          'Operates in temperatures from −20 °C up to +55 °C.',
          'IP55 water and dust proof, with more durability when using common cleaners and disinfectants (up to 49 kinds).',
          'Touch screen protected by the latest version of Corning tough glass, thinner but stronger.',
          '6-surface drop protection from 1.5 m without a carry case, and 3 m with the carry case.',
          'Bend-resistant defib cable that withstands more than 400,000 bending tests.',
          'Extremely tight interface connection that will not come off, even when the pulling force exceeds 100 kg.',
          'Thick, ultra-durable carry case made of ballistic nylon fabric.'
        ]
      }
    ]
  },
  {
    id: 'electrocardiography',
    dir: 'electrocardiography',
    hubFile: 'electrocardiography.html',
    title: 'Electrocardiography',
    brand: 'Mindray',
    description: 'The Mindray BeneHeart R700 electrocardiograph from Connected Healthcare Systems.',
    intro: 'The Mindray BeneHeart R700 electrocardiograph, for busy departments.',
    products: [
      {
        slug: 'beneheart-r700',
        name: 'BeneHeart R700',
        short: '12.1-inch touchscreen, 12-lead',
        tagline: 'Intelligent guidance for reliable results, for busy staff across departments and skill levels.',
        image: P + 'ecg-r700b.jpg',
        imageAlt: 'Mindray BeneHeart R700 electrocardiograph with its 12.1-inch touchscreen',
        summary: 'Designed for busy healthcare staff across departments and skill levels, from emergency departments to wards. 12-lead exams with a user-friendly interface in a compact, familiar design.',
        glance: [
          ['Display', '12.1-inch, 1280 × 800'],
          ['Operation', 'Full touch screen with two-finger quick zoom'],
          ['Printer', 'Patented paper outlet design to prevent jams'],
          ['Print life', 'Clear, uncompressed recordings after 100,000 m of printing']
        ],
        features: [
          'Optimal visibility: 12.1-inch display with 1280 × 800 resolution, for higher detail.',
          'Reduces delays: a patented paper outlet design prevents paper jams.',
          'Smooth operation: quick zoom with a two-finger swipe on the full touch screen.',
          'Quiet operation: near-silent, for less disturbance.',
          'High clarity: fully laminated display with reduced glare, for improved visibility from various angles.',
          'Built to last: clear and uncompressed recordings even after 100,000 m of printing.'
        ]
      }
    ]
  },
  {
    id: 'surgical',
    dir: 'surgical',
    hubFile: 'surgical.html',
    title: 'Surgical',
    brand: 'Mindray',
    description: 'Mindray HyBase operating tables and HyLED surgical lights from Connected Healthcare Systems.',
    intro: 'Operating tables and surgical lights from Mindray’s surgical range. HyPort pendants are on their own page.',
    products: [
      {
        slug: 'hybase-v',
        name: 'HyBase V9/V8',
        short: 'Operating tables with a modular tabletop',
        tagline: 'Operating tables for complex surgery: 20 electric movements, a load capacity of up to 570 kg and a modular tabletop for different surgical disciplines.',
        image: 'assets/img/hybase-table.jpg',
        imageAlt: 'Mindray HyBase V9 operating table in a seated position, with the leg plates lowered and apart',
        summary: 'The HyBase V Series operating tables adapt to the surgery in front of them. The V9 has 20 electric movements, takes up to 570 kg, and leaves the C-arm free to rotate through 360 degrees around a carbon fibre tabletop and an ultra-thin base. Its tabletop is modular, so a hospital adds a module for a new surgical discipline instead of buying a new table.',
        glance: [
          ['Electric movements', '20 on the V9, including a powered body elevator and individually adjustable electric leg plates'],
          ['Load capacity', 'Up to 570 kg, with every position permitted up to an overall load of 275 kg'],
          ['Table height', '595 mm lowest (neurosurgery) to 1,095 mm highest (orthopaedics), without padding'],
          ['Longitudinal slide', '480 mm in total: 320 mm toward the head end and 160 mm toward the foot end'],
          ['Imaging access', '1,190 mm head-end and 920 mm leg-end imaging area, with 360° C-arm rotation'],
          ['Tilt', 'Trendelenburg and reverse Trendelenburg to 36°, lateral tilt to 26° each side'],
          ['Back plate', 'Up 90°, down 45°'],
          ['Leg plates', 'Up 80°, down 90°, adjustable individually or together'],
          ['Head plate', 'Up 45°, down 90°'],
          ['Body elevator', 'Powered, up to 120 mm'],
          ['Tabletop and base', 'Tabletop 2,070 mm long. Base 1,100 mm long and 120 mm thick'],
          ['Control', 'Bluetooth hand control, with the table’s own controls on the column'],
          ['Movement', 'Four double-swivel castors (75 mm), and an optional E-drive fifth electric castor'],
          ['Water protection', 'IPX5, with a bellows-free design and a flat stainless-steel base cover'],
          ['Patient pad', 'Triple-layer decompression pad, for patients with a BMI of 17 to 35']
        ],
        features: [
          'An extreme load capacity of up to 570 kg, with all positions permitted up to an overall load of 275 kg.',
          '20 electric movements on the V9, including a powered body elevator, electric leg plates that adjust individually, and the optional E-drive function.',
          'A longitudinal shift of up to 480 mm gives free access for the C-arm, and the ultra-thin base lets the C-arm descend to its lowest position and rotate over 360° without touching the base or frame.',
          'A 595 mm lowest table position for neurosurgery and a 1,095 mm highest position for orthopaedics.',
          'A modular tabletop tailored to different surgical disciplines: the hospital buys the specific module, not a new table.',
          'Intelligent collision protection (ICPS) and colour-coded angle indication on the screen for safety in extreme positions.',
          'Bluetooth hand control, so nothing trails across the operating room.',
          'A triple-layer decompression pad that redistributes the patient’s weight.'
        ],
        notes: 'Specifications on this page are for the HyBase V9, from Mindray’s brochure and datasheet. The E-drive function, carbon fibre tabletop and HyExtent V orthopaedic traction frame are optional. Contact us to discuss the V9 or V8 in your theatre and to receive the full specification.',
        sections: [
          {
            id: 'disciplines',
            kicker: 'Flexibility',
            title: 'A tabletop built for each discipline',
            intro: 'Today’s theatres run increasingly complex procedures, and the table has to adapt to them instantly. The V9 does it with a modular tabletop and a wide range of electric movements.',
            items: [
              ['Modular design', 'The tabletop is tailored to the needs of each surgical discipline. A hospital that adds a surgical type buys the specific module, not another table, which also lowers cost.'],
              ['Lower-limb traction', 'Together with the HyExtent V series orthopaedic traction frame, the V9 gives an efficient and accurate solution for lower-limb traction, with 360° unobstructed C-arm perspective. The cantilever goes on and comes off quickly, and a dedicated Orthopaedic Extension Device mode supports the frame.'],
              ['Carbon fibre tabletop (optional)', 'A radiolucent carbon fibre operating plate gives extreme imaging space and good radiolucent imaging. With its wide imaging access, the V9 suits cardiovascular surgery well.'],
              ['One table, many positions', 'Beach-chair, flex and reflex positions, a powered body elevator, and independently adjustable leg plates adapt the table to the surgery without stopping to re-set it.']
            ],
            figures: [
              ['assets/img/products/hybase-nurse-slide.jpg', 'A theatre nurse holding the end of the HyBase V9 tabletop, with surgical lights and a patient monitor behind', 'Head and leg plates are removed and fitted at the table side.', true]
            ]
          },
          {
            id: 'imaging',
            kicker: 'Imaging',
            title: 'Space for the C-arm, and a clearer image',
            intro: 'Minimally invasive, cardiothoracic, orthopaedic and neurosurgical procedures all depend on good images. The V9 is designed so the imaging equipment can reach the patient, and see them clearly.',
            items: [
              ['480 mm longitudinal shift', 'The tabletop shifts up to 480 mm along its length: 320 mm toward the head end and 160 mm toward the foot end. This gives free access for the C-arm.'],
              ['Clear of the base', 'The ultra-thin base lets the C-arm descend to its lowest position and rotate through more than 360° without interfering with the base or frame.'],
              ['Large imaging areas', 'A 1,190 mm head-end imaging area and a 920 mm leg-end imaging area, with a radiolucent carbon fibre tabletop for clear images.'],
              ['Light indication', 'Two lights on the base mark the width of the column. Under a sterile sheet the column cannot be seen, and the lights show its position so the patient and the C-arm can be placed faster.']
            ],
            figures: [
              ['assets/img/products/hybase-shift-a.jpg', 'The HyBase V9 tabletop shifted along its length to one end', 'Tabletop shifted to one end, clear of the column.'],
              ['assets/img/products/hybase-shift-b.jpg', 'The HyBase V9 tabletop shifted along its length to the other end', 'And to the other end, up to 480 mm in total.'],
              ['assets/img/products/hybase-base-light.jpg', 'The HyBase V9 base with an orange light indicating the width of the column', 'Light indication on the base marks the column width.']
            ]
          },
          {
            id: 'positions',
            kicker: 'Range of movement',
            title: 'Every position the procedure needs',
            intro: 'The V9 moves through a wide range of angles, with several joints moving at the same time so positioning is quicker and the patient slides less.',
            items: [
              ['Tilt', 'Trendelenburg and reverse Trendelenburg to 36°, and lateral tilt to 26° to the left or right.'],
              ['Back plate', 'Up to 90°, or down to 45°.'],
              ['Leg plates', 'Up to 80° or down to 90°, adjustable individually or together by the electric drive.'],
              ['Head plate', 'Up to 45° or down to 90°.'],
              ['Powered body elevator', 'Raises the patient’s body by up to 120 mm.'],
              ['Table height', 'From 595 mm for neurosurgery to 1,095 mm for orthopaedics, without padding.'],
              ['Beach-chair position', 'Back plate up 80°, leg plate down 70°, with a 25° Trendelenburg tilt.'],
              ['Flex and reflex positions', 'Flex: 220° with the back plate down 40° and a 20° reverse Trendelenburg tilt. Reflex: 110° with the back plate up 70° and a 30° Trendelenburg tilt.']
            ],
            figures: [
              ['assets/img/products/hybase-movements.jpg', 'A HyBase V9 table with arrows showing the back plate, leg plate and tilt movements', 'The back, leg and head plates move together.'],
              ['assets/img/products/hybase-chair.jpg', 'A HyBase V9 table in a seated position with the leg plates apart', 'Seated, with the leg plates raised and apart.'],
              ['assets/img/products/hybase-leg-down.jpg', 'A HyBase V9 table with a leg plate lowered to hang beside the column', 'A leg plate lowered to hang beside the column.']
            ]
          },
          {
            id: 'safety',
            kicker: 'Safety',
            title: 'Protection for the patient in every position',
            intro: 'More movement means more to go wrong. The V9 watches the table’s own positions and supports the patient’s weight.',
            items: [
              ['Intelligent collision protection (ICPS)', 'A collision-protection algorithm, built on the module recognition system, monitors each movement to prevent the table colliding with the floor or with itself.'],
              ['Module recognition', 'The lower back plate and the small leg plate recognise the modules fitted to them.'],
              ['Colour-coded angle indication', 'When the table is tilted or sloped, a colour-coded indicator on the screen shows the angle and gives a timely warning at large Trendelenburg and reverse Trendelenburg angles.'],
              ['Triple-layer decompression pad', 'A multi-layer composite mattress with a decompression layer, a buffer layer and a support layer, for patients with a BMI of 17 to 35. For heavier patients the buffer layer greatly reduces contact between the body and the support layer, improving support and balancing pressure.'],
              ['Stable by design', 'An electric base brake holds the table steady, and the table is rated IPX5 against water jets from any direction.']
            ],
            figures: [
              ['assets/img/products/hybase-column.jpg', 'The column of a HyBase V9 with its control panel, below the Megaslide housing', 'The table’s own control panel on the column.'],
              ['assets/img/products/hybase-tilt.jpg', 'A HyBase V9 with its tabletop tilted, on its base', 'Tabletop tilted on the base.']
            ]
          },
          {
            id: 'efficiency',
            kicker: 'Efficiency',
            title: 'Easy to use, move and clean',
            intro: 'The V9 is designed around the people using it, from the first position change to the clean-down at the end of the list.',
            items: [
              ['Bluetooth hand control', 'A Bluetooth hand control gives unobstructed control in the operating room, with no cable across the floor.'],
              ['Simultaneous movements', 'Several joints work at once, to increase positioning efficiency and reduce patient sliding.'],
              ['Bidirectional longitudinal shift', 'A 320 mm head-end shift and a 160 mm foot-end shift on the same table.'],
              ['Electric leg plates', 'Adjusted individually or synchronously.'],
              ['One-button plate release', 'A one-button design makes it easy to remove or fit the head and leg plates, and colour instruction marks the part you hold.'],
              ['Easy to move', 'Four double-swivel castors move the table in any direction. The optional E-drive function adds a fifth electric castor for moving the patient into and out of the operating room.'],
              ['Easy to clean', 'A bellows-free design and a flat stainless-steel base cover make cleaning simple and give good infection control.']
            ],
            figures: [
              ['assets/img/products/hybase-nurse-hand.jpg', 'A theatre nurse using a Bluetooth hand control beside a HyBase V9 table', 'Bluetooth hand control, with nothing trailing across the room.', true],
              ['assets/img/products/hybase-megaslide.jpg', 'A close view of the Megaslide housing under the HyBase V9 tabletop', 'The Megaslide housing under the tabletop.'],
              ['assets/img/products/hybase-dark.jpg', 'A HyBase V9 table seated on a dark background with a light on its base', 'Light indication on the base, in the dark.']
            ]
          }
        ]
      },
      {
        slug: 'hyled-c',
        name: 'HyLED C',
        short: 'Surgical light with a 60 cm light field',
        tagline: 'Uniform light that stays even when surgeons’ heads get in the way, with adjustable colour temperature.',
        image: P + 'hyled-c.jpg',
        imageAlt: 'Mindray HyLED C surgical light',
        summary: 'A surgical light with Multi-patch Superposition Technology, so the light field stays uniform even when it is obstructed by surgeons’ heads.',
        glance: [
          ['Colour temperature', '3,500 to 5,100 K in five ranks'],
          ['Light field', 'Large, 60 cm, for minimally invasive surgery'],
          ['Joints', 'Full rotation across five joints']
        ],
        features: [
          'Multi-patch Superposition Technology (MPST): the light field stays uniform even when obstructed by surgeons’ heads.',
          'Open surgery: adjustable colour temperature from 3,500 to 5,100 K in five ranks.',
          'Minimally invasive surgery: a large 60 cm light field, from a bionic compound-eye lens design.',
          'Ease of use: full rotation across five joints.',
          'Flexible control methods.'
        ]
      },
      {
        slug: 'hyled-x',
        name: 'HyLED X',
        short: 'Surgical light with iRelax',
        tagline: 'Eye-relaxing light and smooth brightness changes, to reduce eye fatigue in surgery.',
        image: P + 'hyled-x.jpg',
        imageAlt: 'Mindray HyLED X surgical light',
        summary: 'A surgical light with the iRelax feature, which reduces surgical eye fatigue with eye-relaxing light and smooth brightness changes.',
        glance: [
          ['Lens groups', '24'],
          ['Obstruction', 'Stays clear and homogeneous with up to 80% obstructed'],
          ['Light field', 'Minimum 14 cm'],
          ['Illumination modes', '6, with quick switchover']
        ],
        features: [
          'iRelax: eye-relaxing light and smooth brightness changes that follow Weber’s law, to reduce surgical eye fatigue.',
          'Adjustable colour temperature.',
          'MPST with 24 groups of lens: the light stays clear and homogeneous even when obstructed by up to 80%.',
          'Ultra-small light field, with a minimum 14 cm area.',
          'Easy-to-use interface with quick switchover between 6 different illumination modes.',
          'Multifunctional handle with a special sensor design, and a low-resistance joint design.'
        ]
      },
      {
        slug: 'hyled-600',
        name: 'HyLED 600',
        short: 'Surgical light for day and minor surgery',
        tagline: 'High quality illumination for day and minor surgery, with natural colour and better tissue differentiation.',
        image: P + 'hyled-600.jpg',
        imageAlt: 'Mindray HyLED 600 surgical light head, with its ring of LEDs and ceiling arm',
        summary: 'Day surgery, which does not need an overnight hospital stay, is becoming more popular as non-invasive techniques mature. The HyLED 600 is designed for it: 130,000 lux of high quality illumination with natural colour and better tissue differentiation, in a light head that is easy to position and control. The HyLED 600M is a mobile version for emergency theatres and minor surgery.',
        glance: [
          ['Central illuminance', '130,000 lux at 1 m'],
          ['Light field diameter', '220 mm at 1 m'],
          ['Depth of illumination', '1,200 mm at 20% and 600 mm at 60%'],
          ['Colour temperature', '4,350 K'],
          ['Colour rendering', 'Ra and R9 both at 96'],
          ['Dimming range', '5 to 100%, in 10 steps from the light head'],
          ['Light head', '540 mm in diameter, with 18 LED bulbs'],
          ['Bulb life', '60,000 hours or more'],
          ['Power', '65 W maximum for all light sources'],
          ['Ambient mode', 'Separate control key'],
          ['LED warranty', 'Five years on the LED bulb'],
          ['Mobile version', 'HyLED 600M, with up to 10 hours of battery (normal state)']
        ],
        features: [
          '130,000 lux of illuminance, designed for day and minor surgery.',
          'Better tissue differentiation and natural colour, with a colour rendering index (Ra and R9) of 96.',
          'A 1,200 mm depth of illumination at 20%, and 600 mm at 60%.',
          'Ambient mode from a separate control key, and on/off, ambient and 10-step brightness control in the light head.',
          'A dual light head option, supporting chin and brow surgery at the same time.',
          'Easy light-head positioning for the surgeon, whether sitting or standing.',
          'A slim, compact design with laminar flow in mind.',
          'Five-year warranty on the LED bulb.',
          'The HyLED 600M mobile version for emergency theatres and minor surgery, with up to 10 hours of battery (normal state).'
        ],
        notes: 'Specifications are for the HyLED 600 and 600M, from Mindray’s brochure. Contact us to discuss the right configuration for your theatre or procedure room.',
        sections: [
          {
            id: 'light',
            kicker: 'The light',
            title: 'Light that shows tissue as it is',
            intro: 'Day and minor surgery is short, precise and often superficial. The HyLED 600 puts a bright, even, natural-looking field exactly where it is needed.',
            items: [
              ['130,000 lux', 'Central illuminance of 130,000 lux at 1 m, across a 220 mm light field, for clear visibility of the surgical site.'],
              ['Natural colour', 'A colour rendering index (Ra and R9) of 96, at a 4,350 K colour temperature, for better tissue differentiation.'],
              ['Depth of illumination', 'A depth of illumination of 1,200 mm at 20% and 600 mm at 60%.'],
              ['Ambient mode', 'A separate control key gives ambient mode, which suits endoscopic surgery.'],
              ['Control in the light head', 'On/off, ambient mode and 10-step brightness control are operated from the panel in the light head, from 5 to 100%.'],
              ['Built to last', '18 LED bulbs with a service life of 60,000 hours or more, and a five-year warranty on the LED bulb. The whole light draws 65 W at most.']
            ],
            figures: [
              ['assets/img/products/hyled600-front.jpg', 'The Mindray HyLED 600 light head seen from the front, showing its two rings of LED bulbs', 'The light head: two rings of 18 LED bulbs in all.'],
              ['assets/img/products/hyled600-head.jpg', 'A close view of the Mindray HyLED 600 light head and its handle', 'The handle and control panel sit in the centre of the head.']
            ]
          },
          {
            id: 'uses',
            kicker: 'In use',
            title: 'Suited to the procedures it was designed for',
            intro: 'Mindray designed the HyLED 600 around four everyday surgical settings.',
            items: [
              ['Plastic surgery', 'A 22 cm light field for superficial operations, and a dual light head that supports chin and brow surgery at the same time.'],
              ['General surgery', '130,000 lux of intensity with a 1,200 mm depth of illumination, and a colour rendering index (Ra and R9) of 96 for better tissue differentiation.'],
              ['Endoscopic surgery', 'Ambient mode through its own control key, and a slim, compact design with laminar flow in mind.'],
              ['Obstetrics and gynaecology', 'The light head is easy to position for the doctor whether they are sitting or standing, with better shadow dilution for vaginal and NOTES surgery.']
            ],
            figures: [
              ['assets/img/products/hyled600-dual.jpg', 'Two Mindray HyLED 600 light heads on a ceiling mount, side by side', 'A dual light head: two heads on one ceiling mount.', true]
            ]
          },
          {
            id: 'mounting',
            kicker: 'Mounting',
            title: 'Ceiling mounted on jointed arms',
            intro: 'The HyLED 600 hangs from a ceiling mount on jointed arms, so the light head can be positioned over the surgical site.',
            items: [
              ['Jointed ceiling arms', 'The light head hangs from a ceiling mount on jointed arms, so it can be moved into position over the patient.'],
              ['One head or two', 'A single light head, or a dual light head on one ceiling mount, which supports chin and brow surgery at the same time.'],
              ['Easy to position', 'Easy light-head positioning for the doctor, whether sitting or standing.']
            ],
            figures: [
              ['assets/img/products/hyled600-dual-angle.jpg', 'Two Mindray HyLED 600 light heads on ceiling arms, seen from below at an angle', 'Two heads on one ceiling mount, seen from below.'],
              ['assets/img/products/hyled600-ceiling.jpg', 'A Mindray HyLED 600 light head on a jointed ceiling arm', 'A single head on a jointed arm.']
            ]
          },
          {
            id: 'mobile',
            kicker: 'HyLED 600M',
            title: 'A mobile light for emergency theatres and minor surgery',
            intro: 'The HyLED 600M takes the same light on a mobile base, so it goes where the procedure is.',
            items: [
              ['Ultra-agile base', 'Four castors with a locking system and an ergonomic handle, so the light goes where you need it and stays put once it is there.'],
              ['Reliable battery', 'The power module supports up to 10 hours of use in the normal state.'],
              ['Controls in the head', 'On/off, ambient mode and 10-step brightness control are all operated from the panel in the light head.'],
              ['Same light', 'The 600M has the same 130,000 lux, 220 mm light field and colour rendering of 96 as the ceiling-mounted light.']
            ],
            figures: [
              ['assets/img/products/hyled600-mobile.jpg', 'The Mindray HyLED 600M mobile surgical light on its four-castor base with power module', 'HyLED 600M: the same light on a mobile base with its power module.']
            ]
          }
        ]
      },
      {
        slug: 'mindray-dor',
        name: 'Digital operating room (DOR)',
        short: 'One control surface for the whole theatre',
        tagline: 'Mindray’s digital operating room routes, records, streams and shares every image in the theatre, and controls the equipment from one screen.',
        image: P + 'dor-room.jpg',
        imageFit: 'cover',
        imageAlt: 'A nurse using a tablet in a Mindray digital operating room, with the wall displays, surgical lights and operating table behind',
        summary: 'Mindray’s digital operating room (DOR) routes, records and shares every image in the theatre, and can drive the Mindray equipment in the room from one wall terminal, a tablet, or a saved scene. It comes in two configurations: fully integrated with Mindray devices, or open to equipment from any supplier.',
        glance: [
          ['Video routing', 'Up to 11 concurrent inputs and 11 concurrent outputs, any-to-any'],
          ['Resolution', '4K UHD (3840 × 2160) at 60 fps, HDR, 3D input supported'],
          ['Perceived latency', '32 ms or less end-to-end'],
          ['Transport', 'SDVoE over 10 gigabit Ethernet, uncompressed'],
          ['Encoder inputs', 'HDMI 2.0 and 12G-SDI'],
          ['Recording', 'Up to 4 simultaneous 4K channels with audio, stills capture, server and removable USB storage'],
          ['Live streaming', 'Up to 32 Mbps'],
          ['Conferencing', 'Up to 4 participants, encrypted, shared multi-user annotation'],
          ['Clinical integration', 'PACS, HIS, LIS and EMR, with HL7 patient import'],
          ['Control terminal', '24-inch in-wall touch terminal on a dedicated control PC'],
          ['Large displays', 'One or two 65-inch flush in-wall displays, touch optional'],
          ['Medical displays', '31-inch 4K, 31-inch 4K-3D and 27-inch 4K (all optional)'],
          ['Mobile control', 'Windows tablet and a dedicated wireless access point'],
          ['Integrates with', 'HyPixel UX5 endoscope camera system']
        ],
        features: [
          'One interface: the wall terminal and the tablet have the same authority over routing, recording, conferencing, scene recall and device control.',
          'Controls the Mindray surgical lights, operating tables, endoscopy camera systems and light sources, energy platforms, insufflators, irrigation and suction, and fluid management from the same screen (subject to regional regulatory clearance).',
          'One-touch scene recall: a surgeon’s routing layout, light settings, camera profile and device parameters are saved once and recalled at the start of a case.',
          'Built into the wall, not on a trolley: a 24-inch touch terminal and one or two 65-inch displays flush behind one continuous glass surface.',
          'AV over IP on a 10-gigabit Ethernet fabric, so the network is the matrix. Adding a source means adding an endpoint and a port, not replacing a switcher.',
          'Open to any source with an HDMI 2.0 or 12G-SDI output, including endoscopy towers, ultrasound, C-arms and microscopes from any supplier.',
          'Records, streams and shares every image, with up to four 4K recording channels, live streaming and encrypted conferencing for teaching.',
          'The HyPixel UX5 endoscope camera system can be integrated into the Mindray digital operating room.'
        ],
        notes: 'Device control is for Mindray equipment and is subject to regional regulatory clearance. Contact us to discuss your theatre and to receive the full specification.',
        sections: [
          {
            id: 'configurations',
            kicker: 'Two configurations',
            title: 'Fully integrated, or open to every supplier',
            intro: 'DOR is specified around what the hospital owns. Choose the integrated configuration for a Mindray theatre, or the open configuration to bring in equipment from other suppliers on equal terms.',
            items: [
              ['Fully integrated', 'DOR is specified alongside Mindray surgical lights, operating tables, endoscopy, energy, insufflation and fluid management. It routes, records and shares every image, and it also drives those devices from the wall terminal, a tablet, or a single saved scene.'],
              ['Open (vendor neutral)', 'Video is converted to IP at the source, so compatibility is decided by signal format, not by supplier. Orthopaedic and laparoscopic towers, C-arms, ultrasound, microscopes, energy platforms and patient monitors all connect on equal terms, including SDI-only laparoscopes that some competing platforms cannot accept.'],
              ['Sized for a ten-year life', 'The endoscopy tower a hospital buys in future does not have to be the one it buys today, and it does not have to be Mindray’s. A DOR room is re-sized as the hospital’s plans change, without a rack rebuild or re-cabling.'],
              ['Patient monitors on the surgeon’s screen', 'Vitals can be shown on the surgeon’s screen without turning the head, alongside prior imaging and patient data pulled from PACS, HIS, LIS and EMR over HL7.']
            ],
            figures: [
              ['assets/img/products/dor-wall.jpg', 'A Mindray DOR wall: a control terminal, a PACS display and a surgical image display behind one continuous glass surface', 'The wall: control terminal, PACS display and surgical image, flush behind one continuous glass surface.', true]
            ]
          },
          {
            id: 'control',
            kicker: 'Control',
            title: 'The whole theatre, in one hand',
            intro: 'Every controllable device in the room appears on one screen, in an interface that mirrors the physical control panel it replaces, so nobody has to learn a second version of a device they already know.',
            items: [
              ['In-wall control terminal', 'A dedicated 24-inch touch control terminal is the operational heart of the theatre: a purpose-built control PC with its own standby, emergency stop and USB ports for media export.'],
              ['Large and medical displays', 'One or two 65-inch displays sit flush to the wall, and either can be specified as touch for PACS review and image annotation. Add 31-inch 4K and 4K-3D, or 27-inch 4K, medical displays on booms or lights where the surgeon needs them.'],
              ['Wireless tablet', 'DOR runs from a standard Windows tablet on the hospital wireless network with the same authority as the wall terminal, from wherever the clinician is standing. It is precise, immediate and moves with the person who needs it, and it can carry other clinical software the hospital already runs.'],
              ['Scene presets', 'A surgeon’s routing layout, light settings, camera profile and device parameters are saved once and recalled with one touch, so the room is ready before the first person scrubs.'],
              ['No walking around the room', 'Surgical light, operating table, energy platform, insufflator, endoscope camera and light source, and room audio can all be adjusted from the sterile field without anyone leaving position.'],
              ['How it connects', 'Devices reach DOR through a wireless control layer: a main control box on the room network, sub-boxes at the equipment, and Bluetooth LE or RS485 to the device itself. There are no new cable trays.']
            ],
            figures: [
              ['assets/img/products/dor-wall-angle.jpg', 'A Mindray DOR wall seen at an angle, with the control terminal, two large displays and a keyboard tray', 'The control terminal, two 65-inch displays and a keyboard tray.'],
              ['assets/img/products/dor-terminal.jpg', 'A clinician using the keyboard tray beside the Mindray DOR wall terminal', 'Working at the wall terminal.'],
              ['assets/img/products/dor-touch.jpg', 'A clinician touching a DOR display, with a patient anatomy model on the large screen', 'Touch on the large display for PACS review and annotation.']
            ]
          },
          {
            id: 'network',
            kicker: 'AV over IP',
            title: 'The network is the matrix',
            intro: 'Most operating-room integration runs on a matrix switcher: a fixed box in a rack with a fixed number of inputs and outputs. DOR converts every source to IP where it enters the system and carries it on a 10-gigabit Ethernet fabric (standards-based SDVoE over off-the-shelf switching).',
            items: [
              ['Grows a port at a time', 'Up to 11 concurrent inputs and 11 concurrent outputs per room today, with headroom in the fabric. To add a device, plug the encoder into the nearest network port.'],
              ['Reach another theatre', 'Any source in any operating room can go to any screen in any operating room, over the fibre the hospital already owns.'],
              ['No drop-outs on switching', 'The decoder holds the display timing constant, so the source behind the picture changes and the display never lets go.'],
              ['Latency you cannot see', 'Uncompressed transport at sub-millisecond latency, with end-to-end perceived delay of 32 ms or less, against a human visual persistence threshold of 100 to 300 ms.'],
              ['Built into the signal path', 'Multiview, picture-in-picture and scaling are built into the endpoint, and recording, streaming and conferencing need no extra hardware or consumed outputs.'],
              ['A failure that stays small', 'One encoder carries one source. If it fails, the theatre keeps running, because no single component takes the whole room with it.'],
              ['Format-agnostic encoders', 'Each encoder accepts HDMI 2.0 and 12G-SDI and produces two streams at once: uncompressed SDVoE for the theatre displays, and a compressed stream for preview, recording and streaming. It is powered by 12 V DC or PoE.'],
              ['Simple cabling', 'One network drop per endpoint, copper or fibre, instead of one dedicated run per source and per display back to a rack.']
            ]
          },
          {
            id: 'teaching',
            kicker: 'Recording and teaching',
            title: 'Record, annotate, conference and archive as one object',
            intro: 'Because the imaging chain and the device chain are the same platform, a case is recorded, annotated, indexed against the patient record and filed as one object, not stitched together afterwards from separate systems.',
            items: [
              ['Recording', 'Up to four simultaneous channels, each at 4K with audio, plus stills capture, to the server and to removable USB storage.'],
              ['Live streaming', 'Streams at up to 32 Mbps, produced at the encoder rather than by a bolt-on box.'],
              ['Conferencing and teaching', 'Up to four participants in encrypted meetings, with shared multi-user annotation over the live surgical image on the theatre wall and at every invited screen. Independent meetings can run at the same time.'],
              ['One searchable archive', 'Each recording has the patient record attached, and every case is filed in one searchable case archive.'],
              ['Clinical integration', 'PACS, HIS, LIS and EMR, with HL7 patient import.'],
              ['Audio', 'Lavalier wireless microphone, ceiling speakers and a power amplifier, with Bluetooth and local music playback.']
            ],
            figures: [
              ['assets/img/products/dor-conference.jpg', 'A meeting room with a large screen showing a live surgical image', 'Live surgical images shared to a meeting room.'],
              ['assets/img/products/dor-lecture.jpg', 'A lecture theatre with a large screen showing a live surgical image', 'Or to a lecture theatre, for teaching.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'pendants',
    dir: 'pendants',
    hubFile: 'pendants.html',
    title: 'Pendants',
    brand: 'Mindray',
    description: 'Mindray HyPort medical supply pendants for operating theatres, from Connected Healthcare Systems.',
    intro: 'Mindray HyPort medical supply units: pendants that bring power, gas and equipment support to the operating theatre.',
    products: [
      {
        slug: 'hyport-p30-p60',
        name: 'HyPort P30/P60',
        short: 'Surgical pendants',
        tagline: 'Customised design with future-proof flexibility for the operating theatre.',
        image: P + 'hyport-p30-60b.jpg',
        imageAlt: 'Mindray HyPort P30 mechanical pendant and P60 motorised pendant',
        summary: 'Medical supply units for the operating theatre: customised design with future-proof flexibility. The P30 is a mechanical pendant and the P60 is motorised. Both have a compact head-distribution design for anaesthesia, which leaves a large operating space for the surgical team.',
        glance: [
          ['Models', 'P30 mechanical pendant, P60 motorised pendant'],
          ['Anaesthesia pendant', 'Compact design with head distribution only'],
          ['Cable management', 'Innovative, for a clean workstation'],
          ['Brakes', 'Standard friction brake, with pneumatic or electromagnetic as an option'],
          ['Panels', 'Front and rear panels can be expanded as component panels']
        ],
        features: [
          'Supports solutions for different medical devices.',
          'Innovative cable management for a clean workstation, with cables hidden inside the column cavity.',
          'Ergonomic functionality, for better workflow efficiency.',
          'Infection control and safety system.',
          'Safety: pendants that lift and support heavy machines. The standard friction brake can be upgraded to a pneumatic or electromagnetic brake for additional safety.',
          'Infection control: a screwless design with no snags or cuts, and an antimicrobial powder-coated surface.',
          'Oxygen concentration monitoring: 24-hour continuous monitoring with a built-in alarm system.',
          'Anaesthesia pendant solution: the compact P30/P60 design has head distribution only, giving the surgical team a large operating space.',
          'Surgical pendant solution: the column maximises the number of electrical sockets and gas outlets, and the front and rear panels can be expanded as component panels.',
          'Imaging mounting solution: adaptive display holders for different clinical imaging needs, with screens up to 65 inches.'
        ]
      }
    ]
  },
  {
    id: 'minimally-invasive-surgery',
    dir: 'minimally-invasive-surgery',
    hubFile: 'minimally-invasive-surgery.html',
    title: 'Minimally invasive surgery',
    brand: 'Mindray',
    description: 'Mindray HyPixel endoscope camera systems for laparoscopic and minimally invasive surgery, from Connected Healthcare Systems.',
    intro: 'Mindray’s imaging platform for laparoscopic and other minimally invasive procedures, from 4K cameras with fluorescence and 3D to a trolley that carries the whole set.',
    products: [
      {
        slug: 'hypixel-ux5',
        name: 'HyPixel UX5',
        short: 'Endoscope camera system with 4K fluorescence or 3D',
        tagline: 'Vision beyond imagination: an all-in-one imaging platform for the operating room, with 4K fluorescence and 3D.',
        image: P + 'hypixel-ux5.jpg',
        imageAlt: 'Mindray HyPixel UX5 endoscope camera system on its master control trolley',
        summary: 'Mindray’s UX Series endoscope camera system integrates 4K fluorescence and 3D technologies, with configurations for different departments. The UX5 comes as a 4K and NIR (near-infrared) system or a 4K and 3D system, and the whole set runs from one trolley.',
        glance: [
          ['Configurations', '4K and NIR fluorescence, or 4K and 3D'],
          ['Monitor', '32 or 55 inch, in 2D or 3D'],
          ['Endoscope', '4K 3D video endoscope with 0° and 30° viewing angles'],
          ['Rigid endoscope', 'Diameters of 10 mm, 5 mm and 3 mm'],
          ['Camera head', 'White light 190 g, fluorescence 240 g, with multiple focal lengths'],
          ['Recording', 'Medical digital video recorder with PACS access and dual-channel recording'],
          ['Sterilisation', 'Video endoscope supports autoclave, low-temperature plasma and EO']
        ],
        features: [
          'An “all in one imaging platform” for the operating room: light source, rigid endoscope, sensor, image algorithm, customised monitor and 4K recording, with a master control trolley that starts the whole set with one touch.',
          'Dual-chip true 4K 3D imaging that reproduces the structure of the cavity. A 5.6 mm pupil distance enhances depth perception, so small differences in depth can be seen for more precise positioning.',
          'Fluorescence-guided surgery: the eFlo stabilisation algorithm keeps fluorescence stable as distance and angle change, white light and fluorescence images are fused pixel by pixel, and tone enhancement helps to see the mucosal vascular network.',
          'High fluorescence sensitivity: signal capture down to nmol levels, to help detect low-dose micro-metastases.',
          'Anti-fog: intelligent fog recognition with an anti-fog algorithm, and a chip-on-tip design that heats and defogs the lens, so the lens is wiped less often during surgery.',
          'Multimodal image fusion: ultrasound images and a 3D reconstruction of the organs can be shown on the endoscope screen with the surgical view.',
          'Smart exposure with automatic scene recognition, matching exposure to the scene (for example a laparoscope or a small-diameter scope such as a hysteroscope) without manual switching between department modes.',
          'Video endoscope weighs 420 g, with a titanium alloy handle. A focus-free design with a large depth of field means the surgeon does not need to focus.',
          'AutoRotate correction: a built-in attitude sensor tracks the movement of the endoscope, for an all-around view.',
          'Integrated auto and manual focus: autofocus and a high quality image with one touch.',
          'Endoscope light source with white light and fluorescence.',
          'Image algorithms that compensate for uneven lighting, local overexposure and thick fog: homogeneous brightness, high dynamic range, anti-fog optimisation and detail enhancement.',
          'Data sharing: patient vital signs, and insufflation pressure and flow volume, can be shown on the endoscope screen.',
          'Integrates into the Mindray digital operating room for centralised information management.',
        ],
        sections: [
          {
            id: 'fluorescence',
            kicker: 'Fluorescence',
            title: 'Precise navigation during surgery',
            intro: 'Mindray documents the UX Series fluorescence imaging with clinical cases covering the following procedures.',
            items: [
              ['Colorectal surgery', 'Evaluation of colorectal anastomotic blood supply.'],
              ['Liver surgery', 'Laparoscopic liver watershed resection.'],
              ['Gynaecology', 'Sentinel lymph node (SLN) mapping in endometrial cancer.'],
              ['Thoracic surgery', 'Anatomic subpulmonary lobe resection.']
            ]
          }
        ]
      },
      // PLACEHOLDERS (added 03-Dec-2026): no Mindray public page exists for the next three. The few facts below come from tender brochures
      // and need checking against the brochure or datasheet. No image yet, so the page shows the product name. Replace with real content.
      {
        slug: 'hylux-hb500',
        name: 'HyLux HB500',
        short: 'Endoscope light source',
        tagline: 'Endoscope light source from Mindray’s minimally invasive surgery range.',
        image: '',
        imageAlt: '',
        summary: 'The HyLux HB500 is an endoscope light source from Mindray’s minimally invasive surgery range.',
        glance: [
          ['Type', 'Endoscope light source'],
          ['Range', 'Mindray minimally invasive surgery']
        ],
        features: ['Endoscope light source for minimally invasive surgery.'],
        notes: 'Contact us for the brochure and the full specification.'
      },
      {
        slug: 'hs-50f',
        name: 'HS-50F insufflator',
        short: 'Insufflator with heating and smoke evacuation',
        tagline: 'High-flow insufflator with a heating function, smoke evacuation and a colour touch screen.',
        image: '',
        imageAlt: '',
        summary: 'The HS-50F is an insufflator for minimally invasive surgery, with a 50 L/min flow rate, a heating function, smoke evacuation and a 7-inch colour touch screen.',
        glance: [
          ['Flow rate', '50 L/min'],
          ['Heating', 'Heating function, temperature up to 41 °C'],
          ['Smoke evacuation', 'Yes'],
          ['Screen', '7-inch colour touch screen']
        ],
        features: [
          'Flow rate of 50 L/min.',
          'Heating function, with temperature up to 41 °C.',
          'Smoke evacuation.',
          '7-inch colour touch screen.'
        ],
        notes: 'Contact us for the brochure and the full specification.'
      },
      {
        slug: 'up700',
        name: 'UP700',
        short: 'Energy platform generator',
        tagline: 'Energy platform generator from Mindray’s minimally invasive surgery range.',
        image: '',
        imageAlt: '',
        summary: 'The UP700 is an energy platform generator from Mindray’s minimally invasive surgery range.',
        glance: [
          ['Type', 'Energy platform generator'],
          ['Range', 'Mindray minimally invasive surgery']
        ],
        features: ['Energy platform generator for minimally invasive surgery.'],
        notes: 'Contact us for the brochure and the full specification.'
      }
    ]
  },
  // Ultrasound (added 03-Dec-2026). Copy paraphrased from the Mindray product pages. No photo yet for the TE5, so that page shows the product name.
  {
    id: 'ultrasound',
    dir: 'ultrasound',
    hubFile: 'ultrasound.html',
    title: 'Ultrasound',
    brand: 'Mindray',
    description: 'Mindray TEX20, TE9, TE5, TE Air, MX7 and MX5 ultrasound systems from Connected Healthcare Systems, the New Zealand distributor.',
    intro: 'Mindray ultrasound for point of care, anaesthesia, emergency and critical care, cardiology and general use, from wireless handhelds to touch-screen cart systems.',
    products: [
      {
        slug: 'tex20-series',
        name: 'TEX20 Series',
        short: 'Point-of-care system with X-Link and a wireless transducer',
        tagline: 'Point of care, reimagined: smart tools, X-Link data integration and a wireless transducer.',
        image: 'assets/img/products/ultrasound-tex20.jpg',
        imageAlt: 'Mindray TEX20 Series ultrasound system on its trolley',
        summary: 'A point-of-care diagnostic ultrasound system built on the ZST+ platform. X-Link brings ultrasound together with ECG and other physiological data, and a wireless transducer extends where it can be used.',
        glance: [
          ['Platform', 'ZONE Sonography Technology (ZST+) with 3T technology'],
          ['Information integration', 'X-Link: Physio-View and U-View'],
          ['Transducers', 'Convex, linear, phased array, endocavity, TEE and wireless'],
          ['Wireless transducer', 'IP68 waterproof rating, fast charging, works with the TEX20 Series and mobile devices']
        ],
        features: [
          'X-Link integrates ultrasound with ECG, respiratory and other bedside signals. With Physio-View, ECG and other physiological waves overlay the ultrasound image. With U-View, the ultrasound image and other physiological information go to the central station for review.',
          'AutoEF Plus automatically recognises and traces the endocardium in real time, and gives EDV, ESV and EF by the Simpson method.',
          'Auto DFR calculates E/A and E/E’ automatically, for faster evaluation of diastolic function.',
          'Smart Echovue recognises the standard cardiac view, captures images and clips, and guides the user to the next scanning plane.',
          'Smart Fluid Management tools: Smart VTI, Smart IVC and Smart B-line.',
          'Smart Nerve recognises the brachial plexus and highlights the nerve, to support nerve blocks.',
          'Wireless transducer: light, easy to carry, IP68 rated for full immersion during disinfection, with fast charging.',
          'Mindray’s 3T technology (triple-matching layers, total-cut design and thermal control), and single-crystal phased array and convex transducers for wider bandwidth, better penetration and higher resolution in technically difficult patients.'
        ]
      },
      {
        slug: 'te9',
        name: 'TE9',
        short: 'Touch-screen system for anaesthesia, emergency and critical care',
        tagline: 'Expanded vision for anaesthesia, emergency and critical care, with a 21.5-inch touch screen.',
        image: 'assets/img/products/ultrasound-te9.jpg',
        imageAlt: 'Mindray TE9 ultrasound system on its trolley',
        summary: 'A diagnostic ultrasound system for anaesthesia, emergency and critical care. It has a large touch screen, magnetic needle navigation and smart automation tools that give rapid, reproducible measurements.',
        glance: [
          ['Screen', '21.5-inch high-definition touch screen'],
          ['Transducer connectors', 'Three'],
          ['Battery', 'Up to two hours of continuous scanning'],
          ['Connectivity', 'Wi-Fi, and eGateway to the hospital network'],
          ['Mounting', 'Trolley, table stand, anaesthesia machine or wall mount']
        ],
        features: [
          'eSpacial Navi: 4D magnetic needle navigation that shows the needle tip and trajectory for in-plane and out-of-plane procedures.',
          'iNeedle: advanced needle visualisation, including at steep angles.',
          'Auto GA: automatically identifies the edge of the gastric antrum and calculates its area with one tap, to help assess gastric content.',
          'L12-3VNs: an all-in-one transducer for needle-guided procedures, with eSpacial Navi and programmable buttons.',
          'iVocal: voice commands through a wireless microphone, so the system can be controlled without touching it.',
          'Smart Fluid Management: Smart VTI, Smart IVC and Smart B-Line, plus Smart FHR OB1 for first-trimester fetal heart rate.',
          'Disinfection: a seamless, non-porous touch screen, a 10-second screen lock for cleaning, and Z-Tracking, which tracks the transducers used in exams to reduce the chance of cross-contamination.',
          'Cable management and a retractable cord to protect transducers and reduce trip hazards.',
          'eGateway connectivity to bring patient data from the ultrasound system and patient monitor into the hospital network, and to send images and reports to the EMR.'
        ]
      },
      {
        slug: 'te5',
        name: 'TE5',
        short: 'Touch-screen system for anaesthesia and needle procedures',
        tagline: 'Simple, smart and focused: a specialty ultrasound system for anaesthetists and physicians.',
        image: 'assets/img/products/ultrasound-te5.jpg',
        imageAlt: 'The Mindray TE5 ultrasound system on its trolley, with a transducer holder and a 15-inch touch screen',
        summary: 'A specialty ultrasound system designed for anaesthetists and physicians, with magnetic needle navigation, an ultra-high-frequency linear transducer and a seamless touch screen that is easy to clean and disinfect.',
        glance: [
          ['Screen', '15-inch anti-glare touch screen'],
          ['Start-up', '3 seconds from standby'],
          ['Transducer connectors', 'Three'],
          ['Battery', 'More than two hours of real-time scanning'],
          ['Connectivity', 'Built-in Wi-Fi with hotspot']
        ],
        features: [
          'eSpacial Navi: 4D magnetic needle navigation, so you can plan the needle trajectory before puncturing.',
          'iNeedle+: needle visualisation for linear and convex transducers that tracks the needle angle and optimises the beam.',
          'Linear transducer of up to 20 MHz, to see fine nerves and fibres at high resolution.',
          'Touch control that works with gloves on, and a customisable layout that keeps common functions on the top half of the screen.',
          'Seamless, non-porous touch screen with a 10-second clean-lock, and high chemical resistance for a wide range of disinfectants.',
          'L12-3RCs transducer with three programmable buttons, and iVocal voice control.',
          'Smart Track optimises the colour box and the PW sample volume automatically for vascular exams.',
          'MedTouch app for remote control and patient data, and the built-in iScanHelper tutorial software.',
          'Retractable power cable and cable management that keeps cables clear of the wheels.'
        ],
        notes: 'System configuration is subject to local registration.'
      },
      {
        slug: 'te-air-i3p',
        name: 'TE Air i3P',
        short: 'Wireless handheld ultrasound',
        tagline: 'Innovation untethered: a wireless handheld ultrasound system for emergency and critical care.',
        image: 'assets/img/products/ultrasound-te-air-i3p.jpg',
        imageAlt: 'Mindray TE Air i3P wireless handheld transducer with a smartphone',
        summary: 'A wireless handheld ultrasound system for fast-paced environments such as emergency and critical care. It is powered by the eWave platform and second-generation single-crystal technology, and runs from an app.',
        glance: [
          ['Platform', 'eWave, with second-generation single-crystal technology'],
          ['Scanning modes', 'B, colour, M, TDI, PW and power'],
          ['Durability', 'IP68 waterproof and dustproof, fully immersible for disinfection'],
          ['Charging', '0% to 90% in about 35 minutes by fast cable charging. The Air Capsule case recharges wirelessly'],
          ['Connects to', 'Smartphone app, and TEX20 Series']
        ],
        features: [
          'Cable-free Wi-Fi connection, light and small enough for a good intercostal window.',
          'Acoustic Boost Technology, multistage enhanced beamforming and Radio Turbo Technology for image quality with low power use.',
          'Dedicated exam presets.',
          'Air Capsule: a protective case that is also a portable charger, to keep the device running for a full day.',
          'One-handed operation from the app, with gesture control.',
          'Smart Bladder: automatically detects three bladder diameters and calculates volume.',
          'Works with a smartphone for quick assessment, and with the TEX20 Series for advanced assessment of difficult patients.',
          'Connects to the hospital information system, with de-identified data for teaching, training, consultation and case sharing.'
        ]
      },
      {
        slug: 'te-air-e5m',
        name: 'TE Air e5M',
        short: 'Wireless handheld ultrasound for whole-body scanning',
        tagline: 'Innovation untethered: a wireless handheld ultrasound system for whole-body scanning.',
        image: 'assets/img/products/ultrasound-te-air-e5m.jpg',
        imageAlt: 'Mindray TE Air e5M wireless handheld transducer with a handset',
        summary: 'A wireless handheld ultrasound system that covers whole-body scanning across many clinical scenarios, with smart functions and tutorial tools to build confidence and efficiency.',
        glance: [
          ['Presets', 'More than 20, including abdomen, small organ, vascular, obstetrics, gynaecology and FAST'],
          ['Scanning modes', 'B, M, colour Doppler, power Doppler and PW Doppler'],
          ['Durability', 'IP68 waterproof and dustproof'],
          ['Charging', '0% to 90% in about 35 minutes by fast cable charging. The Air Capsule case recharges wirelessly']
        ],
        features: [
          'iTouch+ optimises image quality with one click, and automatically detects the anatomy to switch presets for the abdomen, thyroid and carotid.',
          'Automatic measurements: Smart Bladder, Smart Calc for lesion diameter and area, and PW Auto Calc for PS, ED, TAMAX, TAMEAN, RI, PI, S/D and HR.',
          'iWorks guides a full set of scans through a standard workflow.',
          'iScanHelper: built-in guidance with anatomical illustrations, standard images and scanning tips.',
          'Remote Help: with MiCo+, ultrasound exams can be shared in real time (images, audio and video) for guidance, training, quality control and case discussion.',
          'TE Air app with one-handed operation, patient data management and interconnection with your information system.',
          'Air Capsule protective case and portable charger, and a fully enclosed sterile cover for infection control.',
          'Works with AirSight, a robust main unit for medical environments, and Air Realm AR glasses.'
        ]
      },
      {
        slug: 'mx7',
        name: 'MX7',
        short: 'Lightweight cardiovascular ultrasound',
        tagline: 'A light, mobile ultrasound system with a customisable touch screen and cardiovascular tools.',
        image: 'assets/img/products/ultrasound-mx7.jpg',
        imageAlt: 'Mindray MX7 ultrasound system',
        summary: 'An ultrasound system on the ZST+ platform with a customisable touch screen. The main unit is ultra-light and, with the optional U-Bank, can scan for up to 8 hours on battery. It has a full cardiovascular tool set.',
        glance: [
          ['Platform', 'ZST+'],
          ['Control', 'Fully customisable touch screen'],
          ['Battery', 'Up to 8 hours of continuous scanning with the optional U-Bank'],
          ['Focus', 'Cardiovascular']
        ],
        features: [
          'Tissue Doppler Imaging with multiple TDI modes (TVI, TEI, TVD and TVM), with real-time and offline comparison.',
          'Tissue tracking and quantification analysis, online and offline.',
          'Auto EF: recognises A2C or A4C views, the endocardial border, and diastole and systole frames.',
          'Stress echo with multiple load protocols, cardiac wall motion score, stress imaging under LVO, and evaluation of myocardial perfusion and viability.',
          'LVO (left ventricle opacification) for a clearer endocardial border in difficult patients.',
          'RIMT: radio-frequency-based intima-media thickness measurement over six cardiac cycles, for early diagnosis of cardiovascular disease.',
          'Optional U-Bank battery, which fits on the trolley or the main unit.'
        ]
      },
      {
        slug: 'mx5',
        name: 'MX5',
        short: 'Compact ultrasound system',
        tagline: 'Quality care, smart access: a compact ultrasound system focused on imaging quality, smart tools and portability.',
        image: 'assets/img/products/ultrasound-mx5.jpg',
        imageAlt: 'Mindray MX5 ultrasound system',
        summary: 'Mindray’s compact ultrasound system, built around quality imaging, smart solutions and portability, with built-in learning tools to help clinicians build their imaging skills.',
        glance: [
          ['Type', 'Compact ultrasound system'],
          ['Learning', 'Built-in learning functions, and the MiCo+ app'],
          ['Sharing', 'Image sharing, and remote collaboration and training on MiCo+'],
          ['Applications', 'Abdomen, kidney, thyroid, carotid, cardiology and fetus']
        ],
        features: [
          'Intelligent clinical application solutions and smart imaging IT solutions.',
          'Built-in learning functions, and the MiCo+ app for more learning resources.',
          'Comprehensive image sharing, with remote collaboration and training on MiCo+.',
          'Designed for portability and easy use.'
        ],
        notes: 'Contact us for the full specification.'
      }
    ]
  }
];

// Added 04-Dec-2026 from "CHS Website content - TV80 and MRI.md". Figures come from Mindray's brochure and a machine-translated datasheet.
// Left out on purpose until checked against the original Mindray datasheet: the full TV80 mode list, PEEP and inspiratory time ranges.
// Operating temperature (-20 to 50 °C) is as shown on Mindray's own TV80 page, 04-Dec-2026 (the machine-translated datasheet also showed 0 to 50 °C). No photos yet: the page shows the product name. Which variant (TV80, TV80S, TV85) CHS supplies is unconfirmed.
export const TV80 = {
  slug: 'tv80',
  name: 'TV80 transport ventilator',
  short: 'ICU-level transport ventilation',
  tagline: 'Unlimited Adaptability, Uninterrupted Care',
  image: P + 'tv80.jpg',
  imageAlt: 'The Mindray TV80 transport ventilator with an N1 monitor module being plugged in, beside the TV80 on its trolley with an oxygen cylinder, infusion pump and IV pole',
  summary: 'The Mindray TV80 combines a transport ventilator, a plug-in N1 patient monitor and a high-pressure oxygen cylinder in one unit. It gives ICU-level ventilation for adult, paediatric and neonatal patients while they move between departments or to the ambulance, so the patient stays on the same ventilation support from bedside to destination.',
  glance: [
    ['Patient types', 'Adult, paediatric and neonatal'],
    ['Ventilation', 'Invasive, non-invasive (NIV, CPAP, nCPAP) and oxygen therapy'],
    ['Tidal volume', 'Adult 100 to 4000 mL, paediatric 20 to 300 mL, neonatal 2 to 100 mL'],
    ['FiO₂', '21 to 100%'],
    ['Peak flow', '260 L/min or more'],
    ['Oxygen therapy flow', '2 to 80 L/min (adult and paediatric), 2 to 20 L/min (neonatal)'],
    ['Display', '10.1-inch capacitive touchscreen, 1280 × 800'],
    ['Weight', 'About 6.5 kg, without trolley'],
    ['Dimensions', '293 × 296 × 254 mm (L × H × W), without trolley'],
    ['Battery', 'Hot-swappable lithium-ion, 14.4 V, 6600 mAh: 330 minutes with one battery, 660 minutes with two'],
    ['Charging', 'About 3 hours (one battery) or 6 hours (two batteries)'],
    ['Oxygen supply', 'High pressure 0.28 to 0.65 MPa, or low pressure'],
    ['Operating temperature', '-20 to 50 °C'],
    ['Altitude', 'Compensation up to 7600 m'],
    ['Protection', 'IP34'],
    ['Durability', 'Drop protection from 75 cm on all six sides; 20G force resistance'],
    ['Standards', 'ISO 80601-2-84 (EN 794-3), EN 1789, EN 13718-1, RTCA/DO-160G'],
    ['Connectivity', 'USB, Ethernet, VGA, RS-232; optional 5G, Wi-Fi and Bluetooth'],
    ['Monitoring', 'Waveforms and loops, EtCO₂ (sidestream and mainstream), SpO₂, ECG, temperature and IBP, through the N1 module'],
    ['Mounting', 'Handle, fixing base or trolley']
  ],
  features: [
    'Built-in turbine: makes the unit more independent and portable. Peak flow of 260 L/min or more supports non-invasive ventilation.',
    'ICU-level ventilation: invasive and non-invasive ventilation and oxygen therapy for adult, paediatric and neonatal patients, with the same ventilation modes as the Mindray bedside ventilator.',
    'Intelligent ventilation: AMV (Adaptive Minute Ventilation) with IntelliCycle needs only three parameters set.',
    'Emergency ventilation: CPRV mode with one-button access, plus a CQI (compression quality index) display.',
    'Integrated monitoring: the plug-and-play Mindray N1 monitor module adds ECG, SpO₂ and blood pressure, and can bring the bedside ventilator settings across automatically. Data fusion needs the Mindray central monitoring system and an N1.',
    'Battery and oxygen management: hot-swappable batteries (11 hours or more with two batteries), battery level shown even when the unit is off, a non-consuming O₂ sensor that needs no maintenance, and real-time O₂ consumption monitoring.',
    'Built for transport: outdoor display mode for bright light, IP34, 20G force resistance, and drop protection from 75 cm on all six sides.',
    'All-in-one transport: the TV80 brings together the ventilator, patient monitor, infusion pump and high-pressure oxygen cylinder, so clinicians carry fewer devices and switch fewer cables during a transfer.',
    'Ventilation for every patient: from newborns to adults, for lung protection or weaning, from invasive and non-invasive ventilation through to oxygen therapy.',
    'Precise FiO₂ adjustment from 21% to 100%, and AMV adjusts ventilation parameters automatically as the patient’s status changes.',
    'Outdoor mode: one touch improves how the screen reads in sunlight or bright ambient light.',
    'Lightweight and portable: about 6.5 kg, with the turbine built in so no air source is needed.',
    'Optional telemedicine: 5G, Wi-Fi or Bluetooth sends ventilation and vital signs to the hospital in real time, with remote viewing through the central monitoring system or an ePCR system. Needs additional products and licences.'
  ],
  sections: [
    {
      id: 'transport',
      kicker: 'Intra-hospital transport',
      title: 'From bedside to destination, without starting again',
      intro: 'The TV80 is designed around the three stages of a transfer, so the patient keeps the same ventilation and monitoring from the ward to the scanner, theatre or ICU.',
      items: [
        ['Prepare in one step', 'The ventilator and the N1 monitor module plug in together. The settings of the bedside ventilator come across automatically, so nothing is set by hand.'],
        ['Monitored on the move', 'The monitor module keeps watching the patient without reconnecting cables, and records ECG, SpO₂ and blood pressure throughout. Data can reach the central monitoring system wirelessly in real time.'],
        ['Hand over without gaps', 'At the destination the monitor plugs straight into the next bedside with no cable changes, and the ventilation and monitoring data from the journey upload to the bedside monitor automatically.']
      ],
      figures: [
        [P + 'tv80-prepare.jpg', 'A clinician slotting the N1 monitor module into the back of the TV80, next to the oxygen connection', 'Prepare: the monitor module plugs in at the back of the ventilator.'],
        [P + 'tv80-monitor-module.jpg', 'The TV80 on a bed rail with the N1 monitor module docked and patient cables attached', 'Transport: ventilation and vital signs travel together on the bed rail or trolley.'],
        [P + 'tv80-handover.jpg', 'A gloved hand sliding a BeneVision N1 monitor module into a bedside monitor', 'Handover: the monitor module plugs straight into the bedside monitor.']
      ]
    },
    {
      id: 'environment',
      kicker: 'Built for the field',
      title: 'Adapting to the most demanding environment',
      intro: 'The TV80 is built to keep working in severe cold, heat, heavy rain and rough terrain, and is rated to the transport standards listed below.',
      items: [
        ['-20 to 50 °C', 'Working temperature range.'],
        ['7600 m', 'Automatic altitude compensation.'],
        ['IP34', 'Ingress protection rating for dust and water.'],
        ['75 cm on six sides', 'Drop protection on every side of the unit.'],
        ['20G', 'Force resistance.'],
        ['Transport standards', 'RTCA/DO-160G, EN 13718-1 and EN 1789, and ISO 80601-2-84 (EN 794-3) for the ventilator itself.']
      ],
      figures: [
        [P + 'tv80-air-transport.jpg', 'Paramedics loading a patient into a helicopter with the TV80 mounted on the stretcher', 'The TV80 mounted on a stretcher for air transport.', true]
      ]
    }
  ],
  notes: 'Functions and products are available in a country once the required registration is complete. Contact us to confirm what is available in New Zealand, including which TV80 variant we supply.'
};

// BeneFusion MRI Station: a new Infusion area. Mindray calls it "MRI-compatible infusion" with a 20 mT limit and gives no formal "MR Conditional"
// statement, so do not use that term on the site unless Mindray confirms it.
export const INFUSION = {
  id: 'infusion',
  dir: 'infusion',
  hubFile: 'infusion.html',
  title: 'Infusion',
  brand: 'Mindray',
  description: 'Mindray BeneFusion MRI Station: MRI-compatible infusion, supplied and supported in New Zealand by Connected Healthcare Systems.',
  intro: 'Mindray infusion equipment for the MRI suite, supplied and supported by our New Zealand team.',
  products: [
    {
      slug: 'benefusion-mri-station',
      name: 'BeneFusion MRI Station',
      short: 'MRI-compatible infusion station',
      tagline: 'Secure the care, free the flow',
      summary: 'A mobile, shielded station that holds up to four dedicated BeneFusion pumps inside the MRI room, so infusions continue during a scan without long extension lines running out to pumps in the corridor. Works with 1.5T and 3.0T scanners.',
      glance: [
        ['MRI compatibility', '1.5T and 3.0T scanners'],
        ['Maximum field at the station', '20 mT or less (green zone)'],
        ['Minimum distance to bore opening', '1.5 m or more'],
        ['MagSense alarms', '20 to 40 mT: yellow, medium-priority sound. Over 40 mT: red, high-priority sound'],
        ['Field detection accuracy', 'Within ±10%'],
        ['Pumps', 'Up to 4 dedicated MRI-compatible pumps (nVP, nSP, eVP, eSP)'],
        ['Not supported in MRI', 'PCA mode, drop sensor, PCA controller'],
        ['Dimensions', '560 × 540 × 1540 mm or smaller (L × W × H), trolley without IV pole'],
        ['Maximum weight', '50 kg or less, trolley and IV pole'],
        ['Loads', 'IV pole 4 kg or less, table 10 kg or less'],
        ['Dock battery', 'Lithium-ion, 10.8 V, 2900 mAh: 10 hours or more'],
        ['Magnet Indicator battery', '720 hours or more (about 30 days)'],
        ['Display', 'OLED, 3 inch or larger'],
        ['Wireless', 'IEEE 802.11a/b/g/n/ac'],
        ['Ingress protection', 'IP33'],
        ['Operating environment', '5 to 40 °C, 15 to 95% RH non-condensing'],
        ['Service life', '10 years']
      ],
      features: [
        'MagSense field monitoring: continuous, real-time magnetic field monitoring with LED and audible alarms, so the station is not moved to where the field is too strong.',
        'Shielding: protects the pumps from the scanner’s magnetic field and isolates electromagnetic interference from the pumps to protect image quality.',
        'Wireless remote control: start or stop infusions, change rate and manage alarms from outside the room, or from a central monitoring station, without interrupting the scan.',
        'Four-channel flexible combination of pumps, with an integrated IV pole, IV set management slots and a storage table.',
        'Transport and safety: an automatic handle brake (the wheels lock when the handle is released), front and back handles, an observation window and a 270° alarm light.',
        'A safety tether, and a Magnet Indicator unit that runs for about 30 days on one charge.',
        'Network security: enterprise-grade encryption for the medical network.',
        'Monitor integration: connects to BeneVision N Series monitors (not the N1) through a BeneLink module, and to the BeneVision central monitoring system within 50 m.'
      ]
    }
  ]
};
CATEGORIES.push(INFUSION);

export const VENTILATION = {
  slug: 'ventilation',
  name: 'SV900 and SV700 ventilators',
  short: 'Inspire every decision',
  image: 'assets/img/solution-ventilation.jpg',
  imageAlt: 'The Mindray SV900 and SV700 ventilators',
  summary: 'Mindray’s high-end ventilators, the SV900 and SV700, bring advanced technology and clinical expertise to comprehensive diagnosis and individualised treatment. The SV900 supports neonates through adults and moves between invasive, non-invasive and high-flow oxygen therapy from a single device.',
  glance: [
    ['Touchscreen', 'Frameless HD capacitive touchscreen with a 360-degree view and gesture control'],
    ['Therapy', 'Sequential support from invasive and non-invasive ventilation to high-flow oxygen (HFNC)'],
    ['Auxiliary pressure', 'Oesophageal (Pes) and transpulmonary (Ptp) pressure'],
    ['Modules', 'Plug-and-play: EIT, metabolic monitoring, SpO₂ and CO₂'],
    ['Connectivity', 'Wired or wireless to a central monitoring system'],
    ['SV900', '18.5-inch 1080p customisable capacitive touchscreen, integrated backup air turbine, up to 3 hours of battery time']
  ],
  tools: [
    ['Asynchrony analysis', 'Waveform analysis identifies different patient-ventilator asynchrony patterns, with real-time, continuous monitoring to guide intervention.'],
    ['Weaning tools', 'On the SV900, a ventilation strategy assessment tool uses multi-source parameters to assess weaning potential, and a spontaneous breathing trial (SBT) tool helps decide whether the patient is ready to wean.'],
    ['Sequential support', 'Seamless support from invasive and non-invasive ventilation to HFNC, with HFNCSight showing the ROX trend to assist clinical decisions.'],
    ['Pmus monitoring', 'Real-time, continuous respiratory muscle pressure (Pmus) monitoring that quantifies spontaneous breathing effort, without external sensors or clinical intervention.']
  ],
  figures: [
    ['assets/img/products/sv-aux-tools.jpg', 'Icons for the Paux, P-V, Pdrive, Pes tool, SI and MP lung mechanics tools', 'Auxiliary pressure and lung mechanics tools: Paux, P-V, Pdrive, Pes tool, SI and MP.'],
    ['assets/img/products/sv-amv-intellicycle.jpg', 'Adaptive Minute Ventilation with IntelliCycle, adjusting MV%, PEEP and FiO2', 'Adaptive Minute Ventilation (AMV) with IntelliCycle: closed-loop control of minute ventilation, PEEP and FiO₂ (SV900).']
  ],
  features: [
    'Sequential support from invasive and non-invasive ventilation to HFNC, with HFNCSight showing the ROX trend.',
    'Patient-ventilator asynchrony analysis from waveform analysis, with real-time, continuous monitoring.',
    'Evidence-based weaning protocols and post-extubation support, including a spontaneous breathing trial (SBT) tool.',
    'Respiratory muscle pressure (Pmus) monitoring without external sensors.',
    'Auxiliary pressure solution for oesophageal pressure (Pes) and transpulmonary pressure (Ptp): guidance for balloon catheter placement, baseline correction, and filtering of cardiac noise from the waveform.',
    'Plug-and-play modules, including electrical impedance tomography (EIT), metabolic monitoring, SpO₂ and CO₂.',
    'SV900: treats neonates through adults, and moves between invasive, non-invasive and high-flow oxygen therapy from a single device.',
    'SV900: Adaptive Minute Ventilation (AMV) and IntelliCycle closed-loop ventilation adjust support automatically based on patient needs, reducing clinical workload.',
    'SV900: PulmoSight gives real-time insight into lung compliance and airway resistance, with dynamic visual feedback on the ventilator screen.',
    'Autoclavable inspiratory and expiratory valves that come apart without tools, and a non-consuming oxygen sensor that needs no replacement or calibration.',
    'SV900: integrated NIF and PV-loop tools support weaning and lung-protective strategies without extra equipment, and spontaneous breathing trials (SBTs) can be started and tracked with customisable settings and a results history.',
    'SV900: an integrated turbine means no air source is needed. Dual e-cylinder holders and up to three hours of battery time support patient transport.',
    'SV900: an 18.5-inch 1080p customisable capacitive touchscreen with an intuitive interface and minimal menus. Screen layouts and quick keys can be customised, and graphical alarms identify issues and guide corrective action.',
    'SV900: connects to BeneVision N Series monitors through BeneLink, so ventilator data can be seen on workstations and mobile viewers. Ask us about V Series.',
    'Connects to a central monitoring system through wired or wireless interfaces, with multi-device interconnection at the bedside (humidifier, patient monitor), ward management (remote control, Silent ICU) and department management (a patient profile platform with ventilatory reports and patient grouping).',
    'Frameless HD capacitive touchscreen with a 360-degree view and gesture control, on a high performance hardware platform.',
    'Configurable layout based on clinician preference, with a graphical guide that gives intuitive suggestions.',
    'SV900: the system check completes in under three minutes with no special tools.',
  ],
  notes: 'Functions and products are available in a country once the required registration is complete. Contact us to confirm what is available in New Zealand.'
};

export const VOCERA = {
  tagline: 'Communicate and collaborate in real time: directly, intuitively and effectively.',
  intro: 'The Vocera platform is a secure, scalable communication system. Clinicians and staff, inside and outside the hospital, can call, send secure text messages and get the information they need using a Vocera device or a smartphone. It scales from a single department to a whole network.',
  capabilities: [
    ['Clinical communication software', 'Voice calls to internal and external devices and secure texting. See who is calling, and how urgent it is, at a glance, and turn a text into a voice call without losing the thread.'],
    ['System integration and interoperability', 'Platform adapters and clinical workflows connect Vocera to the systems around it, so the right information reaches the right person.'],
    ['Alarm notifications', 'Vocera Engage and EMDAN deliver secondary alarm notifications to the responsible clinician, according to your facility’s configuration, to help reduce alarm fatigue.'],
    ['Care experience software', 'Software that supports the patient and family experience of care.'],
    ['Customer success services', 'Services that help your team use the platform.']
  ],
  // The animated systems diagram on the Vocera page (taken from the Vocera PowerPoint).
  connect: {
    intro: 'Hospitals run many separate clinical and operational systems. Vocera brings the events and context from those systems together, and turns them into the right message, call or alarm for the right person at the right time.',
    steps: [
      ['Many systems, many signals', 'Patient monitors, nurse call, the electronic health record, beds, lab and radiology, scheduling and more each produce their own events.'],
      ['Vocera brings them together', 'An aggregation of patient events and context is combined with who is on duty and where they are. This is event-driven care and team communication.'],
      ['Context-aware events reach the team', 'The people responsible get context-aware events and can respond and collaborate on a badge, a smartphone or another device.']
    ],
    groups: [
      ['Clinical and operational systems', ['ADT', 'EHR orders and assignments', 'Lab and radiology', 'Smart beds', 'Medical devices (Capsule)', 'Patient monitoring', 'Building management systems', 'Nurse call', 'Proximity and RFID/RTLS', 'Interactive patient care', 'Attendant console', 'On-call scheduling', 'Bed management', 'Staff assignments']],
      ['Interfaces and data', ['HL7', 'TAP, ESPA and SIP', 'Web services', 'SMTP', 'SQL data export', 'EHR events', 'Databases']],
      ['Devices the messages reach', ['Vocera badges', 'Smartphones and tablets (Apple and Android)', 'Pagers', 'Data phones and tablets', 'Ascom, Cisco and Spectralink handsets']]
    ],
    people: [
      ['Physicians', 'Collaborate whether inside or outside the hospital.'],
      ['Nurses', 'Reach the right person without needing names or numbers.'],
      ['Patients', 'Support the team that cares for them.'],
      ['Hospitalists', 'Receive timely, relevant patient information.'],
      ['Housekeeping teams', 'Receive the requests that concern them.']
    ],
    functions: ['Staff assignment and on-call scheduling', 'Master directory with care team sync', 'Analytics and reporting', 'Secure communication', 'Communication and clinical workflows', 'Clinical system integrations'],
    systems: ['Electronic health record', 'Nurse call', 'Physiologic monitor', 'Bed management', 'Real-time location system', 'Laboratory information system']
  },
  badgeIntro: 'Choose a bring-your-own-device model, shared devices, or a mix of both. The Vocera app brings the platform to iOS and Android smartphones. For wearable badges we supply the Vocera Sync Badge B7000 and the Vocera Smartbadge V5000.',
  // Side-by-side table [feature, Sync Badge B7000, Smartbadge V5000]. true = yes.
  compare: [
    ['Size', '98 × 38 × 17.5 mm', '100 × 52 × 17 mm'],
    ['Weight', '75 g', '89 g'],
    ['Screen', '1.3-inch colour LCD, 240 × 240 pixels', '2.4-inch touchscreen with haptic touch call button'],
    ['Context shown with notifications', 'Patient and event context', 'Patient, event and care team context'],
    ['Send text messages', 'Not applicable', true],
    ['LED indicators for call status and presence', true, true],
    ['Dedicated panic button', true, true],
    ['Do not disturb button', true, true],
    ['Microphone array and hands-free speaker', true, true],
    ['Dedicated handset-mode receiver', true, true],
    ['USB-C charging and 8-bay charging stations', true, true],
    ['802.11ac dual-band Wi-Fi', true, true],
    ['Supports shared devices', true, true],
    ['Removable battery', '3.5 hours talk time, 45 hours standby', 'Up to 4 hours talk time (display active), up to 40 hours standby'],
    ['Wearable accessories', true, true],
    ['System requirements', 'Ask us about compatibility with your Vocera system version', 'Vocera Voice Server 5.3.1 or later, Vocera Messaging Server 5.3.1 or later, Vocera Platform 6.1 or later']
  ],
  // Everyday use, from the Vocera training material.
  use: {
    intro: 'Vocera badges are designed to be mostly hands-free. These are the basics every user learns in training.',
    items: [
      ['Call by voice', 'Press the call button, wait for the Vocera Genie, then say who you want. A Sync Badge can also be woken by saying “Okay Vocera”. Calls can go to a colleague, a group, a role, a room, an extension or an outside number.'],
      ['Say it the way you would to a colleague', '“Call” and a first and last name. “Call” and a group name, staff assignment, room number or role, such as “ICU Nurse”. “Dial extension” and a number. “Urgently call” a person or group. Say “Yes” or “No” to accept or decline a call.'],
      ['Keep a call private', 'Both badges have a handset-mode receiver. Hold a Sync Badge to your ear and it switches to handset mode automatically. On the Smartbadge, take it out of speaker mode when a call is confidential.'],
      ['Do not disturb', 'Press the DND button to open the preset options, and press it again to go back to Available.'],
      ['Panic button', 'A dedicated panic button places an emergency call to the group your facility chooses, so help is a single press away.'],
      ['Wear it in the speech zone', 'Wear the badge on a lanyard or clip so your mouth sits in the speech zone in front of the microphones. Volume is changed with the up and down buttons.'],
      ['Messages, reminders and groups', 'Record, play and delete voice messages, and record voice reminders for yourself or others. Ask “What groups am I in?”, or add or remove yourself from a group by voice.'],
      ['Calling etiquette', 'The person who makes the call hangs up. The person who receives it speaks first, says who they are and whether it is safe to talk.'],
      ['Charging and cleaning', 'Charge through the USB-C port with the battery in, or put the battery in an 8-bay charger. For cleaning, follow Vocera’s cleaning guidance. The Smartbadge is rated IP54.']
    ]
  },
  products: [
    {
      slug: 'sync-badge',
      name: 'Vocera Sync Badge B7000',
      short: 'Hands-free badge with a colour display',
      tagline: 'A 75 g hands-free badge with a colour display, voice commands and a dedicated panic button.',
      image: P + 'sync-badge.jpg',
      imageFit: 'black',
      imageAlt: 'Vocera Sync Badge B7000 with its colour display, navigation buttons and call button',
      summary: 'A wearable, hands-free communication badge with a 1.3-inch colour display, a three-section inbox, voice commands and a dedicated panic button, designed for fast, reliable collaboration in hands-on patient care.',
      glance: [
        ['Display', '1.3-inch colour LCD, 240 × 240 pixels'],
        ['Size', '98 × 38 × 17.5 mm'],
        ['Weight', '75 g'],
        ['Battery', 'Removable: 3.5 hours talk time, 45 hours standby'],
        ['Wi-Fi', '802.11ac dual-band'],
        ['Charging', 'USB-C, or 8-bay charging station'],
        ['Text messages', 'Received on the badge; sending is not applicable']
      ],
      features: [
        '1.3-inch colour LCD (240 × 240 pixels) with colour coding that shows what is most important first.',
        'A three-section inbox for new messages, seen messages and calls.',
        'Voice commands to reach contacts by name, role, group or extension. Press the call button, or say “Okay Vocera”.',
        'Hold it to your ear and it switches to handset mode automatically, for extra privacy.',
        'Dedicated panic button to open a communication channel with your response or security team.',
        'Do not disturb button, and LED indicators for call status and presence.',
        'Receive alarms, critical lab results and STAT order notifications through integration with Vocera Engage and your EHR, nurse call, medical devices and scheduling systems. Secondary alarm notifications depend on Vocera Engage (with EMDAN) and your facility’s configuration.',
        'Reach team members across units and roles, whether they use a badge, a smartphone, a VoIP or landline phone, or a pager.',
        'Microphone array, hands-free speaker and shared-device support over 802.11ac dual-band Wi-Fi.'
      ],
      notes: 'Ask us about compatibility with your Vocera system version.',
      sections: [{
        id: 'using',
        kicker: 'Using the Sync Badge',
        title: 'Everything a nurse needs, within reach',
        intro: 'The Sync Badge keeps the controls simple, and the colour screen is designed to be read at a glance.',
        items: [
          ['Call button', 'Summons the Vocera Genie. Say “Call” and a name, group, role or room, or “Dial extension” and a number. Say “Urgently call” when it cannot wait.'],
          ['Do not disturb', 'Opens the preset options and holds calls. Press it again to return to Available.'],
          ['Up and down buttons', 'Move through the inbox and adjust the volume.'],
          ['Panic button', 'Places an emergency call to the group your facility has chosen.'],
          ['Alarms and notifications', 'Alarms, critical lab results and STAT order notifications can arrive on the badge, depending on Vocera Engage (with EMDAN for secondary alarms) and your facility’s configuration.'],
          ['Speech zone', 'Wear the badge on a lanyard or clip so your mouth sits in front of the microphones, and the Genie hears you clearly.']
        ]
      }]
    },
    {
      slug: 'smart-badge',
      name: 'Vocera Smartbadge V5000',
      short: '2.4-inch touchscreen and panic button',
      tagline: 'A 2.4-inch touchscreen, a dedicated panic button and secure messages with no character limit.',
      image: P + 'smartbadge.jpg',
      imageAlt: 'Vocera Smartbadge V5000 showing a caller’s photo and name on its touchscreen',
      summary: 'A wearable badge with a 2.4-inch touchscreen, a dedicated one-touch panic button and secure messaging with no character limit, showing patient, event and care team context with notifications.',
      glance: [
        ['Display', '2.4-inch touchscreen with haptic call button'],
        ['Size', '100 × 52 × 17 mm'],
        ['Weight', '89 g'],
        ['Battery', 'Removable: up to 4 hours talk time (display active), up to 40 hours standby'],
        ['Wi-Fi', '802.11ac dual-band'],
        ['Charging', 'USB-C, or 8-bay charging station'],
        ['Messages', 'Secure messages with no character limit']
      ],
      features: [
        '2.4-inch touchscreen with a haptic touch call button.',
        'Type text messages and see patient, event and care team context with notifications.',
        'Search user and group directories on screen, and see presence and availability.',
        'Place and receive voice calls, with the caller’s name and photo shown on the screen.',
        'Dedicated one-touch panic button.',
        'Send and receive secure messages with no character limit.',
        'Do not disturb button, LED indicators for call status and presence, and a dedicated handset-mode receiver.',
        'Microphone array, hands-free speaker and shared-device support over 802.11ac dual-band Wi-Fi.',
        '100 mm × 52 mm × 17 mm and 89 g. The battery is removable and charges in the badge by USB-C or in an 8-bay charger.'
      ],
      notes: 'Requires Vocera Voice Server 5.3.1 or later, Vocera Messaging Server 5.3.1 or later and Vocera Platform 6.1 or later.',
      sections: [{
        id: 'using',
        kicker: 'Using the Smartbadge',
        title: 'A touchscreen you can learn in minutes',
        intro: 'The screen has three layers, and you move between them by swiping. The screens loop, so you can swipe down or up.',
        items: [
          ['Home', 'Lists chat messages, unexpired alerts and calls. Tap the chevron to show only calls or only messages.'],
          ['Directory', 'Search for people and groups. Tap the star to make a person or group a favourite, then find them under My Favorites or My Groups.'],
          ['Settings', 'Schedule yourself for Do Not Disturb, open badge settings and log out. Swipe left to right to go back.'],
          ['Chat and call', 'From a contact or a missed call, choose Chat or Call. The exclamation points beside a message set its priority.'],
          ['A second call', 'Decline to send it to voicemail, End & Accept, or Hold & Accept. The Merge Calls icon joins the two. Pressing the call button answers an incoming call.'],
          ['Panic button', 'The panic button on the lower right side places a call to the group your facility has chosen.']
        ]
      }]
    }
  ]
};

// Education programmes. `video` slots are empty: the source site's player links could not be recovered.
export const EDUCATION = [
  { slug: 'mindray-a9', title: 'Mindray A9 Anaesthesia System', covers: [['Mindray A9', 'anaesthesia/mindray-a9.html']], },
  { slug: 'patient-monitoring', title: 'Mindray Patient Monitoring', covers: [['BeneVision V Series', 'monitoring/benevision-v-series.html'], ['BeneVision N1', 'monitoring/benevision-n1.html'], ['ePM', 'monitoring/epm.html']], },
  { slug: 'mindray-aed', title: 'Mindray AED', covers: [['BeneHeart D1 Pro', 'defibrillators/beneheart-d1-pro.html'], ['BeneHeart C Series (C1A and C2)', 'defibrillators/beneheart-c-series.html']], },
  { slug: 'mindray-ventilator', title: 'Mindray Ventilator', covers: [['SV900 and SV700', 'ventilation.html']], videos: ['SV800 Education'] },
  { slug: 'mindray-ecg', title: 'Mindray ECG', covers: [['BeneHeart R700', 'electrocardiography/beneheart-r700.html']], videos: ['Mindray BeneHeart R12 ECG Education', 'Mindray BeneHeart R700 ECG Education'] },
  { slug: 'mindray-vs9', title: 'Mindray VS9', covers: [['VS 9', 'monitoring/vs9.html']], videos: ['VS9 Education'] },
  { slug: 'mindray-d30-d60', title: 'Mindray D30/D60 Defibrillator', covers: [['BeneHeart D30', 'defibrillators/beneheart-d30.html'], ['BeneHeart D60', 'defibrillators/beneheart-d60.html']], videos: ['D30/D60 Education'] },
  { slug: 'vocera', title: 'Vocera', covers: [['Vocera', 'vocera.html'], ['Vocera Sync Badge B7000', 'vocera/sync-badge.html'], ['Vocera Smartbadge V5000', 'vocera/smart-badge.html']], videos: ['Vocera In a Minute', 'Wellington ED Vocera Training'] }
];
