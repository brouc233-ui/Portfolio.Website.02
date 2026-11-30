const WORKS = [
  {
    id: 'mlnw-logo',
    title: 'MLNW Band Logo',
    category: 'design',
    sortKey: 202612,
    date: 'November 2026',
    medium: 'Band Identity & Mark Design',
    cover: 'MLNW.Logo.png',
    variants: [{ label: 'Primary Logo', src: 'MLNW.Logo.png' }],
    description:
      'Band logo designed for MLNW (Make Love Not War) in a stark black-and-blue palette. The mark centers on a Buddha head marked with "MLNW" across the forehead and framed by swirling psychedelic smoke, flanked above and below by peace symbols formed out of snapped AK-47 rifles.'
  },
  {
    id: 'codergirl',
    title: 'C0DER GIRL Magazine Logo',
    category: 'design',
    sortKey: 202611,
    date: 'November 2026',
    medium: 'Brand & Editorial Identity · 3 Variants',
    cover: 'codergirl.jpeg',
    variants: [
      { label: 'Primary Mark', src: 'codergirl.jpeg' },
      { label: 'Black on White', src: 'c0dergirl.white.png' },
      { label: 'Pure Black', src: 'c0dergirl.black.jpeg' }
    ],
    description:
      "Logo design for C0DER GIRL Magazine, created to establish the publication's visual direction across editorial and digital formats, including clean black-on-white and inverted black-background lockups. Started by my fellow Parsons student Nanda Silva, the magazine is an ongoing collaboration where I contribute design work and publish my own pieces."
  },
  {
    id: 'soma',
    title: 'Soma (Blue & Red Editions)',
    category: 'design',
    sortKey: 202611,
    date: 'November 2026',
    medium: 'Single Cover Art · 2 Colorways',
    cover: 'somablue.jpeg',
    variants: [
      { label: 'Blue Edition', src: 'somablue.jpeg' },
      { label: 'Red Edition', src: 'somared.jpeg' }
    ],
    description:
      "Dual-edition cover art for the upcoming single from MLNW (Make Love Not War). The design layers Vietnam War photography beneath intricate Art Nouveau flourishes, contrasting raw historical imagery with delicate ornament to reflect the band's psychedelic, anti-war musical roots."
  },
  {
    id: 'orange-sunshine',
    title: 'Orange Sunshine',
    category: 'design',
    sortKey: 202610,
    date: 'October - November 2026',
    medium: 'Album Cover System · 5 Color Variants',
    cover: 'osun.pink.jpeg',
    variants: [
      { label: 'Pink', src: 'osun.pink.jpeg' },
      { label: 'Orange', src: 'osun.orange.jpeg' },
      { label: 'Blue', src: 'osun.blue.jpeg' },
      { label: 'Magenta', src: 'osun.magenta.jpeg' },
      { label: 'Purple', src: 'osun.pruple.jpeg' }
      { label: 'Original', src: 'osun.white.jpeg' }
    ],
    description:
      "Five-variant album cover series for MLNW's (Make Love Not War) second EP, Orange Sunshine, the follow-up to inurdreams. Drawing from the tracks' darkwave, psychedelic, and digital metal influences, the covers feature a bright orange sun built out of code floating in a glowing sunset haze, alongside inverted blue, magenta, pink, and purple colorways."
  },
  {
    id: 'inurdreams',
    title: 'inurdreams',
    category: 'design',
    sortKey: 202610,
    date: 'October 2026',
    medium: 'EP Cover Art · Music Packaging',
    cover: 'inurdreams.png',
    variants: [{ label: 'EP Cover', src: 'inurdreams.png' }],
    description:
      "Cover art for MLNW's (Make Love Not War) upcoming EP, featuring a glowing digital cheetah made of code spiraling across a night sky. The artwork translates the EP's dark, dreamlike atmosphere and vaporwave samples into a single visual frame."
  },
  {
    id: 'internet-map',
    title: 'Internet Map',
    category: 'artwork',
    sortKey: 202609,
    date: 'September 2026',
    medium: 'Digital Illustration · Speculative Cartography',
    cover: 'internetmap.jpg',
    variants: [{ label: 'Full Map', src: 'internetmap.jpg' }],
    description:
      'Digital illustration mapping the emotional experience of being online, imagined as an alternate universe of galaxies and planets built entirely out of code. At the center, a planet doubles as an eye to reflect the constant feeling of watching, being watched, and performing across digital spaces.'
  },
  {
    id: 'straight-off-the-street',
    title: 'Straight Off the Street',
    category: 'design',
    sortKey: 202604,
    date: 'April 2026',
    medium: 'Digital Brand Identity & Video Logo',
    cover: 'sots.jpeg',
    variants: [{ label: 'Digital Logo', src: 'sots.jpeg' }],
    description:
      'Logo design for the SOTS (Straight Off the Street) video interview project, inspired by Channel 5 with Andrew Callaghan. Designed as a wartime photojournalist mascot, the mark gives the series a gritty, honest, and unfiltered visual identity.'
  },
  {
    id: 'tonic-brand-system',
    title: 'Tonic Brand System',
    category: 'design',
    sortKey: 202602,
    date: 'February - April 2026',
    medium: 'Brand Identity & Print Collateral',
    cover: 'toniclogo.jpeg',
    variants: [
      { label: 'Primary Logo', src: 'toniclogo.jpeg' },
      { label: 'Mockup', src: 'tonictitle.jpeg.jpeg' },
      { label: 'Product Mockup 01', src: 'tonicprint.1.jpg' },
      { label: 'Product Mockup 02', src: 'tonicprint.2.jpg' },
      { label: 'Thank You Card', src: 'tonicthankyou.jpeg' }
    ],
    description:
      "Comprehensive brand package developed from a classmate's concept (Chloe Jones) for a jazz-themed spa. The project spans a primary logo, type system, color palette, store map, product packaging, website, social media mockups, and a curated spa playlist and menu."
  },
  {
    id: 'rebirth-rediscovery',
    title: 'Rebirth / Rediscovery',
    category: 'design',
    sortKey: 202509,
    date: 'September 2025',
    medium: 'Graphic Design Poster',
    cover: 'rebirthrediscovery.jpeg',
    variants: [{ label: 'Poster', src: 'rebirthrediscovery.jpeg' }],
    description:
      'Illustrative map documenting my creative journey from early childhood through moments of self-doubt and artistic renewal. It traces how my work has evolved over time as I have picked up new mediums, stories, and ideas to explore.'
  },
  {
    id: 'self-portrait-in-circles',
    title: 'Self-Portrait in Circles',
    category: 'artwork',
    sortKey: 202509,
    date: 'September 2025',
    medium: 'Digital Illustration',
    cover: 'selfportrait.jpeg',
    variants: [{ label: 'Digital Portrait', src: 'selfportrait.jpeg' }],
    description:
      'An experimental self-portrait built in Adobe Illustrator from overlapping circles. Based on a Polaroid taken by a close friend, the circular geometry is meant to capture the soft edges, blurriness, and warmth of the original memory.'
  },
  {
    id: 'cathedral',
    title: 'Cathedral',
    category: 'artwork',
    sortKey: 202506,
    date: 'June - August 2025',
    medium: 'Illustration · Architectural Study',
    cover: 'cathedral.jpeg',
    variants: [{ label: 'Full Work', src: 'cathedral.jpeg' }],
    description:
      'Architectural study inspired by the Cologne Cathedral in Germany and Notre-Dame Cathedral in Paris, reimagining Gothic stonework and vertical tracery in a rich, luminous color palette.'
  },
  {
    id: 'got-a-light',
    title: 'Got a Light',
    category: 'artwork',
    sortKey: 202412,
    date: 'December 2024',
    medium: 'Illustration · Art Historical Reinterpretation',
    cover: 'gotalight.JPG',
    variants: [{ label: 'Illustration', src: 'gotalight.JPG' }],
    description:
      "A modern reinterpretation of Michelangelo's The Creation of Adam, reframing the classic Renaissance gesture in an intimate contemporary scene."
  },
  {
    id: 'urban-scars',
    title: 'Urban Scars',
    category: 'artwork',
    sortKey: 202411,
    date: 'November 2024',
    medium: 'Mixed-Media Collage Illustration',
    cover: 'urbanscars.JPG',
    variants: [{ label: 'Collage', src: 'urbanscars.JPG' }],
    description:
      'Mixed-media collage illustration examining climate change and environmental damage by layering fragmented architecture with natural textures.'
  },
  {
    id: 'cream-vinyl-cover',
    title: 'C.R.E.A.M. Vinyl Cover',
    category: 'design',
    sortKey: 202407,
    date: 'July 2024',
    medium: 'Album Packaging · MICA Pre-College',
    cover: 'cream.jpg',
    variants: [{ label: 'Sleeve Design', src: 'cream.jpg' }],
    description:
      'Vinyl album sleeve designed during the MICA Graphic Design Pre-College program, focusing on bold typographic hierarchy and physical record packaging.'
  },
  {
    id: 'escapism',
    title: 'Escapism',
    category: 'artwork',
    sortKey: 202407,
    date: 'July 2024',
    medium: 'Illustration · MICA Pre-College',
    cover: 'escapism.JPG',
    variants: [{ label: 'Illustration', src: 'escapism.JPG' }],
    description:
      'Illustration created during the MICA Illustration Pre-College program, exploring quiet atmosphere, interior space, and imaginative escape.'
  },
  {
    id: 'monuments-of-worship',
    title: 'Monuments of Worship',
    category: 'artwork',
    sortKey: 202405,
    date: 'May - August 2024',
    medium: 'Pen & Ink on 30 × 30 in Canvas',
    cover: 'monumentsofworship.JPG',
    variants: [{ label: '30 × 30 in Canvas', src: 'monumentsofworship.JPG' }],
    description:
      'All pen-and-ink illustration on a 30 × 30 in canvas bringing together sacred architectural landmarks from religions around the world around a central circle, symbolizing the shared values at the core of different faiths.'
  }
];

/* ==================== PIXEL FLOURISH GENERATOR ==================== */
function createFlourishSVG(mode) {
  if (mode === 'rail-left' || mode === 'rail-right') {
    const width = 34;
    const height = 900;
    const cx = width / 2;
    const dir = mode === 'rail-left' ? 1 : -1;
    const dots = [];

    function addRailDot(x, y, size) {
      const s = size || 2.4;
      const gx = Math.round(x / 3) * 3;
      const gy = Math.round(y / 3) * 3;
      dots.push('<rect x="' + gx + '" y="' + gy + '" width="' + s + '" height="' + s + '" />');
    }

    for (let y = 12; y < height - 12; y += 6) {
      const wave = Math.sin(y * 0.025) * 6;
      addRailDot(cx + dir * wave, y, 2.2);

      if (y % 180 === 90) {
        for (let a = 0; a < Math.PI * 2; a += 0.35) {
          const r = 9 * (1 - a / (Math.PI * 2.4));
          addRailDot(cx + dir * (wave + Math.cos(a) * r), y + Math.sin(a) * r, 2.2);
        }
      }
    }

    return (
      '<svg class="rail-svg" viewBox="0 0 ' + width + ' ' + height + '" preserveAspectRatio="none">' +
      '<g fill="#2563eb" opacity="0.72">' + dots.join('') + '</g>' +
      '</svg>'
    );
  }

  if (mode === 'corner') {
    const dots = [
      [3, 3], [6, 3], [9, 3], [12, 3], [15, 3],
      [3, 6], [3, 9], [3, 12], [3, 15],
      [6, 6], [9, 6], [6, 9]
    ];
    const rects = dots
      .map(function (pt) {
        return '<rect x="' + pt[0] + '" y="' + pt[1] + '" width="2.4" height="2.4" />';
      })
      .join('');
    return (
      '<svg class="flourish-svg" viewBox="0 0 24 24" width="24" height="24">' +
      '<g fill="#1d4ed8">' + rects + '</g>' +
      '</svg>'
    );
  }

  const isCompact = mode === 'medallion';
  const width = isCompact ? 260 : 560;
  const height = isCompact ? 32 : 48;
  const cy = height / 2;
  const dots = [];

  function addDot(x, y, size) {
    const s = size || 2.5;
    const gx = Math.round(x / 3) * 3;
    const gy = Math.round(y / 3) * 3;
    dots.push('<rect x="' + gx + '" y="' + gy + '" width="' + s + '" height="' + s + '" />');
  }

  [-1, 1].forEach(function (dir) {
    const span = isCompact ? 105 : 240;
    const step = isCompact ? 0.036 : 0.019;

    for (let t = 0.04; t <= 1; t += step) {
      const x = width / 2 + dir * t * span;
      const wave = Math.sin(t * Math.PI * 3) * (isCompact ? 5.5 : 9.5);
      addDot(x, cy + wave, 2.4);
      if (t > 0.25 && t < 0.85) {
        addDot(x, cy - wave * 0.65, 2);
      }
    }

    const curlCenterX = width / 2 + dir * (span - 14);
    for (let a = 0; a < Math.PI * 2.2; a += 0.3) {
      const r = (isCompact ? 9.5 : 15) * (1 - a / (Math.PI * 2.5));
      addDot(curlCenterX + dir * Math.cos(a) * r, cy + Math.sin(a) * r, 2.2);
    }
  });

  addDot(width / 2 - 1.5, cy - 1.5, 3.8);

  return (
    '<svg class="flourish-svg" viewBox="0 0 ' + width + ' ' + height + '" width="' + width + '" height="' + height + '">' +
    '<g fill="#1d4ed8">' + dots.join('') + '</g>' +
    '</svg>'
  );
}

document.querySelectorAll('[data-flourish]').forEach(function (el) {
  el.innerHTML = createFlourishSVG(el.dataset.flourish);
});

/* ==================== LOCALSTORAGE STATE ==================== */
const STORAGE_KEYS = {
  view: 'conrad_portfolio_view',
  filter: 'conrad_portfolio_filter',
  sort: 'conrad_portfolio_sort',
  viewsCount: 'conrad_portfolio_work_views'
};

let currentView = localStorage.getItem(STORAGE_KEYS.view) || 'home';
let currentFilter = localStorage.getItem(STORAGE_KEYS.filter) || 'all';
let newestFirst = localStorage.getItem(STORAGE_KEYS.sort) !== 'oldest';
let workViewCounts = {};

try {
  workViewCounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.viewsCount)) || {};
} catch (err) {
  workViewCounts = {};
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.view, currentView);
  localStorage.setItem(STORAGE_KEYS.filter, currentFilter);
  localStorage.setItem(STORAGE_KEYS.sort, newestFirst ? 'newest' : 'oldest');
  localStorage.setItem(STORAGE_KEYS.viewsCount, JSON.stringify(workViewCounts));
}

/* ==================== VIEW SWITCHING (WORK / ABOUT / CONTACT / CODING / RESUME) ==================== */
const pageViews = {
  home: document.getElementById('view-home'),
  about: document.getElementById('view-about'),
  contact: document.getElementById('view-contact'),
  coding: document.getElementById('view-coding'),
  resume: document.getElementById('view-resume')
};

function switchView(targetView, scrollTarget) {
  const safeTarget = pageViews[targetView] ? targetView : 'home';
  currentView = safeTarget;

  Object.keys(pageViews).forEach(function (key) {
    pageViews[key].classList.toggle('active', key === safeTarget);
  });

  document.querySelectorAll('.nav-tab').forEach(function (tab) {
    tab.classList.toggle('active', tab.dataset.viewTarget === safeTarget);
  });

  saveState();
  console.log('[Portfolio] Switched view to: ' + safeTarget);

  if (scrollTarget) {
    const el = document.querySelector(scrollTarget);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

document.querySelectorAll('[data-view-target]').forEach(function (trigger) {
  trigger.addEventListener('click', function (e) {
    e.preventDefault();
    switchView(trigger.dataset.viewTarget);
  });
});

document.querySelectorAll('[data-jump-home]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    switchView('home', link.dataset.jumpHome);
  });
});

/* ==================== GALLERY RENDERING & MODAL ==================== */
const galleryGrid = document.getElementById('gallery-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortToggle = document.getElementById('sort-toggle');
const modal = document.getElementById('work-modal');
const modalImg = document.getElementById('modal-img');
const modalVariants = document.getElementById('modal-variants');
const modalCategory = document.getElementById('modal-category');
const modalDate = document.getElementById('modal-date');
const modalTitle = document.getElementById('modal-title');
const modalMedium = document.getElementById('modal-medium');
const modalDesc = document.getElementById('modal-desc');

let displayedWorks = [];
let activeWorkIndex = 0;

function updateControlLabels() {
  filterButtons.forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.filter === currentFilter);
  });

  sortToggle.innerHTML = newestFirst
    ? 'Newest First (Nov 2026 &rarr; May 2024)'
    : 'Oldest First (May 2024 &rarr; Nov 2026)';
}

function renderGallery() {
  updateControlLabels();

  const base =
    currentFilter === 'all'
      ? WORKS.slice()
      : WORKS.filter(function (item) {
          return item.category === currentFilter;
        });

  displayedWorks = base.sort(function (a, b) {
    return newestFirst ? b.sortKey - a.sortKey : a.sortKey - b.sortKey;
  });

  galleryGrid.innerHTML = '';

  displayedWorks.forEach(function (work, index) {
    const card = document.createElement('article');
    card.className = 'work-card';
    card.tabIndex = 0;

    const views = workViewCounts[work.id] || 0;
    const viewsBadge =
      views > 0
        ? '<span class="view-pill">' + views + ' ' + (views === 1 ? 'view' : 'views') + '</span>'
        : '<span></span>';

    const variantBadge =
      work.variants.length > 1
        ? '<span class="variant-pill">' + work.variants.length + ' Views</span>'
        : '<span></span>';

    card.innerHTML =
      '<div class="work-thumb">' +
      '<img src="' + work.cover + '" alt="' + work.title + '" loading="lazy" />' +
      '<div class="card-badges">' +
      viewsBadge +
      variantBadge +
      '</div>' +
      '</div>' +
      '<div class="work-info">' +
      '<h3 class="work-title">' + work.title + '</h3>' +
      '<span class="work-meta-line">' + work.category + ' &middot; ' + work.date + '</span>' +
      '</div>';

    card.addEventListener('click', function () {
      openModal(index);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(index);
      }
    });

    galleryGrid.appendChild(card);
  });
}

function openModal(index) {
  activeWorkIndex = index;
  const work = displayedWorks[activeWorkIndex];
  if (!work) return;

  workViewCounts[work.id] = (workViewCounts[work.id] || 0) + 1;
  saveState();
  renderGallery();
  console.log('[Portfolio] Opened "' + work.title + '" (views: ' + workViewCounts[work.id] + ')');

  modalCategory.textContent = work.category;
  modalDate.textContent = work.date;
  modalTitle.textContent = work.title;
  modalMedium.textContent = work.medium;
  modalDesc.textContent = work.description;

  modalImg.src = work.variants[0].src;
  modalImg.alt = work.title;

  modalVariants.innerHTML = '';
  if (work.variants.length > 1) {
    work.variants.forEach(function (variant, vIdx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'variant-btn' + (vIdx === 0 ? ' active' : '');
      btn.textContent = variant.label;
      btn.addEventListener('click', function () {
        document.querySelectorAll('.variant-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        modalImg.src = variant.src;
        modalImg.alt = work.title + ' (' + variant.label + ')';
      });
      modalVariants.appendChild(btn);
    });
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    currentFilter = btn.dataset.filter;
    saveState();
    console.log('[Portfolio] Filtered gallery by: ' + currentFilter);
    renderGallery();
  });
});

sortToggle.addEventListener('click', function () {
  newestFirst = !newestFirst;
  saveState();
  console.log('[Portfolio] Sorted gallery: ' + (newestFirst ? 'Newest First' : 'Oldest First'));
  renderGallery();
});

document.querySelectorAll('[data-close-modal]').forEach(function (el) {
  el.addEventListener('click', closeModal);
});

document.getElementById('modal-about-jump').addEventListener('click', function () {
  closeModal();
  switchView('about');
});

document.getElementById('prev-work').addEventListener('click', function () {
  const prevIdx = (activeWorkIndex - 1 + displayedWorks.length) % displayedWorks.length;
  openModal(prevIdx);
});

document.getElementById('next-work').addEventListener('click', function () {
  const nextIdx = (activeWorkIndex + 1) % displayedWorks.length;
  openModal(nextIdx);
});

document.addEventListener('keydown', function (e) {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') {
    const prevIdx = (activeWorkIndex - 1 + displayedWorks.length) % displayedWorks.length;
    openModal(prevIdx);
  }
  if (e.key === 'ArrowRight') {
    const nextIdx = (activeWorkIndex + 1) % displayedWorks.length;
    openModal(nextIdx);
  }
});

/* ==================== INITIALIZE ==================== */
renderGallery();
switchView(currentView);
