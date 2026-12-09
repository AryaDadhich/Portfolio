// doodles.js — small hand-drawn, gently animated drawings (volunteering cards, trek stories).
// Plain SVG; the motion lives in css/style.css under "doodles" and stops for reduced motion.
const D = {
  // a truck rolling past, wheels turning, a cup of water handed over
  truck: `<g class="d-bob"><path d="M6 36 L6 20 Q6 18 8 18 L40 18 L40 36 Z"/><path d="M40 24 L50 24 Q53 24 55 28 L58 33 L58 36 L40 36"/><path d="M45 26 L51 26 L54 31 L45 31 Z"/></g>
    <g class="d-spin"><circle cx="16" cy="38" r="4.5"/><path d="M16 34 L16 42 M12 38 L20 38"/></g>
    <g class="d-spin"><circle cx="49" cy="38" r="4.5"/><path d="M49 34 L49 42 M45 38 L53 38"/></g>
    <path d="M2 44 Q30 42.5 78 44" class="d-soft"/>
    <path d="M66 24 L68 36 L74 36 L76 24 Z"/><path class="d-drop" d="M71 12 Q68.5 16 71 18 Q73.5 16 71 12 Z"/>`,
  // a sapling whose leaves sway, growing out of the ground
  sapling: `<path d="M8 46 Q40 43 72 46" class="d-soft"/><path d="M28 46 Q32 41 40 44 Q47 41 52 46" class="d-soft"/>
    <path d="M40 45 Q39 34 40 20"/>
    <g class="d-sway-l"><path d="M40 32 Q29 30 26 20 Q36 20 40 32 Z"/></g>
    <g class="d-sway-r"><path d="M40 26 Q50 23 54 13 Q43 13 40 26 Z"/></g>
    <path class="d-pop" d="M40 20 Q38 15 40 11 Q42 15 40 20 Z"/>`,
  // slanted rain over a scooter
  rain: `<g class="d-rain"><path d="M14 4 L10 14 M30 2 L26 12 M46 4 L42 14 M62 2 L58 12 M22 14 L18 24 M54 14 L50 24 M70 12 L66 22"/></g>
    <circle cx="22" cy="42" r="6"/><circle cx="58" cy="42" r="6"/>
    <path d="M22 42 L34 42 Q40 32 50 33 L58 42"/><path d="M50 33 L47 22 L53 22"/><path d="M30 36 L44 36"/>
    <path d="M2 50 Q40 48 78 50" class="d-soft"/>`,
  // a first-aid box riding the floodwater
  relief: `<g class="d-bob"><rect x="27" y="14" width="26" height="20" rx="2"/><path d="M40 19 L40 29 M35 24 L45 24"/><path d="M34 14 L34 11 L46 11 L46 14"/></g>
    <g class="d-wave"><path d="M-20 40 Q-15 36 -10 40 T0 40 T10 40 T20 40 T30 40 T40 40 T50 40 T60 40 T70 40 T80 40 T90 40 T100 40"/>
    <path class="d-soft" d="M-20 47 Q-15 43 -10 47 T0 47 T10 47 T20 47 T30 47 T40 47 T50 47 T60 47 T70 47 T80 47 T90 47 T100 47"/></g>`,
  // two open hands holding a beating heart
  care: `<path d="M10 36 Q16 46 30 46 L40 46 M70 36 Q64 46 50 46 L40 46"/><path d="M10 36 Q9 31 13 31 Q17 32 20 38 M70 36 Q71 31 67 31 Q63 32 60 38"/>
    <g class="d-beat"><path d="M40 38 Q26 28 30 19 Q34 12 40 19 Q46 12 50 19 Q54 28 40 38 Z"/></g>
    <path class="d-twinkle" d="M58 10 L58 16 M55 13 L61 13"/><path class="d-twinkle d-late" d="M20 12 L20 17 M17.5 14.5 L22.5 14.5"/>`,
  // a little board being drawn on, and a ball bouncing beside it
  class: `<rect x="6" y="8" width="44" height="30" rx="2"/><path d="M22 38 L18 48 M34 38 L38 48"/>
    <path class="d-write" pathLength="1" d="M12 28 Q16 16 21 26 T30 24 Q34 18 38 25 T45 20"/>
    <g class="d-bounce"><circle cx="64" cy="22" r="5"/><path d="M60 20 Q64 23 68 20" class="d-soft"/></g>
    <path d="M54 48 Q66 47 76 48" class="d-soft"/>`,
};
export const doodle = (name, cls = '') => D[name]
  ? `<svg class="doodle ${cls}" viewBox="0 0 80 56" width="80" height="56" aria-hidden="true" focusable="false">${D[name]}</svg>` : '';
