/* =========================================================
   Conrad Brousseau - Portfolio Archive & Baroque Acanthus SVG System
   ========================================================= */

const WORKS = [
  {
    id: "mlnw-logo",
    title: "MLNW Logo",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 14,
    medium: "Logo & Brand Identity · Vector Design",
    description:
      "Geometric monogram and identity mark designed for MLNW (Make Love Not War). Built around crisp linear geometry, balanced negative space, and modular letterforms that scale cleanly across digital platforms, release artwork, and apparel.",
    variants: [
      { label: "Primary Mark", src: "MLNW.Logo.png" }
    ]
  },
  {
    id: "c0dergirl",
    title: "C0DER GIRL (3 Editions)",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 13,
    medium: "Publication Logo & Visual Identity",
    description:
      "Logo design defining the visual direction of C0DER GIRL Magazine, a publication started by fellow Parsons student Nanda Silva. Alongside creating the identity mark, I continue to collaborate with Nanda on the magazine and publish my own work in its issues.",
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
    sortOrder: 12,
    medium: "Dual-Edition Single Cover Art",
    description:
      "Dual-edition cover art for an upcoming single from MLNW (Make Love Not War). Archival Vietnam War photography sits layered beneath dense Art Nouveau flourishes, contrasting stark documentary imagery with intricate ornamental linework to reflect the band's psychedelic anti-war musical roots.",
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
    sortOrder: 11,
    medium: "EP Cover Series · Illustrator",
    description:
      "Multi-variant cover series for MLNW's follow-up EP, Orange Sunshine. Drawing from the record's darkwave, psychedelic, and digital metal influences, the composition centers on a bright orange sun made out of code floating in a glowing sunset haze, explored across warm sunset tones as well as inverted blue and magenta editions.",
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
    title: "inurdreams",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "October 2026",
    sortOrder: 10,
    medium: "EP Cover Art & Digital Illustration",
    description:
      "Cover art for MLNW's upcoming EP, inurdreams. A glowing digital cheetah made of code is layered inside a spiral over a night sky, reflecting the dark vaporwave samples and dreamlike atmosphere of the songs on the record.",
    variants: [
      { label: "Cover Art", src: "inurdreams.png" }
    ]
  },
  {
    id: "internet-map",
    title: "Internet Map",
    category: "design",
    categoryLabel: "Design",
    date: "September 2026",
    sortOrder: 9,
    medium: "Information Design & Speculative Cartography",
    description:
      "An emotional map of being on the internet, imagined as a separate universe filled with galaxies and planets. Each planet is also an eye, reflecting the constant experience of watching, being watched, surveyed, and performing online, while the entire universe is constructed out of code.",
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
    sortOrder: 8,
    medium: "Digital Art",
    description:
      "A digital self-portrait composed entirely of layered circles, building facial structure, light, and tonal depth through recursive circular geometry.",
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
    sortOrder: 7,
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
    sortOrder: 6,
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
    sortOrder: 5,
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
    sortOrder: 4,
    medium: "Architectural & Conceptual Drawing",
    description:
      "A monolithic temple combining religious architectural styles from cultures around the world. While the surrounding facades reflect outward complexity and cultural difference, the empty circle at the center represents the simple shared ideas of community, belief, and morality at the core of all faiths.",
    variants: [
      { label: "Artwork", src: "monumentsofworship.JPG" }
    ]
  },
  {
    id: "straight-off-the-street",
    title: "Straight Off the Street (SOTS)",
    category: "design",
    categoryLabel: "Design",
    date: "July 2024",
    sortOrder: 3,
    medium: "Logo & Mascot Identity Design",
    description:
      "Logo and mascot design for the Straight Off the Street (SOTS) video interview project, inspired by the street journalism of Channel 5 with Andrew Callaghan. Illustrated as a wartime photojournalist character, the icon anchors the brand's gritty, honest, and unfiltered direction.",
    variants: [
      { label: "Logo Mark", src: "sots.jpeg" }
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
   Illustrator Traced Baroque Acanthus Vector SVG System
   Unstretched Surgery + Subtle ~10% Grey Lace Background
   ========================================================= */

let svgUid = 0;

function createGradientDefs(id, vertical = false) {
  const coords = vertical
    ? `x1="0%" y1="0%" x2="0%" y2="100%"`
    : `x1="0%" y1="50%" x2="100%" y2="50%"`;

  const stops = vertical
    ? `
      <stop offset="0%" stop-color="#04070f"/>
      <stop offset="28%" stop-color="#0b2e6b"/>
      <stop offset="56%" stop-color="#1d6fe8"/>
      <stop offset="82%" stop-color="#7ab8ff"/>
      <stop offset="100%" stop-color="#2dd4bf"/>
    `
    : `
      <stop offset="0%" stop-color="#2dd4bf"/>
      <stop offset="14%" stop-color="#7ab8ff"/>
      <stop offset="28%" stop-color="#1d6fe8"/>
      <stop offset="42%" stop-color="#0b2e6b"/>
      <stop offset="50%" stop-color="#04070f"/>
      <stop offset="58%" stop-color="#0b2e6b"/>
      <stop offset="72%" stop-color="#1d6fe8"/>
      <stop offset="86%" stop-color="#7ab8ff"/>
      <stop offset="100%" stop-color="#2dd4bf"/>
    `;

  return `
    <defs>
      <linearGradient id="${id}" ${coords}>
        ${stops}
      </linearGradient>
    </defs>
  `;
}

const PATH_MAIN_SCROLL = `
  <path d="M106.68,3.37c-2.88,4.02,2.62,7.1,4.66,9.73,3.25,4.2,3.75,8.38,2.67,13.64,2.16-1.54,2.86-6.67,6.42-4.55,1.97,1.17,3.37,9.42,4.31,11.62,3.83,8.95,14.76,19.18,24.04,22.6.95.35,2.78,1.04,3.73.55-2.03-1.39-4.23-2.43-6.13-4.03-8.86-7.47-16.74-24.51-12.46-35.97,1.46-3.92,7.4-9.24,11.83-7.79,1.45.47,1,2.95.07,3.13-.54.1-1.77-.94-2.7-1.07-3.35-.46-7.28,4.17-7.67,7.26-.55,4.42-.16,9.57,3.39,12.55,2.68,2.25,6.1-.68,6.2,5.61.07,4.34-1.83,7.72,1.59,12l1.56-6.05c4.06-2.29,4.46.83,6.25,2.8,4.5,4.96,9.66,9.84,16.25,11.8-1.97-2.04-2-4.26-2.71-6.55-.15-.5-.95-.2-1.08-1.16-.11-.79-.12-2.95.06-3.68.09-.38.88-.31,1.02-.77.77-2.63.59-3.98,2.49-6.51,4.56-6.06,15.33-6.69,21.55-2.93,3.38,2.04,7.19,7.68,7.04,11.69-.31,8.4-13.9,13.68-18.46,6.15-.89-1.47-.36-2.96-1.9-3.48v-1.03c1.56-.8,1.28-2.93,2.87-4.38,1.48-1.35,5.98-2.85,6.72-.41s-3.05,1.63-4.39,1.93c-4.5,1-3.99,7.64.15,9.26,9.56,3.75,16.05-7.59,10.39-15.21-3.75-5.05-12.26-6.29-17.35-2.47-2.39,1.8-5.08,6.14-5.34,9.1-1.44,16.4,22.43,15.1,33.26,17.55,13.73,3.11,27.03,9.11,38.68,16.94,2.03-1.9-.81-4.89-1.6-6.95-2.66-6.97-5.06-13.39-5.62-21.13-.28-3.89-.98-18.69,4.59-18.99,4.71-.25.29,6.04-.49,8.12-1.52,4.09-2.09,11.54-1.47,16.26.13.97,1.56,5.77,2.01,7.62.51,2.1.98,4.35,1.63,6.39.21.65.4,2.26,1.21,2.26-2.49-9.24-4.69-18.75-1.75-28.23,3.38-10.89,22.74-29.17,34.03-18.76,2.52,2.32.73,4.87-1.29,3.43-.76-.54-.32-2.52-1.42-3.54-4.51-4.18-16.1,1.46-17.57,6.44-.73,2.47,1.73,2.76.34,5.12-1.91,3.23-9.53,2.86-10.19,7.99,2.11-.51,3.62-2.2,5.85-.5,2.6,1.98-1.27,4.99-2.12,7.44s-1.33,5.22-1.58,7.77l2.11-3.49c4.38-3.99,8.94-6.16,14.82-3.55,2.37,1.05,5.94,4.94,6.38,7.57.78,4.62-4.21,5.43-5.06,2.86-1.07-3.25,3.63-8.76-4.68-9.74-7.71-.91-13.28,5.47-13,12.95.15,4.04,1.71,6.7,3.11,9.88.36.82,5.73,13.53,7,11.87.63-1.72-1.34-2.52-1.56-3.09-.5-1.3-1.05-3.97-1.38-5.46-.84-3.75-3.57-16.09,2.69-16.09,3.76,0,1,6.07.79,8.33-1.38,15.5,7.45,27.64,15.59,39.51.78,1.13,2.65,1.87,2.59,4.07.98.12.46-1.14.39-1.72-.74-5.48-2.74-10.46-3.06-15.66s-.29-11.6,0-16.57c.31-5.38,3.01-17.06,5.96-21.87.41-.66,5.01-6.87,5.37-7.13.17-.12.99.26,1.66-.19,3.07-2.1,5.03-4.23,9.2-4.28.5,0,3.35.46,3.48.58.91.88-.9,1.11-1.05,1.45-.58,1.26-.57,3.05-.55,4.43,4.07.9,4.59-3.7,6.59-5.71,5.25-5.25,13.87-4.66,20.34-2.25,5.36,2,8.09,5.33,11.03,10.09-2.16.19-3.35-2.15-5.2-2.57-5.35-1.19-7.41,6.13-11.53,8.57-3.2,1.89-7.93,2.86-11.61,2.57,1.18,1.89,6.34,1.51,6.75,3.71.56,3.05-8.43,6.28-10.67,7.61-8.09,4.82-17.5,15.22-19.36,24.49-2.35,11.69.06,24.68,1.36,36.39,1.03.07.34-1.52.54-2.31.1-.4.96-.33,1.05-.73.25-1.08-.18-2.48.01-3.64,2.43-14.77,5.4-23.37,16.57-33.71,3.39-3.14,10.98-7.44,11.27-12.3.4-6.76-7.7-1.47-8.05-1.87-.14-9.91,15.86-12.29,19.73-3.95,2.09,4.51.73,10.77-4.22,12.52-.06,1.06,1.97.56,2.17,1.41.65,2.79-2.1,4.43-4.19,5.4l-6,2.28c3.17-.09,6.2-1.41,9.36-1.59,18.34-1.05,40.55,16.39,30.58,35.94-8.25,16.18-34.52,17.77-45.21,3.28-6.73-9.12-.37-23.64,11.02-25.19,10.12-1.37,21,5.83,18.06,17-2.99,11.38-24.97,9.35-17.66-3.76.72,4.08,2.03,6.37,6.42,6.95.52.07,2.52.39,2.4-.53-1.73.75-5.07-1.87-3.74-3.21.3-.31,6.93.48,8.02-2.42.31-1.22-1.23-.7-1.55-1.66-.49-1.46.93-3.13-.03-5.85-2.35-6.65-12.1-6.56-17.33-3.37-3.17,1.93-5.96,7.37-6.18,10.97-.85,13.92,16.64,20.66,28.43,18.25,17.45-3.57,23.95-21.27,11.9-34.65-.39-.43-1.84-2.11-2.41-1.6-.73.65,2.68,2.6,2.57,3.57,2.99,5.32,3.43,15.25-.52,20.14-.71.88-2.73,2.8-3.91,2.49-3.01-.79,2.69-6.39,2.92-6.8,5.16-9.38-2.96-20.22-11.05-24.66-6.91-3.79-13.72-3.72-21.15-1.55-1.89.55-4.86,1.67-6.3,3.05,6.4-2.13,13.05-4.23,19.93-3.08,3.09.52,8.45,4.16,8.46,7.64,0,2.28-2.43,2.19-3.25,1.32s1.17-1.14,1.38-2.1c.65-3.06-6.05-5.42-8.6-5.43-1.92,0-8.17,1.2-8.72,3.09-.25.86.25,2.41-.41,2.9-3.41,2.5-10.37-1.38-14.12,2.35,11.05,1.71,3.79,4.3-.02,7.47-10.15,8.46-8,19.85-10.7,30.93-2.43,10-2.51,20.91-3.73,31.66-3.01,26.46-15.33,51.34-31.63,72.13-.92,1.18-2.77,2.39-3.66,3.83.56.9,1.17-.24,1.6-.54,4.08-2.84,8.1-5.93,12.36-8.5,12.35-7.45,42.31-18.81,41.69-36.43-.26-7.34-7.19-14.16-14.63-11.92-.2.06-3.17,2.42-3.28,2.6-1.34,2.06.15,6.67-4.31,6.44-3.7-.19-3.15-5.08-1.18-6.86.21-.19,4.36-2.72,4.82-2.93,5.44-2.52,12.19-1.88,16.43,2.5,1.74,1.8,2.07,3.86,3.69,5.51l1.11,7.06c.59-2.3,1.53-4.49,1.99-6.84s.58-10.16,1.18-11c.47-.66,3.1-1.03,3.94-.79,1.52.43,3.19,3.86,4.66,4.73,2-6.58-6.09-10.03-6.83-15.38-.55-4.01,3.1-1.49,3.14-6.82.05-7.55-8.23-17.27-16.27-14.62-1.3.43-1.14,3.16-2.76,3.16-2.84-.01-2.05-4.15,2.17-4.81,20.78-3.25,27.85,28.46,22.94,43.8-1.98,6.19-6.58,10.76-9.33,16.6.88.88,4.36-4.81,4.91-5.54,3.81-4.96,9.12-12.73,10.45-18.94.46-2.17.53-9.26,1.17-10.06,1.41-1.79,4.44-.47,4.85,1.67.23,1.22.09,3.39-.11,4.67-1.65,10.41-17.74,29.27-26.05,35.99-1.12.91-7.71,4.74-7.95,5.15-.97,1.59.04,3.32-3.32,5.5-8.92,5.8-26.27,5.65-35.82,12.32l-9.62,5.62c2.25.11,3.81-1.75,5.68-2.6,12.34-5.64,27.2-11.41,40.5-5.87,3.56,1.48,6.74,3.18,7.8,7.15-.12,1.34-7.45.47-5.61,3.49.87,1.43,6.49,1,8.66,1.5,2.86.67,6.22,2.5,7.91,4.93,1.86,2.67,3.85,7.72,4.04,10.95.28,4.77-1.53,8.5-4.55,12.02-.65-.75.27-1.88.23-2.88-.3-6.9-7.66-5.25-12.36-6.37s-8.41-4.25-10.06-8.39c-.93-.14-.43.64-.38,1.18.2,1.97,1.05,4.28-.11,6.08-2.29,1.62-12.11-4.93-14.87-6.06-32.03-13.16-55.39,12.2-78.79,28.99-9.75,6.99-20.78,14.06-31.06,20.29-47.41,28.74-114.69,51.65-125.6,112.94l.52,4.54c.27-4.9,1.49-10.65,3.14-15.3,10.12-28.63,38.14-53.53,65.12-67.01,31.5-15.74,91.23-33.57,123.92-16.02,19.17,10.29,30.83,36.58,11.6,53.13-12.31,10.6-32.32,8.63-46,1.6,2.98-.72,6.35.86,9.33.82,6.74-.07,15.67-4.29,20.07-9.39.7-.81,4.27-7.49,4.33-7.98.94-7.47-1.79-2.47-4.45-.7-4.33,2.88-10.19,4.79-10.06-2.55.08-4.82,1.59-9.12,1.1-14.42-.79-8.52-6.75-17.13-15.5-18.46,2.83,3.25,3.59,14.25-1.45,15.39-4.35.99-10.91-3.05-15.24-4.32-38.81-11.32-88.88,15.96-115.42,43.19-4.02,4.12-9.62,10.47-12.38,15.43-.48.87-1.72,2.59-1.25,3.57,9.86-14.35,26.9-26.38,44.46-28.82,3.88-.54,16.58-.05,18.41-3.11,1.08-1.8.61-5.19-1.61-5.83-.36-.1-3.56.72-2.16-.75,1.24-1.3,7.53-.42,9.28.61,7.56,4.45,7.76,13.54.35,18.1,4.4.72,8.97,3.83,12.31,6.68,7.17,6.13,11.81,14.86,10.63,24.55-.8,6.56-8.52,13.4-15.17,13.71-1.24-1.07.13-.86.51-1.12,3.04-2.12,5.86-4.77,4.16-8.91-2.81-6.84-19.45-4.48-24.2-10.17-1.52-1.82-2.9-7.33-3.2-7.62-.84-.8-2.24,2.41-2.86,3.02-2.15,2.11-5.9,3.44-8.9,3.4,3.2-11.54-5.88-15.35-15.86-12.92-10.75,2.62-20.55,11.22-24.66,21.34-5.8,14.27-6.38,26.05-1.22,40.55,5.67,15.94,15.86,29.24,30.79,37.67,1.5.17.45-.71-.01-1.06-2.45-1.9-5.75-3.61-8.24-5.66-17.93-14.76-31.86-46.82-12.16-65.83,11.2-10.81,33.76-7.9,40.31,6.66.46,1.02,2.82,6.9,2.87,7.3.24,1.87.63,6.06-1.64,6.19-.65-9.37-12.84-17.5-21.59-17.09-2.84.13-9.09,2.74-9.97,5.85,3.2-1.28,15.81-1.35,13.83,4.46-.56,1.65-10.32,4.4-12.59,5.62-5.8,3.1-9.43,8.34-9.26,15.07,2.19-.48,1.95-2.94,4.59-3.2,6.1-.62,3.6,10.57,3.97,14.7.41,4.57,4.55,14.36,7.65,17.75.17.18,1.78,1.36,1.42-.08-4.4-3.32-7.57-18.61-4.02-22.23,1.68-1.71,4.03-.8,4.08,1.9.03,1.55-.34,5.35-.54,6.99-.12,1-.99.7-1.11,1.11-.09.33,1.27,5.33,1.57,6.37,2.86,9.74,18.45,22.2,28.23,24.18s21.43-2.15,22.55-13.57c2.03-20.71-31.96-18.8-26.96.87,2.42,9.53,18.26,7.88,16.08-.56-1.09-4.23-4.57-2.86-6.08-3.82-1.89-1.21.8-5.06,4.99-2.06.27.19,2.81,2.9,2.9,3.1,2.31,4.99-2.94,10.27-7.77,10.76-3.64.36-6.1-.4-8.88-2.61-10.05-7.97-.41-21.53,9.99-22.49,13.19-1.22,22.83,6.95,21.01,20.48-.66,4.87-3.4,6.5-6.28,10.03,5.68-.48,12.14-1.91,17.31-4.34,13.01-6.12,28.14-30.57,13.43-41.65-11.05-8.32-25.69,2.4-18.91,16.24,1.53,3.14,3.14,4.2,5.82,6.21-3.53-.24-7.61-1.37-10.89-2.75-10.83-4.54-15.24-13.67-13.03-25.18,1.89-9.85,10.06-16.22,19.52-18.45,12.3-2.9,24.99.16,34.08,8.94.87-2.42-2.4-3.34-2.94-5.34,3.02-.07,6.37,2.07,8.56,4,4.6,4.05,7.45,9.38,8.01,15.53,3.18,35.31-36.53,53.66-66.58,54.28-58.17,1.2-116.85-46.39-92.84-107.94,14.69-37.65,40.05-55.86,70.38-80.34,4.35-3.51,13.78-10.28,15.4-15.62,4.44-14.64-12.62-19.92-23.84-15.82-4.83,1.76-5.99,4.55-8.9,8.32l-1.11,7.06c-.79-2.46-2.18-4.74-2.54-7.36-3.71-27.17,36.25-32.45,43.72-8.69.78.1.96-1.4,1.01-1.92.8-7.42-1.08-14.9-6.9-19.75-11.36-9.47-20.09,4.41-31.53,6.98-1.87.42-4.51,1.09-5.9-.29-.19,2.82-2.53,5.71-4.64,7.4-3.72,2.98-8.2,3.67-12.3,5.88-6.16,3.31-7.68,6.23-8.09,13.2-.03.56,1.1,3.49-.63,2.39-.49-.31-2.05-4.56-2.3-5.45-3.48-12.13-1.38-28.16,10.48-34.76,1.66-.92,7.35-2.53,7.34-4.44,0-3.94-11.04-2.37-12.59.26-.7-.63,1-2.56,1.61-3.2,9.56-10.05,27.34-13.05,40.63-11.23,24.38,3.34,41.01,25.65,34.46,49.96-5.43,20.17-30.3,32.4-46.14,43.72-3.01,2.15-8.35,5.95-10.79,8.47-.62.64-.06.6.55.55,23.68-16.84,50.49-28.4,75.31-43.43,9.79-5.93,19.97-12.19,29.21-18.93,14.44-10.53,24.8-23.64,34.09-38.61,9.4-15.15,23.58-39.48,10.01-56.25-7.36-9.09-27.61-9.98-34.65,0-10.62,15.05,7.54,31.4,23.73,24.82,11.69-4.75,8.3-22.01-4.5-20.01-4.55.71-3.47,4.21-4.09,4.73-.33.27-1.68-.02-2.32.04-2.08.22,3.95,5.25,3.96,5.63l-3.2.81c2.04,2.42,6.36.91,8.02-1.61.96,8.3-11.3,8.02-13.11,1.09-3.1-11.83,12.16-16.22,19.65-9.65,12.81,11.25-1.57,24.03-15.3,22.41-21.35-2.52-24.74-31.52-1.96-36.61,15.38-3.43,27.55,4.95,32.6,18.91l1.12,5.45c-.09-3.74.76-7.19.56-10.98-.43-8.5-5.16-19.67-12.67-24.23-2.13-1.29-8.81-3.08-8.72-5.72.13-3.67,6.28-.88,7.95.07,22.95,13.22,15.98,47.28,4.87,65.84l-6.95,14.06c.1.11,1.84-1.13,2.14-1.48,21.67-24,38.21-72.77,23.03-103.25-4.64-9.31-7.05-8.91-13.11-15.66-5.24-5.84-6.37-14.58,3.7-14.4,1.13-.11-1.03-2.11-1.47-2.3-5.25-2.18-13.43-.39-18.7,1.37-3.42,1.14-13.23,7.59-13.04-.33.05-2.02,2.51-5.12,4.06-6.51,1.87-1.66,4.27-2.2,5.89-4-14.97-3.53-23.39,12.92-20.18,25.79.59,2.36,2.04,4.4,3.09,6.54.25.51,1.01,1.49.25,1.89-2.68-3.15-5.37-5.44-7.65-8.93-4.64-7.09-8.08-18.66-3.48-26.76,2.13-3.75,8.56-9.58,12.52-11.59,12.53-6.34,31.17-3.95,41.93,5.02.4.08.36-.56.26-.79-.13-.29-3.76-4.41-4.23-4.86-10.69-10.18-29.88-19.67-44.99-16.57-2.58.53-13.78,5.63-15.25,3.54-1.78-4.96,4.44-6.61,8.2-7.38,29.41-6,56.95,16.69,69.26,41.18,13.5,26.87,14.44,60.57,5.12,88.85-1.13,3.43-2.09,7.03-3.12,10.49.76-.01,1.05-1.52,1.31-2.16.73-1.77,1.22-3.66,1.95-5.43,20.53-49.83,6.81-105.42-40.95-133.63-16.84-9.95-40.59-11.14-56.16,2.17-6.35,5.43-6.18,8.52-10.04,14.58-.73,1.14-3.14,4.01-4.43,3.1-1.62-1.15-1.46-4.31-3.45-4.32.18,3.14.11,5.34-1.14,8.22-2.39,5.49-11.12,5.51-4.75,13.17-4.25-.79-8.6-4.77-10.26-8.72-.71-1.69-.6-2.84-1.01-4.25-.17-.58-1.53-.33-1.07-3.37.14-.95.86-.69,1.06-1.19.72-1.85.61-2.87,2.19-4.66,1.74-1.98,5.32-2.68,4.81-5.62-3.39-.29-6.47,3.51-5.9-2.42,1.86-19.4,43.55-19.11,56.95-18.42.63.03,2.96.37,2.96-.55-14.89-1.9-29.81-1.9-44.26,2.53-11.9,3.64-29.08,12.85-32.71,25.59-1,3.52-.89,7.37-1.67,10.54-.1.4-2.55,3.42-3.45,3.41-4.56-.02-2.5-8.6-1.72-11.16,4.14-13.54,19.65-23.83,32.33-28.64,2.78-1.06,5.7-2.01,8.7-2.27.1-.97-1.79-.55-2.35-.47-10.26,1.49-24.49,9.03-32.14,15.99-7.03,6.39-10.54,12.97-13.4,21.9-.63,1.97-.95,4.48-1.54,6.48-1.16,3.94-4.76,5.48-7.26,1.84-.68-1-.62-2.58-1.6-2.94-3.43,12.77,6.35,19.62,16.33,24.57,2.65,3.15-1.42,5.06-4.29,5.39-3.7.43-7.25-.99-10.44-2.69-.17,3.19,4.67,6.97,7.36,7.88,7.89,2.69,20.03-1.4,25.27-7.75.58-.7,2.16-4.5,2.39-4.4,1.17.46.42,1.18.27,1.85-3.51,15.78-19.33,25.99-35.3,20.88-6.52-2.09-10.63-5.5-13.83-11.31-2.67-4.85-4.55-10.13-4.35-15.96s3.39-13.52,6.33-18.29c1.34-2.17,3.13-3.91,4.63-6.06.3-.43,1.44-1.04.54-1.6-1.24,1.57-3.27,3.16-4.46,4.63-14.69,18.15-21.22,49.97-10.29,71.21,20.23,39.33,88.47,57.84,115.14,15.49,13.64-21.66-8.76-56.42-33.8-47.72-3.76,1.3-8.65,4.77-5.37,9.09.86,1.14,3.09,1.22,2.68,2.12-.55,1.21-4.54,2.1-5.88,1.88.62,2.1,1.45,3.11.95,5.49-.78,3.7-7.5,7.46-3.3,11.56l4.49.85c-2.41,2.95-8.12,2.06-10.98.29-.36-.22-4.84-4.85-5.08-5.22-2.24-3.56-1.61-10.16-.52-14.05-5.91-.48-9.39-7.19-3.48-10.7-.67,8.9,6.99.13,9.95-1.81,16.26-10.63,40.05-4.44,51.51,10.41l4.58,7.45c-.07-1.18-.17-2.76-.58-3.85-5.51-14.63-18.23-24.15-34.44-23.42-2.42.11-8.27,1.89-10.12.58-1.03-.73.74-3.71,1.3-4.49.37-.52,1.25-.1,1.07-.91-2.7.33-4.29,2-7.2,2.16-2.67.15-7.6-1.77-8.86-1.41-.23.07-2.98,1.88-3.07,2.04-.51.84.65,2.4-1.18,2.02-1.45-6.59,3.97-15.53,10.94-16.06,1.14-.09,2.59-.07,3.73.06,1.68.2,5.31,2.47,5.93-.05-5.7-2.56-2.04-4.62,2.27-5.21,15.45-2.11,33.93,19.53,40.02,31.89,14.57,29.59,3.25,65.77-29.71,75.76-2.29.69-13.82,2.52-14.34,3.05-.23.23-.76,2.88-1.26,3.83-8.31,15.89-39.27,11.03-52.71,4.72-16.18-7.6-31.46-30.97-32.78-48.52-.3-4.01.09-8.06.53-12.03,1.03.22.94,1.07,1.07,1.87,1.95,12.48,13.55,31.06,24.1,38.48,3.67,2.58,8.3,3.75,11.37,5.74,1.2.78,3.47,2.94,2.67,4.18-2.02,3.1-5.84,3.5-9.26,3.23,5.53,6.16,14.91.21,21.53,1.19,5.56.82,1.01,3.79,5.08,6.15,7.72,4.49,26.99,2.59,27.4-8.95-10.78,1.43-22.78-.19-33.15-3.48-39.13-12.43-60.22-52.95-47.52-91.93.77-2.36,1.34-4.9,2.05-7.28-1.14.7-1.43,2.73-2.12,3.88-2.56,4.21-3.97,6.69-5.52,11.73-1.35,4.36-2.12,9.74-1.48,14.64.13.99.99.68,1.1,1.14,1.14,4.77,2.09,14.87,1.61,19.68-.53,5.41-4.78,10.69-10.69,8.84,5.98,12.94-11.82,26.14-22.48,16.86-4.55-3.96-4.1-11.12.01-15.26-2.41,5.84,3.58,11.32,9.05,8.25,2.12-1.19,5.32-5.95,6.18-8.26,2.71-7.29,1.87-13.73,2.42-21.11,1.29-17.18,9.44-32.37,20.6-45.17.48-.55,3.8-4.48,3.45-4.85-14.64,13.8-32.41,15.27-51.63,15-3.83-.05-6.54-1.08-10.83-.18-8.56,1.8-6.23,9.14,1.5,8.72-4.99,7.62-19.06,3.21-20.27-5.67-1.35-9.89,7.31-14.75,15.99-13.06-1.42-3.34.34-4.19,3.46-4.3,5.87-.2,9.73,4.12,15.25,4.83l-7.67-3.82c-7.78-5.27-13.15-10.89-15.6-20.24-.54-2.08-.41-4.35-.82-6.05-.11-.45-.97-.15-1.1-1.14s-.14-4.46.05-5.28c.26-1.08.77-2.66,1.12-4.32,3.32-15.7,11.96-18.19,24.37-25.37,8.98-5.2,28.13-14.64,26.85-27.05-.54-5.28-5.81-10.17-11.31-8.75-3.79.98-2.42,4.81-4,6.31-3.61,3.43-6.85-1.89-1.77-5.66,7.02-5.2,17.4-1.74,18.6,7.11.96,7.09-3.05,13.87-8.41,18.06-.54,1.32,1.61.4,2.41,1.32.6.7.76,2.17.41,3.05-1.8,4.56-18.89,7.26-23.79,8.88l-5.23,2.51c8.4-2.13,16.84-2.5,24.98.97,12.32,5.25,16.39,20.93,31.46,19.92,8.21-.55,14.2-6.08,13.03-14.68-1.57-11.55-20.67-9.61-20.3,2.08.28,8.8,12.9,8.49,12.32,2.21-.32-3.41-4.87-2.98-5.33-3.55-1.56-1.92,3.04-2.98,5.62-.53,5.41,5.13-5.51,14.52-12.32,6.98-1.99-2.21-3.06-4.57-2.38-7.67.1-.44.87-.42,1.04-.76,2.16-4.15,3.8-6.75,8.98-7.49,15.6-2.22,19.01,18.09,4.24,23.49-7.6,2.78-14.55.16-20.68-4.38-.79,1.91,1.36,3.58,1.55,4.16.72,2.14.76,6.59.51,8.88-.16,1.5-2.1,5.79-2.93,7.23-5.87,10.07-19.52,13.89-29.8,8-14.78-8.46-9.28-31.66,8.95-29.81,11.93,1.21,14.94,15.96,2.46,18.13-.78-.69,2.66-3.39,2.84-3.86,1.33-3.48.23-7.1-3.38-7.9,3.32,9.27-2.64,2.41-5.76,1.21-2.05-.79-3.38-.95-5.47-.14.22,1.11,2.12.57,1.57,2.36-5.34,2.67-7.95,6.39-6.23,12.47,2.25,2.43,2.91,4.99,6.32,6.77,9.87,5.15,24.1-.5,27.25-11.15,8.11-27.42-34.23-46.28-51.38-20.75-3.21,4.78-3.91,13.23-3.73,18.85l1.87-9.09c1.56-5.42,7.66-11.61,12.74-14,2-.94,11-4.05,12.07-1.17,1.18,3.17-5.45,2.52-7.56,3-5.82,1.32-10.04,5.04-12.89,10.1-3.23,5.73-3.8,11.09-2.94,17.78.25,1.96,2.51,6.76,3.59,8.71,3.84,7.02,15.17,12.73,22.96,13.95.57.09,2.35.63,2.26-.39-3.91-.37-8.32-2.18-11.79-3.99-5.55-2.91-13.84-9.17-13.88-16.07-.01-2.79,1.67-8.75,5.38-7.53,2.17,3.64-1.97,2.08-3.21,3.82-4.05,5.65,6.07,14.62,11.59,15.1,2.7.23,3.54-2.45,5.5-1.82,4.32,1.39,6.78,9.24,12.82,8.34.03-.81-1-.66-1.54-1.39-2.04-2.77-2.48-5.66,1.81-5.6,1.86.03,3.53.95,5.36,1.11,17.9,1.57,33.73-12.98,47.73-21.91,15.76-10.04,31.88-20.56,50.4-24.63l-4.56-.55c-19.11,3.7-55.63-.8-64.15-21.38-.95-2.3-4.02-13.09.97-11.71,2.03.56,1.13,4.65,1.43,6,.09.39.91.31,1.04.75.47,1.71.34,3.7,1.07,5.79,2.49,7.11,13.55,14.13,20.46,16.45,11.38,3.82,24.34,4.28,36.25,4.12l-17.55-3.03c-8.07-2.08-16.53-4-23.7-8.39-6.75-4.13-14.13-11.4-13.3-19.86.54-5.53,4.1-.2,6.16-.44,1.82-.21,1.24-2.39.49-3.54-2.82-4.32-6.84-3.8-6.69-10.99.09-4.43,4.24-11.07,7.57-13.86,2.83-2.37,5.91-3.39,9.32-4.59.85,1.58-2.29,2.69-2.78,3.37ZM120.74,44.61c-.71-.55-4.08-3.31-4.34-3.42-2.41-1.05,1.14,2.77,1.62,3.19,9.25,7.99,21.91,13.58,33.95,15.52l-9.76-3.34c-8.71-3.25-14.23-6.33-21.48-11.95ZM281.4,101.62c-.59.9.44,12.79,0,14.98,1.25.07.95.18,1.07-.79.4-3.1-.23-6.92,0-10.17,1.18-16.03,8.82-33.67,22.21-43.05,2.48-1.74,5.45-3.57,8.28-4.56-.03-1.56-8.15,3.18-8.74,3.56-9.45,6.11-17.68,19.19-20.32,29.96-.77,3.14-.78,7.15-1.42,9.72-.14.56-1.05.3-1.08.35ZM195.29,73.28c-12.38.91-25.95,5.87-35.01,14.45-1.37,1.29-3.35,2.79-3.49,4.8,7.27-8.27,16.91-13.55,27.39-16.73l11.11-2.52ZM263.42,121.75c-4.61-6.08-9.6-10.52-16.79-13.44-8.92-3.62-22.47-5.67-30.47.79,3.26-1.22,6.35-2.85,9.9-3.2,11.72-1.14,24.7,3.7,33.18,11.74,11.76,11.16,17.66,36.73,18.45,52.15.16,3.2-.15,6.45-.02,9.66.03.65-.4,1.99.53,1.86-.22-5.58.32-11.26,0-16.84-.84-14.47-6-31.16-14.77-42.72ZM308.67,272.78c-10.89-8.25-27.62-8.48-40.67-6.17-6.12,1.08-11.97,3.5-17.63,5.91.02.95,9.87-2.84,10.81-3.1,11.32-3.08,24.26-4.19,35.73-1.2,4.06,1.06,7.75,3.37,11.75,4.55Z"/>
`;

const PATH_ACCENT_LEAVES = `
  <path d="M186.11,268.4c.58-.33,1.65-3.7,2.22-4.46,6.87,2.03,7.59,11.01,6.91,17.08-2.04,18.2-30.28,40.83-45.46,49.74-5.43,3.19-11.67,6.22-17.59,8.34l11.52-8.54c13.85-12.43,23.88-22.23,22.17-42.53-.39-4.6-2.43-8.34-3.37-12.67-2.01-9.25,1.33-4.89,7.66-4.45-4.24-3.08-7.2-7.43-6.97-12.86.31-7.46,2.34-8.98-6.93-10.67,8.13-5.15,26.24.89,27.66,10.83.44,3.06-1.13,7.25-.71,8.7.36,1.22,1.71,2.18,2.9,1.49ZM173.69,298.8c4.99-11.22,6.31-24.58,1.81-36.17-1-.12-.39,1.07-.29,1.63,1.15,6.2,2.4,10.18,1.92,16.84-.78,11.02-4.7,17.55-10.19,26.32-1.55,2.48-2.81,5.16-4.8,7.36-.16,1.51.66.44,1.08,0,1.48-1.55,2.49-3.49,3.73-5.22,2.37-3.32,5.08-7.03,6.74-10.77Z"/>
  <path d="M85.66,127.84c-.98,7.58-.11,16.75,1.76,24.18,2.17,8.63,9.46,17.39,17.66,21.38,2.57,1.25,11.99,3.23,12.61,5.63.53,2.08-2.9,2.5-3.68,3.9,3.16-.06,6.39-.16,9.38,1.06,3.77,1.54,5.37,6.46,9.73,4.95,1.94-.67,1.74-2.13,3.35-2.26-1.42,8.57-14.04,14.6-21.57,10.61-1.28-.68-5.33-4.86-5.96-4.73-2.18.47.78,4.74.26,5.34-5.52,1.52-11.62-1.83-15.52-5.61-4.42-4.29-6.81-10.27-8.51-16.1-2.59-8.88-4.13-17.68-3.81-27.26.21-6.27,1.49-14.01,3.16-19.86.26-.9-.4-1.5,1.14-1.24ZM89.4,162.6c-2.79.11-.18,1.73-.04,2.02,2.91,6.07,4.74,10.45,9.65,15.39,3.93,3.96,10.02,8.38,15.53,9.33l-8.27-4.29c-7.48-5.82-14.13-13.18-16.87-22.45Z"/>
  <path d="M246.1,156.72c6.14-1.39,12.43,3.93,15.25,9.08,1.86,3.39,3.38,7.26,3.93,11.05,2.32,16.17-.46,35.17-7.91,49.28-.51.96-.26,2.55-1.37,3.33l1.35-10.86c.11-.45.97-.15,1.1-1.14.39-2.96.39-13.15,0-16.12-.04-.34-1.93-5.32-2.31-6.25-2.04-4.98-5.58-9.82-9.78-13.22-2.72-2.2-10.13-5.09-11.52-7.2-2.24-3.38,2.47-2.79,3.78-4.58-2.52.08-5.4-.54-7.65-1.71-5.22-2.7-6.41-11.61-13.73-5.25,2.61-9.01,18.69-13.2,24.81-5.83.98,1.18,1.93,4.12,3.26,4.26,2.98.32,1.65-3.28.8-4.84ZM260.54,205.39v-8.29c0-8.27-7.7-23.24-13.9-28.89-1.33-1.21-3.68-2.72-5.35-3.47,5.66,4.85,10.72,10.02,13.83,16.92,1.15,2.56,1.53,5.75,3.24,7.55l2.18,16.17Z"/>
  <path d="M141.28,346.06l27.1-12.73c22.18-9.53,39.16-25.67,58.2-39.14,2.13-1.51,11.5-7.21,12.05-1.86.3,2.92-8.08,8.7-10.46,10.39-6.1,4.33-12.99,8.46-19.64,11.91-.63.32-1.74.92-.14.93l14.36-7.57c5.22-3.3,10.44-6.4,14.81-10.86,3.46-3.53,8.58-13.64,14.38-10.13,2.83,1.71,2.54,5.16.59,7.46-3.71,4.37-12.65,9.35-17.84,12.12-24.37,12.98-49.48,22.4-75.07,32.43-6.03,2.36-11.94,5.9-18.34,7.05Z"/>
  <path d="M214.25,377.94c2.55,2.42,5.94,5.02,5.68,9.04-.14,2.07-.79,3.07-2.9,2.93-3.57-.24-4.84-4.76-6.83-7.12-5.06-6-10.01-10.25-17.59-12.89-11.52-4.01-23.78-4.53-35.81-2.96-.12.93,1.21.5,1.86.53,4.66.19,8.49-.02,13.22.69,8.65,1.29,22.85,6.82,28.23,14.02,3.13,4.19,1.81,9.47-3.7,6.37-1.67-.94-2.5-3.07-3.77-4.26-6.15-5.75-10.73-9.73-19.16-11.86-32.03-8.08-63.26,9.85-88.35,27.66-.18-1.03.69-1.54,1.35-2.13,5.71-5.08,17.62-12.23,24.49-16.15,29.36-16.76,75.59-30.19,103.28-3.87Z"/>
  <path d="M258.23,318.95c.33.45.82,2.05.48,2.53l-4.05,1.31c3.33,2.21,6.33,1.48,8.15,5.76.42.99.19,1.94.44,2.67.17.5.96.21,1.08,1.19.28,2.18-.92,1.75-1.08,2.28-.59,1.96-1.11,6.56-3.52,7.62-1.46.64-.24-1.82-.24-2.4-.02-3.4-4.1-2.98-6.64-4.63-1.53-.99-3.86-3.89-4.08-5.8-1.15.23-.13,2.24-.77,3.23-1.75,2.66-6.83-4.3-7.82-5.06-2.78-2.16-9.18-4.85-12.66-5.52-10.04-1.94-21.38,2.58-30.61,6.28l5.07-3.75c12.4-7.95,45.59-20.18,56.25-5.71Z"/>
  <path d="M269.09,358.36c-.45.49-5.22-1.32-6.2-1.56-.78-.19-.92-.02-.76.76.51,2.54,3.46,3.32,4.83,4.95,4.48,5.34,6.39,14.41,3.49,21.03-.49,1.12-2.78,4.78-3.6,6.01-2.68,4.06-7.55,7.94-12.19,9.46-.89-.86,3.97-4.22,4.51-4.84,6.06-6.89,9.02-19.25,5.07-27.9-13.67-29.95-42.35-33.15-72.42-30.36l-26.48,4.54c3.98-2.03,9.34-3.4,13.79-4.39,21.89-4.88,53.61-6.24,73.92,4.38,6.31,3.3,17.11,9.75,16.03,17.93Z"/>
  <path d="M208.89,243.69c11.02,20.63,2.07,44.69-15.47,58.52-3.25,2.56-7.99,5.53-12.03,6.41,1.34-1.74,3.58-2.74,5.11-4.25,8.84-8.77,16.02-21.71,15.21-34.52-.18-2.91-1.74-5.79-.69-8.71,1.31-3.64,7.73.46,8.73,3.08.84.15.57-.76.55-1.34-.29-6.97-11.44-10.82-10.21-15.93.14-.57,2.75-.97,2.67-3.79-.22-7.51-11.4-17.71-18.67-13.95-1.81.94-1.22,5.01-5.05,2.97-1.8-1.33,3.56-4.56,5.35-4.81,12.07-1.71,19.38,6.71,24.51,16.32Z"/>
  <path d="M191.24,180.03c9.6,12.32-10,28.59-20.2,33.47-18.43,8.83-48.03,3.59-62.39-11.05l9.11,3.72c11.9,3.2,25.29,5.13,36.75,1.02,2.37-.85,5.5-3.26,7.86-2.87,3.79.62,2.4,5.98.3,7.76,2.14,1.08,2.98-1.45,3.92-2.24.44-.37,1.33-.29,1.99-.94,2.38-2.33,2.18-7.22,6.42-9.12,1.78-.8,2.3.63,3.97.84,5.95.75,10.17-6.2,12.1-10.85.16-.39.92-.42,1-.8.19-.83.19-4.29,0-5.13-.05-.23-2.62-2.88-2.89-3.62-1.76-.84-3.58,0-4.58-2.09,3.37-2.74,4.37-1,6.64,1.91Z"/>
  <path d="M197.79,167.05c4.63,8.15,2.71,20.59-1.66,28.2-4.66,8.12-12.11,14.75-20.62,18.69,3.76-3.27,8.7-5.84,11.99-9.65,10.43-12.05,13.95-33.43-.49-43.84-2.32-1.67-5.43-2.3-7.63-4.64-.39-.42-1-.16-.68-1.47,2.11-2.23,5.37-.94,7.69.32,4,2.17,9.24,8.59,11.4,12.39Z"/>
  <path d="M233.27,309.69l4.83-2.38c10.15-3.58,27.13-5.5,37.42-2.16,1.69.55,3.79,1.01,3.79,3.21,0,4.2-7-1.07-9.57-1.71-7.41-1.85-17.33-1.41-24.82,0-3.98.75-7.66,2.45-11.65,3.05Z"/>
`;

const TRACED_ACANTHUS_PATHS = `${PATH_MAIN_SCROLL}${PATH_ACCENT_LEAVES}`;

function mountBackgroundLace() {
  const container = document.getElementById("bg-lace-layer");
  if (!container) return;

  const w = Math.max(window.innerWidth, 1200);
  const h = Math.max(window.innerHeight, 800);

  container.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grey-lace-tile" width="680" height="560" patternUnits="userSpaceOnUse">
          <g fill="#64748b">
            <g transform="translate(-30, 10) scale(0.92)">
              ${TRACED_ACANTHUS_PATHS}
            </g>
            <g transform="translate(710, 40) scale(-0.92, 0.92)">
              ${TRACED_ACANTHUS_PATHS}
            </g>
            <g transform="translate(340, 290) rotate(90) scale(0.68)">
              ${PATH_ACCENT_LEAVES}
            </g>
            <g transform="translate(340, 270) rotate(-90) scale(0.68)">
              ${PATH_ACCENT_LEAVES}
            </g>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grey-lace-tile)" />
    </svg>
  `;
}

function buildVerticalRailSVG(mirror = false) {
  const id = `lace-v-${++svgUid}`;
  const railHeight = Math.max(window.innerHeight - 48, 700);
  const vbWidth = 210;
  const vbHeight = Math.round((railHeight / 72) * vbWidth);
  const flipAttr = mirror ? `transform="translate(${vbWidth}, 0) scale(-1, 1)"` : "";

  let nodes = "";
  const stepY = 390;
  const count = Math.ceil(vbHeight / stepY) + 1;

  for (let i = 0; i < count; i++) {
    const y = i * stepY;
    const isEven = i % 2 === 0;
    if (isEven) {
      nodes += `
        <g transform="translate(-52, ${y}) scale(0.76)">
          ${TRACED_ACANTHUS_PATHS}
        </g>
        <g transform="translate(228, ${y + 195}) scale(-0.56, 0.56)">
          ${PATH_ACCENT_LEAVES}
        </g>
      `;
    } else {
      nodes += `
        <g transform="translate(262, ${y}) scale(-0.76, 0.76)">
          ${TRACED_ACANTHUS_PATHS}
        </g>
        <g transform="translate(-18, ${y + 195}) scale(0.56, 0.56)">
          ${PATH_ACCENT_LEAVES}
        </g>
      `;
    }
  }

  return `
    <svg class="lace-svg is-rail" viewBox="0 0 ${vbWidth} ${vbHeight}" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, true)}
      <g fill="url(#${id})" ${flipAttr}>
        ${nodes}
      </g>
    </svg>
  `;
}

function buildWideHorizontalSVG() {
  const id = `lace-h-${++svgUid}`;

  return `
    <svg class="lace-svg is-wide" viewBox="0 0 1054.82 358.04" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, false)}
      <g fill="url(#${id})" transform="translate(0, 358.04) rotate(-90)">
        ${TRACED_ACANTHUS_PATHS}
      </g>
      <g fill="url(#${id})" transform="translate(1054.82, 0) scale(-1, 1) translate(0, 358.04) rotate(-90)">
        ${TRACED_ACANTHUS_PATHS}
      </g>
    </svg>
  `;
}

function buildThinHorizontalDividerSVG() {
  const id = `lace-dt-${++svgUid}`;

  return `
    <svg class="lace-svg is-divider-thin" viewBox="0 0 1480 210" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, false)}
      <g fill="url(#${id})" transform="translate(180, 204) rotate(-90) scale(0.56, 0.72)">
        ${TRACED_ACANTHUS_PATHS}
      </g>
      <g fill="url(#${id})" transform="translate(1300, 6) scale(-1, 1) translate(0, 198) rotate(-90) scale(0.56, 0.72)">
        ${TRACED_ACANTHUS_PATHS}
      </g>
      <g fill="url(#${id})" transform="translate(520, 196) rotate(-90) scale(0.46, 0.54)">
        ${PATH_ACCENT_LEAVES}
      </g>
      <g fill="url(#${id})" transform="translate(960, 14) scale(-1, 1) translate(0, 182) rotate(-90) scale(0.46, 0.54)">
        ${PATH_ACCENT_LEAVES}
      </g>
    </svg>
  `;
}

function buildMedallionSVG() {
  const id = `lace-m-${++svgUid}`;

  return `
    <svg class="lace-svg is-medallion" viewBox="0 0 1054.82 358.04" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, false)}
      <g fill="url(#${id})" transform="translate(0, 358.04) rotate(-90)">
        ${TRACED_ACANTHUS_PATHS}
      </g>
      <g fill="url(#${id})" transform="translate(1054.82, 0) scale(-1, 1) translate(0, 358.04) rotate(-90)">
        ${TRACED_ACANTHUS_PATHS}
      </g>
    </svg>
  `;
}

function buildCornerSVG() {
  const id = `lace-c-${++svgUid}`;

  return `
    <svg class="lace-svg is-corner" viewBox="0 0 358.04 527.41" xmlns="http://www.w3.org/2000/svg">
      ${createGradientDefs(id, true)}
      <g fill="url(#${id})">
        ${TRACED_ACANTHUS_PATHS}
      </g>
    </svg>
  `;
}

function mountFlourishes() {
  mountBackgroundLace();

  document.querySelectorAll("[data-flourish]").forEach((el) => {
    const type = el.getAttribute("data-flourish");
    el.innerHTML = "";

    if (type === "rail-left" || type === "rail-right") {
      const isRight = type === "rail-right";
      el.innerHTML = buildVerticalRailSVG(isRight);
    } else if (type === "crown" || type === "scroll-wide") {
      el.innerHTML = buildWideHorizontalSVG();
    } else if (type === "divider-thin") {
      el.innerHTML = buildThinHorizontalDividerSVG();
    } else if (type === "medallion") {
      el.innerHTML = buildMedallionSVG();
    } else if (type === "corner") {
      el.innerHTML = buildCornerSVG();
    }
  });
}

/* =========================================================
   View Switcher (Selected Work / Archive / About / Coding / Contact / Resume)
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
    const tabTarget = tab.getAttribute("data-view-target");
    const tabJump = tab.getAttribute("data-jump-home");

    if (targetView === "home") {
      if (jumpSelector) {
        tab.classList.toggle("active", tabJump === jumpSelector);
      } else {
        tab.classList.toggle("active", tabJump === "#selected");
      }
    } else {
      tab.classList.toggle("active", tabTarget === targetView);
    }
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

function openWorkById(workId) {
  currentFilter = "all";
  document.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-filter") === "all");
  });
  renderGallery();

  const visible = getVisibleWorks();
  const idx = visible.findIndex((w) => w.id === workId);
  if (idx !== -1) {
    openModal(idx, 0);
  }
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

  // Featured cards that open a specific artwork in the modal
  document.querySelectorAll("[data-open-work]").forEach((card) => {
    const workId = card.getAttribute("data-open-work");
    card.addEventListener("click", () => openWorkById(workId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openWorkById(workId);
      }
    });
  });

  // View navigation buttons & anchor links
  document.querySelectorAll("[data-view-target]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const target = btn.getAttribute("data-view-target");
      if (btn.tagName === "A") e.preventDefault();
      switchView(target);
    });
  });

  // Section anchor jumps on the Home view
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
        ? "Newest First (Nov 2026 → Jul 2024)"
        : "Oldest First (Jul 2024 → Nov 2026)";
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

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("work-modal");
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openModal(activeWorkIndex - 1, 0);
    if (e.key === "ArrowRight") openModal(activeWorkIndex + 1, 0);
  });

  const initialHash = window.location.hash.replace("#", "");
  if (["about", "coding", "contact", "resume"].includes(initialHash)) {
    switchView(initialHash);
  } else {
    switchView("home");
  }
});
