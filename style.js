/* =========================================================
   Conrad Brousseau — Portfolio Archive & Dot-Matrix Filigree
   ========================================================= */

const WORKS = [
  {
    id: "mlnw-logo",
    title: "MLNW Logo",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 12,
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
    sortOrder: 11,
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
    title: "SOMA",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 10,
    medium: "Visual Identity & Graphic Design",
    description:
      "Atmospheric graphic composition centered around deep cobalt and oceanic blue tones, pairing fluid visual rhythm with restrained typographic structure.",
    variants: [
      { label: "Primary", src: "somablue.jpeg" }
    ]
  },
  {
    id: "orange-sunshine",
    title: "Orange Sunshine (5 Colorways)",
    category: "design",
    categoryLabel: "Design",
    date: "October 2026",
    sortOrder: 9,
    medium: "Brand Identity & Apparel Graphic Series · Illustrator",
    description:
      "Multi-colorway graphic series exploring warmth, retro typography, and high-contrast color blocking across five editions: Pink, Orange, Light Blue, Dark Blue, and White.",
    variants: [
      { label: "Pink", src: "osun.pink.jpeg" },
      { label: "Orange", src: "osun.orange.jpeg" },
      { label: "Light Blue", src: "osun.lightblue.jpeg" },
      { label: "Dark Blue", src: "osun.darkblue.jpeg" },
      { label: "White", src: "osun.white.jpeg" }
    ]
  },
  {
    id: "in-ur-dreams",
    title: "In Ur Dreams",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "October 2026",
    sortOrder: 8,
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
    sortOrder: 7,
    medium: "Information Design & Cartography · Digital",
    description:
      "Speculative cartography visualizing digital networks, hyperlinked spaces, and online subcultures as an interconnected geographic terrain.",
    variants: [
      { label: "Full Map", src: "internetmap.jpg" }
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
   Dot-Matrix Filigree & Orbital Star Flourish Generator
   ========================================================= */

function buildDotLayer(pattern, color, dotSize = 2, gapSize = 2, className = "base") {
  const rows = pattern.length;
  const cols = pattern[0].length;
  const layer = document.createElement("span");
  layer.className = `flourish-layer ${className}`;
  layer.style.gridTemplateColumns = `repeat(${cols}, ${dotSize}px)`;
  layer.style.gridTemplateRows = `repeat(${rows}, ${dotSize}px)`;
  layer.style.gap = `${gapSize}px`;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dot = document.createElement("span");
      dot.style.width = `${dotSize}px`;
      dot.style.height = `${dotSize}px`;
      dot.style.borderRadius = "50%";
      if (pattern[r][c] === "1") {
        dot.style.backgroundColor = color;
      }
      layer.appendChild(dot);
    }
  }
  return layer;
}

function createLayeredFlourish(pattern, orientation = "horizontal", dotSize = 2, gapSize = 2) {
  const stack = document.createElement("span");
  stack.className = `flourish-stack ${
    orientation === "vertical" ? "is-vertical" : "is-horizontal"
  }`;

  // Semi-transparent light blue offset layer
  stack.appendChild(
    buildDotLayer(pattern, "rgba(122, 184, 255, 0.56)", dotSize, gapSize, "echo-light")
  );
  // Semi-transparent turquoise offset layer
  stack.appendChild(
    buildDotLayer(pattern, "rgba(45, 212, 191, 0.48)", dotSize, gapSize, "echo-turq")
  );
  // Crisp monochrome medium-blue primary layer
  stack.appendChild(
    buildDotLayer(pattern, "#1d6fe8", dotSize, gapSize, "base")
  );

  return stack;
}

// Dot-matrix patterns traced directly from the S-scroll filigree & orbital star sketches
const FLOURISH_PATTERNS = {
  // Orbital Saturn-ring + four-point sparkle crossbar (Screenshot 2)
  crown: [
    "000000000000000000001000000000000000000000000000000000000000",
    "000000000000000000001000000000000000000000000000000000000000",
    "000000000000000000011100000000000000000000000000111111100000",
    "000000000000000000001000000000000000000000111111000000011000",
    "000000000000000000011100000000000000111111000000111110001000",
    "000000000000000100011100010000111111000001111111000100011000",
    "000000000000000110111110110011000001111110000000001110110000",
    "000011111111111111111111111111111111111111111111111111000000",
    "001100000000000110111110110011111110000000000000001110000000",
    "010001111111111100011100000000000000000000100000000100000000",
    "010110000000000000001000000000000000000001110000100000000000",
    "001100000000000000001000000000000000000000100001110000000000",
    "000000000000000000001000000000000000000000000000100000000000"
  ],
  // Horizontal double-line baroque S-scroll crossbar (Screenshot 3)
  "scroll-wide": [
    "000000000000000011111111111111000000000000000000000000000000",
    "000000111110001100000000000000110000111110000000000000000000",
    "000011000001110011111000111110001111000001100001111110000000",
    "001100111100001100001101100001100000111100011110000001100000",
    "010011000011001011101001011101001100000011000001111000010000",
    "010100111001001010101001010101001001110001001100000110010000",
    "001100101001000111110000111110001001010011001011100100110000",
    "000011011011000000000000000000001101101100000111111001100000",
    "000000111100000000000000000000000011110000000000000110000000"
  ],
  // Compact spiral vortex medallion (Screenshot 3 detail)
  medallion: [
    "0000001111111000000",
    "0000110000000110000",
    "0011001111110001100",
    "0100110000001100010",
    "1001001111100010001",
    "1010010000010010001",
    "1010010111010010001",
    "1010010101010010001",
    "1001001110010001010",
    "0100110000110011100",
    "0011001111001100000",
    "0000110000110000000"
  ],
  // Corner scroll bracket
  corner: [
    "111111111110",
    "110000000110",
    "101111110010",
    "101000010000",
    "101011010000",
    "101010010000",
    "100111100000",
    "110000000000",
    "110000000000",
    "100000000000"
  ],
  // Vertical double-line S-curve filigree rail (Screenshot 1)
  "rail-left": [
    "000011000000000000",
    "000101000000000000",
    "001001000000110000",
    "001010000001010000",
    "000110111100010000",
    "000011000011010000",
    "000010111001010000",
    "000010101001100000",
    "000001110011000000",
    "000000111100000000",
    "000011001100000000",
    "001100110011000000",
    "010011000000110000",
    "100100111100001100",
    "101001000010000110",
    "101001011010000011",
    "010100111100000010",
    "001110000000000110",
    "000001111111111000",
    "000000000011000000",
    "000000001100110000",
    "000000110011001100",
    "000001001100110010",
    "000010010011001001",
    "000010010101001001",
    "000001001110010010",
    "000000110001100100",
    "000000001110011000",
    "000001110000000000",
    "000110011000000000",
    "001001100100000000",
    "010010010100000000",
    "010010110100000000",
    "001001100100000000",
    "000110001000000000",
    "000001110000000000"
  ]
};

// Mirror the left vertical rail horizontally for the right rail
FLOURISH_PATTERNS["rail-right"] = FLOURISH_PATTERNS["rail-left"].map((row) =>
  row.split("").reverse().join("")
);

function mountFlourishes() {
  document.querySelectorAll("[data-flourish]").forEach((el) => {
    const type = el.getAttribute("data-flourish");
    const pattern = FLOURISH_PATTERNS[type];
    if (!pattern) return;
    const isVertical = type === "rail-left" || type === "rail-right";
    el.innerHTML = "";
    el.appendChild(
      createLayeredFlourish(pattern, isVertical ? "vertical" : "horizontal", 2, 2)
    );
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
  img.alt = `${work.title} — ${chosen.label}`;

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
        img.alt = `${work.title} — ${v.label}`;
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

  // View navigation buttons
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

  switchView(currentView);
});
