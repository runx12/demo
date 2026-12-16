// ══════════════════════════════════════════════════════════════════════════════
// CONSUL_CONFIG — DEMO (Sunrun look, invented data)
//
// The Sunrun-branded default configuration for Consul. Copy it for any new
// office or demo, rename the copy consul-config.js, and update the fields marked
// ← UPDATE.
//
// Do NOT edit index.html for office-specific values. All customization lives here.
// Meeting times and addresses come from the Info tab in the Google Sheet, not from here.
//
// Logo: Place RunXLogo_Black_SVG.svg alongside index.html. The dashboard
// references it as ./RunXLogo_Black_SVG.svg and renders it via CSS fill
// using var(--off-white) so it works in both dark and light mode.
// ══════════════════════════════════════════════════════════════════════════════

const CONSUL_CONFIG = {

  // ── Identity ───────────────────────────────────────────────────────────────
  brand:          'SUNRUN',
  primary_label:  'Orange County',                   // Label shown on Overview primary progress block
  region_label:   'Sunrun Region',                   // ← UPDATE — shown on Weekly Highlights graphics and the mobile Region screen
  tagline:        'LIFE RUNS ON CLEAN ENERGY',       // Footer tagline

  // SVG wordmark — injected into header and auth screen by applyBranding().
  // fill:var(--off-white) makes it auto-adapt in dark and light mode.
  logo_svg: '<svg viewBox="0 0 2429 653" fill="none" xmlns="http://www.w3.org/2000/svg" style="height:22px;display:block"><path d="M2428.75 9H2339.41L2115.35 273.323L2070.65 326.028L1801.9 643H1891.24L2085.65 413.72C2101.21 395.375 2129.49 395.375 2145.06 413.72L2339.46 643H2428.8L2181.97 351.87C2169.31 336.933 2169.31 315.067 2181.97 300.187L2428.75 9Z" fill="var(--off-white)"/><path d="M2059.64 203.238L1894.93 9H1805.59L2059.64 308.649C2085.42 278.264 2085.42 233.68 2059.64 203.238Z" fill="var(--off-white)"/><path d="M0 9.09279H314.247C446.473 9.09279 539.753 57.0938 539.753 163.041C539.753 250.894 470.029 315.192 339.619 320.618V319.711C375.842 301.599 403.916 265.376 403.916 217.375C403.916 156.707 360.452 122.28 297.062 122.28H134.058V643.014H0.0369037V9.09279H0ZM166.633 347.785V346.878H328.729C492.64 346.878 535.215 417.509 535.215 507.178V643.014H401.194V539.771C401.194 437.436 338.711 382.194 166.633 347.785ZM604.05 444.695V9.09279H738.072V431.102C738.072 491.77 764.331 534.345 826.814 534.345C893.834 534.345 989.818 489.974 1074.95 409.379L1207.17 284.414H1208.08V518.974C1208.08 605.013 1156.47 652.107 1074.95 652.107V429.324C974.429 585.087 900.168 652.107 790.591 652.107C671.052 652.107 604.032 577.846 604.032 444.714L604.05 444.695ZM1456.24 117.762C1389.22 117.762 1293.23 162.133 1208.1 242.728L1075.88 368.601H1074.97V133.133C1074.97 47.0936 1126.58 0 1208.1 0V222.783C1308.6 67.057 1382.86 0.0370379 1492.44 0.0370379C1611.98 0.0370379 1679 74.2979 1679 207.43V643.033H1544.98V221.005C1544.98 160.337 1518.72 117.762 1456.24 117.762Z" fill="var(--off-white)"/></svg>',

  // ── Credentials ────────────────────────────────────────────────────────────
  // ← UPDATE these for each new office deployment
  sheets_id:        '',
  // The gateway is the only thing that reads the Sheet. Same gateway for every team
  // that shares this Sheet. Leave blank only for the old direct-to-Sheets mode.
  gateway_url:      'demo://consul',
  oauth_client_id:  '',

  // ── Admin Contact ──────────────────────────────────────────────────────────
  // ← UPDATE for each new office — controls alerts and delete notifications
  admin_email:          'admin@sunrun.com',          // ← UPDATE
  admin_phone:          '0000000000',                // ← UPDATE (10-digit, no dashes)
  office_admin_email:   'admin@sunrun.com',          // ← UPDATE
  office_admin_phone:   '0000000000',                // ← UPDATE

  admin_display_name:   'Admin Name',                // ← UPDATE — used in onboarding sign-off
  hr_sms_number:        '(000) 000-0000',            // ← UPDATE — HR text number for I-9/BG help

  // ── Offices ────────────────────────────────────────────────────────────────
  // ← UPDATE for each new region — primary offices and comparison offices.
  // Names must match the Sheet exactly.
  offices:          ['Orange County'],
  compare_offices:  ['Riverside'],

  // ── Office Colors ──────────────────────────────────────────────────────────
  // Mapped to the Sunrun brand palette. Add a key for every office in the region.
  office_colors: {
    'Orange County': '#EE8C66',   // Sunrun Orange
    'Riverside':     '#49517D',   // Light Navy
    'Newport Beach': '#A5C9FF',   // Sky Blue (reserved: not an active office right now)
    'Palm Springs':  '#7BC8A4',   // Green (reserved: not an active office yet)
  },

  // ── Skin / Accent Colors ───────────────────────────────────────────────────
  accent: {
    cyan_light:        '#A5C9FF',
    cyan_dark:         '#49517D',
    near_black:        '#1F2647',
    off_white:         '#FFFBF0',
    sand:              '#EE8C66',
    border:            'rgba(165,201,255,0.2)',
    row_hover:         'rgba(165,201,255,0.08)',
    light_cyan_light:  '#A5C9FF',
    light_cyan_dark:   '#1F2647',
    light_near_black:  '#FFFBF0',
    light_off_white:   '#1A1718',
    light_sand:        '#B45A1E',
    light_border:      'rgba(31,38,71,0.2)',
    light_row_hover:   'rgba(31,38,71,0.06)',
  },

};

// ══════════════════════════════════════════════════════════════════════════════
// DEPLOYMENT CHECKLIST — new office setup
//
//  1. sheets_id            → the team's Google Sheet ID
//  2. gateway_url          → the Consul Gateway web app URL
//  3. oauth_client_id      → Google Cloud project OAuth client (direct mode only)
//  4. admin_email / phone  → alert recipient
//  5. office_admin_*       → same as admin or a separate office contact
//  6. admin_display_name   → full name used in onboarding sign-off
//  7. hr_sms_number        → HR number shown in I-9/BG messages
//  8. offices              → this deployment's office names (must match the Sheet exactly)
//  9. compare_offices      → offices to include in the comparison view
// 10. office_colors        → one color per office in the region
// 11. region_label         → name of the region shown on graphics
// 12. tagline / brand      → optional, the team's own phrase and name
// ══════════════════════════════════════════════════════════════════════════════

// DEMO MODE: load the fake-data file. It must be the last thing in this file.
document.write('<script src="demo-data.js"><\/script>');
