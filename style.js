/* =========================================================
   Conrad Brousseau — Minimal White & Three-Tone Blue System
   ========================================================= */

:root {
  --bg: #ffffff;
  --surface: #ffffff;
  --surface-tint: #f7faff;
  --ink: #0f172a;
  --ink-muted: #526077;
  --blue-light: #7ab8ff;
  --blue-mid: #1d6fe8;
  --blue-dark: #0b2e6b;
  --line: #dbe7fb;
  --line-strong: #9cc4ff;
  --max-w: 1120px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--bg);
  color: var(--ink);
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 300;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  position: relative;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font-family: inherit;
  cursor: pointer;
}

/* =========================================================
   Decorative Pixel Rails & Flourish Containers
   ========================================================= */

.side-rail {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  pointer-events: none;
  opacity: 0.7;
}

.side-rail.left {
  left: 16px;
}

.side-rail.right {
  right: 16px;
}

.flourish-wide,
.flourish-divider,
.flourish-modal {
  display: flex;
  justify-content: center;
  align-items: center;
}

.flourish-wide {
  margin: 18px 0;
}

.flourish-divider {
  margin-top: 16px;
}

.flourish-modal {
  justify-content: flex-start;
  margin: 16px 0;
}

@media (max-width: 1260px) {
  .side-rail {
    display: none;
  }
}

/* =========================================================
   Top Header & Navigation
   ========================================================= */

.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--line);
}

.header-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 16px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand-id {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.95rem;
}

.brand-name {
  font-weight: 400;
  color: var(--blue-dark);
  letter-spacing: -0.01em;
}

.brand-sep {
  color: var(--blue-light);
}

.brand-tag {
  color: var(--ink-muted);
  font-weight: 300;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.nav-tab,
.nav-jump {
  background: none;
  border: none;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--ink-muted);
  padding: 6px 2px;
  border-bottom: 1.5px solid transparent;
  transition: color 0.18s ease, border-color 0.18s ease;
}

.nav-tab:hover,
.nav-jump:hover {
  color: var(--blue-mid);
}

.nav-tab.active {
  color: var(--blue-dark);
  font-weight: 400;
  border-bottom-color: var(--blue-mid);
}

/* =========================================================
   View Switching
   ========================================================= */

.page-view {
  display: none;
}

.page-view.active {
  display: block;
}

/* =========================================================
   Hero Section
   ========================================================= */

.title-hero {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 64px 28px 54px;
  text-align: center;
  border-bottom: 1px solid var(--line);
}

.title-center {
  max-width: 720px;
  margin: 24px auto;
}

.location-tag {
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--blue-mid);
  margin-bottom: 14px;
}

.main-title {
  font-size: clamp(2.6rem, 6vw, 4.4rem);
  font-weight: 200;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: var(--blue-dark);
}

.blue-bar {
  width: 56px;
  height: 1.5px;
  background: var(--blue-mid);
  margin: 22px auto;
}

.discipline-line {
  font-size: 1.05rem;
  font-weight: 300;
  color: var(--ink-muted);
  max-width: 620px;
  margin: 0 auto 30px;
}

.title-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-blue,
.btn-white {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 22px;
  font-size: 0.9rem;
  font-weight: 400;
  border: 1px solid var(--blue-mid);
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.btn-blue {
  background: var(--blue-mid);
  color: #ffffff;
}

.btn-blue:hover {
  background: var(--blue-dark);
  border-color: var(--blue-dark);
}

.btn-white {
  background: #ffffff;
  color: var(--blue-mid);
}

.btn-white:hover {
  background: var(--surface-tint);
  color: var(--blue-dark);
  border-color: var(--blue-dark);
}

/* =========================================================
   Shared Section Layout
   ========================================================= */

.section {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 58px 28px 80px;
}

.subpage-section {
  padding-top: 38px;
}

.subpage-top {
  margin-bottom: 28px;
}

.back-btn {
  background: none;
  border: 1px solid var(--line-strong);
  color: var(--blue-mid);
  padding: 8px 16px;
  font-size: 0.86rem;
  transition: all 0.18s ease;
}

.back-btn:hover {
  background: var(--surface-tint);
  color: var(--blue-dark);
  border-color: var(--blue-mid);
}

.section-head {
  text-align: center;
  max-width: 680px;
  margin: 0 auto 38px;
}

.section-head h2 {
  font-size: clamp(1.9rem, 3.6vw, 2.6rem);
  font-weight: 200;
  letter-spacing: -0.02em;
  color: var(--blue-dark);
  margin-bottom: 8px;
}

.section-sub {
  font-size: 0.98rem;
  color: var(--ink-muted);
}

/* =========================================================
   Gallery Controls & Grid
   ========================================================= */

.gallery-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 14px;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn,
.sort-btn {
  background: #ffffff;
  border: 1px solid var(--line-strong);
  color: var(--blue-mid);
  padding: 9px 16px;
  font-size: 0.86rem;
  font-weight: 400;
  transition: all 0.18s ease;
}

.filter-btn:hover,
.sort-btn:hover {
  background: var(--surface-tint);
  color: var(--blue-dark);
  border-color: var(--blue-mid);
}

.filter-btn.active {
  background: var(--blue-mid);
  color: #ffffff;
  border-color: var(--blue-mid);
}

.gallery-note {
  font-size: 0.86rem;
  color: var(--ink-muted);
  margin-bottom: 26px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 26px;
}

.work-card {
  background: var(--surface);
  border: 1px solid var(--line);
  transition: border-color 0.2s ease, transform 0.2s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.work-card:hover {
  border-color: var(--blue-mid);
  transform: translateY(-2px);
}

.work-thumb {
  position: relative;
  aspect-ratio: 4 / 3;
  background: var(--surface-tint);
  overflow: hidden;
  border-bottom: 1px solid var(--line);
}

.work-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.work-card:hover .work-thumb img {
  transform: scale(1.025);
}

.variant-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid var(--blue-mid);
  color: var(--blue-dark);
  font-size: 0.72rem;
  font-weight: 400;
  padding: 3px 8px;
}

.work-info {
  padding: 16px 18px 18px;
}

.work-meta-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.76rem;
  margin-bottom: 6px;
}

.work-cat {
  color: var(--blue-mid);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 400;
}

.work-date {
  color: var(--ink-muted);
}

.work-title {
  font-size: 1.12rem;
  font-weight: 400;
  color: var(--blue-dark);
  margin-bottom: 4px;
}

.work-medium {
  font-size: 0.85rem;
  color: var(--ink-muted);
}

/* =========================================================
   About & Contact Subpages
   ========================================================= */

.about-body {
  max-width: 720px;
  margin: 0 auto;
}

.about-lead {
  font-size: 1.16rem;
  font-weight: 300;
  color: var(--blue-dark);
  margin-bottom: 18px;
  line-height: 1.72;
}

.about-text {
  font-size: 1rem;
  color: var(--ink-muted);
  margin-bottom: 30px;
  line-height: 1.75;
}

.about-body .title-links {
  justify-content: flex-start;
}

.contact-box {
  border-top: 1px solid var(--line);
}

.contact-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6px;
  border-bottom: 1px solid var(--line);
  transition: background 0.18s ease;
}

.contact-line:hover {
  background: var(--surface-tint);
}

.contact-label {
  font-size: 0.84rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ink-muted);
}

.contact-value {
  font-size: 1rem;
  color: var(--blue-mid);
  font-weight: 400;
}

/* =========================================================
   Coding Projects Subpage
   ========================================================= */

.coding-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.coding-item {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 28px 26px;
  border: 1px solid var(--line);
  background: #ffffff;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.coding-item:hover {
  border-color: var(--blue-mid);
  transform: translateY(-2px);
}

.coding-corner {
  position: absolute;
  pointer-events: none;
}

.coding-corner.tl {
  top: 8px;
  left: 8px;
}

.coding-corner.br {
  bottom: 8px;
  right: 8px;
  transform: rotate(180deg);
}

.coding-tag {
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--blue-mid);
  margin-bottom: 8px;
}

.coding-item h3 {
  font-size: 1.25rem;
  font-weight: 400;
  color: var(--blue-dark);
  margin-bottom: 10px;
}

.coding-item p {
  font-size: 0.94rem;
  color: var(--ink-muted);
  margin-bottom: 18px;
  flex: 1;
}

.coding-link {
  font-size: 0.88rem;
  font-weight: 400;
  color: var(--blue-mid);
}

/* =========================================================
   Resume Subpage
   ========================================================= */

.resume-columns {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 44px;
}

.resume-cat {
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--blue-mid);
  font-weight: 400;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 20px;
}

.resume-cat.spaced {
  margin-top: 34px;
}

.resume-entry {
  margin-bottom: 22px;
}

.resume-row-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 3px;
}

.resume-row-top h4 {
  font-size: 1.02rem;
  font-weight: 400;
  color: var(--blue-dark);
}

.resume-date {
  font-size: 0.82rem;
  color: var(--blue-mid);
  white-space: nowrap;
}

.resume-place {
  font-size: 0.88rem;
  color: var(--ink);
  margin-bottom: 3px;
}

.resume-note {
  font-size: 0.86rem;
  color: var(--ink-muted);
}

.resume-bullets {
  padding-left: 18px;
  margin-top: 6px;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

.resume-bullets li {
  margin-bottom: 5px;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-list span {
  border: 1px solid var(--line-strong);
  background: var(--surface-tint);
  color: var(--blue-dark);
  font-size: 0.82rem;
  padding: 5px 11px;
}

/* =========================================================
   Footer
   ========================================================= */

.site-footer {
  border-top: 1px solid var(--line);
  padding: 34px 28px 46px;
  text-align: center;
  color: var(--ink-muted);
  font-size: 0.86rem;
}

/* =========================================================
   Lightbox Modal
   ========================================================= */

.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 22px;
}

.modal.open {
  display: flex;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(11, 46, 107, 0.45);
  backdrop-filter: blur(3px);
}

.modal-panel {
  position: relative;
  z-index: 2;
  background: #ffffff;
  border: 1px solid var(--blue-mid);
  width: 100%;
  max-width: 1040px;
  max-height: 90vh;
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  overflow: hidden;
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 5;
  background: #ffffff;
  border: 1px solid var(--line-strong);
  color: var(--blue-dark);
  padding: 6px 12px;
  font-size: 0.82rem;
}

.modal-close:hover {
  border-color: var(--blue-mid);
  background: var(--surface-tint);
}

.modal-media {
  background: var(--surface-tint);
  border-right: 1px solid var(--line);
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow-y: auto;
}

.modal-image-frame {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-image-frame img {
  max-width: 100%;
  max-height: 66vh;
  object-fit: contain;
  display: block;
}

.modal-variants {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}

.variant-pill {
  background: #ffffff;
  border: 1px solid var(--line-strong);
  color: var(--blue-mid);
  padding: 6px 12px;
  font-size: 0.8rem;
}

.variant-pill.active {
  background: var(--blue-mid);
  color: #ffffff;
  border-color: var(--blue-mid);
}

.modal-sidebar {
  padding: 28px 26px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.modal-tabs {
  display: flex;
  gap: 10px;
  border-bottom: 1px solid var(--line);
  padding-bottom: 12px;
  margin-bottom: 20px;
  padding-right: 74px;
}

.modal-tab {
  background: none;
  border: none;
  font-size: 0.84rem;
  color: var(--ink-muted);
  padding: 4px 2px;
}

.modal-tab.active {
  color: var(--blue-dark);
  font-weight: 400;
}

.modal-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.blue-pill {
  border: 1px solid var(--blue-mid);
  color: var(--blue-mid);
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 2px 8px;
}

.modal-date {
  font-size: 0.84rem;
  color: var(--ink-muted);
}

.modal-title {
  font-size: 1.55rem;
  font-weight: 300;
  color: var(--blue-dark);
  margin-bottom: 4px;
}

.modal-medium {
  font-size: 0.9rem;
  color: var(--blue-mid);
}

.modal-desc {
  font-size: 0.94rem;
  color: var(--ink-muted);
  line-height: 1.72;
  margin-bottom: 26px;
}

.modal-nav {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

.modal-nav button {
  background: #ffffff;
  border: 1px solid var(--line-strong);
  color: var(--blue-mid);
  padding: 8px 14px;
  font-size: 0.84rem;
}

.modal-nav button:hover {
  border-color: var(--blue-mid);
  color: var(--blue-dark);
}

/* =========================================================
   Responsive Breakpoints
   ========================================================= */

@media (max-width: 920px) {
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .resume-columns,
  .modal-panel {
    grid-template-columns: 1fr;
  }

  .modal-media {
    border-right: none;
    border-bottom: 1px solid var(--line);
  }
}

@media (max-width: 620px) {
  .header-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .gallery-grid,
  .coding-list {
    grid-template-columns: 1fr;
  }
}

switchView(currentView);
});
