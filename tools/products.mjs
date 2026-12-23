// Monitor product content. Source: the existing chsnz.co.nz monitoring pages (migrated 01-Dec-2026),
// plus the V Series details already used on the Solutions page and the Patient journey.
// Edit here, then run `node tools/build.mjs`.

export const GROUPS = [
  { id: 'high', title: 'High acuity range', blurb: 'Bedside and transport monitoring for emergency departments, theatres, ICU and high-dependency care.' },
  { id: 'mid', title: 'Mid-acuity range', blurb: 'Telemetry and compact monitors for general wards and step-down areas.' },
  { id: 'vitals', title: 'Vital sign range', blurb: 'Spot-check and continuous vital signs for wards, clinics and aged care.' }
];

export const PRODUCTS = [
  {
    slug: 'benevision-v-series',
    group: 'high',
    hidden: true, // overview page: linked from the hub, not shown as a card
    name: 'BeneVision V Series',
    short: 'VMAX, V700, V500 and V200',
    image: 'assets/img/monitors/v-series-range.jpg',
    imageAlt: 'The Mindray BeneVision V Series range of patient monitors, including the portrait VMAX',
    summary: 'The Mindray bedside monitoring range for high-acuity areas: VMAX, V700, V500 and V200, with the wireless MRV Pod and the N1 transport monitor.',
    glance: [
      ['Models', 'VMAX, V700, V500 and V200'],
      ['Screens', '25-inch 4K UHD (VMAX), 22-, 18- and 15-inch full HD'],
      ['Wireless', 'Bluetooth 5.0, NFC and Wi-Fi 6'],
      ['Secondary screen', 'Wireless extended display'],
      ['Alarm lights', '360° visible'],
      ['Network', 'BeneVision central station, up to 3,000 beds'],
      ['Wireless pod', 'MRV Pod']
    ],
    features: [],
    figures: [
      ['assets/img/monitors/v-series-side.jpg', 'Side view of a BeneVision V Series monitor showing the screen angle and the built-in recorder', 'Side view: the adjustable screen angle and the optional recorder.']
    ],
    platform: true
  },
  {
    slug: 'benevision-vmax',
    group: 'high',
    name: 'BeneVision VMAX',
    short: 'Portrait 4K UHD touchscreen',
    tagline: 'The flagship of the V Series, with a 25-inch portrait or landscape 4K UHD capacitive screen and very slim bezels.',
    image: 'assets/img/monitors/vmax.jpg',
    imageAlt: 'Mindray BeneVision VMAX patient monitor with a portrait screen on a stand',
    summary: 'The flagship of the BeneVision V Series: a 25-inch 4K UHD capacitive screen with only 12 mm bezels, which rotates between portrait and landscape and shows up to 16 waveforms.',
    replaces: 'N22/N19',
    glance: [
      ['Display', '25-inch 4K UHD capacitive touchscreen, 3840 × 2400'],
      ['Orientation', 'Rotatable: portrait or landscape'],
      ['Waveforms', 'Up to 16 (portrait) or 13 (landscape)'],
      ['Size', '555 × 356 × 58 mm (main unit, excluding handle)'],
      ['Weight', '9.5 kg (with battery, without recorder or iView)'],
      ['Battery', '5600 mAh lithium-ion, 5 hours to 90% charge'],
      ['Bezels', '12 mm'],
      ['iView', 'Modular iView available: PACS, LIS and EMR information on screen at the point of care'],
      ['Secondary screen', 'HDMI output, and compatible with the V Series wireless extended display'],
      ['Connections', 'Gigabit network, 2 × USB 2.0, 2 × USB 3.0, 2 module rack connectors for SMR or N1 dock']
    ],
    features: [
      'A 25-inch 4K UHD capacitive screen (3840 × 2400) with a maximised screen-to-body ratio and only 12 mm bezels. 178° viewing angle.',
      'The screen rotates between portrait and landscape. In portrait it shows up to 16 waveforms, in landscape up to 13.',
      'Pinch to zoom on waveforms, drag to rearrange the waveform and numeric areas, and move the quick keys with one finger.',
      '360° visible alarm lights, so a critical alarm can be seen from any angle.',
      'Modular iView brings information from systems such as PACS, LIS and EMR onto the screen at the point of care.',
      'HDMI output for a secondary display, and compatible with the V Series wireless extended display.',
      'Works with the wireless MRV Pod, and with the N1 transport monitor for seamless transport.',
      '3/5/6/12-lead ECG with automatic lead recognition, and the full range of V Series parameter modules.'
    ],
    figures: [
      ['assets/img/monitors/vmax-landscape.jpg', 'Mindray BeneVision VMAX patient monitor with the screen in landscape orientation', 'Landscape orientation: up to 13 waveforms.'],
      ['assets/img/monitors/vmax-angle.jpg', 'Mindray BeneVision VMAX patient monitor seen at an angle, showing its handle and slim bezels', 'Slim 12 mm bezels and a 25-inch 4K UHD screen.'],
      ['assets/img/monitors/vmax-n1-mrv.jpg', 'Mindray BeneVision VMAX with an N1 transport monitor and an MRV Pod', 'With the N1 transport monitor and the wireless MRV Pod.']
    ],
    platform: true
  },
  {
    slug: 'benevision-v700',
    group: 'high',
    name: 'BeneVision V700',
    short: '22-inch full-HD touchscreen',
    tagline: 'A large bedside monitor with a 22-inch full-HD touchscreen and up to 13 waveforms.',
    image: 'assets/img/monitors/v700.jpg',
    imageAlt: 'Mindray BeneVision V700 patient monitor on its stand',
    summary: 'A large bedside monitor with a 22-inch full-HD touchscreen, up to 13 waveforms on one screen, and alarm lights that can be seen from any angle.',
    replaces: 'N17',
    journey: true,
    glance: [
      ['Display', '22-inch full-HD capacitive touchscreen, 1920 × 1080'],
      ['Waveforms', 'Up to 13'],
      ['Size', '505 × 375 × 220 mm (main unit)'],
      ['Weight', '9.0 kg (with battery, without recorder or iView)'],
      ['Screen angle', '10° adjustment'],
      ['Battery', '4 hours, 5600 mAh lithium-ion, 3 hours to 90% charge'],
      ['iView', 'Modular iView available'],
      ['Connections', 'Gigabit network, 2 × USB 2.0, 2 × USB 3.0, HDMI for a secondary display, BNC, MRV Pod connector, SMR or N1 dock connector']
    ],
    features: [
      '22-inch full-HD capacitive touchscreen (1920 × 1080) with a 178° viewing angle and up to 13 waveforms.',
      '10° screen angle adjustment, for the best view from the bedside.',
      'Pinch to zoom on waveforms, drag to rearrange the layout, and overlap IBP waveforms by dragging one onto another.',
      '360° visible alarm lights.',
      'Modular iView brings PACS, LIS and EMR information onto the screen at the point of care.',
      'HDMI output for a secondary display, and compatible with the V Series wireless extended display.',
      'Works with the wireless MRV Pod for cable-lite monitoring, and supports the N1 dock station.',
      '3/5/6/12-lead ECG with automatic lead recognition, up to 8 IBP channels and up to 8 temperature channels.'
    ],
    figures: [
      ['assets/img/monitors/v700-angle.jpg', 'Mindray BeneVision V700 patient monitor seen at an angle, with the recorder on its right side', 'The 22-inch full-HD screen, with the optional recorder fitted.'],
      ['assets/img/monitors/v700-modules.jpg', 'Mindray BeneVision V700 patient monitor with parameter modules fitted', 'Parameter modules fitted alongside the monitor.'],
      ['assets/img/monitors/v700-mrv-pod.jpg', 'Mindray BeneVision V700 patient monitor with an MRV Pod', 'With the wireless MRV Pod for cable-lite monitoring.']
    ],
    platform: true
  },
  {
    slug: 'benevision-v500',
    group: 'high',
    name: 'BeneVision V500',
    short: '18-inch full-HD touchscreen',
    tagline: 'The mid-size model of the V Series, with an 18-inch full-HD touchscreen for general high-acuity bedspaces.',
    image: 'assets/img/monitors/v500.jpg',
    imageAlt: 'Mindray BeneVision V500 patient monitor on its stand',
    summary: 'The mid-size bedside monitor in the BeneVision V Series, with an 18-inch full-HD touchscreen and the same interface, wireless connectivity and alarm lights as the rest of the range.',
    replaces: 'N15',
    glance: [
      ['Display', '18-inch full-HD capacitive touchscreen, 1920 × 1080'],
      ['Waveforms', 'Up to 10'],
      ['Size', '415 × 320 × 215 mm (main unit)'],
      ['Weight', '7.5 kg (with battery, without recorder)'],
      ['Screen angle', '10° adjustment'],
      ['Battery', '4 hours, 5600 mAh lithium-ion, 3 hours to 90% charge'],
      ['Connections', 'Gigabit network, 2 × USB 2.0, 2 × USB 3.0, HDMI for a secondary display, BNC, MRV Pod connector, SMR or N1 dock connector']
    ],
    features: [
      '18-inch full-HD capacitive touchscreen (1920 × 1080) with a 178° viewing angle and up to 10 waveforms.',
      '10° screen angle adjustment.',
      'The same touch interface as the rest of the range: pinch to zoom, drag to rearrange, one-finger layout changes.',
      '360° visible alarm lights.',
      'HDMI output for a secondary display, and compatible with the V Series wireless extended display.',
      'Works with the wireless MRV Pod, and supports the N1 dock station.',
      'The same parameter modules as the rest of the V Series, which are fully compatible with the N Series.'
    ],
    figures: [
      ['assets/img/monitors/v500-modules.jpg', 'Mindray BeneVision V500 patient monitor with parameter modules fitted', 'Parameter modules fitted alongside the monitor.']
    ],
    platform: true
  },
  {
    slug: 'benevision-v200',
    group: 'high',
    name: 'BeneVision V200',
    short: '15-inch full-HD touchscreen',
    tagline: 'The most compact bedside monitor in the V Series, with a 15-inch full-HD touchscreen and the same interface as the larger models.',
    image: 'assets/img/monitors/v200.jpg',
    imageAlt: 'Mindray BeneVision V200 patient monitor on its stand',
    summary: 'The most compact bedside monitor in the BeneVision V Series, with a 15-inch full-HD touchscreen and the same interface and connectivity as the larger models.',
    replaces: 'N12',
    glance: [
      ['Display', '15-inch full-HD capacitive touchscreen, 1920 × 1080'],
      ['Waveforms', 'Up to 8'],
      ['Size', '340 × 290 × 170 mm (main unit)'],
      ['Weight', '5.0 kg (without battery or recorder)'],
      ['Battery', '4 hours, 5600 mAh lithium-ion, 3 hours to 90% charge'],
      ['Connections', 'Gigabit network, 2 × USB 2.0, 2 × USB 3.0, HDMI for a secondary display, BNC, MRV Pod connector, SMR or N1 dock connector']
    ],
    features: [
      '15-inch full-HD capacitive touchscreen (1920 × 1080) with a 178° viewing angle and up to 8 waveforms.',
      'Compact at 5.0 kg without the battery, for tight bedspaces.',
      'The same touch interface and configuration profiles as the rest of the V Series.',
      '360° visible alarm lights.',
      'HDMI output for a secondary display, and compatible with the V Series wireless extended display.',
      'Works with the wireless MRV Pod, and supports the N1 dock station.'
    ],
    figures: [
      ['assets/img/monitors/v200-modules.jpg', 'Mindray BeneVision V200 patient monitor with parameter modules fitted', 'Parameter modules fitted alongside the monitor.'],
      ['assets/img/monitors/v200-trolley.jpg', 'Mindray BeneVision V200 patient monitor on a trolley', 'On a trolley, for use where there is no wall or pole mount.']
    ],
    platform: true
  },
  {
    slug: 'benevision-mrv-pod',
    group: 'high',
    hidden: true, // linked from the V Series pages, not shown as a card
    name: 'BeneVision MRV Pod',
    short: 'Wireless, cable-lite monitoring pod',
    image: 'assets/img/monitors/v-series-mrv-n1.jpg',
    imageAlt: 'A BeneVision V Series monitor with an N1 transport monitor and a wireless MRV Pod',
    summary: 'A full-parameter, wireless, cable-lite pod for the V Series: it frees critical care patients from bedside cables and keeps monitoring going through transport and CT.',
    glance: [
      ['Parameters', '3/5/12-lead ECG, respiration, SpO₂ (Mindray, Nellcor or Masimo), NIBP, 2-channel IBP, 2-channel temperature'],
      ['Compatible with', 'BeneVision VMAX, V700, V500 and V200, and the N1 transport monitor'],
      ['Size', '147 × 70 × 28.5 mm'],
      ['Weight', '295 g'],
      ['Battery', '4 hours, 1900 mAh lithium-ion, 6 hours to 90% charge'],
      ['Power', '12 VDC (8 to 13 VDC)'],
      ['Drop resistance', 'No damage from a 1.5 m drop onto six faces'],
      ['Cabling', 'Bedside cable length cut by 40%, cable management time by up to 30%']
    ],
    features: [
      'The industry’s first full-parameter, wireless, cable-lite pod, built for the vital signs monitoring needs of critical care patients.',
      'Cuts bedside cable length by 40% and cable management time by up to 30%, which eases nursing workloads during daily care and transport.',
      'Frees patients from bedside cables, so they can begin early mobilisation under continuous vital signs monitoring and rehabilitation can start sooner.',
      'Pairs with the N1 transport monitor to give a smooth transport solution: stable monitoring with less accessory management during patient transfer.',
      'During CT exams, wireless communication with the N1 lets clinicians watch vital signs from outside the room and start an NIBP measurement if needed.',
      'Small and light at 295 g, and built to survive a 1.5 m drop.'
    ],
    figures: [
      ['assets/img/monitors/v700-mrv-pod.jpg', 'Mindray BeneVision V700 patient monitor with an MRV Pod', 'With the V700 at the bedside.'],
      ['assets/img/monitors/vmax-n1-mrv.jpg', 'Mindray BeneVision VMAX with an N1 transport monitor and an MRV Pod', 'With the VMAX and the N1 transport monitor.']
    ]
  },
  // Added 04-Dec-2026 from the Mindray brochure (14-Aug-2025), the operator manual (CE, v3.0) and the service manual. The datasheet PDF has no readable text.
  // The brochure says the pods are drop-tested to 1.5 m, the operator manual says 0.75 m: neither is shown.
  {
    slug: 'benevision-mri',
    group: 'high',
    name: 'BeneVision MRI',
    short: 'MRI-compatible patient monitor',
    tagline: 'Wireless patient monitor for 1.5T and 3.0T MRI rooms.',
    image: 'assets/img/monitors/benevision-mri.jpg',
    imageAlt: 'The Mindray BeneVision MRI patient monitor: a 15.6-inch touchscreen on a mobile trolley with a push handle, MR symbol and accessory basket',
    figures: [
      ['assets/img/monitors/benevision-mri-modules.jpg', 'The BeneVision MRI wireless ECG pod and SpO2 pod, each marked with the MR symbol, with their leadwire and sensor cable', 'The wireless ECG and SpO₂ modules.']
    ],
    summary: 'A wireless patient monitor built for the MRI suite: ECG, SpO₂, blood pressure, temperature, invasive pressure and anaesthetic gas monitoring through the scan, with real-time magnetic field sensing and remote monitoring from the central station.',
    glance: [
      ['Display', '15.6-inch HD capacitive touchscreen, 1920 × 1080'],
      ['Weight', 'Main unit up to 40 kg; wireless modules about 200 g each'],
      ['Battery', 'Main unit at least 8 hours on two batteries; wireless modules at least 12 hours'],
      ['Wireless', 'ECG and SpO₂ modules are wireless; monitor and control from the central station'],
      ['Patients', 'Adult, paediatric and neonatal'],
      ['Parameters', 'ECG, SpO₂, PR, PI, NIBP, 2 temperature, 2 IBP and anaesthetic gas (AG)'],
      ['MRI use', 'Wireless ECG and SpO₂ modules for 1.5T and 3.0T scanners; main unit operates in fields up to 20 mT'],
      ['Magnetic field indicator', 'Green up to 20 mT; yellow from 20 to 40 mT with an alarm; red above 40 mT with an alarm'],
      ['Size', 'Main unit 60 × 140 × 60 cm (W × H × D)'],
      ['Power supply', '100 to 240 VAC, 50/60 Hz']
    ],
    features: [
      'Made for vital sign monitoring during MRI examinations, including intraoperative MRI, for adult, paediatric and neonatal patients.',
      'Wireless MRI ECG and SpO₂ modules for 1.5T and 3.0T scanners, with a 4-lead sync ECG algorithm and a fibre-optic SpO₂ sensor with silicone adapters for every age group.',
      'Modules run for at least 12 hours, charge on the main unit, and can be swapped in seconds.',
      'MagSense smart field-sense technology measures the magnetic field continuously and gives audio-visual alerts that guide staff to the safe zone. Its built-in rechargeable battery lasts more than 30 days.',
      'Auto-brake handle: the wheels lock automatically when the handle is released, and can be held unlocked when needed.',
      'Auto magnetic-filter switch: on entering the magnetic field the monitor switches to magnetic mode, which removes field-induced false alarms and avoids unnecessary interruptions to the scan.',
      'Central station integration: vital signs and infusion data in one view, with remote monitoring and control of the MRI monitor and infusion pumps without interrupting the scan.',
      'Enterprise-grade encryption protects data on the medical network.',
      'A 15.6-inch HD capacitive touchscreen on a mobile trolley.'
    ]
  },
  {
    slug: 'benevision-n1',
    group: 'high',
    name: 'BeneVision N1',
    short: 'Palm-sized transport monitor and module',
    image: 'assets/img/monitors/n1.png',
    imageAlt: 'Mindray BeneVision N1 patient monitor',
    summary: 'A palm-sized monitor that travels with the patient, works as a module for BeneVision monitors and docks into the Mindray A9 anaesthesia system.',
    journey: true,
    glance: [
      ['Display', '5.5-inch high-definition touchscreen'],
      ['Weight', '950 g'],
      ['Battery', '8 hours (without integrated CO₂)'],
      ['Waveforms', 'Up to 5 displayed'],
      ['Durability', 'IP44 dust and water resistance, 1.2 m drop endurance'],
      ['Parameters', 'More than 10 critical parameters']
    ],
    features: [
      'Palm size, weighing 950 g.',
      '8-hour battery life (without integrated CO₂).',
      'Flexible transport docking for air and ground transport, and multiple mounting solutions.',
      'Works as a multi-parameter module for BeneVision patient monitors, and with the MRV Pod for transport.',
      '5.5-inch high-definition screen with a wide viewing angle, gesture-control touchscreen and auto brightness.',
      'Up to 5 waveforms displayed, and more than 10 critical parameters can be monitored.',
      'Cross-infection control, with IP44 dust and water resistance and 1.2 m drop endurance.',
      'Optional fully integrated sidestream CO₂ module.',
      'The same interface as the rest of the BeneVision family.',
      'Extensive data storage with reliable offline upload.',
      'Wired and wireless communication to central stations.',
    ]
  },
  {
    slug: 'tm80',
    group: 'mid',
    name: 'TM80 Telemetry',
    short: '3.5-inch colour touchscreen telemetry monitor',
    image: 'assets/img/monitors/tm80.jpg',
    imageAlt: 'Mindray BP10 NIBP monitor beside the TM80 telemetry monitor',
    summary: 'A compact telemetry monitor with a 3.5-inch colour touchscreen, so patients can move around the ward and stay monitored.',
    glance: [
      ['Display', '3.5-inch colour touchscreen'],
      ['Weight', '229 g'],
      ['Size', '126 × 64 × 23 mm'],
      ['Drop test', 'Drop tested from 1.5 m'],
      ['Power', 'Three AA or lithium-ion battery pack'],
      ['Run time', 'Up to 40 hours (display off, 5-lead ECG, lithium-ion)']
    ],
    features: [
      '3.5-inch colour touchscreen with gesture control.',
      'Weighs 229 g and measures 126 × 64 × 23 mm. Drop tested from 1.5 m.',
      'Clear HR and SpO₂ numerics, with ECG and SpO₂ waveforms at the bedside.',
      'Arrhythmia, ST and real-time QT analysis.',
      'Supports 3- and 5-lead ECG leadsets, reusable and single-patient-use.',
      'Wi-Fi connection to the central station.',
      'Integrated battery pack design. Powered by three AA cells or a lithium-ion battery pack, with run time of up to 40 hours (display off, 5-lead ECG, lithium-ion).',
      '10-space battery charger for TM80 and BP10 batteries.',
      'The BP10 is a companion NIBP monitor for spot checks and for pairing with the TM80.'
    ]
  },
  {
    slug: 'bp10',
    group: 'mid',
    name: 'BP10 NIBP',
    short: 'Pocket-sized NIBP module for spot checks and TM80 telemetry',
    image: 'assets/img/monitors/tm80.jpg',
    imageAlt: 'Mindray BP10 NIBP monitor beside the TM80 telemetry monitor',
    summary: 'A small, lightweight non-invasive blood pressure device with a clear 2.4-inch display. Use it on its own for spot checks, or pair it with the BeneVision TM80 so each measurement goes straight to the patient record.',
    glance: [
      ['Display', '2.4-inch high-resolution colour TFT LCD'],
      ['Size', '122 × 64 × 23 mm'],
      ['Weight', 'About 200 g'],
      ['Power', 'Lithium-ion battery pack or two AA batteries'],
      ['Battery', 'More than 300 measurements per charge (display off between patients)'],
      ['Charging', 'Lithium-ion pack charges to 90% in 5 hours or less']
    ],
    features: [
      'Portable, standalone NIBP module for fast, convenient spot-check blood pressure measurements.',
      'Clear 2.4-inch colour display that is easy to read in a dimly lit patient room.',
      'Pairs wirelessly with the BeneVision TM80 telemetry monitor. Each NIBP measurement is added to the patient record automatically and shown on the BeneVision workstation and across the BeneVision Distributed Monitoring System.',
      'Pocket-sized and lightweight, so it moves easily between patients.',
      'Runs on two AA batteries or Mindray’s lithium-ion battery pack, with typically more than 300 measurements per charge when the display is switched off between patients.',
      'Optional external lithium-ion charger, shared with the rest of Mindray’s telemetry range, charges up to 10 batteries at a time.'
    ]
  },
  {
    slug: 'epm',
    group: 'mid',
    name: 'ePM',
    short: 'Smartphone-style touchscreen monitors, 10M, 12M and 15M',
    image: 'assets/img/monitors/epm.jpg',
    imageAlt: 'Mindray ePM 12 patient monitor',
    summary: 'Touchscreen patient monitors with a smartphone-style interface that reaches 90% of common monitoring functions in two gestures. Available as the ePM 10M, 12M and 15M.',
    glance: [
      ['Models', 'ePM 10M, ePM 12M and ePM 15M'],
      ['Display', '10-inch, 12-inch and 15-inch multi-gesture capacitive touchscreens'],
      ['Waveforms', '8 (10M), 10 (12M) and 12 (15M)'],
      ['Parameters', '3- and 5-lead ECG, Masimo SET SpO₂, NIBP, IBP, respiration, temperature'],
      ['Review', 'Trends, alarms, events and 48 hours of full disclosure'],
      ['Wireless', 'Optional 5 GHz']
    ],
    features: [
      '10-inch, 12-inch and 15-inch multi-gesture capacitive touchscreens with an intuitive, smartphone-style interface. Standard waveforms: 8 on the ePM 10M, 10 on the 12M and 12 on the 15M.',
      'Reach 90% of common monitoring functions in two gestures. A single swipe shows the patient data in large numerics, and another opens a mini-trend window.',
      'Plug-and-play modules through an expanding extension rack: optional sidestream or Microstream CO₂, and a multi-gas module on the ePM 12M and 15M that measures inspired and expired O₂, CO₂, N₂O and five anaesthetic agents.',
      'Arrhythmia analysis with atrial fibrillation (AFib) detection as standard. Optional ST and QT/QTc monitoring on the ePM 12M and 15M.',
      'Integrated parameters: 3- and 5-lead ECG, Masimo SET SpO₂, NIBP, IBP, respiration and temperature. Optional Nellcor OxiMax SpO₂.',
      'Parameter list tile that highlights abnormal readings automatically, and up to 18 configurable quick keys.',
      'Remote view and alarm watch from bed to bed, with up to 12 patients on screen.',
      'Connects to the BeneVision central station. Integrated HL7 and DIAP protocols, and the Mindray eGateway, for communication with the EMR.',
      'Plastics that withstand medical-grade cleaners, a concealed carry handle with no hard-to-clean crevices, and flexible mounting for bedside and transport.',
      'Extensive storage of trend data, alarms and events, with 48 hours of full disclosure.',
      'HD display with a wide viewing angle of 170° or more, and a flat interface that is the same across the platform.',
      'Optional 5 GHz wireless and an optional JADAK 2D barcode scanner.',
    ],
    notes: 'Parameters and SpO₂ options differ between countries. Ask us for the ePM configuration supplied in New Zealand.'
  },
  {
    slug: 'vs9',
    group: 'vitals',
    name: 'VS 9',
    short: 'Vital signs with fast blood pressure',
    image: 'assets/img/monitors/vs9.jpg',
    imageAlt: 'Mindray VS 9 vital signs monitor with a thermometer in its dock',
    summary: 'A touchscreen vital signs monitor with fast blood pressure readings, integrated early warning scoring and a choice of temperature options.',
    glance: [
      ['Blood pressure', 'Fast readings'],
      ['SpO₂ options', 'Masimo SET or Nellcor'],
      ['Manual parameters', '30 can be entered'],
      ['Workflow', '10 workflow profiles'],
      ['Battery', '8 hours, with an on-screen power indicator']
    ],
    features: [
      'Fast blood pressure readings.',
      'Integrated early warning scoring, an orthostatic blood pressure tool and pain scale charts.',
      '8-hour battery with an on-screen power indicator.',
      'Optional TrueResp, which records respiration rate from the SpO₂ finger sensor.',
      'SpO₂ options: Mindray, Masimo SET or Nellcor.',
      'Optional thermometry: Genius 3 tympanic, Exergen TemporalScanner, HeTaiDa contactless forehead, or SmarTemp oral/axilla.',
      'Central Monitoring System (CMS) remote viewing and mobile alerts.',
      'Vendor-neutral EPR connectivity and a barcode scanner.',
      'The pre-fabricated trolley can be assembled in under a minute.',
      '30 manual parameters can be entered, with 10 workflow profiles.',
      'M-IoT Device Manager for diagnostics, and a large internal memory for trends.',
      '10-inch touchscreen. Validated by Mindray for cleaning with up to 49 cleaning agents.',
    ]
  },
  {
    slug: 'vs600',
    group: 'vitals',
    name: 'VS-600',
    short: 'Lightweight spot-check vital signs monitor',
    image: 'assets/img/monitors/vs600.jpg',
    imageAlt: 'Mindray VS-600 vital signs monitor with a SmarTemp thermometer',
    summary: 'A lightweight vital signs monitor with a large numeric display, for spot checks in low-acuity areas. The high-capacity battery runs for up to 22 hours.',
    glance: [
      ['Weight', '1.7 kg or less with NIBP and battery'],
      ['Battery', 'Li-ion: up to 22 hours (high-capacity battery) or 11 hours (standard battery)'],
      ['SpO₂ options', 'Mindray, Masimo or Nellcor']
    ],
    features: [
      'Large, bright numeric display that is easy to read.',
      'Weighs 1.7 kg or less with NIBP and battery.',
      'Lithium-ion battery: up to 22 hours with the high-capacity battery, or 11 hours with the standard one.',
      'Temperature measurement with a fast oral reading.',
      'PI (Perfusion Index) shows how reliable the SpO₂ reading is.',
      'Three SpO₂ options: Mindray, Masimo and Nellcor. Contact us for details.'
    ]
  },
  {
    slug: 'pm60',
    group: 'vitals',
    name: 'PM-60',
    short: 'Handheld SpO₂ and pulse rate',
    image: 'assets/img/monitors/pm60.jpg',
    imageAlt: 'Mindray PM-60 handheld pulse oximeter showing SpO2 and pulse rate',
    summary: 'A compact handheld pulse oximeter for spot-check or continuous monitoring of adult, paediatric and neonatal patients.',
    glance: [
      ['Patients', 'Adult, paediatric and neonatal'],
      ['Display', '2.4-inch colour LCD'],
      ['Continuous mode', '96 hours of trend data for one patient'],
      ['Spot-check mode', '4,000 data sets across up to 99 patient IDs'],
      ['Power', 'Lithium-ion or AA alkaline batteries']
    ],
    features: [
      'SpO₂ and pulse rate in spot-check or continuous mode.',
      'Suitable for adult, paediatric and neonatal patients.',
      'Lightweight and compact, with a 2.4-inch colour LCD and variable screen brightness.',
      'Adjustable visual and audible alarms, with an option to show alarm limits on screen.',
      'Continuous mode stores 96 hours of trend data for a single patient.',
      'Spot-check mode stores 4,000 sets of data for a maximum of 99 patient IDs.',
      'Data can be exported to a PC or laptop.',
      'Runs on lithium-ion or AA alkaline batteries, with automatic standby and auto-shutdown modes.'
    ]
  }
];
