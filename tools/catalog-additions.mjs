// Products added 04-Dec-2026 from the CMCHS Websites project product list (CHS Website Links layout.xlsx).
// Source: the matching pages on mindray.com, read on 04-Dec-2026, with the wording rewritten (not copied). Images are Mindray's own product images.
// This module adds the products to the existing data when it is imported (build.mjs imports it straight after the catalog), so catalog.mjs and
// products.mjs stay as they were. Edit here, then run `node tools/build.mjs`.
//
// Things to confirm with CHS and Mindray before launch:
// - HyLED Q Series: split on 15-Dec-2026 into HyLED Q6/Q6M (surgical light) and HyLED Q2/Q1 (examination light), from the Health Partners Australia pages (distributor), wording rewritten. Check against Mindray's brochures.
// - BeneHeart DX: the list marks it as an Axnar product, but the BeneHeart DX is on Mindray's own site, so it is shown as Mindray.
// - DigiEye U Series: added 24-Dec-2026 from Mindray's brochure (P/N ENG-DigiEye U Series-210285X12P-20260303), with the images cut from it.
// - HyPort R80: added 24-Dec-2026 (the user was told it was missing, after an earlier note that CHS did not sell it). Figures are from Mindray's
//   datasheet P/N ENG-HyPort R80 Datasheet-210285X2P-20210322, and wording from the 2021 brochure. Lighting and oxygen monitoring are options.
// - Which variants of each product CHS supplies in New Zealand (the same question as the TV80).
import { CATEGORIES, INFUSION } from './catalog.mjs';
import { GROUPS, PRODUCTS } from './products.mjs';

const P = 'assets/img/products/';
const M = 'assets/img/monitors/';
const NOTE = 'Functions and products are available in a country once the required registration is complete.';

/* ---------- Ventilation: the SV300, TV50 and NB350 each get a page under Ventilation ---------- */
export const VENT_MORE = [
  {
    slug: 'sv300',
    name: 'SV300 ventilator',
    short: 'Compact ICU ventilator with a built-in turbine',
    tagline: 'Compact ICU ventilator under 10 kg, with a built-in turbine.',
    image: P + 'sv300.jpg',
    imageAlt: 'The Mindray SV300 ventilator on its trolley',
    summary: 'The Mindray SV300 is a compact ventilator for neonatal, paediatric and adult patients in ICU and intermediate care. It is simple to set up and use, and it brings functions usually found on intensive care ventilators into a unit light enough to carry.',
    glance: [
      ['Patients', 'Neonatal, paediatric and adult'],
      ['Settings', 'ICU and intermediate care'],
      ['Weight', 'Under 10 kg'],
      ['Air supply', 'Built-in turbine, so no central gas supply is needed for air'],
      ['Infection control', 'HEPA filtration of the turbine’s inspiratory gas; autoclavable valves and flow sensor'],
      ['Tools', 'Volumetric CO₂ measurement, weaning indicators, O₂ therapy, IntelliCycle, low flow pressure-volume (PV) tool']
    ],
    features: [
      'Portable and easy to install. At under 10 kg it can be carried, and it can support a patient during transport.',
      'An integrated turbine lets the SV300 run independently of the central gas supply, so respiratory support continues.',
      'The turbine’s inspiratory gas passes through HEPA filters before it reaches the patient, for a high level of protection against infection.',
      'Extensive ventilation modes, including APRV, and tools such as the low flow pressure-volume (PV) tool, so it can adapt to patients with severe respiratory conditions.',
      'ICU-style functions: volumetric CO₂ measurement, weaning indicators, O₂ therapy and IntelliCycle.',
      'A simple, logical interface, so clinicians do not need to move through a complex menu.',
      'The valves and the flow sensor can be autoclaved.'
    ],
    figures: [
      [P + 'sv300-touch.jpg', 'A clinician using the touchscreen of the SV300 beside a patient on a ventilator', 'The SV300 touchscreen at the bedside.']
    ],
    notes: NOTE
  },
  {
    slug: 'tv50',
    name: 'TV50 transport ventilator',
    short: 'Compact turbine-driven transport ventilator',
    tagline: 'Small transport ventilator with a built-in turbine and a peak flow of at least 210 L/min.',
    image: P + 'tv50.jpg',
    imageAlt: 'The Mindray TV50 transport ventilator with its carrying handle',
    summary: 'The Mindray TV50 is a small, light transport ventilator with its own turbine. It is designed to make moving a ventilated patient simpler and more reliable, with a clear interface, battery and oxygen management, and the option to send patient data back to the hospital as the patient travels.',
    glance: [
      ['Air supply', 'Built-in turbine, so no compressed air is needed'],
      ['Peak flow', '210 L/min or more, to support non-invasive ventilation'],
      ['FiO₂', '21 to 100%'],
      ['Ventilation modes', 'Includes AMV (Adaptive Minute Ventilation) and the emergency CPRV mode'],
      ['CO₂ monitoring', 'Mindray mainstream CO₂ with reusable and disposable adapters'],
      ['Telemedicine', 'Ventilation and monitoring data can be sent to the hospital in real time']
    ],
    features: [
      'A high-performance turbine in a small, light, portable unit, so it is more independent in the field and during transfers.',
      'Peak flow of 210 L/min or more gives better support for non-invasive ventilation.',
      'Precise FiO₂ adjustment from 21% to 100%.',
      'An intuitive interface that is easy to use, with battery and oxygen management built in.',
      'AMV (Adaptive Minute Ventilation), and an emergency CPRV mode reached with one button.',
      'Works with Mindray mainstream CO₂ monitoring, with reusable and disposable adapters. EtCO₂ helps confirm the position of an artificial airway and assess the patient’s condition.',
      'Rich data interfaces send ventilation data and vital signs to the hospital in real time, so staff can follow the patient remotely through the hospital’s central monitoring system or an ePCR system. This needs additional products and licences.',
      'Shown by Mindray as a 2023 winner of the iF Design Award and the Red Dot Award.'
    ],
    figures: [
      [P + 'tv50-front.jpg', 'The front of the Mindray TV50 showing its screen, controls and the breathing circuit connection', 'The TV50 screen and controls.']
    ],
    notes: NOTE
  },
  {
    slug: 'nb350',
    name: 'NB350 neonatal ventilator',
    short: 'Neonatal non-invasive ventilator',
    tagline: 'Non-invasive ventilator for newborns, with automatic FiO₂ control.',
    image: P + 'nb350.jpg',
    imageAlt: 'The Mindray NB350 neonatal non-invasive ventilator on its trolley',
    summary: 'The Mindray NB350 is a non-invasive ventilator designed for newborns. It offers a full set of non-invasive modes, with patented EasySync technology to detect the baby’s own breaths, Intelligent Oxygen Control for the FiO₂ setting, and soft patient interfaces in a range of sizes.',
    glance: [
      ['Patients', 'Neonatal'],
      ['Support', 'Non-invasive modes, including HFNC, NCPAP, NIPPV and SNIPPV'],
      ['Breath detection', 'EasySync technology, with no additional sensors'],
      ['Oxygen control', 'IOC (Intelligent Oxygen Control): closed-loop FiO₂ and SpO₂ control'],
      ['Patient interface', 'Bonnet or headgear, and the Infant Jet pressure generator, in a range of sizes']
    ],
    features: [
      'A full range of non-invasive modes (HFNC, NCPAP, NIPPV and SNIPPV) for the different needs of neonatal respiratory management.',
      'EasySync technology uses gas flow, pressure and other signals, with no additional sensors, to detect spontaneous breathing and improve synchrony in SNIPPV. Mindray reports synchrony comparable to diaphragm electrical activity (Edi).',
      'IOC (Intelligent Oxygen Control) adjusts FiO₂ automatically by closing the loop with SpO₂, to keep the baby’s oxygen saturation in range without frequent manual changes by the caregiver.',
      'Patient interfaces in several sizes, made from soft, skin-friendly material for the comfort of the baby throughout therapy.',
      'The bonnet or headgear has a seat for the pressure generator, which helps avoid mispositioning and disconnection. The material is breathable, and the hook-and-loop fastener makes adjustment quick.',
      'The Infant Jet pressure generator has adjustable nasal prongs or a nasal mask, and is designed to use the Coanda effect to reduce respiratory resistance.'
    ],
    figures: [
      [P + 'nb350-modes.jpg', 'Icons for the non-invasive modes HFNC, NCPAP, NIPPV and SNIPPV', 'Non-invasive modes: HFNC, NCPAP, NIPPV and SNIPPV.']
    ],
    notes: NOTE
  }
];

/* ---------- Infusion ---------- */
INFUSION.description = 'Mindray BeneFusion infusion equipment: the BeneFusion n Series pumps and the MRI Station, supplied and supported in New Zealand by Connected Healthcare Systems.';
INFUSION.intro = 'Mindray infusion equipment for the ward, the ICU and the MRI suite, supplied and supported by our New Zealand team.';
INFUSION.products.unshift({
  slug: 'benefusion-n-series',
  name: 'BeneFusion n Series',
  short: 'Full-touch infusion pumps with a drug library',
  tagline: 'Infusion and syringe pumps with a 7-inch touchscreen and a built-in drug library.',
  image: P + 'benefusion-n.jpg',
  imageAlt: 'A stack of Mindray BeneFusion n Series infusion pumps and syringe pumps with their colour-coded drug names on screen',
  summary: 'The BeneFusion n Series is a family of infusion pumps and syringe pumps with a large full-touch screen. It docks in flexible configurations from two to 24 slots, builds drug safety into the pump with the SafeDose drug library, and connects to Mindray monitors and anaesthesia systems.',
  glance: [
    ['Screen', '7-inch capacitive full-touch screen'],
    ['Docking', 'Flexible docking from 2 to 24 slots, with a tool-free way to add slots'],
    ['Transfer', 'BeneFusion tDS transfer docking station'],
    ['Drug safety', 'SafeDose drug library with DERS, plus SafeDose CQI analysis'],
    ['Integration', 'InfusionView with BeneVision N Series monitors; AnaeSight for anaesthesia']
  ],
  features: [
    'A large 7-inch capacitive full-touch screen with a clear layout of the key parameters, to make day-to-day use quicker.',
    'An all-in-one design with flexible docking from two to 24 slots, for wards, transfers, intensive care and the operating theatre. Slots can be added without tools.',
    'The BeneFusion tDS transfer docking station supports safe, simple transfer of pumps with the patient.',
    'Colour coding of the drug name helps staff select and identify the right drug.',
    'SafeDose software sets infusion parameters automatically. Its DERS (dose error reduction) stops users going beyond the hard limits set in the drug library, and asks for confirmation to override a soft limit.',
    'SafeDose CQI supports quality improvement in medication safety, with compliance rate analysis, an override limit summary and drug usage statistics to help refine the drug library.',
    'InfusionView brings infusion data together with the physiological parameters from BeneVision N Series monitors, with up to 24 hours of previous treatment to review.',
    'AnaeSight is an integrated solution for combined intravenous and inhalational anaesthesia that connects anaesthesia machines, patient monitors and pumps.'
  ],
  notes: NOTE
});

/* ---------- Defibrillators ---------- */
const defib = CATEGORIES.find((c) => c.id === 'defibrillators');
defib.products.push({
  slug: 'beneheart-dx',
  name: 'BeneHeart DX',
  short: 'Modular defibrillator and monitor for pre-hospital care',
  tagline: 'Modular defibrillator with a detachable N1 EMS+ monitor, for pre-hospital care.',
  image: P + 'defib-dx.jpg',
  imageAlt: 'The Mindray BeneHeart DX defibrillator host with its N1 EMS+ monitoring module, carry bags and cables',
  summary: 'The BeneHeart DX is a modular defibrillator and monitor for emergency and pre-hospital care. A portable N1 EMS+ monitoring module works on its own or wirelessly with the defibrillator host, and also plugs into BeneVision N Series monitors when the patient reaches hospital.',
  glance: [
    ['Host screen', '9-inch touchscreen with gesture control, auto-brightness and Corning tough glass'],
    ['Monitoring module', 'N1 EMS+, with its own touchscreen. Works alone as a patient monitor or wirelessly with the host'],
    ['Scoring and warning', 'GCS, EWS, HEART and TBI warnings'],
    ['Options', 'Ultrasound, infrared ear thermometer, 12-lead ECG analysis'],
    ['Transport', 'Certified for demanding patient transport, with a range of docking options'],
    ['Hospital link', 'N1 EMS+ plugs into BeneVision N Series patient monitors']
  ],
  features: [
    'Modular design: the N1 EMS+ module can be left with the patient as a monitor while the host stays with the crew, or the two can work as one system.',
    'The module and host communicate wirelessly, so data is synchronised on the host’s large screen even when the module is at the bedside.',
    'A robust build for challenging environments, certified for demanding patient transport and compatible with a range of docking options.',
    'The first defibrillator to include a monitoring module that works with both defibrillators and patient monitors. When the patient is admitted, the N1 EMS+ plugs into a BeneVision N Series monitor for fast, simple data transfer.',
    'Supports GCS, EWS and HEART scoring, and TBI warnings for managing patients with traumatic brain injury.',
    'Add-ons include ultrasound, an infrared ear thermometer and 12-lead ECG analysis.',
    'The Rescue Triangle solution, shared with the BeneHeart D60 and D30, supports resuscitation quality from the resuscitation itself through to debriefing and training.'
  ],
  figures: [
    [P + 'defib-dx-module.jpg', 'The N1 EMS+ monitoring module docked between its two carry cases', 'The N1 EMS+ module with its carry cases.']
  ],
  notes: NOTE
});

/* ---------- Surgical: lights and operating tables ---------- */
const surgical = CATEGORIES.find((c) => c.id === 'surgical');
surgical.products.push(
  {
    slug: 'hyled-q6',
    name: 'HyLED Q6/Q6M',
    short: 'LED surgical light with an adjustable light field',
    tagline: 'Ceiling, wall, pendant or mobile surgical light, up to 160,000 lux.',
    image: P + 'hyled-q.jpg',
    imageAlt: 'A Mindray HyLED Q Series twin-head LED surgical light on a ceiling mount',
    summary: 'The Mindray HyLED Q6 is an LED surgical light that gives the surgical team a bright, natural-colour, cool light. The light field can be adjusted to suit the incision, and the light is designed to the latest irradiance limit in the IEC 60601-2-41 standard. The Q6M is the mobile version.',
    glance: [
      ['Central illuminance', 'Up to 160,000 lux'],
      ['Light field', 'Adjustable from 17 to 25 cm (170 to 250 mm at 1 m)'],
      ['Colour temperature', '4,350 K or 5,000 K'],
      ['Colour rendering', 'CRI (Ra) 99 and R9 97'],
      ['Depth of illumination', '1,400 mm at 20%, and 900 mm at 60%'],
      ['Shadow dilution', '100% with a tube, and 60% with one lateral mask'],
      ['Endo mode', 'Minimum intensity 8,000 lux'],
      ['Power', '35 W for all light sources'],
      ['Brightness', 'Smooth illuminance pattern that follows the sensitivity of the human eye (Weber’s Law)'],
      ['Irradiance', 'Designed to the IEC 60601-2-41 limit of 700 W/m²'],
      ['LED life', 'Up to 80,000 hours'],
      ['Mounting', 'Ceiling, wall or pendant, or the mobile Q6M']
    ],
    features: [
      'High illumination with a natural-colour, cool light for the surgical team.',
      'The light field can be adjusted from 17 cm to 25 cm to suit surgical incisions.',
      'Smooth brightness: the light follows the sensitivity of the human eye (Weber’s Law) when it is switched on.',
      'True colours, with a colour rendering index of up to 99, for accurate tissue differentiation.',
      'Cool and safe light, designed to meet the lower irradiance limit of 700 W/m² in the IEC 60601-2-41 standard.',
      'Touch buttons switch the light on and off, adjust brightness and change the field size. An optional sterilisable handle adjusts the intensity and position.',
      'Validated for cleaning with a range of disinfectants, and compatible with laminar airflow systems.',
      'Long-lasting LEDs, up to 80,000 hours, and anti-attenuation THERMO technology that compensates for LED ageing to keep the illumination stable.',
      'Mounts on the ceiling, on a wall or on a pendant. The HyLED Q6M is the mobile version, with four lockable wheels, a back-up battery and an optional handle for adjusting the illumination.'
    ],
    notes: 'Values are measured to IEC 60601-2-41. Central illuminance has a tolerance of -10% to 0.'
  },
  {
    slug: 'hyled-q2-q1',
    name: 'HyLED Q2/Q1',
    short: 'LED examination light',
    tagline: 'Reliable LED lighting for everyday clinical use.',
    image: P + 'hyled-q2-q1.jpg',
    imageAlt: 'The light head of a Mindray HyLED Q2 examination light, with its six LED lenses',
    summary: 'The Mindray HyLED Q2 and Q1 are LED examination lights. They use the LED technology of Mindray’s surgical lights to give bright, steady, cool light for patient examinations and everyday procedures, in a compact head that is easy to position.',
    glance: [
      ['Central illuminance', 'Q2: 70,000 lux. Q1: 60,000 lux (at 1 m)'],
      ['Light field', '170 mm at 1 m'],
      ['Colour temperature', '4,350 K'],
      ['Colour rendering', 'CRI (Ra) 99 and R9 97'],
      ['Depth of illumination', '1,500 mm at 20%, and 1,100 mm at 60%'],
      ['Power', '25 W for all light sources'],
      ['LED life', 'Up to 80,000 hours'],
      ['Mounting', 'Q2: ceiling, wall, pendant or mobile (Q2M). Q1: wall or mobile']
    ],
    features: [
      'For patient examination rooms, ICUs and recovery areas, outpatient and treatment rooms, and operating room induction areas.',
      'A light, compact head that is easy to position with little effort.',
      'Touch buttons for on and off and for the illumination level. An optional central handle adjusts the intensity and position directly.',
      'A one-piece light head with a smooth surface, to limit dirt build-up and the risk of cross-contamination.',
      'Validated for cleaning with a wide range of medical-grade disinfectants. An optional detachable handle can be sterilised.',
      'Long-lasting LEDs, up to 80,000 hours, with low power consumption and low maintenance.',
      'The HyLED Q2 mounts on the ceiling, on a wall or on a pendant, or comes as the mobile Q2M with four lockable wheels, an optional back-up battery and an optional handle. The HyLED Q1 is wall-mounted or mobile.'
    ],
    sections: [
      {
        id: 'configurations',
        kicker: 'Configurations',
        title: 'Fits the room you have',
        intro: 'The HyLED Q2 and Q1 come in several mounting options, so the light suits the room it is used in.',
        items: [
          ['HyLED Q2', 'Ceiling-mounted, wall-mounted, pendant-mounted, or the mobile Q2M.'],
          ['HyLED Q1', 'Wall-mounted, or a mobile version.'],
          ['Mobile versions', 'Both roll on wheels that lock. The Q2M can also have a back-up battery.']
        ],
        figures: [
          [P + 'hyled-q2-ceiling.jpg', 'A Mindray HyLED Q2 examination light on a ceiling mount with a jointed arm', 'The HyLED Q2, ceiling-mounted.'],
          [P + 'hyled-q1-head.jpg', 'The light head of a Mindray HyLED Q1 examination light with its handle', 'The HyLED Q1 light head, with the optional handle.'],
          [P + 'hyled-q1-mobile.jpg', 'A Mindray HyLED Q1 mobile examination light on a four-castor base', 'The mobile HyLED Q1, on lockable wheels.']
        ]
      }
    ],
    notes: 'Values are measured to IEC 60601-2-41. Central illuminance has a tolerance of 10% either way.'
  },
  {
    slug: 'hybase-v5-v3',
    name: 'HyBase V5 Pro, V5 and V3',
    short: 'Operating tables for every discipline',
    tagline: 'Operating tables for general surgery, with a V5 Pro height as low as 495 mm.',
    image: P + 'hybase-v5.jpg',
    imageAlt: 'A Mindray HyBase V5 operating table with a black padded top on a grey base',
    summary: 'The HyBase V5 Pro, V5 and V3 are Mindray operating tables for a wide range of surgical disciplines. The V5 Pro has a much lower table height for neurosurgery and minimally invasive surgery, and the V3 is an economical choice that still makes patient positioning quick.',
    glance: [
      ['Models', 'HyBase V5 Pro, V5 and V3'],
      ['V5 Pro table height', '495 mm, for neurosurgery and minimally invasive surgery'],
      ['Remote control', 'Optional wireless Bluetooth remote control'],
      ['Controls', 'Smart backlit keypad, and a Flex/Reflex function']
    ],
    features: [
      'HyBase V5 Pro: a much lower table height of 495 mm, designed for neurosurgery and minimally invasive surgery, with a more user-friendly base cover and a more convenient wireless remote control.',
      'HyBase V5: designed for a better clinical scenario, with a user-friendly base cover and a convenient wireless remote control.',
      'HyBase V3: designed for increasingly complex surgical settings, it takes little effort and time to position the patient safely and comfortably, at an economical price.',
      'An optional wireless Bluetooth remote control with clear icons controls functions from away from the sterile area.',
      'A Flex/Reflex function, and a smart backlit keypad that makes the table easy to operate.'
    ]
  }
);

/* ---------- Minimally invasive surgery ---------- */
const mis = CATEGORIES.find((c) => c.id === 'minimally-invasive-surgery');
// Put the camera systems together, then the energy and other items already listed.
const hs = mis.products.findIndex((p) => p.slug === 'hs-50f');
mis.products.splice(hs, 0,
  {
    slug: 'hypixel-ux7',
    name: 'HyPixel UX7',
    short: 'Endoscope camera system with 4K, NIR and 3D',
    tagline: '4K, near-infrared fluorescence and 3D in one endoscope camera system.',
    image: P + 'ux7.jpg',
    imageAlt: 'The Mindray HyPixel UX7 endoscope camera system on its trolley, with a 4K fluorescence image on the monitor',
    summary: 'The HyPixel UX7 is the most capable system in Mindray’s UX Series of endoscope cameras. It combines 4K imaging with near-infrared (NIR) fluorescence and 3D, as an all-in-one imaging platform for the operating room, with configurations for different departments.',
    glance: [
      ['Imaging', '4K, NIR fluorescence and 3D'],
      ['System', 'Light source, rigid endoscope, sensor, image algorithm and monitor on one platform'],
      ['Departments', 'Configurations for multiple surgical departments'],
      ['Fluorescence', 'Signal capture sensitivity down to nmol levels, with eFlo stabilisation and pixel-level fusion with white light'],
      ['Vessel view', 'Tone enhancement to see through the mucosal vascular network']
    ],
    features: [
      'eFlo stabilisation algorithm reproduces the distribution of the contrast agent and avoids signal loss from changes in distance and angle, so boundaries stay consistent.',
      'Pixel-level fusion: strict control of assembly keeps the white light and fluorescence images aligned pixel by pixel, so the fluorescence image keeps the texture detail of white light.',
      'Tone enhancement filters the image to see through the mucosal vascular network and tell abnormal vessels apart.',
      'Very high fluorescence sensitivity, from optimising both the excitation and imaging paths: signal capture down to nmol levels, to help detect low-dose micro-metastases, with greater penetration at the same dose.',
      'Built on Mindray’s own research and development across the whole chain, from light source and optics to sensor and image algorithm.',
      'Brings 4K, fluorescence and 3D technologies together to improve imaging performance and the operating experience in complex procedures.',
      'Supports real-time navigation and accurate display of the structure inside the cavity.',
      'Different configurations suit different departments, as one imaging platform for the operating room.'
    ]
  },
  {
    slug: 'hypixel-ux3',
    name: 'HyPixel UX3',
    short: 'Endoscope camera system with 4K',
    tagline: '4K endoscope camera system with fluorescence imaging.',
    image: P + 'ux3.jpg',
    imageAlt: 'The Mindray HyPixel UX3 endoscope camera system on its trolley, with a surgical image on the monitor',
    summary: 'The HyPixel UX3 is a 4K endoscope camera system in Mindray’s UX Series. Autofocus, automatic scene recognition and the image algorithm work together for a high-quality image, and fluorescence imaging helps show lesions and stained boundaries.',
    glance: [
      ['Imaging', '4K, with fluorescence imaging'],
      ['System', 'Light source, rigid endoscope, camera head, image algorithm, customised monitor and 4K recording'],
      ['Image tools', 'AutoFocus, automatic scene recognition and an intelligent image algorithm'],
      ['Exposure', 'Smart exposure and automatic dimming of the light source'],
      ['Image processing', 'Homogeneous brightness, detail enhancement and colour enhancement']
    ],
    features: [
      'Smart exposure: the system identifies different areas of the scene and matches the exposure parameters, so there is no need to switch department modes by hand. This covers small-diameter scopes such as a hysteroscope and laparoscope scenes.',
      'Automatic dimming adjusts the light source intensity in real time to the exposure the current image needs.',
      'Image post-processing algorithms make up for uneven lighting, local overexposure and thick fog, for clear, structured, layered images even in extreme conditions.',
      'A new hardware platform with new software algorithms for a clear step up in image quality.',
      'AutoFocus, automatic scene recognition and the intelligent image algorithm work together to give a high-quality image.',
      'Fluorescence imaging helps make hidden lesions and stained boundaries visible, for more accurate surgical navigation.',
      'Part of the UX Series, a platform designed to keep developing over time.'
    ]
  },
  {
    slug: 'hypixel-ux1',
    name: 'HyPixel UX1',
    short: 'Endoscope camera system with autofocus',
    tagline: 'Entry endoscope camera system with one-touch autofocus.',
    image: P + 'ux1.jpg',
    imageAlt: 'The Mindray HyPixel UX1 endoscope camera system on its trolley, with a surgical image on the monitor',
    summary: 'The HyPixel UX1 is the entry system in Mindray’s UX Series of endoscope cameras. It focuses automatically with one touch, recognises the scene, and adjusts exposure and brightness for you, so the surgeon can concentrate on the operation.',
    glance: [
      ['Focus', 'AutoFocus with one touch'],
      ['Scene recognition', 'Automatic, including small-diameter scopes such as a hysteroscope and laparoscope scenes'],
      ['Brightness', 'Smart exposure and automatic dimming of the light source'],
      ['Platform', 'Part of Mindray’s UX Series endoscope camera systems']
    ],
    features: [
      'Smart exposure identifies different areas of the scene and matches the exposure parameters, with no need to switch department modes by hand.',
      'AutoFocus: the optical design, mechanical structure and the image chip’s computing power give precise, quick focusing, so there is less manual adjustment.',
      'Automatic scene recognition with smart exposure: the system identifies the scene, such as a small-diameter scope or a laparoscope, and matches the exposure without switching modes by hand.',
      'Automatic dimming adjusts the light source in real time to suit the exposure the image needs.'
    ]
  },
  {
    slug: 'ep300',
    name: 'EP300',
    short: 'Electrosurgical platform',
    tagline: 'Electrosurgical platform that adjusts energy to the tissue 2,000 times a second.',
    image: P + 'ep300.jpg',
    imageAlt: 'The Mindray EP300 electrosurgical platform on a trolley',
    summary: 'The EP300 is a Mindray electrosurgical platform. Its algorithms regulate energy in real time to match the tissue, and compensate for losses in the instrument and cable, so the energy delivered stays as set.',
    glance: [
      ['Energy control', 'Real-time regulation based on tissue characteristics'],
      ['Compensation', 'Compensates for transmission loss and ageing attenuation'],
      ['Sockets', 'Monopolar and bipolar sockets for a range of plug types; two monopolar sockets and one bipolar socket'],
      ['Screen', '8-inch LCD touch screen, 1024 × 768'],
      ['Algorithms', 'Signals collected 20 million times a second, with energy regulated 2000 times a second'],
      ['Neutral electrode', 'Adult or neonatal types, split or non-split'],
      ['Supplied with', 'Generator, and a single-pedal and a double-pedal footswitch for HF instruments']
    ],
    features: [
      'An 8-inch LCD touch screen where one tap switches mode or adjusts power.',
      'Every instrument socket shows whether an instrument is in position and whether it is working.',
      'A one-key recovery button restores the settings the instruments had before the last shutdown.',
      'Settings can be preset and saved under names of your choice, so each surgeon’s preferred configuration is quick to select.',
      'The precise regulation algorithm collects signals 20 million times a second and regulates energy 2000 times a second, so energy follows the tissue as it changes and cuts smoothly through different tissues.',
      'Supports adult or neonatal neutral electrodes, and split or non-split types.',
      'A USB port for system upgrades.',
      'Precise energy control: energy is regulated in real time to the characteristics of the tissue, for smooth cutting of different tissues with an HF instrument.',
      'Energy compensation: the algorithm compensates for transmission loss and is not affected by ageing of the instrument, so the output stays at the value that was set.',
      'Compatible with a range of monopolar and bipolar plugs, including banana and coaxial types.'
    ]
  }
);

// Listed from the highest specification down, then the insufflator. The energy platforms are a subcategory with their own heading.
const MIS_ORDER = ['hypixel-ux7', 'hypixel-ux5', 'hypixel-ux3', 'hypixel-ux1', 'hs-50f', 'up700', 'ep300'];
mis.products.sort((x, y) => MIS_ORDER.indexOf(x.slug) - MIS_ORDER.indexOf(y.slug));
mis.subcategories = [{ id: 'energy', title: 'Energy products', intro: 'Mindray energy platforms for surgery: the high-end UP700 and the EP300.', slugs: ['up700', 'ep300'] }];
mis.description = 'Mindray HyPixel endoscope camera systems, the HS-50F insufflator and the UP700 and EP300 energy platforms, from Connected Healthcare Systems.';

/* ---------- Pendants: the R80 for intensive care ---------- */
const pendants = CATEGORIES.find((c) => c.id === 'pendants');
pendants.description = 'Mindray HyPort medical supply pendants for operating theatres and intensive care, from Connected Healthcare Systems.';
pendants.intro = 'Mindray HyPort medical supply units: pendants that bring power, gas and equipment support to the operating theatre and the intensive care unit.';
pendants.products.push({
  slug: 'hyport-r80',
  name: 'HyPort R80',
  short: 'Medical supply unit for intensive care',
  tagline: 'Ceiling-mounted bridge pendant for the intensive care bed space.',
  image: P + 'hyport-r80.jpg',
  imageAlt: 'The Mindray HyPort R80: a ceiling-mounted beam with a light, carrying a supply column with outlets and shelves at each end',
  summary: 'The HyPort R80 is a Mindray medical supply unit for the ICU. A ceiling-mounted beam carries a supply column on each side of the bed space, to organise devices around the patient and keep the space beside the bed clear.',
  glance: [
    ['Setting', 'Intensive care'],
    ['Design', 'Ceiling-mounted beam with supply columns that slide and rotate'],
    ['Beam length', '2,200, 2,500, 2,800 or 3,100 mm, with custom lengths on request'],
    ['Beam thickness', '210 mm'],
    ['Column load', 'Up to 120 kg, or 100 kg with a swivel arm'],
    ['Column movement', '340° rotation and 410 mm of travel, with pneumatic brakes'],
    ['Outlets', 'Up to 60 on a 1,000 mm column'],
    ['Gases', 'Oxygen, nitrous oxide, compressed air, vacuum and AGSS (anaesthetic gas scavenging)'],
    ['Data outlets', 'HDMI, BNC, VGA, DVI-D, S-Video and RJ11/RJ45'],
    ['Examination light', 'Optional: up to 10,000 lux at 1 m, 4,000 K, in five levels'],
    ['Oxygen monitoring', 'Optional'],
    ['Standards', 'EN 60601-1, EN 60601-1-2 and EN ISO 11197']
  ],
  features: [
    'Columns slide along the beam and rotate, so equipment can be placed where the bed space needs it. Pneumatic brakes hold the column steady.',
    'Six-sided columns, with power outlets above and gas outlets below, at least 200 mm apart.',
    'Devices are grouped by zone, with infusion pumps and feeding pumps kept apart so they are easy to tell from each other.',
    'Cable management for pump power cables, patient leads and bedside devices, to help prevent plugging errors.',
    'Infection control: a screwless design and an antimicrobial coating on the beam.',
    'Optional circadian lighting that follows the pattern of daylight from 5:00 to 20:30, with examination, reading and night navigation lights.',
    'Optional oxygen concentration monitoring, 24 hours a day, with audible and visual alarms.',
    'Optional folding shelf for a portable ventilator, and storage for a bag-valve-mask within easy reach.',
    'Suits single-bed, two-bed and open-plan ICU layouts.'
  ],
  notes: NOTE
});

/* ---------- Radiology: a new area ---------- */
export const RADIOLOGY = {
  id: 'radiology',
  dir: 'radiology',
  hubFile: 'radiology.html',
  title: 'Radiology',
  brand: 'Mindray',
  description: 'Mindray digital and mobile radiography: the DigiEye U Series, DigiEye 350, DigiEye 330 and MobiEye 700, from Connected Healthcare Systems.',
  intro: 'Mindray X-ray systems, from room-based digital radiography to a mobile unit for the bedside, supplied and supported by our New Zealand team.',
  products: [
    {
      slug: 'digieye-u-series',
      name: 'DigiEye U Series',
      short: 'Ceiling-mounted digital radiography system',
      tagline: 'Premium ceiling-mounted digital X-ray with auto positioning and built-in quality control.',
      image: P + 'digieye-u.jpg',
      imageAlt: 'The Mindray DigiEye U Series: a ceiling-mounted X-ray tube head on overhead rails, with a vertical stand and a table',
      summary: 'The DigiEye U Series is Mindray’s premium ceiling-mounted digital radiography system. It combines free movement of the tube head with stitching across as well as along the body, guidance for staff and patient, and quality control from positioning to statistics.',
      glance: [
        ['Mounting', 'Ceiling-mounted'],
        ['Detector', 'New generation Mindray flat panel detector with 100 µm pixels'],
        ['Stitching', 'VaStitch: images can be stitched wider as well as longer'],
        ['Exposure control', 'MatriX AEC, with a 12-field ion chamber'],
        ['Positioning', 'Motorised tilting tube head and one-button auto positioning'],
        ['Patient guidance', 'Collimator projection and voice guidance'],
        ['Paediatric chest', 'ResShutter respiratory gating'],
        ['Design award', 'iF Design Award 2025']
      ],
      features: [
        'VaStitch extends stitching from a line to an area, for a larger view that supports examinations of scoliosis and of patients with a higher BMI.',
        'ResShutter respiratory gating detects a child’s breathing and triggers the exposure at the intended moment, to improve paediatric chest images.',
        'A smart positioning assistant gives real-time positioning guidance, with QC protocols you can adapt to your workflow. It can also be used for staff training.',
        'Smart image quality assessment grades images against standards you set, flags low-quality items and suggests improvements.',
        'QC statistics help the department manage and improve quality.',
        'A 100 µm pixel flat panel detector, for finer tissue detail.',
        'MatriX AEC, developed by Mindray, uses a 12-field ion chamber matrix for wider anatomy coverage and precise dose control.',
        'A remote control panel for one-button auto positioning, and a control box with voice communication to the patient.',
        'A glove-friendly touch control handle, and a breathing ambient light for a calmer examination.',
        'Examinations on a wheelchair or stretcher, to reduce the need to transfer the patient.',
        'Dedicated orthopaedic positioning kits.'
      ],
      sections: [
        {
          id: 'interaction',
          kicker: 'Examination',
          title: 'Positioning and control',
          intro: 'The DigiEye U Series is designed around the people in the room: the radiographer at the tube head, stand and workstation, and the patient being positioned.',
          items: [
            ['Free positioning', 'The tube head moves in all directions, from standard positions to free positioning for specialised examinations.'],
            ['Patient guidance', 'Projection and voice guidance show and tell the patient how to stand or lie.'],
            ['Three interaction centres', 'Controls and information at the tube head, the vertical stand and the workstation.']
          ],
          figures: [
        [P + 'digieye-u-positioning.jpg', 'A radiographer positioning a seated patient on the table under the ceiling-mounted tube head', 'Positioning a patient on the table.'],
        [P + 'digieye-u-stand.jpg', 'A radiographer using the touchscreen on the vertical stand while a patient stands at the detector', 'The interaction centre on the vertical stand.'],
        [P + 'digieye-u-vastitch.jpg', 'Diagram comparing traditional stitching, which only lengthens the image, with VaStitch, which also widens it', 'VaStitch compared with traditional stitching.']
          ]
        }
      ],
      notes: NOTE
    },
    {
      slug: 'digieye-350',
      name: 'DigiEye 350',
      short: 'Digital radiography system',
      tagline: 'Room-based digital X-ray with remote positioning and a 12.3-inch touchscreen.',
      image: P + 'digieye-350.jpg',
      imageAlt: 'The Mindray DigiEye 350 digital radiography system, with a wall stand, an X-ray tube column and a floating table',
      summary: 'The DigiEye 350 is a digital radiography system built for simple operation and an efficient workflow. The tube and detector can be moved by RF remote control, and a 12.3-inch touchscreen and a workstation console keep the examination moving.',
      glance: [
        ['Positioning', 'RF remote control that works even from the console room; tube and detector synchronise in both directions'],
        ['Detector', 'Mobile flat panel detector'],
        ['Stitching', 'iStitch automatic stitching function (optional)'],
        ['Table', 'One-piece floating table, with a floor track that carries more than 170 kg'],
        ['Touchscreen', '12.3-inch multi-touch screen'],
        ['Workstation', 'Console workstation, with an optional dedicated diagnostic monitor'],
        ['Generator', 'High-frequency generator, 40 to 150 kV, with manual, AEC and mAs exposure modes; power options across the series from 30 kW to 65 kW'],
        ['Anatomical programs', '1000 preset positions (APR) with a body position diagram'],
        ['Detector sizes', '35 × 43 cm or 43 × 43 cm flat panel, a-Si with a CsI scintillator, 140 µm pixels, 16-bit'],
        ['Detector use', 'Wireless or wired, IP54, about 850 exposures or 4 hours per charge, automatic charging in the holder'],
        ['Detector sharing', 'M-Share lets a detector be shared between Mindray X-ray devices'],
        ['Acquisition computer', 'Windows 10, 23.8-inch screen (dual screen optional), DROC exam software'],
        ['Connectivity', 'DICOM 3.0 (worklist, storage, print, MPPS, query/retrieve); PACS, HIS and RIS connection'],
        ['Dose', 'DAP (dose area product) measurement shown in the software']
      ],
      features: [
        'A streamlined design for better efficiency.',
        'A 1000-position anatomical program (APR) library with a body position diagram, exposure parameters that can be adjusted and saved, and common positions that can be set up by your team.',
        'Paediatric exam protocols for newborns to six-year-olds, divided by age, with positioning that adapts to the patient’s age.',
        'The Levels image algorithm offers detail enhancement, noise suppression and tissue equalisation, and the workstation has a full set of review tools (window level, zoom, rotate, measure, annotate, mirror and more).',
        'DROC exam software with emergency, manual and barcode registration, worklist query, multiple PACS nodes, data backup and user permission levels.',
        'Remote support: remote upgrade, fault diagnosis and remote desktop assistance. MiCo+ lets staff view DICOM images on a PC or phone, comment and share, and supports remote training.',
        'A wall stand, a motorised or manual tube support, and a floating table with a table top that carries up to 250 to 275 kg, depending on the table.',
        'Movement is controlled by an RF remote, even from the console room, and the tube and detector follow each other in both directions.',
        'A mobile flat panel detector for greater versatility, with an optional iStitch automatic stitching function.',
        'A one-piece moulded floating table that makes positioning easier, on a floor track that carries more than 170 kg.',
        'A 12.3-inch multi-touch screen with an adaptive interface. Operation stays in step with the workstation, and images can be reviewed and adjusted after exposure.',
        'A workstation console with an easy workflow, and an optional dedicated diagnostic monitor for easier diagnosis.'
      ],
      figures: [
        [P + 'digieye-350-console.jpg', 'A radiographer at the DigiEye 350 workstation reviewing a chest X-ray, with the exposure switch in front', 'The workstation console.']
      ],
      notes: NOTE
    },
    {
      slug: 'digieye-330',
      name: 'DigiEye 330',
      short: 'Digital radiography system',
      tagline: 'Room-based digital X-ray with long and short floor track options.',
      image: P + 'digieye-330.jpg',
      imageAlt: 'The Mindray DigiEye 330 digital radiography system, with a wall stand and a floor-mounted tube column over a table',
      summary: 'The DigiEye 330 is a digital radiography system with a streamlined design, suited to a range of clinical settings. A console workstation gives a simple workflow, with an optional dedicated diagnostic monitor.',
      glance: [
        ['Design', 'Streamlined, for diverse clinical settings'],
        ['Workstation', 'Console workstation, with an optional dedicated diagnostic monitor'],
        ['Table', 'Separate patient table design, with a stainless steel footrest'],
        ['Generator', 'High-frequency generator, 40 to 150 kV, with manual, AEC and mAs exposure modes; power options across the series from 30 kW to 65 kW'],
        ['Anatomical programs', '1000 preset positions (APR) with a body position diagram'],
        ['Detector', 'Flat panel in 35 × 43 cm or 43 × 43 cm sizes, wireless or wired, IP54, shared between Mindray X-ray devices with M-Share'],
        ['Connectivity', 'DICOM 3.0; PACS, HIS and RIS connection; remote reporting']
      ],
      features: [
        'A streamlined design that improves efficiency.',
        'Suitable for diverse clinical settings, with long and short floor track options.',
        'Handling details: a half-ring Bucky handle, a CNC aluminium alloy knob and a 360° touch-unlockable handle, with flat, smooth, streamlined edges.',
        'A patient table that is separate from the stand, with a stainless steel footrest.',
        'Remote connectivity: real-time streaming consultation, training and education, and one-click image upload and remote reporting.',
        'The same imaging software as the DigiEye 350: a 1000-position anatomical program library, paediatric protocols for newborns to six-year-olds, the Levels image algorithm and DICOM 3.0 connection.',
        'A workstation console with a user-friendly workflow, and an optional dedicated diagnostic monitor for easier diagnosis.'
      ],
      notes: NOTE + ' The DigiEye 350 has a fuller feature set than the DigiEye 330.'
    },
    {
      slug: 'mobieye-700',
      name: 'MobiEye 700',
      short: 'Mobile radiography system',
      tagline: 'Mobile X-ray for the bedside, ED and theatre.',
      image: P + 'mobieye-700.jpg',
      imageAlt: 'The Mindray MobiEye 700 mobile radiography system, a trolley with a bionic arm and tube head',
      summary: 'The MobiEye 700 is a mobile radiography system for the bedside, the emergency department and theatre. A bionic manipulator and intelligent speed regulation make it easy to move, and Mindray’s own wireless detector can be shared with the DigiEye range.',
      glance: [
        ['Movement', 'Bionic manipulator with intelligent speed regulation and a choice of control modes'],
        ['Power', 'Dual-mode power management and rapid charging'],
        ['Safety', 'Anti-collision design, detector security technology and an exposure status LED indicator'],
        ['Detector', 'Mindray-designed 5G wireless detector: liquid and dust resistant, lighter and slimmer'],
        ['Applications', 'Includes paediatric and orthopaedic examinations'],
        ['DR family', 'Detector can be shared within the Mindray DR family']
      ],
      features: [
        'A bionic manipulator with intelligent speed regulation and multiple control modes, for the widest examination coverage.',
        'Strong battery capacity, dual-mode power management and rapid charging, with patented power transmission technology to extend the life of the power system.',
        'Safety design: anti-collision protection, detector security technology and an LED that shows the exposure state, with automatic or manual motion modes.',
        'Mindray’s own detector: proven image quality, resistant to liquid and dust, and lighter and slimmer, for paediatric and orthopaedic use.',
        'A 5G wireless detector that can be shared with other systems in the DigiEye family.'
      ],
      notes: NOTE
    }
  ]
};
CATEGORIES.push(RADIOLOGY);

/* ---------- Patient monitoring: central monitoring, wearables and apps ---------- */
GROUPS.push({
  id: 'connected',
  title: 'Central monitoring, wearables and apps',
  blurb: 'Central stations, a wearable monitor, integration software and mobile apps that bring patient data together.'
});
PRODUCTS.push(
  {
    slug: 'mwear',
    group: 'connected',
    name: 'mWear',
    short: 'Wearable patient monitor',
    tagline: 'Wearable monitor for patients who are up and moving.',
    image: M + 'mwear.jpg',
    imageAlt: 'The Mindray mWear wearable patient monitor kit: a wrist device, ring SpO2 sensor, ECG leadwires, a blood pressure cuff and a charging base, with a central station display behind',
    summary: 'The Mindray mWear is a wearable patient monitor for wards and recovery, so patients can be monitored comfortably while they move around. It measures several vital signs, uses a ring sensor for SpO₂, and sends data wirelessly to the central monitoring system.',
    glance: [
      ['Wear', 'Wearable device with complete wireless interconnection'],
      ['SpO₂', 'Ring sensor, so normal hand movement is comfortable'],
      ['Parameters', 'Multi-parameter monitoring, plus exercise and sleep time'],
      ['Patient states', 'Recognises falling, exercise, sleep and rest'],
      ['Motion', 'Patented anti-motion algorithm to reduce motion artefact'],
      ['Durability', 'IP22 water resistance; resists 48 kinds of disinfectant']
    ],
    features: [
      'Comfortable to wear and fully wireless, so patients can move freely while they are monitored.',
      'A ring SpO₂ sensor that allows normal hand movement with greater comfort.',
      'Multi-parameter monitoring with a patented anti-motion algorithm, which Mindray developed to improve accuracy when the patient moves.',
      'Health parameters based on clinical evidence: exercise and sleep time, and recognition of four patient states (fall, exercise, sleep and rest).',
      'Built for clinical use: IP22 water resistance, and resistance to 48 kinds of disinfectant.',
      'A smoother workflow in three areas: getting the patient ready for monitoring, monitoring the patient, and charging and managing the devices.'
    ],
    figures: [
      [M + 'mwear-kit.jpg', 'The mWear wrist device, ring SpO2 sensor and ECG leadwires laid out with the charging base and blood pressure cuff', 'The mWear kit.']
    ],
    notes: NOTE
  },
  {
    slug: 'benevision-cms',
    group: 'connected',
    name: 'BeneVision CMS',
    short: 'Central monitoring system',
    tagline: 'Central station that shows every networked monitor in one place.',
    image: M + 'benevision-cms.jpg',
    imageAlt: 'A Mindray BeneVision central monitoring workstation with two screens showing the vital signs of many patients',
    summary: 'The BeneVision Central Monitoring System (CMS) is a scalable system that stores patient data from networked medical devices and records, and shows it on workstations, viewers and smartphones, for continuous clinical surveillance.',
    glance: [
      ['Server', 'Physical or virtual, from one department to a whole hospital'],
      ['Capacity', 'One server supports up to 32 workstations, 128 monitoring devices and 2000 VS 9 vital signs monitors'],
      ['Data kept', '240 hours of full-disclosure waveforms and trends; 48-hour backfilling'],
      ['Viewing', 'Workstations, ViewStations, CMS Viewer on a PC, and the CMS Mobile app on iOS or Android'],
      ['Third-party devices', 'Through the BeneLink module'],
      ['Integration', 'Two-way ADT and EPR links with the eGateway'],
      ['Station types', 'Central Station, WorkStation (interactive), ViewStation (view only) and CMS Viewer, combined as needed'],
      ['Display', 'Up to 4 waveforms per patient on the main screen, and up to 11 for one patient in detail'],
      ['Review', 'ST graphics, full disclosure, ABPM analysis and 12-lead ECG reports, plus historic review of discharged patients'],
      ['Security', 'Enterprise encryption, password policies, application whitelisting and mirrored hard disks']
    ],
    features: [
      'Four components that can be combined in any way to suit the unit: the Central Station at the nurse station (admit and discharge patients, manage alarms, highest management authority), the WorkStation for a care group or supervisor, the ViewStation for a shared view, and the CMS Viewer on a phone, tablet or laptop.',
      'A WorkStation lets staff adjust settings such as alarm limits, and the change is synchronised with the bedside monitor and the Central Station.',
      'A ViewStation can be placed anywhere a shared view helps, such as a doctors’ lounge or a corridor. It shows synchronised real-time waveforms and alarms, has an optional touchscreen, and can show patients admitted to different Central Stations.',
      'Telemetry patients can be located: real-time and historical location information helps find a patient when needed.',
      'Review tools help clinicians check the history: ST graphics that show the change from baseline, full disclosure, ABPM analysis reports that can be printed, and 12-lead ECG reports in a standard format that can feed an ECG management system.',
      'Information from integrated devices such as ventilators sits alongside the monitor data, so everything for the patient is in one place.',
      'Works across Mindray’s monitoring range, from vital signs monitors to the BeneVision N Series and TM80 telemetry, with the same style of interface across them.',
      'Built on a standard three-layer network with DNS and DHCP, so it fits into your existing infrastructure. Quality-of-service support protects data transfer when the network is congested.',
      'Continuous, real-time access to patient monitoring data, across wireless transport solutions, patient monitors, telemetry transmitters and third-party devices connected through BeneLink.',
      'A server that can be installed locally in one department or virtually on existing hospital servers, and scaled across the hospital.',
      'Safe, secure central storage, with encryption to protect against cybersecurity threats.',
      'High-availability server clustering for resilience, and a 48-hour backfilling mechanism so patient data is not lost.',
      'One server supports up to 32 workstations, 128 monitoring devices and 2000 VS 9 vital signs monitors, and keeps 240 hours of full-disclosure waveforms and trend data.',
      'Workstations let users view, edit and interact with networked monitors. The CMS Viewer gives remote access from a PC or laptop, and the CMS Mobile app shows real-time data on a smartphone.',
      'Clinical assistive applications help caregivers make quick, confident decisions.',
      'With the eGateway, two-way communication with ADT and third-party electronic patient record systems.'
    ],
    notes: NOTE
  },
  {
    slug: 'egateway',
    group: 'connected',
    name: 'eGateway',
    short: 'Integration with the electronic health record',
    tagline: 'Connects Mindray monitors to the patient record and hospital systems over HL7.',
    image: M + 'egateway.jpg',
    imageAlt: 'A clinician reviewing patient information on a laptop',
    summary: 'The Mindray eGateway is the integration engine that links Mindray monitoring, vital signs, telemetry and anaesthesia systems with hospital ADT, clinical information, electronic medical record and alarm management systems, using standard HL7 and IHE profiles.',
    glance: [
      ['Standards', 'HL7 versions 2.1 to 2.6, including the IHE PCD profile'],
      ['Scale', 'Three configurations, from a single department to a multi-hospital enterprise'],
      ['Backfill', 'Accepts up to 48 hours of backfill data and passes it to the record'],
      ['Data', 'Admissions, discharges and transfers, parameter results, alarms, electronic documents and waveforms'],
      ['Connects', 'Patient monitors, vital signs monitors, telemetry and anaesthesia']
    ],
    features: [
      'A single route for data between Mindray solutions and hospital information systems.',
      'Supports HL7 versions 2.1 to 2.6 including the IHE PCD profile, and several Mindray monitoring types: patient monitors, vital signs, telemetry and anaesthesia.',
      'Accepts up to 48 hours of backfill data from Mindray devices and passes it to the electronic record, so the patient record is complete.',
      'Takes its time from the hospital network, and applies it across the Mindray solution.',
      'A standard ADT interface for simpler admission and more accurate, positive patient identification.',
      'A results interface for periodic vitals, a document interface that removes the need to print (real-time and historical reports go to the record electronically), and a spot-check interface for vital signs monitors.',
      'Optional interfaces for alarm alerts with vitals and a waveform snippet, and for real-time high-resolution distribution of vitals, waveforms and alarms.'
    ],
    notes: NOTE
  },
  {
    slug: 'mobile-viewer',
    group: 'connected',
    name: 'Mobile Viewer',
    short: 'Patient data on a smartphone',
    tagline: 'Phone app for viewing monitor, pump and ventilator data.',
    image: M + 'mobile-viewer.jpg',
    imageAlt: 'A clinician holding a smartphone that shows patient vital signs, with a central monitor behind',
    summary: 'Mobile Viewer is a mobile app for Android and iOS that shows information from Mindray bedside monitors, infusion systems and ventilators, so clinical staff can keep an eye on the patients in their department in real time.',
    glance: [
      ['Platforms', 'Android and iOS'],
      ['Shows', 'Vital signs, ventilator waveforms, medication information, 12-lead reports, alarm events and history'],
      ['Devices', 'Mindray bedside monitors, infusion systems and ventilators']
    ],
    features: [
      'Works on Android and iOS phones.',
      'Shows information from Mindray bedside monitors, infusion systems and ventilators in one app.',
      'Staff can view vital signs, ventilator waveforms, medication information, 12-lead reports, alarm events and historical data.'
    ],
    notes: NOTE
  },
  {
    slug: 'alarmguard',
    group: 'connected',
    name: 'AlarmGUARD',
    short: 'Alarm management app',
    tagline: 'Android app that receives and forwards patient alarms.',
    image: M + 'alarmguard.jpg',
    imageAlt: 'A clinician holding a handheld Android device that shows a list of patient alarms',
    summary: 'AlarmGUARD is an alarm management app for Android. It shows real-time device data from the Mindray Central Monitoring System and receives and forwards alarms, to help reduce alarm fatigue and make alarm handling quicker.',
    glance: [
      ['Platform', 'Android'],
      ['Source', 'Mindray Central Monitoring System'],
      ['Functions', 'Receive, forward and view alarms'],
      ['Set-up', 'Customised through configuration of the back-end service']
    ],
    features: [
      'Shows real-time device data from the Mindray Central Monitoring System on an Android device.',
      'Receives and forwards alarms, so they reach the right clinician.',
      'The back-end service can be configured for your clinical alarm management, so staff can receive, forward and view alarms.',
      'Aims to reduce alarm fatigue, speed up alarm handling and support patient safety.'
    ],
    notes: NOTE
  }
);
