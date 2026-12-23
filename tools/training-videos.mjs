// Training videos shown on the education pages (education/<slug>/). Copied from the training pages on the current
// chsnz.co.nz site. The player is not loaded until the visitor presses play (see js/site.js, "Training videos").
//   host: 'vimeo' | 'youtube'      id: the video id      hash: Vimeo's ?h= value, for unlisted videos (optional)
// Thumbnails are saved in assets/img/training/ as <v|y>-<id>.jpg by tools/fetch-training-thumbs.mjs.
// Programmes with no videos on the current site (Mindray A9 and Vocera) are left out: Vocera's videos are hosted on Wix.
const v = (id, title, hash) => ({ host: 'vimeo', id, title, ...(hash ? { hash } : {}) });
const y = (id, title) => ({ host: 'youtube', id, title });

export const TRAINING = {
  'mindray-vs9': [
    { items: [
      v('512569377', 'Part 1: Device overview', '72f644f27c'),
      v('512572130', 'Part 2: Acquiring vital signs')
    ] }
  ],
  'patient-monitoring': [
    { heading: 'BeneVision N Series', note: 'For teams already using N Series monitors. Ask us about training for the V Series.', items: [
      v('411045438', 'Part 1: Device overview'),
      v('411058286', 'Part 2: Screen navigation'),
      v('411030327', 'Part 3: Quick keys'),
      v('411045577', 'Part 4: Alarm management')
    ] },
    { heading: 'ePM Series', items: [
      v('404993033', 'Part 1: Overview'),
      v('404644068', 'Part 2: Screen navigation'),
      v('404971123', 'Part 3: Quick keys'),
      v('405043297', 'Part 4: Alarm management')
    ] }
  ],
  'mindray-aed': [
    { heading: 'BeneHeart D1 Pro', items: [
      v('486821407', 'Part 1: Device overview'),
      v('486822675', 'Part 2: Testing'),
      v('486823307', 'Part 3: AED mode'),
      v('486823766', 'Part 4: Manual mode')
    ] },
    { heading: 'BeneHeart C1A and C2', items: [
      v('683367577', 'How to use the C1A AED'),
      v('696513046', 'Device assembly'),
      v('696514068', 'Device overview')
    ] }
  ],
  'mindray-ventilator': [
    { heading: 'Mindray SV800', note: 'For teams already using the SV800. Ask us about training for the SV900 and SV700.', items: [
      y('W53qkaaBeaU', 'Overview'),
      y('W_4hp91vkdY', 'Setup and testing'),
      y('DnHiAuFL25Q', 'Display interface')
      // The SV800 "Tools" video (8vS4ulGjp74) is on the old site but has been removed from YouTube, so it is left out.
    ] }
  ],
  'mindray-ecg': [
    { heading: 'BeneHeart R12', note: 'For teams already using the R12. Ask us about training for the R300 and R700.', items: [
      v('492420271', 'Part 1: Device overview'),
      v('492421146', 'Part 2: Device setup'),
      v('497948103', 'Part 3: Acquiring ECGs')
    ] },
    { heading: 'BeneHeart R700', items: [
      v('1099664291', 'R700 and R900: Standard installation')
    ] }
  ],
  'mindray-d30-d60': [
    { items: [
      v('1058583035', 'Part 1: Overview'),
      v('1058585246', 'Part 2: Testing'),
      v('1058631722', 'Part 3: AED mode'),
      v('1058647854', 'Part 4: Manual defibrillation')
    ] }
  ]
};
