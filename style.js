/* =========================================================
   Conrad Brousseau - Portfolio Archive & Baroque Lace SVG System
   ========================================================= */

const WORKS = [
  {
    id: "graffiti",
    title: "GRAFFITI",
    category: "design",
    categoryLabel: "Design",
    date: "December 2026",
    sortOrder: 14,
    medium: "Research Poster, Custom Typography & Timeline Design",
    description:
      "Research poster examining the history of graffiti and its legitimacy within the graphic design world. Features original custom graffiti lettering designed for the piece alongside an illustrated timeline of pivotal events, political movements, and artists tracing the medium's evolution from underground street tags to mainstream cultural and industry recognition.",
    variants: [
      { label: "Full Poster", src: "GRAFF.png" }
    ]
  },
  {
    id: "mlnw-logo",
    title: "MLNW Logo",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 13,
    medium: "Logo & Brand Identity · Vector Design",
    description:
      "Geometric monogram and identity mark designed for MLNW. Built around crisp linear geometry, balanced negative space, and modular letterforms that scale cleanly across digital platforms, print collateral, and apparel.",
    variants: [
      { label: "Primary Mark", src: "MLNW.Logo.png" }
    ]
  },
  {
    id: "c0dergirl",
    title: "c0dergirl (3 Editions)",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 12,
    medium: "Typography & Digital Identity Series",
    description:
      "Y2K-inspired digital graphic series blending terminal culture, leetspeak typography, and stark monochromatic contrast across three variants: Black on White, Pure Black, and Full Color.",
    variants: [
      { label: "Black on White", src: "c0dergirl.white.png" },
      { label: "Pure Black", src: "c0dergirl.black.jpeg" },
      { label: "Full Color", src: "codergirl.jpeg" }
    ]
  },
  {
    id: "soma",
    title: "SOMA (2 Editions)",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 11,
    medium: "Album Cover & Visual Identity Series",
    description:
      "Atmospheric cover series exploring contrasting chromatic moods, deep cobalt blue and high-impact crimson red, pairing fluid ornamental rhythm with restrained typographic structure.",
    variants: [
      { label: "Blue", src: "somablue.jpeg" },
      { label: "Red", src: "somared.jpeg" }
    ]
  },
  {
    id: "orange-sunshine",
    title: "Orange Sunshine (6 Colorways)",
    category: "design",
    categoryLabel: "Design",
    date: "October 2026",
    sortOrder: 10,
    medium: "Brand Identity & Apparel Graphic Series · Illustrator",
    description:
      "Multi-colorway graphic series exploring warmth, retro typography, and high-contrast color blocking across six editions: Dark Blue, Dark Orange, Orange, Blue, Magenta, and White.",
    variants: [
      { label: "Dark Blue", src: "osun.pruple.jpeg" },
      { label: "Dark Orange", src: "osun.pink.jpeg" },
      { label: "Orange", src: "osun.orange.jpeg" },
      { label: "Blue", src: "osun.blue.jpeg" },
      { label: "Magenta", src: "osun.magenta.jpeg" },
      { label: "White", src: "osun.white.jpeg" }
    ]
  },
  {
    id: "in-ur-dreams",
    title: "In Ur Dreams",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "October 2026",
    sortOrder: 9,
    medium: "Digital Illustration",
    description:
      "Surreal figurative illustration exploring dream logic, saturated color relationships, and expressive character silhouettes.",
    variants: [
      { label: "Artwork", src: "inurdreams.png" }
    ]
  },
  {
    id: "internet-map",
    title: "Internet Map",
    category: "design",
    categoryLabel: "Design",
    date: "September 2026",
    sortOrder: 8,
    medium: "Information Design & Cartography · Digital",
    description:
      "Speculative cartography visualizing digital networks, hyperlinked spaces, and online subcultures as an interconnected geographic terrain.",
    variants: [
      { label: "Full Map", src: "internetmap.jpg" }
    ]
  },
  {
    id: "self-portrait-in-circles",
    title: "Self Portrait in Circles",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "September 2025",
    sortOrder: 7,
    medium: "Digital Art",
    description:
      "A digital art self-portrait of me composed entirely of layered circles.",
    variants: [
      { label: "Artwork", src: "circles.png" }
    ]
  },
  {
    id: "cathedral",
    title: "Cathedral",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "July 2025",
    sortOrder: 6,
    medium: "Architectural Drawing",
    description:
      "Detailed architectural rendering capturing Gothic verticality, ribbed vaulting, and intricate facade stonework through disciplined linework.",
    variants: [
      { label: "Artwork", src: "cathedral.jpeg" }
    ]
  },
  {
    id: "got-a-light",
    title: "Got a Light?",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "December 2024",
    sortOrder: 5,
    medium: "Portraiture & Chiaroscuro Study",
    description:
      "High-contrast portrait study focused on dramatic point-source illumination, shadow modeling, and intimate facial expression.",
    variants: [
      { label: "Artwork", src: "gotalight.JPG" }
    ]
  },
  {
    id: "urban-scars",
    title: "Urban Scars",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "September 2024",
    sortOrder: 4,
    medium: "Architectural & Mixed Media Drawing",
    description:
      "Observational study of weathered urban surfaces, structural tension, and layered textures across city architecture.",
    variants: [
      { label: "Artwork", src: "urbanscars.JPG" }
    ]
  },
  {
    id: "monuments-of-worship",
    title: "Monuments of Worship",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "June - August 2024",
    sortOrder: 3,
    medium: "Architectural & Conceptual Drawing",
    description:
      "Large-scale architectural study examining monumental form, sacred geometry, and dramatic light across towering structural elevations.",
    variants: [
      { label: "Artwork", src: "monumentsofworship.JPG" }
    ]
  },
  {
    id: "cream-album-cover",
    title: "C.R.E.A.M. Album Cover",
    category: "design",
    categoryLabel: "Design",
    date: "July 2024",
    sortOrder: 2,
    medium: "Album Packaging & Graphic Design",
    description:
      "Album cover concept and typographic layout balancing tonal contrast, grid structure, and tactile print sensibility.",
    variants: [
      { label: "Cover", src: "cream.jpg" }
    ]
  },
  {
    id: "escapism",
    title: "Escapism",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "July 2024",
    sortOrder: 1,
    medium: "Mixed Media & Illustration",
    description:
      "Narrative illustration investigating solitude, imagination, and psychological retreat through layered perspective and atmospheric shading.",
    variants: [
      { label: "Artwork", src: "escapism.JPG" }
    ]
  }
];

/* =========================================================
   Traced Baroque Acanthus & Chantilly Lace Vector SVG Generator
   Black -> Dark Blue -> Medium Blue -> Light Blue Gradient
   ========================================================= */

let svgUid = 0;

function createGradientDefs(id, vertical = false) {
  const coords = vertical
    ? `x1="0%" y1="0%" x2="0%" y2="100%"`
    : `x1="0%" y1="50%" x2="100%" y2="50%"`;

  const stops = vertical
    ? `
      <stop offset="0%" stop-color="#04070f"/>
      <stop offset="32%" stop-color="#0b2e6b"/>
      <stop offset="68%" stop-color="#1d6fe8"/>
      <stop offset="100%" stop-color="#7ab8ff"/>
    `
    : `
      <stop offset="0%" stop-color="#7ab8ff"/>
      <stop offset="22%" stop-color="#1d6fe8"/>
      <stop offset="42%" stop-color="#0b2e6b"/>
      <stop offset="50%" stop-color="#04070f"/>
      <stop offset="58%" stop-color="#0b2e6b"/>
      <stop offset="78%" stop-color="#1d6fe8"/>
      <stop offset="100%" stop-color="#7ab8ff"/>
    `;

  return `
    <defs>
      <linearGradient id="${id}" ${coords}>
        ${stops}
      </linearGradient>
      <pattern id="${id}-mesh" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="5" height="5" fill="none" stroke="url(#${id})" stroke-width="0.6" opacity="0.78"/>
        <circle cx="2.5" cy="2.5" r="0.55" fill="url(#${id})" opacity="0.65"/>
      </pattern>
    </defs>
  `;
}

// High-detail Baroque acanthus S-scroll + Chantilly lace medallions & picot filigree
function buildVerticalRailSVG(mirror = false) {
  const id = `lace-v-${++svgUid}`;
  const flipAttr = mirror ? `transform="translate(110, 0) scale(-1, 1)"` : "";

  return `
    <svg class="lace-svg is-rail" viewBox="0 0 110 260" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, true)}
      <g ${flipAttr}>
        <!-- Primary double-line S-curve Baroque acanthus spine -->
        <path d="M56 4 C86 24, 96 58, 72 88 C52 112, 24 114, 22 142 C20 170, 56 184, 78 212 C94 232, 84 250, 56 258"
              fill="none" stroke="url(#${id})" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M52 8 C80 28, 88 58, 66 86 C46 108, 18 112, 16 142 C14 172, 50 186, 72 214"
              fill="none" stroke="url(#${id})" stroke-width="0.95" opacity="0.88"/>
        <path d="M60 6 C90 26, 100 60, 76 90 C56 114, 28 116, 26 142"
              fill="none" stroke="url(#${id})" stroke-width="0.65" stroke-dasharray="1.8 2.6" opacity="0.75"/>

        <!-- Upper floral Chantilly lace blossom with scalloped picot petals & honeycomb mesh -->
        <g transform="translate(64, 48)">
          <circle cx="0" cy="0" r="22" fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.25"/>
          <path d="M0 -25 C7 -17, 17 -17, 23 -8 C17 -2, 25 6, 19 16 C10 14, 7 23, 0 25 C-7 23, -10 14, -19 16 C-25 6, -17 -2, -23 -8 C-17 -17, -7 -17, 0 -25 Z"
                fill="none" stroke="url(#${id})" stroke-width="1.45"/>
          <path d="M0 -16 C5 -11, 11 -11, 15 -5 C11 -1, 16 4, 12 10 C6 9, 5 15, 0 16 C-5 15, -6 9, -12 10 C-16 4, -11 -1, -15 -5 C-11 -11, -5 -11, 0 -16 Z"
                fill="none" stroke="url(#${id})" stroke-width="0.85" opacity="0.85"/>
          <circle cx="0" cy="0" r="6.5" fill="url(#${id})"/>
          <circle cx="0" cy="0" r="2.3" fill="#ffffff"/>
          <circle cx="0" cy="-25" r="1.4" fill="url(#${id})"/>
          <circle cx="23" cy="-8" r="1.4" fill="url(#${id})"/>
          <circle cx="19" cy="16" r="1.4" fill="url(#${id})"/>
          <circle cx="0" cy="25" r="1.4" fill="url(#${id})"/>
          <circle cx="-19" cy="16" r="1.4" fill="url(#${id})"/>
          <circle cx="-23" cy="-8" r="1.4" fill="url(#${id})"/>
        </g>

        <!-- Traced organic Chantilly lace botanical sprig -->
        <g transform="translate(-44, -128) scale(0.96)" fill="url(#${id})" opacity="0.92">
          <path d="M79.41,205.63l-.89.75c3.33-1.34,5.4-.26,5.61,3.37.14.16,1.69-1.94,3.92-.84,3.98,1.95-.51,16.59-5.38,7.53l-2.75,1.14c-1.81.27-4.88-5.4-5.1-6.68-.28-1.64.69-2.65,1.45-3.95-3.81,2.23-7.51-5.66-6.62-8.58.34-1.1,1.88-1.44,2.14-2.94.48-2.79-1.62-2.95-1.75-5.02-.1-1.55,1.81-6.24,3.11-7.05.82-.51,1.84-.35,2.37-.72,2.14-1.45,3.46-7.32,6.64-4.31,1.26,1.19,2.04,5.85,1.94,7.56-.2,3.41-3.94,3.25-4.17,3.64-.34.57-.28,1.5-.62,2.22-.32.68-1.13.93-1.35,2.02-.77,3.85,5.04,7.93,1.45,11.85Z"/>
        </g>

        <!-- Sweeping carved acanthus leaf fronds (upper left) -->
        <path d="M62 74 C40 62, 18 66, 10 82 C22 78, 34 80, 44 88 C30 88, 18 94, 14 104 C28 98, 42 96, 56 96 Z"
              fill="url(#${id})"/>
        <path d="M42 66 C26 52, 12 56, 10 68 C8 76, 18 80, 22 72 C24 68, 18 65, 16 68"
              fill="none" stroke="url(#${id})" stroke-width="1.2" stroke-linecap="round"/>
        <circle cx="8" cy="82" r="1.6" fill="url(#${id})"/>
        <circle cx="12" cy="105" r="1.5" fill="url(#${id})"/>

        <!-- Mid-section Chantilly lace rosette & scalloped lattice -->
        <g transform="translate(40, 142)">
          <ellipse cx="0" cy="0" rx="25" ry="19" fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.25"/>
          <path d="M-25 0 C-19 -15, -6 -21, 0 -21 C6 -21, 19 -15, 25 0 C19 15, 6 21, 0 21 C-6 21, -19 15, -25 0 Z"
                fill="none" stroke="url(#${id})" stroke-width="1.45"/>
          <path d="M-17 0 C-12 -10, -4 -14, 0 -14 C4 -14, 12 -10, 17 0 C12 10, 4 14, 0 14 C-4 14, -12 10, -17 0 Z"
                fill="none" stroke="url(#${id})" stroke-width="0.85"/>
          <circle cx="-8.5" cy="0" r="3" fill="url(#${id})"/>
          <circle cx="8.5" cy="0" r="3" fill="url(#${id})"/>
          <circle cx="0" cy="-6.5" r="2.6" fill="url(#${id})"/>
          <circle cx="0" cy="6.5" r="2.6" fill="url(#${id})"/>
          <circle cx="0" cy="0" r="2" fill="#ffffff"/>
        </g>

        <!-- Sweeping carved acanthus leaf fronds (lower right) -->
        <path d="M46 174 C70 166, 92 174, 100 192 C88 186, 76 186, 66 192 C80 194, 92 202, 94 214 C80 204, 66 200, 52 196 Z"
              fill="url(#${id})"/>
        <circle cx="101" cy="192" r="1.6" fill="url(#${id})"/>
        <circle cx="95" cy="215" r="1.5" fill="url(#${id})"/>

        <!-- Fine spiral tendrils & beadwork -->
        <path d="M74 168 C90 156, 102 164, 98 176 C95 184, 86 182, 86 175"
              fill="none" stroke="url(#${id})" stroke-width="1.15" stroke-linecap="round"/>
        <path d="M36 204 C18 206, 10 220, 18 232 C24 240, 34 234, 30 226 C27 221, 21 224, 23 228"
              fill="none" stroke="url(#${id})" stroke-width="1.2" stroke-linecap="round"/>

        <!-- Lower floral cluster & teardrop finial -->
        <g transform="translate(64, 224)">
          <circle cx="0" cy="0" r="15" fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.15"/>
          <circle cx="0" cy="0" r="9" fill="none" stroke="url(#${id})" stroke-width="0.8" stroke-dasharray="2 2"/>
          <circle cx="0" cy="0" r="4.5" fill="url(#${id})"/>
          <circle cx="0" cy="0" r="1.7" fill="#ffffff"/>
        </g>
      </g>
    </svg>
  `;
}

// Long, intricate symmetrical Baroque acanthus & floral Chantilly lace horizontal crossbar
function buildWideHorizontalSVG() {
  const id = `lace-h-${++svgUid}`;

  const halfOrnament = `
    <!-- Center royal Chantilly lace & acanthus medallion half -->
    <path d="M430 6 C448 16, 458 27, 458 36 C458 45, 448 56, 430 66"
          fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.55"/>
    <path d="M430 13 C443 21, 449 29, 449 36 C449 43, 443 51, 430 59"
          fill="none" stroke="url(#${id})" stroke-width="1.15"/>
    <path d="M430 20 C438 25, 442 31, 442 36 C442 41, 438 47, 430 52"
          fill="none" stroke="url(#${id})" stroke-width="0.8" stroke-dasharray="1.6 2"/>
    <circle cx="430" cy="36" r="5.5" fill="url(#${id})"/>
    <circle cx="430" cy="36" r="2" fill="#ffffff"/>

    <!-- Primary sweeping horizontal acanthus & lace wave (430 -> 854) -->
    <path d="M456 36 C492 11, 536 11, 574 36 C612 61, 656 61, 694 36 C732 13, 774 15, 812 36 C828 44, 842 40, 854 36"
          fill="none" stroke="url(#${id})" stroke-width="2.25" stroke-linecap="round"/>
    <path d="M456 36 C492 61, 536 61, 574 36 C612 11, 656 11, 694 36 C732 59, 774 57, 812 36"
          fill="none" stroke="url(#${id})" stroke-width="1.2" opacity="0.9"/>
    <path d="M462 36 C496 17, 532 17, 568 36 C608 55, 660 55, 690 36"
          fill="none" stroke="url(#${id})" stroke-width="0.7" stroke-dasharray="2 2.4" opacity="0.78"/>

    <!-- Lace honeycomb mesh medallions nestled inside the wave loops -->
    <ellipse cx="514" cy="36" rx="35" ry="15.5" fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.15"/>
    <ellipse cx="634" cy="36" rx="35" ry="15.5" fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.15"/>
    <ellipse cx="754" cy="36" rx="29" ry="12.5" fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.05"/>

    <!-- Carved Baroque acanthus leaf plumes along upper & lower crests -->
    <path d="M486 22 C498 8, 518 6, 534 14 C522 14, 514 17, 508 22 C518 20, 528 21, 536 26 C522 26, 506 25, 486 22 Z"
          fill="url(#${id})"/>
    <path d="M486 50 C498 64, 518 66, 534 58 C522 58, 514 55, 508 50 C518 52, 528 51, 536 46 C522 46, 506 47, 486 50 Z"
          fill="url(#${id})"/>

    <path d="M606 22 C618 8, 638 6, 654 14 C642 14, 634 17, 628 22 C638 20, 648 21, 656 26 C642 26, 626 25, 606 22 Z"
          fill="url(#${id})"/>
    <path d="M606 50 C618 64, 638 66, 654 58 C642 58, 634 55, 628 50 C638 52, 648 51, 656 46 C642 46, 626 47, 606 50 Z"
          fill="url(#${id})"/>

    <path d="M728 24 C738 12, 756 10, 770 18 C758 18, 750 20, 744 25 C754 24, 762 25, 768 29 C756 28, 742 27, 728 24 Z"
          fill="url(#${id})"/>
    <path d="M728 48 C738 60, 756 62, 770 54 C758 54, 750 52, 744 47 C754 48, 762 47, 768 43 C756 44, 742 45, 728 48 Z"
          fill="url(#${id})"/>

    <!-- Fine curled filigree tendrils, picot pearls & floral rosettes at intersections -->
    <circle cx="514" cy="36" r="3.2" fill="url(#${id})"/>
    <circle cx="574" cy="36" r="5.5" fill="url(#${id})"/>
    <circle cx="574" cy="36" r="2" fill="#ffffff"/>
    <circle cx="634" cy="36" r="3.2" fill="url(#${id})"/>
    <circle cx="694" cy="36" r="5" fill="url(#${id})"/>
    <circle cx="694" cy="36" r="1.8" fill="#ffffff"/>
    <circle cx="754" cy="36" r="2.8" fill="url(#${id})"/>

    <path d="M562 24 C554 10, 540 10, 538 18 C537 23, 544 24, 546 20"
          fill="none" stroke="url(#${id})" stroke-width="1.15" stroke-linecap="round"/>
    <path d="M562 48 C554 62, 540 62, 538 54 C537 49, 544 48, 546 52"
          fill="none" stroke="url(#${id})" stroke-width="1.15" stroke-linecap="round"/>
    <path d="M682 24 C674 11, 661 11, 659 19 C658 24, 665 25, 667 21"
          fill="none" stroke="url(#${id})" stroke-width="1.1" stroke-linecap="round"/>
    <path d="M682 48 C674 61, 661 61, 659 53 C658 48, 665 47, 667 51"
          fill="none" stroke="url(#${id})" stroke-width="1.1" stroke-linecap="round"/>

    <path d="M812 36 C824 22, 842 20, 850 28 C855 33, 848 39, 843 35"
          fill="none" stroke="url(#${id})" stroke-width="1.25" stroke-linecap="round"/>
    <path d="M812 36 C824 50, 842 52, 850 44 C855 39, 848 33, 843 37"
          fill="none" stroke="url(#${id})" stroke-width="1.25" stroke-linecap="round"/>
    <circle cx="856" cy="36" r="2.8" fill="url(#${id})"/>
  `;

  return `
    <svg class="lace-svg is-wide" viewBox="0 0 860 72" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, false)}
      <g>${halfOrnament}</g>
      <g transform="translate(860, 0) scale(-1, 1)">${halfOrnament}</g>
    </svg>
  `;
}

// Symmetrical Baroque acanthus & Chantilly lace medallion for modals & subpage headers
function buildMedallionSVG() {
  const id = `lace-m-${++svgUid}`;
  const half = `
    <path d="M120 7 C135 16, 143 24, 143 30 C143 36, 135 44, 120 53"
          fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="1.45"/>
    <path d="M120 14 C130 20, 135 25, 135 30 C135 35, 130 40, 120 46"
          fill="none" stroke="url(#${id})" stroke-width="0.9"/>
    <circle cx="120" cy="30" r="4.8" fill="url(#${id})"/>
    <circle cx="120" cy="30" r="1.7" fill="#ffffff"/>
    <path d="M143 30 C164 13, 190 13, 212 30 C222 37, 230 34, 235 30"
          fill="none" stroke="url(#${id})" stroke-width="1.85" stroke-linecap="round"/>
    <path d="M143 30 C164 47, 190 47, 212 30"
          fill="none" stroke="url(#${id})" stroke-width="1.05" opacity="0.88"/>
    <ellipse cx="177" cy="30" rx="18" ry="8" fill="url(#${id}-mesh)" stroke="url(#${id})" stroke-width="0.85"/>
    <path d="M162 20 C172 10, 188 10, 198 18 C188 18, 180 20, 174 23 Z" fill="url(#${id})"/>
    <path d="M162 40 C172 50, 188 50, 198 42 C188 42, 180 40, 174 37 Z" fill="url(#${id})"/>
    <circle cx="212" cy="30" r="3" fill="url(#${id})"/>
    <circle cx="236" cy="30" r="2.5" fill="url(#${id})"/>
  `;

  return `
    <svg class="lace-svg is-medallion" viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, false)}
      <g>${half}</g>
      <g transform="translate(240, 0) scale(-1, 1)">${half}</g>
    </svg>
  `;
}

// Corner acanthus & traced Chantilly lace scroll bracket for coding cards
function buildCornerSVG() {
  const id = `lace-c-${++svgUid}`;
  return `
    <svg class="lace-svg is-corner" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, true)}
      <path d="M4 54 C4 26, 26 4, 54 4" fill="none" stroke="url(#${id})" stroke-width="1.85" stroke-linecap="round"/>
      <path d="M10 46 C10 24, 24 10, 46 10" fill="none" stroke="url(#${id})" stroke-width="1" opacity="0.85"/>
      <g transform="translate(-82, -88) scale(1.05)" fill="url(#${id})">
        <path d="M93.66,117.76c-1.31-1.65-1.72-2.61-1.73-4.76,0-1.22,1.18-7.03,1.69-7.89,1.69-2.82,3.35-.49,4.83-.27,2.56.39,6.58-.89,6.98,3.16.35,3.55-2.4,3.5-3.07,4.69-.22.39.3,1.43.05,2.27-.09.3-2.89,4.87-3.19,5.28-.64.9-1.79.81-2.69,1.79-1.45,1.58-1.45,4.42-2.26,5.58-1.81,2.6-7.95-.03-7.93-3.41,0-.71,2.38-6.27,2.86-6.71,2.03-1.89,3.75.84,4.46.26Z"/>
      </g>
      <circle cx="54" cy="4" r="2.1" fill="url(#${id})"/>
      <circle cx="4" cy="54" r="2.1" fill="url(#${id})"/>
    </svg>
  `;
}

function mountFlourishes() {
  document.querySelectorAll("[data-flourish]").forEach((el) => {
    const type = el.getAttribute("data-flourish");
    el.innerHTML = "";

    if (type === "rail-left" || type === "rail-right") {
      const isRight = type === "rail-right";
      const unitHeight = 208;
      const availableHeight = Math.max(window.innerHeight - 86, unitHeight);
      const repeats = Math.max(3, Math.ceil(availableHeight / unitHeight));
      for (let i = 0; i < repeats; i++) {
        el.insertAdjacentHTML("beforeend", buildVerticalRailSVG(isRight));
      }
    } else if (type === "crown" || type === "scroll-wide") {
      el.innerHTML = buildWideHorizontalSVG();
    } else if (type === "medallion") {
      el.innerHTML = buildMedallionSVG();
    } else if (type === "corner") {
      el.innerHTML = buildCornerSVG();
    }
  });
}

/* =========================================================
   View Switcher (Work / About / Contact / Coding / Resume)
   ========================================================= */

let currentView = "home";

function switchView(targetView, jumpSelector = null) {
  const views = document.querySelectorAll(".page-view");
  const targetEl = document.getElementById(`view-${targetView}`);
  if (!targetEl) return;

  views.forEach((v) => v.classList.remove("active"));
  targetEl.classList.add("active");
  currentView = targetView;

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-view-target") === targetView);
  });

  if (jumpSelector) {
    const jumpEl = document.querySelector(jumpSelector);
    if (jumpEl) {
      jumpEl.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   Gallery Rendering, Filtering, Sorting & Lightbox Modal
   ========================================================= */

let currentFilter = "all";
let newestFirst = true;
let activeWorkIndex = 0;
let activeVariantIndex = 0;

function getVisibleWorks() {
  const filtered =
    currentFilter === "all"
      ? [...WORKS]
      : WORKS.filter((w) => w.category === currentFilter);

  filtered.sort((a, b) =>
    newestFirst ? b.sortOrder - a.sortOrder : a.sortOrder - b.sortOrder
  );

  return filtered;
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  const visible = getVisibleWorks();
  grid.innerHTML = "";

  visible.forEach((work, idx) => {
    const card = document.createElement("article");
    card.className = "work-card";
    card.dataset.workId = work.id;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${work.title}`);

    const multiBadge =
      work.variants.length > 1
        ? `<span class="variant-badge">${work.variants.length} ${
            work.id === "orange-sunshine" ? "Colorways" : "Versions"
          }</span>`
        : "";

    card.innerHTML = `
      <div class="work-thumb">
        <img src="${work.variants[0].src}" alt="${work.title}" loading="lazy" />
        ${multiBadge}
      </div>
      <div class="work-info">
        <div class="work-meta-top">
          <span class="work-cat">${work.categoryLabel}</span>
          <span class="work-date">${work.date}</span>
        </div>
        <h3 class="work-title">${work.title}</h3>
        <p class="work-medium">${work.medium}</p>
      </div>
    `;

    card.addEventListener("click", () => openModal(idx, 0));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(idx, 0);
      }
    });

    grid.appendChild(card);
  });
}

function openModal(workIndex, variantIndex = 0) {
  const visible = getVisibleWorks();
  if (!visible.length) return;

  activeWorkIndex = (workIndex + visible.length) % visible.length;
  activeVariantIndex = variantIndex;
  const work = visible[activeWorkIndex];

  const modal = document.getElementById("work-modal");
  const img = document.getElementById("modal-img");
  const variantsWrap = document.getElementById("modal-variants");

  document.getElementById("modal-category").textContent = work.categoryLabel;
  document.getElementById("modal-date").textContent = work.date;
  document.getElementById("modal-title").textContent = work.title;
  document.getElementById("modal-medium").textContent = work.medium;
  document.getElementById("modal-desc").textContent = work.description;

  const chosen = work.variants[activeVariantIndex] || work.variants[0];
  img.src = chosen.src;
  img.alt = `${work.title} - ${chosen.label}`;

  variantsWrap.innerHTML = "";
  if (work.variants.length > 1) {
    work.variants.forEach((v, vIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `variant-pill${vIdx === activeVariantIndex ? " active" : ""}`;
      btn.textContent = v.label;
      btn.addEventListener("click", () => {
        activeVariantIndex = vIdx;
        img.src = v.src;
        img.alt = `${work.title} - ${v.label}`;
        variantsWrap
          .querySelectorAll(".variant-pill")
          .forEach((b, i) => b.classList.toggle("active", i === vIdx));
      });
      variantsWrap.appendChild(btn);
    });
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("work-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* =========================================================
   Initialize Controls & Event Listeners
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  mountFlourishes();
  renderGallery();
  window.addEventListener("resize", mountFlourishes);

  // View navigation buttons & anchor links
  document.querySelectorAll("[data-view-target]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const target = btn.getAttribute("data-view-target");
      if (btn.tagName === "A") e.preventDefault();
      switchView(target);
    });
  });

  // Gallery anchor jump from top nav
  document.querySelectorAll("[data-jump-home]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const jump = link.getAttribute("data-jump-home");
      switchView("home", jump);
    });
  });

  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter");
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
      renderGallery();
    });
  });

  // Sort toggle
  const sortBtn = document.getElementById("sort-toggle");
  if (sortBtn) {
    sortBtn.addEventListener("click", () => {
      newestFirst = !newestFirst;
      sortBtn.textContent = newestFirst
        ? "Newest First (Dec 2026 → Jul 2024)"
        : "Oldest First (Jul 2024 → Dec 2026)";
      renderGallery();
    });
  }

  // Modal close & navigation
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  const prevBtn = document.getElementById("prev-work");
  const nextBtn = document.getElementById("next-work");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => openModal(activeWorkIndex - 1, 0));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => openModal(activeWorkIndex + 1, 0));
  }

  const aboutJump = document.getElementById("modal-about-jump");
  if (aboutJump) {
    aboutJump.addEventListener("click", () => {
      closeModal();
      switchView("about");
    });
  }

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("work-modal");
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openModal(activeWorkIndex - 1, 0);
    if (e.key === "ArrowRight") openModal(activeWorkIndex + 1, 0);
  });

  if (window.location.hash === "#resume") {
    switchView("resume");
  } else {
    switchView(currentView);
  }
});
