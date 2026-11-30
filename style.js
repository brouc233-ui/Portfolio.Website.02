/* =========================================================
   Conrad Brousseau — Portfolio Archive & Classical Flourishes
   ========================================================= */

const WORKS = [
  {
    id: "mlnw-logo",
    title: "MLNW Logo",
    category: "design",
    categoryLabel: "Design",
    date: "November 2026",
    sortOrder: 16,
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
    date: "October 2026",
    sortOrder: 15,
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
    id: "orange-sunshine",
    title: "Orange Sunshine (5 Colorways)",
    category: "design",
    categoryLabel: "Design",
    date: "September 2026",
    sortOrder: 14,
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
    id: "somablue",
    title: "Somablue",
    category: "design",
    categoryLabel: "Design",
    date: "August 2026",
    sortOrder: 13,
    medium: "Visual Identity & Graphic Design",
    description:
      "Atmospheric graphic composition centered around deep cobalt and oceanic blue tones, pairing fluid visual rhythm with restrained typographic structure.",
    variants: [
      { label: "Primary", src: "somablue.jpeg" }
    ]
  },
  {
    id: "internet-map",
    title: "Internet Map",
    category: "design",
    categoryLabel: "Design",
    date: "April 2026",
    sortOrder: 12,
    medium: "Information Design & Cartography · Digital",
    description:
      "Speculative cartography visualizing digital networks, hyperlinked spaces, and online subcultures as an interconnected geographic terrain.",
    variants: [
      { label: "Full Map", src: "internetmap.jpg" }
    ]
  },
  {
    id: "pybay-2025",
    title: "PyBay 2025 Conference Graphics",
    category: "design",
    categoryLabel: "Design",
    date: "September 2025",
    sortOrder: 11,
    medium: "Event Branding, Merch & Social Media System",
    description:
      "Official promotional graphics, merchandise artwork, and social media visual assets produced for PyBay, the San Francisco Bay Area Python conference.",
    variants: [
      { label: "Main Poster", src: "pybay2025.1.JPG" },
      { label: "Promo Graphic", src: "pybay2025.2.JPG" }
    ]
  },
  {
    id: "in-ur-dreams",
    title: "In Ur Dreams",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "July 2025",
    sortOrder: 10,
    medium: "Digital Illustration",
    description:
      "Surreal figurative illustration exploring dream logic, saturated color relationships, and expressive character silhouettes.",
    variants: [
      { label: "Artwork", src: "inurdreams.png" }
    ]
  },
  {
    id: "monuments-of-worship",
    title: "Monuments of Worship",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "May 2025",
    sortOrder: 9,
    medium: "Architectural & Conceptual Drawing",
    description:
      "Large-scale architectural study examining monumental form, sacred geometry, and dramatic light across towering structural elevations.",
    variants: [
      { label: "Artwork", src: "monumentsofworship.JPG" }
    ]
  },
  {
    id: "escapism",
    title: "Escapism",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "April 2025",
    sortOrder: 8,
    medium: "Mixed Media & Illustration",
    description:
      "Narrative illustration investigating solitude, imagination, and psychological retreat through layered perspective and atmospheric shading.",
    variants: [
      { label: "Artwork", src: "escapism.JPG" }
    ]
  },
  {
    id: "got-a-light",
    title: "Got a Light?",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "March 2025",
    sortOrder: 7,
    medium: "Portraiture & Chiaroscuro Study",
    description:
      "High-contrast portrait study focused on dramatic point-source illumination, shadow modeling, and intimate facial expression.",
    variants: [
      { label: "Artwork", src: "gotalight.JPG" }
    ]
  },
  {
    id: "cathedral",
    title: "Cathedral",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "February 2025",
    sortOrder: 6,
    medium: "Architectural Drawing",
    description:
      "Detailed architectural rendering capturing Gothic verticality, ribbed vaulting, and intricate facade stonework through disciplined linework.",
    variants: [
      { label: "Artwork", src: "cathedral.jpeg" }
    ]
  },
  {
    id: "cream",
    title: "Cream",
    category: "design",
    categoryLabel: "Design",
    date: "December 2024",
    sortOrder: 5,
    medium: "Graphic Design & Typography",
    description:
      "Minimalist editorial and brand study emphasizing warm tonal balance, clean grid hierarchy, and tactile print sensibility.",
    variants: [
      { label: "Primary", src: "cream.jpg" }
    ]
  },
  {
    id: "sunset-boulevard",
    title: "Sunset Boulevard",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "October 2024",
    sortOrder: 4,
    medium: "Landscape & Urban Illustration",
    description:
      "Golden-hour study of Los Angeles streetscapes, palm silhouettes, and warm horizon gradients created during pre-college studies in Southern California.",
    variants: [
      { label: "Artwork", src: "sunsetblvd.JPG" }
    ]
  },
  {
    id: "the-pier",
    title: "The Pier",
    category: "artwork",
    categoryLabel: "Artwork",
    date: "August 2024",
    sortOrder: 3,
    medium: "Coastal Landscape Drawing",
    description:
      "Observational coastal study capturing timber pilings, ocean reflections, and receding linear perspective along the California shoreline.",
    variants: [
      { label: "Artwork", src: "thepier.JPG" }
    ]
  },
  {
    id: "stella-bella",
    title: "Stella Bella",
    category: "design",
    categoryLabel: "Design",
    date: "July 2024",
    sortOrder: 2,
    medium: "Brand Identity & Illustration",
    description:
      "Playful custom lettering and character-driven identity mark designed with expressive curves and boutique packaging appeal.",
    variants: [
      { label: "Primary", src: "stellabella.JPG" }
    ]
  },
  {
    id: "the-beach-club",
    title: "The Beach Club",
    category: "design",
    categoryLabel: "Design",
    date: "May 2024",
    sortOrder: 1,
    medium: "Logo & Hospitality Identity",
    description:
      "Classic coastal emblem and visual identity pairing crisp editorial typography with timeless seaside leisure motifs.",
    variants: [
      { label: "Primary", src: "thebeachclub.JPG" }
    ]
  }
];

/* =========================================================
   Classical Blue & Semi-Transparent Turquoise Pixel Flourishes
   ========================================================= */

function createPixelGrid(pattern, pxSize = 3) {
  const palette = {
    "1": "#7ab8ff",                  // soft sky blue
    "2": "#1d6fe8",                  // cobalt mid-tone
    "3": "#0b2e6b",                  // deep navy blue
    "4": "#06183d",                  // darker shadow navy accent
    "t": "rgba(45, 212, 191, 0.36)"  // semi-transparent turquoise halo
  };

  const rows = pattern.length;
  const cols = pattern[0].length;
  const wrap = document.createElement("span");
  wrap.className = "pixel-art";
  wrap.style.display = "inline-grid";
  wrap.style.gridTemplateColumns = `repeat(${cols}, ${pxSize}px)`;
  wrap.style.gridTemplateRows = `repeat(${rows}, ${pxSize}px)`;
  wrap.style.gap = "1px";

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = pattern[r][c];
      const cell = document.createElement("span");
      cell.style.width = `${pxSize}px`;
      cell.style.height = `${pxSize}px`;
      if (palette[ch]) {
        cell.style.backgroundColor = palette[ch];
      }
      wrap.appendChild(cell);
    }
  }
  return wrap;
}

const FLOURISH_PATTERNS = {
  crown: [
    "000000000000000000t000000000000000000",
    "00000000000000000t1t00000000000000000",
    "000000000t000000t121t000000t000000000",
    "0000t000t2t0000t12321t0000t2t000t0000",
    "000t2t0t131t00t1234321t00t131t0t2t000",
    "0t12321234321t123424321t12343212321t0",
    "t12343234243212342124321234243234321t",
    "0t12321234321t123424321t12343212321t0",
    "000t1t00t2t0000t12321t0000t2t00t1t000",
    "000000000t000000t121t000000t000000000",
    "00000000000000000t1t00000000000000000"
  ],
  "scroll-wide": [
    "0000000000t000000t1t000000t0000000000",
    "0000t0000t2t0000t121t0000t2t0000t0000",
    "00t121t0t131t00t12321t00t131t0t121t00",
    "t1234321234321t1234321t1234321234321t",
    "00t121t0t131t00t12321t00t131t0t121t00",
    "0000t0000t2t0000t121t0000t2t0000t0000",
    "0000000000t000000t1t000000t0000000000"
  ],
  medallion: [
    "000000t1t000000",
    "00000t121t00000",
    "0000t12321t0000",
    "00t123434321t00",
    "0t12342124321t0",
    "t123421t124321t",
    "0t12342124321t0",
    "00t123434321t00",
    "0000t12321t0000",
    "00000t121t00000",
    "000000t1t000000"
  ],
  corner: [
    "443321t0",
    "43321t00",
    "3321t000",
    "321t0000",
    "21t00000",
    "1t000000",
    "t0000000",
    "00000000"
  ],
  "rail-left": [
    "00t1t00",
    "0t121t0",
    "t12321t",
    "0t141t0",
    "00t2t00",
    "000t000",
    "00t1t00",
    "0t131t0",
    "t12421t",
    "0t131t0",
    "00t1t00",
    "000t000",
    "00t2t00",
    "0t141t0",
    "t12321t",
    "0t121t0",
    "00t1t00"
  ],
  "rail-right": [
    "00t1t00",
    "0t121t0",
    "t12321t",
    "0t141t0",
    "00t2t00",
    "000t000",
    "00t1t00",
    "0t131t0",
    "t12421t",
    "0t131t0",
    "00t1t00",
    "000t000",
    "00t2t00",
    "0t141t0",
    "t12321t",
    "0t121t0",
    "00t1t00"
  ]
};

function mountFlourishes() {
  document.querySelectorAll("[data-flourish]").forEach((el) => {
    const type = el.getAttribute("data-flourish");
    const pattern = FLOURISH_PATTERNS[type];
    if (!pattern) return;
    const size = type === "corner" ? 3 : type.startsWith("rail") ? 3 : 3;
    el.innerHTML = "";
    el.appendChild(createPixelGrid(pattern, size));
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
      sortBtn.textContent = newestFirst ? "Newest First" : "Oldest First";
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
