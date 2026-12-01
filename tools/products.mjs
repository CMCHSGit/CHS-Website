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
      ['Wireless', 'Bluetooth, NFC and Wi-Fi 6'],
      ['Alarm lights', '360° visible'],
      ['Network', 'BeneVision central station, up to 3,000 beds'],
      ['Wireless pod', 'MRV Pod']
    ],
    features: [],
    platform: true,
    downloads: []
  },
  {
    slug: 'benevision-vmax',
    group: 'high',
    name: 'BeneVision VMAX',
    short: 'Portrait 4K UHD touchscreen',
    tagline: 'The flagship of the V Series, with a portrait 4K UHD capacitive screen and very slim bezels.',
    image: 'assets/img/monitors/vmax.jpg',
    imageAlt: 'Mindray BeneVision VMAX patient monitor with a portrait screen on a stand',
    summary: 'The flagship of the BeneVision V Series: a portrait 4K UHD capacitive screen with only 12 mm bezels, for a large, clear view of every waveform.',
    replaces: 'N22/N19',
    glance: [
      ['Display', '4K UHD capacitive screen, 3840 × 2400'],
      ['Bezels', '12 mm'],
      ['Orientation', 'Portrait'],
      ['Alarm lights', '360° visible']
    ],
    features: [
      '4K UHD capacitive screen (3840 × 2400) with a maximised screen-to-body ratio and only 12 mm bezels.',
      '360° visible alarm lights, so a critical alarm can be seen from any angle.'
    ],
    platform: true,
    downloads: []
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
      ['Display', '22-inch full-HD touchscreen'],
      ['Waveforms', 'Up to 13'],
      ['Screen angle', '10° adjustment'],
      ['Wireless', 'Works with the wireless MRV Pod'],
      ['Alarm lights', '360° visible']
    ],
    features: [
      '22-inch full-HD touchscreen with up to 13 waveforms.',
      '10° screen angle adjustment, for the best view from the bedside.',
      '360° visible alarm lights.',
      'Works with the wireless MRV Pod for cable-lite monitoring at the bedside.'
    ],
    platform: true,
    downloads: []
  },
  {
    slug: 'benevision-v500',
    group: 'high',
    name: 'BeneVision V500',
    short: 'Mid-size bedside monitor',
    tagline: 'The mid-size model of the V Series, for general high-acuity bedspaces.',
    image: 'assets/img/monitors/v500.jpg',
    imageAlt: 'Mindray BeneVision V500 patient monitor on its stand',
    summary: 'The mid-size bedside monitor in the BeneVision V Series, with the same interface, wireless connectivity and alarm lights as the rest of the range.',
    replaces: 'N15',
    glance: [
      ['Screen angle', '10° adjustment'],
      ['Wireless', 'Bluetooth, NFC and Wi-Fi 6'],
      ['Alarm lights', '360° visible']
    ],
    features: [
      '10° screen angle adjustment.',
      '360° visible alarm lights.'
    ],
    platform: true,
    downloads: []
  },
  {
    slug: 'benevision-v200',
    group: 'high',
    name: 'BeneVision V200',
    short: 'Compact bedside monitor',
    tagline: 'The most compact bedside monitor in the V Series, with the same interface as the larger models.',
    image: 'assets/img/monitors/v200.jpg',
    imageAlt: 'Mindray BeneVision V200 patient monitor on its stand',
    summary: 'The most compact bedside monitor in the BeneVision V Series, with the same interface and connectivity as the larger models.',
    replaces: 'N12',
    glance: [
      ['Wireless', 'Bluetooth, NFC and Wi-Fi 6'],
      ['Alarm lights', '360° visible'],
      ['Interface', 'Same as the rest of the V Series']
    ],
    features: [
      '360° visible alarm lights.',
      'The same interface and configuration profiles as the rest of the V Series.'
    ],
    platform: true,
    downloads: []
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
      ['Battery', '8 hours'],
      ['Waveforms', 'Up to 5 displayed'],
      ['Durability', 'IP44 dust and water resistance, 1.2 m drop endurance'],
      ['Parameters', 'More than 10 critical parameters']
    ],
    features: [
      'Palm size, weighing 950 g.',
      '5.5-inch high-definition screen with a wide viewing angle, gesture-control touchscreen and auto brightness.',
      'Up to 5 waveforms displayed, and more than 10 critical parameters can be monitored.',
      '8-hour battery life.',
      'Cross-infection control, with IP44 dust and water resistance and 1.2 m drop endurance.',
      'Optional fully integrated sidestream CO₂ module.',
      'The same interface as the rest of the BeneVision family.',
      'Works as a multi-parameter module for BeneVision patient monitors, and with the MRV Pod for transport.',
      'Flexible transport docking for air and ground transport, and multiple mounting solutions.',
      'Extensive data storage with reliable offline upload.',
      'Wired and wireless communication to central stations.'
    ],
    downloads: [
      ['BeneVision N1 brochure', 'n1-brochure.pdf']
    ]
  },
  {
    slug: 'tm80',
    group: 'mid',
    name: 'TM80 Telemetry',
    short: '5-inch colour touchscreen telemetry monitor',
    image: 'assets/img/monitors/tm80.png',
    imageAlt: 'Mindray TM80 telemetry monitor showing heart rate and SpO2',
    summary: 'A compact telemetry monitor with a 5-inch colour touchscreen, so patients can move around the ward and stay monitored.',
    glance: [
      ['Display', '5-inch colour TFT LCD touchscreen'],
      ['Weight', '210 g'],
      ['Size', 'Approx. 124 × 64 × 23 mm'],
      ['Drop test', '5 m onto a ceramic tile floor'],
      ['Power', '2 AA, 3 AA or rechargeable lithium-ion battery packs'],
      ['Run time', 'As great as 120 hours']
    ],
    features: [
      '5-inch colour TFT LCD touchscreen with gesture control.',
      'Weighs 210 g and measures approximately 124 × 64 × 23 mm. Survives a 5 m drop onto a ceramic tile floor.',
      'Clear HR and SpO₂ numerics, with ECG and SpO₂ waveforms at the bedside.',
      'Arrhythmia, ST and real-time QT analysis at the BeneVision Central Station.',
      'Supports 3- and 5-lead ECG leadsets, reusable and single-patient-use.',
      'Wi-Fi connection to the central station.',
      'Integrated battery pack design. Powered by 2 AA, 3 AA or rechargeable lithium-ion battery packs, with run time as great as 120 hours.',
      '10-space battery charger for TM80 and BP10 batteries.',
      'The BP10 is a companion NIBP monitor.'
    ],
    downloads: [
      ['TM80 brochure', 'tm80-brochure.pdf'],
      ['TM80 specifications', 'tm80-specifications.pdf']
    ]
  },
  {
    slug: 'epm',
    group: 'mid',
    name: 'ePM',
    short: 'Smartphone-style touchscreen monitors, 10M, 12M and 15M',
    image: 'assets/img/monitors/epm.png',
    imageAlt: 'Mindray ePM 12 patient monitor',
    summary: 'The evolution of simplicity: touchscreen monitors with a smartphone-style interface that reaches 90% of common monitoring functions in two gestures. Available as the ePM 10M, 12M and 15M.',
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
      'Parameter list tile that highlights abnormal readings automatically, and up to 18 configurable quick keys.',
      'HD display with a wide viewing angle of 170° or more, and a flat interface that is the same across the platform.',
      'Integrated parameters: 3- and 5-lead ECG, Masimo SET SpO₂, NIBP, IBP, respiration and temperature. Optional Nellcor OxiMax SpO₂.',
      'Arrhythmia analysis with atrial fibrillation (AFib) detection as standard. Optional ST and QT/QTc monitoring on the ePM 12M and 15M.',
      'Plug-and-play modules through an expanding extension rack: optional sidestream or Microstream CO₂, and a multi-gas module on the ePM 12M and 15M that measures inspired and expired O₂, CO₂, N₂O and five anaesthetic agents.',
      'Extensive storage of trend data, alarms and events, with 48 hours of full disclosure.',
      'Remote view and alarm watch from bed to bed, with up to 12 patients on screen.',
      'Connects to BeneVision DMS. Integrated HL7 and DIAP protocols, and the Mindray eGateway, for communication with the EMR.',
      'Built to last: plastics that stand up to the most stringent medical-grade cleaners, a concealed grab-and-go handle with no hard-to-clean crevices, and flexible mounting for bedside and transport.',
      'Optional 5 GHz wireless and an optional JADAK 2D barcode scanner.'
    ],
    notes: 'The compact ePM 10 and ePM 12 are covered by the specification sheets below. Ask us about the ePM 10M, 12M and 15M specification.',
    downloads: [
      ['ePM 10/12 brochure', 'epm-brochure.pdf'],
      ['ePM 10/12 compact patient monitor specifications', 'epm-compact-specifications.pdf'],
      ['ePM 10/12 modular patient monitor specifications', 'epm-modular-specifications.pdf']
    ]
  },
  {
    slug: 'vs9',
    group: 'vitals',
    name: 'VS 9',
    short: 'Vital signs with 5-second blood pressure',
    image: 'assets/img/monitors/vs9.png',
    imageAlt: 'Mindray VS 9 vital signs monitor on a trolley with a tympanic thermometer',
    summary: 'A touchscreen vital signs monitor with 5-second blood pressure readings, integrated NEWS2 scoring and a choice of temperature options.',
    glance: [
      ['Blood pressure', '5-second readings'],
      ['SpO₂ options', 'Mindray, Masimo SET or Nellcor'],
      ['Manual parameters', '30 can be entered'],
      ['Workflow', '10 workflow profiles'],
      ['Battery', '8 hours, with an on-screen power indicator']
    ],
    features: [
      '5-second blood pressure readings.',
      'Optional TrueResp, which records respiration rate from the SpO₂ finger sensor.',
      'Three SpO₂ options: Mindray, Masimo SET and Nellcor.',
      'Optional thermometry: Genius 3 tympanic, Exergen TemporalScanner, HeTaiDa contactless forehead, or SmarTemp oral/axilla.',
      'Integrated NEWS2 scoring, an orthostatic blood pressure tool and pain scale charts.',
      '30 manual parameters can be entered, with 10 workflow profiles.',
      '“Vivid 10” touchscreen, validated for UK cleaning agents including Clinell.',
      '8-hour battery with an on-screen power indicator.',
      'The trolley can be built in under 40 seconds.',
      'M-IoT Device Manager for diagnostics, and a large internal memory for trends.',
      'Central Monitoring System (CMS) remote viewing and mobile alerts.',
      'Vendor-neutral EPR connectivity and a barcode scanner.'
    ],
    downloads: [
      ['VS 9 brochure', 'vs9-brochure.pdf'],
      ['VS 9 BeneVision CMS brochure', 'vs9-cms-brochure.pdf'],
      ['Contactless thermometer datasheet', 'contactless-thermometer-datasheet.pdf']
    ]
  },
  {
    slug: 'vs600',
    group: 'vitals',
    name: 'VS-600',
    short: 'Lightweight vital signs, 22-hour battery',
    image: 'assets/img/monitors/vs600.png',
    imageAlt: 'Mindray VS-600 vital signs monitor with a SmarTemp thermometer',
    summary: 'A lightweight vital signs monitor with a high-definition display and a battery that lasts more than a full day of monitoring.',
    glance: [
      ['Weight', 'Less than 1.7 kg'],
      ['Battery', 'Li-ion, more than 22 hours of continuous monitoring'],
      ['SpO₂ options', 'Mindray, Masimo or Nellcor']
    ],
    features: [
      'High-definition display.',
      'Weighs less than 1.7 kg.',
      'Lithium-ion battery gives more than 22 hours of continuous monitoring.',
      'Trusted temperature measurement, with a fast oral reading.',
      'PI (Perfusion Index) shows how reliable the SpO₂ reading is.',
      'Three SpO₂ options: Mindray, Masimo and Nellcor. Contact us for details.'
    ],
    downloads: [
      ['VS-600 brochure', 'vs600-brochure.pdf']
    ]
  },
  {
    slug: 'pm60',
    group: 'vitals',
    name: 'PM-60',
    short: 'Handheld SpO₂ and pulse rate',
    image: 'assets/img/monitors/pm60.png',
    imageAlt: 'Mindray PM-60 handheld pulse oximeter showing SpO2 and pulse rate',
    summary: 'A compact handheld pulse oximeter for spot-check or continuous monitoring of adult, paediatric and neonatal patients.',
    glance: [
      ['Patients', 'Adult, paediatric and neonatal'],
      ['Display', '4-inch colour LCD'],
      ['Continuous mode', '96 hours of trend data for one patient'],
      ['Spot-check mode', '4,000 data sets across up to 99 patient IDs'],
      ['Power', 'Lithium-ion or AA alkaline batteries']
    ],
    features: [
      'SpO₂ and pulse rate in spot-check or continuous mode.',
      'Suitable for adult, paediatric and neonatal patients.',
      'Lightweight and compact, with a 4-inch colour LCD and variable screen brightness.',
      'Adjustable visual and audible alarms, with an option to show alarm limits on screen.',
      'Continuous mode stores 96 hours of trend data for a single patient.',
      'Spot-check mode stores 4,000 sets of data for a maximum of 99 patient IDs.',
      'Data can be exported to a PC or laptop.',
      'Runs on lithium-ion or AA alkaline batteries, with automatic standby and auto-shutdown modes.'
    ],
    downloads: [
      ['PM-60 brochure', 'pm60-brochure.pdf']
    ]
  }
];
