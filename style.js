/* =========================================================
   Conrad Brousseau — Portfolio Archive & Dot-Matrix Filigree
   ========================================================= */

const WORKS = [
  {
    id: "graffiti",
    title: "GRAFFITI",
    category: "design",
    categoryLabel: "Design",
    date: "December 2026",
    sortOrder: 13,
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
    title: "SOMA (2 Editions)",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 10,
    medium: "Album Cover & Visual Identity Series",
    description:
      "Atmospheric cover series exploring contrasting chromatic moods—deep cobalt blue and high-impact crimson red—pairing fluid ornamental rhythm with restrained typographic structure.",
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
    sortOrder: 9,
    medium: "Brand Identity & Apparel Graphic Series · Illustrator",
    description:
      "Multi-colorway graphic series exploring warmth, retro typography, and high-contrast color blocking across six editions: Pink, Orange, Light Blue, Dark Blue, Purple, and White.",
    variants: [
      { label: "Pink", src: "osun.pink.jpeg" },
      { label: "Orange", src: "osun.orange.jpeg" },
      { label: "Light Blue", src: "osun.blue.jpeg" },
      { label: "Dark Blue", src: "osun.magenta.jpeg" },
      { label: "Purple", src: "osun.pruple.jpeg" },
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
   Dot-Matrix Filigree & Sparkling Orbital Star Generator
   ========================================================= */

function mirrorHorizontal(halfRows) {
  return halfRows.map((leftHalf) => {
    const rightHalf = leftHalf.split("").reverse().join("");
    return leftHalf + rightHalf;
  });
}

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
      dot.className = "flourish-dot";
      dot.style.width = `${dotSize}px`;
      dot.style.height = `${dotSize}px`;
      dot.style.borderRadius = "50%";
      if (pattern[r][c] === "1") {
        dot.style.backgroundColor = color;
        // Randomly twinkle ~22% of dots on the primary base layer for sparkling lace effect
        if (className === "base" && Math.random() < 0.22) {
          dot.classList.add("is-sparkle");
          dot.style.setProperty("--sparkle-dur", `${(2.1 + Math.random() * 2.4).toFixed(2)}s`);
          dot.style.setProperty("--sparkle-delay", `${(Math.random() * 3.5).toFixed(2)}s`);
        }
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
    buildDotLayer(pattern, "rgba(122, 184, 255, 0.58)", dotSize, gapSize, "echo-light")
  );
  // Semi-transparent turquoise offset layer
  stack.appendChild(
    buildDotLayer(pattern, "rgba(45, 212, 191, 0.52)", dotSize, gapSize, "echo-turq")
  );
  // Crisp monochrome medium-blue primary layer with twinkling star nodes
  stack.appendChild(
    buildDotLayer(pattern, "#1d6fe8", dotSize, gapSize, "base")
  );

  return stack;
}

// Symmetrical center crossbars (mirrored left-to-right) & full-height side filigree
const FLOURISH_PATTERNS = {
  // Symmetrical double-winged orbital star & sparkle crossbar
  crown: mirrorHorizontal([
    "000000000000000000000000000001",
    "000000000000000000000000000001",
    "000001111110000000000000000011",
    "000110000001111000000000000001",
    "001000111110000111100000000011",
    "010011000001111000011110001011",
    "010100111110000111100001101111",
    "001111111111111111111111111111",
    "000011111111111111111111101111",
    "000000001000000000000000001011",
    "000000011100010000000000000001",
    "000000001000111000000000000001",
    "000000000000010000000000000001"
  ]),
  // Symmetrical double-line baroque S-scroll crossbar
  "scroll-wide": mirrorHorizontal([
    "000000000000000001111111111111",
    "000000011111000110000000000000",
    "000001100000111001111100011111",
    "000110011110000110000110110000",
    "001001100001100101110100101110",
    "001010011100100101010100101010",
    "000110010100100011111000011111",
    "000001101101100000000000000000",
    "000000011110000000000000000000"
  ]),
  // Symmetrical spiral medallion
  medallion: mirrorHorizontal([
    "0000001111",
    "0000110000",
    "0011001111",
    "0100110000",
    "1001001111",
    "1010010000",
    "1010010111",
    "1010010101",
    "1001001110",
    "0100110000",
    "0011001111",
    "0000110000"
  ]),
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
  // Larger vertical double-line S-curve filigree rail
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

    if (isVertical) {
      // Repeat the scroll unit cleanly to fill the full height of the viewport
      const unitHeight = pattern.length * 5;
      const availableHeight = Math.max(window.innerHeight - 92, unitHeight);
      const repeats = Math.max(3, Math.ceil(availableHeight / unitHeight));
      for (let i = 0; i < repeats; i++) {
        el.appendChild(createLayeredFlourish(pattern, "vertical", 3, 2));
      }
    } else {
      el.appendChild(createLayeredFlourish(pattern, "horizontal", 2, 2));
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
  window.addEventListener("resize", mountFlourishes);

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

  switchView(currentView);
});
