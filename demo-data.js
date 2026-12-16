// ═══════════════════════════════════════════════════════════════════════════
// Consul DEMO data. Every name, number and date here is invented.
// consul-config.js loads this file when demo mode is on. It answers the page's
// "gateway" requests from the fake tabs below, so the real screens run unchanged.
// Nothing is sent anywhere and nothing is saved: a refresh resets all edits.
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  'use strict';

  // ── seeded random numbers so the demo looks the same every time ────────────
  var seed = 20261215;
  function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n) { return String(n).padStart(2, '0'); }

  // ── dates (everything is relative to the day the demo is opened) ───────────
  var NOW = new Date(); NOW = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate(), 12);
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  var WEEK0 = addDays(NOW, -((NOW.getDay() + 6) % 7));                       // Monday of this week
  var QSTART = new Date(NOW.getFullYear(), Math.floor(NOW.getMonth() / 3) * 3, 1, 12);
  var QEND = new Date(NOW.getFullYear(), Math.floor(NOW.getMonth() / 3) * 3 + 3, 0, 12);
  var QDAYS = Math.round((QEND - QSTART) / 86400000) + 1;
  var QELAPSED = Math.max(1, Math.round((NOW - QSTART) / 86400000) + 1);
  var QFRAC = Math.min(1, QELAPSED / QDAYS);
  var DOW = (NOW.getDay() + 6) % 7;                                          // 0 = Monday
  var WFRAC = Math.min(1, (DOW + 0.6) / 7);                                  // how much of this week has happened
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function mdy(d) { return (d.getMonth() + 1) + '/' + d.getDate() + '/' + d.getFullYear(); }
  function serial(d) { return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(1899, 11, 30)) / 86400000); }
  function iso2ser(s) { var p = s.split('-'); return serial(new Date(+p[0], +p[1] - 1, +p[2], 12)); }

  // ── invented people ────────────────────────────────────────────────────────
  var FIRST = ['Avery', 'Blake', 'Cameron', 'Dakota', 'Emerson', 'Finley', 'Gray', 'Harper', 'Indigo', 'Jordan', 'Kai', 'Logan', 'Morgan', 'Nico', 'Oakley', 'Parker', 'Quinn', 'Riley', 'Sage', 'Taylor', 'Uma', 'Vale', 'Wren', 'Xander', 'Yael', 'Zion', 'Arden', 'Briar', 'Cedar', 'Devon', 'Ellis', 'Flynn', 'Greer', 'Hollis', 'Idris', 'Jules', 'Kit', 'Lane', 'Marlowe', 'Noel', 'Onyx', 'Perry', 'Remy', 'Sky', 'Tatum', 'Umber', 'Vesper', 'Winter', 'Yarrow', 'Zephyr', 'Alder', 'Bellamy', 'Corin', 'Dorian', 'Emery', 'Fable', 'Galen', 'Haven', 'Ira', 'Jett', 'Kestrel', 'Lark', 'Merritt', 'Nova', 'Orion', 'Pax', 'Rowan', 'Soren', 'Teagan', 'Wilder'];
  var LAST = ['Ashford', 'Bellweather', 'Calloway', 'Dunmore', 'Everhart', 'Fairbanks', 'Garrity', 'Hawthorne', 'Ingram', 'Jasper', 'Kingsley', 'Lockhart', 'Montrose', 'Northcott', 'Overton', 'Pemberton', 'Quillen', 'Radcliffe', 'Sterling', 'Thornbury', 'Underhill', 'Vandermeer', 'Whitlock', 'Yardley', 'Zimmerman', 'Aldridge', 'Brantley', 'Cardiff', 'Delacroix', 'Eastwood', 'Fenwick', 'Galloway', 'Hartwell', 'Islington', 'Jeffries', 'Kensington', 'Langley', 'Mercer', 'Nightingale', 'Oakhurst', 'Prescott', 'Rutherford', 'Stanhope', 'Tennyson', 'Upton', 'Vaughn', 'Wexford', 'Yorke', 'Ainsley', 'Beaumont', 'Carrington', 'Draycott', 'Ellsworth', 'Fitzroy', 'Grantham', 'Holloway', 'Kirkland', 'Lindqvist', 'Marchetti', 'Okafor'];
  var nameBag = shuffle(FIRST.map(function (f, i) { return f + ' ' + LAST[(i * 7 + 3) % LAST.length]; }).concat(FIRST.map(function (f, i) { return f + ' ' + LAST[(i * 11 + 5) % LAST.length]; })));
  var nameSeen = {};
  function newName() { var n; do { n = nameBag.pop(); } while (nameSeen[n]); nameSeen[n] = 1; return n; }
  var idNext = 900101;
  function newId() { return String(idNext++); }
  function phone(n) { return '949555' + String(100 + n).padStart(4, '0'); }
  function emailOf(name) { return name.toLowerCase().replace(/[^a-z ]/g, '').replace(/ /g, '.') + '@demo.example'; }

  var OFFICES = {
    'Orange County': { raw: 'CA-10 Orange County Solar', region: 'Originals', squads: ['Summit', 'Ironclad', 'Voyagers', 'Lumen', 'Catalyst'] },
    'Riverside':     { raw: 'CA-21 Riverside Solar',     region: 'Originals', squads: ['Atlas', 'Meridian', 'Ember'] }
  };

  // ── build the people ───────────────────────────────────────────────────────
  var reps = [];
  var ARCH = {   // weekly SRA range, quarter pace (SRA per full quarter)
    star:  { wk: [2, 4], q: [34, 48], pai: 'Productive' },
    solid: { wk: [1, 2], q: [16, 26], pai: 'Active' },
    mid:   { wk: [0, 1], q: [7, 13],  pai: 'Active' },
    low:   { wk: [0, 0], q: [0, 5],   pai: 'Inactive' }
  };
  Object.keys(OFFICES).forEach(function (off) {
    var O = OFFICES[off];
    O.squads.forEach(function (sq, si) {
      var leaderName = newName(), n = (off === 'Riverside') ? 8 : 8;
      for (var k = 0; k < n; k++) {
        var isLead = k === 0, r = {
          id: newId(), name: isLead ? leaderName : newName(), office: off, squad: sq, leader: leaderName,
          role: isLead ? 'Squad Leader' : 'Sales Manager', pod: '', isLead: isLead
        };
        var x = rnd();
        r.arch = isLead ? (x < 0.6 ? 'star' : 'solid') : (x < 0.12 ? 'star' : x < 0.40 ? 'solid' : x < 0.68 ? 'mid' : 'low');
        if (!isLead && k >= 6 && rnd() < 0.5) { r.arch = 'new'; }
        if (!isLead && k === 7 && rnd() < 0.5) { r.arch = 'combine'; }
        r.pod = (!isLead && k >= 1 && k <= 3) ? 'Pod A' : (!isLead && k >= 4 && k <= 6) ? 'Pod B' : '';
        reps.push(r);
      }
    });
  });
  // a few more new reps and Combine reps so those screens are full
  [['Orange County', 'Summit', 'combine'], ['Orange County', 'Ironclad', 'combine'], ['Orange County', 'Lumen', 'combine'], ['Riverside', 'Atlas', 'combine'], ['Riverside', 'Ember', 'combine'],
   ['Orange County', 'Voyagers', 'new'], ['Orange County', 'Catalyst', 'new'], ['Riverside', 'Meridian', 'new']].forEach(function (a) {
    var lead = reps.filter(function (r) { return r.office === a[0] && r.squad === a[1] && r.isLead; })[0];
    reps.push({ id: newId(), name: newName(), office: a[0], squad: a[1], leader: lead.name, role: 'Sales Manager', pod: '', isLead: false, arch: a[2] });
  });
  // office leaders
  var marketLeaders = Object.keys(OFFICES).map(function (off) { return { id: newId(), name: newName(), office: off, squad: '', role: 'Market Leader' }; });
  var director = { id: newId(), name: newName(), office: 'Orange County', squad: '', role: 'Director' };

  // numbers for every rep
  reps.forEach(function (r) {
    var a = ARCH[r.arch];
    r.pai = a ? a.pai : (r.arch === 'combine' ? 'Combine' : 'New Hire');
    if (r.isLead && a) r.pai = 'Productive';
    if (r.arch === 'new') { r.wFull = { ac: 0, cs: 0, sra: 0, cap: 0, ic: 0 }; r.w = { ac: ri(0, 2), cs: 0, sra: 0, cap: 0, ic: 0, assist: 0 }; r.q = { ac: ri(1, 6), cs: 0, sra: 0, cap: 0, ic: 0, assist: 0 }; r.pts = 0; return; }
    var wkSra, qSra;
    if (a) { wkSra = ri(a.wk[0], a.wk[1]); qSra = Math.round(ri(a.q[0], a.q[1]) * (0.35 + 0.65 * QFRAC)); }
    else { wkSra = ri(0, 2); qSra = ri(2, 9); }                                   // combine
    if (wkSra > qSra) qSra = wkSra;
    function vol(s) { var cs = s ? Math.max(s, Math.round(s * 1.2 + ri(-1, 1))) : (rnd() < 0.12 ? 1 : 0); var cap = Math.round(s * 0.8 + (rnd() < .1 ? 1 : 0)); var ic = Math.min(s, Math.round(s * (0.14 + rnd() * 0.27))); var as = Math.round(ic * (0.15 + rnd() * 0.35)); return { cs: cs, sra: s, cap: cap, ic: ic, assist: as, ac: Math.round(cs * 1.5 + ri(0, 2)) }; }
    r.wFull = vol(wkSra);                                            // a full week (used for last week and for goals)
    r.w = vol(Math.floor(wkSra * WFRAC * 1.35 + rnd()));   // this week so far
    r.q = vol(qSra);
    if (r.q.ic < r.w.ic) r.q.ic = r.w.ic; if (r.q.cs < r.w.cs) r.q.cs = r.w.cs; if (r.q.cap < r.w.cap) r.q.cap = r.w.cap;
    if (r.q.assist > r.q.ic) r.q.assist = r.q.ic;
    r.pts = Math.max(0, Math.round((r.q.ic - 0.5 * r.q.assist + (rnd() < 0.3 ? 0.25 : 0)) * 4) / 4);
    r.lastSra = wkSra > 0 ? ri(0, DOW) : ri(DOW + 1, DOW + 20);
  });
  function statusOf(p) { return p >= 11 ? 'Premier' : p >= 7 ? 'Level 3' : p >= 5 ? 'Level 2' : p >= 3 ? 'Level 1' : 'No Status'; }
  reps.forEach(function (r) {
    if (r.arch === 'new' || r.arch === 'combine') { r.status = r.arch === 'combine' ? 'In Combine' : 'No Status'; return; }
    r.status = statusOf(r.pts);
  });
  var activeReps = reps.filter(function (r) { return r.arch !== 'new'; });

  // goals by who the person is
  function goals(r) { var q = r.arch === 'new' ? 0 : r.arch === 'combine' ? 3 : r.isLead ? (r.pai === 'Productive' ? 18 : 12) : r.pai === 'Productive' ? 12 : r.pai === 'Active' ? 6 : 3; return { q: q, w: Math.round(q / 12 * 100) / 100 }; }

  // ── tabs ───────────────────────────────────────────────────────────────────
  var T = {};
  function sum(list, f) { return list.reduce(function (a, r) { return a + f(r); }, 0); }

  // Roster
  T['Roster'] = [['id', 'Name', 'Role', 'Office', 'Squad', 'Pod', 'Mobile', 'Email', 'Address', 'Recruiter', 'Training_Room', 'PAI', 'Employment Status', 'Weekly SRA Goal', 'Quarter SRA Goal']];
  var n = 0;
  director.pai = ''; marketLeaders.forEach(function (m) { m.pai = ''; });
  [director].concat(marketLeaders).concat(reps).forEach(function (r) {
    n++; var g = r.role === 'Director' || r.role === 'Market Leader' ? { q: 0, w: 0 } : goals(r);
    T['Roster'].push([r.id, r.name, r.role, r.office, r.squad, r.pod || '', phone(n), emailOf(r.name), (100 + n) + ' Demo Street, Irvine CA 92618', '', r.arch === 'combine' ? 'Combine' : '', r.pai || '', '', g.w, g.q]);
  });

  // QTD Points (the newer Rep Quarter Volume layout)
  T['QTD Points'] = [['dt_quarter', 'dt_week', 'Rep Id', 'Rep Name', 'Rep Office Renamed', 'Region', 'Flag Termed', 'Counts Towards Status', 'Quarter Status', 'Quarter Rep Points',
    'Cs Volume Weekly', 'Sra Volume Weekly', 'Cap Volume Weekly', 'Ic Volume Weekly', 'Ic Assist Volume Weekly',
    'Cs Volume Quarterly', 'Sra Volume Quarterly', 'Cap Volume Quarterly', 'Ic Volume Quarterly', 'Ic Assist Volume Quarterly',
    'Cs Volume Rolling 90D', 'Sra Volume Rolling 90D', 'Cap Volume Rolling 90D', 'Ic Volume Rolling 90D', 'Ic Assist Volume Rolling 90D', 'Days Since Last Sra']];
  activeReps.forEach(function (r) {
    T['QTD Points'].push([serial(QSTART), serial(WEEK0), r.id, r.name, OFFICES[r.office].raw, 'Originals', 'N', r.arch === 'combine' ? 'N' : 'Y', r.status, r.pts,
      r.w.cs, r.w.sra, r.w.cap, r.w.ic, r.w.assist, r.q.cs, r.q.sra, r.q.cap, r.q.ic, r.q.assist,
      Math.round(r.q.cs * 1.6), Math.round(r.q.sra * 1.6), Math.round(r.q.cap * 1.6), Math.round(r.q.ic * 1.6), Math.round(r.q.assist * 1.6), r.lastSra]);
  });

  // WTD and Totals and Last Week and Report
  T['WTD'] = [['Employee ID', 'Rep Name', 'Office', 'Region', 'AC', 'CS', 'WC', 'SRA', 'CAP', 'IC', 'PTO']];
  T['Totals'] = [['Employee ID', 'Rep Name', 'Office', 'Region', 'AC', 'CS', 'WC', 'SRA', 'CAP', 'IC', 'PTO']];
  T['Last Week'] = [['Employee ID', 'AC', 'CS', 'SRA', 'CAP', 'IC']];
  T['Report'] = [['Client User Id', 'Rep Name', 'Pitches', 'Knocks', 'Hours Knocked']];
  T['QTD_Assists'] = [['Employee ID', 'Rep Name', 'Office', 'Region', 'AC', 'CS', 'WC', 'SRA', 'CAP', 'IC', 'PTO']];
  activeReps.forEach(function (r) {
    var raw = OFFICES[r.office].raw;
    if (r.w.ac || r.w.cs || r.w.sra) T['WTD'].push([r.id, r.name, raw, 'Originals', r.w.ac || '', r.w.cs || '', r.w.ac || '', r.w.sra || '', r.w.cap || '', r.w.ic || '', '']);
    T['Totals'].push([r.id, r.name, raw, 'Originals', r.q.ac, r.q.cs, r.q.ac, r.q.sra, r.q.cap, r.q.ic, '']);
    var lw = r.arch === 'new' ? { ac: ri(0, 2), cs: 0, sra: 0, cap: 0, ic: 0 } : { ac: Math.max(0, r.wFull.ac + ri(-2, 2)), cs: Math.max(0, r.wFull.cs + ri(-1, 1)), sra: Math.max(0, r.wFull.sra + ri(-1, 1)), cap: Math.max(0, r.wFull.cap + ri(-1, 1)), ic: Math.max(0, r.wFull.ic + ri(-1, 1)) };
    T['Last Week'].push([r.id, lw.ac, lw.cs, lw.sra, lw.cap, lw.ic]);
    var hrs = r.arch === 'low' ? ri(2, 14) : r.arch === 'mid' ? ri(10, 24) : r.arch === 'new' ? ri(4, 14) : ri(18, 34);
    T['Report'].push([r.id, r.name, Math.round(hrs * (1.4 + rnd())), Math.round(hrs * (5 + rnd() * 4)), Math.round(hrs * WFRAC * 10) / 10]);
    if (r.q.assist) T['QTD_Assists'].push([r.id, r.name, raw, 'Originals', Math.round(r.q.ac * 0.3), Math.round(r.q.cs * 0.3), Math.round(r.q.ac * 0.3), Math.round(r.q.sra * 0.36), Math.round(r.q.cap * 0.3), r.q.assist, '']);
  });

  // Office goals
  T['Office Goals'] = [['office', 'Office AC', 'Office CS', 'Office SRA', 'Office CAP', 'Office IC', 'wtd_AC', 'wtd_pitches', 'wtd_hours', 'qtd_CS', 'qtd_SRA', 'qtd_CAP', 'qtd_IC']];
  Object.keys(OFFICES).forEach(function (off) {
    var L = activeReps.filter(function (r) { return r.office === off; });
    var wS = sum(L, function (r) { return r.wFull.sra; }), qS = sum(L, function (r) { return r.q.sra; });
    var wk = Math.max(8, Math.round(wS * 1.08)), qs = Math.round(qS / Math.max(0.3, QFRAC) * 1.04);
    T['Office Goals'].push([off, Math.round(wk * 1.6), Math.round(wk * 1.2), wk, Math.round(wk * 0.8), Math.round(wk * 0.33), 4, 30, 30, Math.round(qs * 1.2), qs, Math.round(qs * 0.8), Math.round(qs * 0.33)]);
  });

  // Squad structure
  T['Squad Structure'] = [['Squad', 'Leader', 'Email', 'Leader Mobile', 'Weekly SRA Goal', 'Weekly IC Goal', 'Quarter SRA Goal', 'Quarter IC Goal']];
  Object.keys(OFFICES).forEach(function (off) {
    OFFICES[off].squads.forEach(function (sq) {
      var L = reps.filter(function (r) { return r.office === off && r.squad === sq; });
      var lead = L.filter(function (r) { return r.isLead; })[0];
      var qs = Math.round(sum(L, function (r) { return goals(r).q; }) * 1.0);
      T['Squad Structure'].push([sq, lead.name, emailOf(lead.name), phone(7), Math.round(qs / 12), Math.round(qs / 30), qs, Math.round(qs * 0.38)]);
    });
  });

  // Export (rankings)
  var RANK = { 'No Status': 'NO STATUS', 'Level 1': 'LEVEL 1', 'Level 2': 'LEVEL 2', 'Level 3': 'LEVEL 3', 'Premier': 'PREMIER', 'In Combine': 'IN COMBINE' };
  T['Export'] = [['Employee ID', 'Name', 'Office', 'Title', 'Current Rank', 'Highest Rank', 'Rank Pace', 'LL Install Points', 'Q Installs (w/ Add-Ons)', 'CAP Points', 'SRA Points', 'Career IC']];
  activeReps.forEach(function (r) {
    var cur = RANK[r.status] || 'NO STATUS';
    T['Export'].push([r.id, r.name, OFFICES[r.office].raw, r.isLead ? 'D2H DM' : 'D2H SM', cur, cur, cur, Math.round(r.q.ic * 2.2 * 10) / 10, r.q.sra + r.q.cap, Math.round(r.q.cap * 1.5), Math.round(r.q.sra * 1.1), r.q.ic * 3 + ri(0, 12)]);
  });

  // Rep Detail, Stars, Countdown
  T['Rep Detail'] = [['Employee ID', 'Name', 'Office', 'Title Group', 'Status', 'Change', 'Previous Status', 'SRA (4wk)']];
  T['Stars'] = [['Employee ID', 'Current Points', 'Current Star']];
  T['Countdown'] = [['id', 'Name', 'Role', 'Office', 'Squad', 'Pod', 'PAI', 'Employment Status', 'Leader', 'OCT SRA']];
  reps.forEach(function (r) {
    var s4 = r.arch === 'new' ? 0 : Math.round(r.q.sra * 0.35 + r.w.sra);
    var ch = pick(['Same', 'Same', 'Same', 'Up', 'Down', '']);
    T['Rep Detail'].push([r.id, r.name, OFFICES[r.office].raw, r.isLead ? 'D2H DM' : 'D2H SM', r.pai, ch, r.pai, s4]);
    if (r.arch !== 'new') T['Stars'].push([r.id, r.q.ic * 5 + ri(0, 9), r.arch === 'star' ? 4 : r.arch === 'solid' ? 3 : 1]);
    // baseline = what the rep had at the start of the countdown window (about 60% of their quarter so far)
    T['Countdown'].push([r.id, r.name, r.role, r.office, r.squad, r.pod || '', r.pai, '', r.isLead ? 'Y' : '', r.arch === 'new' ? 0 : Math.round(r.q.sra * (QFRAC > 0.5 ? 0.72 : 0.1))]);
  });

  // In Combine
  T['In Combine'] = [['Name', 'Office', 'Region', 'Rep ID', 'Start Date', 'End Date', 'Draft Date', 'Combine Status', 'Status', 'Days Left In Combine', 'SRAs 1st 30 days', 'Total CAP', 'Total IC', 'Total SRA', 'End Qtr']];
  reps.filter(function (r) { return r.arch === 'combine'; }).forEach(function (r, i) {
    var start = addDays(NOW, -(20 + i * 9)), end = addDays(start, 90), left = Math.max(0, Math.round((end - NOW) / 86400000));
    T['In Combine'].push([r.name, OFFICES[r.office].raw, 'Originals', r.id, mdy(start), mdy(end), '', 'Not Drafted', 'In Combine', left, ri(2, 6), r.q.cap + 2, r.q.ic + 1, r.q.sra + 3, mdy(QEND)]);
  });
  reps.filter(function (r) { return r.arch === 'star'; }).slice(0, 3).forEach(function (r, i) {
    var start = addDays(NOW, -(110 + i * 12)), end = addDays(start, 90);
    T['In Combine'].push([r.name, OFFICES[r.office].raw, 'Originals', r.id, mdy(start), mdy(end), mdy(addDays(end, -10)), 'Drafted', 'Made Base Draft / 1 Trip Ticket', 0, 7, 9, 6, 15, mdy(QEND)]);
  });

  // New Hires and Closed Deals
  T['New Hires'] = [['Name', 'Office', 'Rep ID', 'Hire Date', 'Term Date', 'Compliance', 'Hire Sorting', 'Rep Basic', 'Hire Time']];
  reps.filter(function (r) { return r.arch === 'new' || r.arch === 'combine'; }).forEach(function (r, i) {
    T['New Hires'].push([r.name, OFFICES[r.office].raw, r.id, serial(addDays(NOW, -(8 + i * 6))), '', 'Complete', i, 'Yes', '']);
  });
  T['Closed Deals'] = [['Rep ID', 'Count']];
  reps.filter(function (r) { return r.arch === 'combine'; }).forEach(function (r) { T['Closed Deals'].push([r.id, ri(0, 4)]); });

  // Onboarding
  var OB = [['status', 'name', 'mobile', 'referral', 'leader', 'squad', 'office', 'email', 'address', 'First Contact', 'interview date', 'step 1', 'step 2', 'step 3', 'step 4', 'step 5', 'notes', 'Rep ID']];
  var obStatus = ['Hired', 'Hired', 'Offer Sent', 'Offer Sent', 'Offer Sent', 'Pending', 'Pending', 'Pending', 'Scheduled Interview', 'Sched Zoom', 'YES', 'YES', 'Pending', 'Quit', 'Onboarding Expired', 'Transfer', 'No Show', 'NO'];
  obStatus.forEach(function (st, i) {
    var off = i % 3 === 2 ? 'Riverside' : 'Orange County';
    var sq = OFFICES[off].squads[i % OFFICES[off].squads.length];
    var lead = reps.filter(function (r) { return r.office === off && r.squad === sq && r.isLead; })[0];
    var nm = newName(), hired = st === 'Hired', offer = st === 'Offer Sent' || hired;
    var fc = addDays(NOW, -(3 + i * 4)), hireDate = hired ? serial(addDays(NOW, -(2 + i))) : '';
    var linked = hired ? reps.filter(function (r) { return r.arch === 'new'; })[i % 5] : null;
    if (linked) nm = linked.name;
    OB.push([st, nm, phone(60 + i), pick(reps).name, lead.name, sq, off, emailOf(nm).replace('demo.example', 'mail.example'), (200 + i) + ' Sample Ave, Irvine CA 92618', serial(fc), (st === 'Scheduled Interview' || st === 'Sched Zoom') ? serial(addDays(NOW, 1 + i % 3)) : serial(addDays(fc, 2)),
      offer || st === 'YES', offer, hired || (offer && i % 2 === 0), hired, hireDate, i % 4 === 0 ? 'Referred at a community event | Via recruit form' : (i % 5 === 0 ? 'D2D Experience: 0-1 years | Via recruit form' : ''), linked ? linked.id : '']);
  });
  // everyone already in training or Combine has a finished onboarding record, so Rep Journey shows their whole path
  reps.filter(function (r) { return r.arch === 'combine' || (r.arch === 'new' && !OB.some(function (o) { return o[17] === r.id; })); }).forEach(function (r, i) {
    var done = r.arch === 'combine', fc = addDays(NOW, -(40 + i * 7));
    OB.push([done ? 'Hired' : 'Offer Sent', r.name, phone(80 + i), pick(reps).name, r.leader, r.squad, r.office, emailOf(r.name).replace('demo.example', 'mail.example'), (300 + i) + ' Sample Ave, Irvine CA 92618', serial(fc), serial(addDays(fc, 2)), true, true, true, done, done ? serial(addDays(fc, 14)) : '', '', r.id]);
  });
  T['Onboarding'] = OB;

  // Training Progress and Lessons (Rep Journey)
  var LESSONS = [['Start here', 1, 'Welcome to the team'], ['Start here', 2, 'Your first week'], ['Prospecting', 1, 'Finding the right doors'], ['Prospecting', 2, 'Reading a neighborhood'], ['Door Approach: Intro', 1, 'Opening a conversation'], ['Door Approach: Intro', 2, 'Your first ten seconds'], ['Solar Education', 1, 'How solar works'], ['Solar Education', 2, 'Savings in plain words'], ['Solar Products', 1, 'What we offer']];
  T['Lessons'] = [['Section', 'Order', 'Title', 'Status', 'Content']];
  LESSONS.forEach(function (l) { T['Lessons'].push([l[0], l[1], l[2], 'Ready', '## ' + l[2] + '\n\nSample lesson text for the demo.']); });
  T['Training Progress'] = [['Timestamp', 'Mobile', 'Rep ID', 'Event', 'Item', 'Value']];
  function lid(t) { return 'l-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function tstamp(d) { return mdy(d) + ' ' + pad(ri(8, 18)) + ':' + pad(ri(0, 59)) + ':' + pad(ri(0, 59)); }
  var jr = reps.filter(function (r) { return r.arch === 'new' || r.arch === 'combine'; });
  jr.forEach(function (r, i) {
    var done = r.arch === 'combine' ? LESSONS.length : Math.min(LESSONS.length, 2 + (i * 2) % 8);
    var base = addDays(NOW, -(14 + i * 3));
    T['Training Progress'].push([tstamp(base), phone(0), r.id, 'step', 'recheck', 'done']);
    if (i % 3 !== 0) T['Training Progress'].push([tstamp(addDays(base, 1)), phone(0), r.id, 'step', 'his', 'done']);
    for (var k = 0; k < done; k++) T['Training Progress'].push([tstamp(addDays(base, 2 + k)), phone(0), r.id, 'lesson', lid(LESSONS[k][2]), 'done']);
  });

  // Training Calendar
  var TOPICS = ['Door Approach: Intro', 'Door Approach: Setting an Appt.', 'Handling Objections', 'Fresh vs. Add On Systems', 'Prospecting', 'Clear Customer Communication', 'Reading the Neighborhood', 'The Power of a Team'];
  var TRAINERS = ['Avery', 'Blake', 'Cameron', 'Dakota', 'Emerson', 'Finley'];
  T['Training Calendar'] = [['Office', 'Series', 'Date', 'Training', 'Trainer', 'No Meeting Reason', 'Completed', 'Link']];
  function calRows(off, series, dows) {
    var tI = 0, d = addDays(NOW, -3), end = addDays(NOW, 40);
    for (; d <= end; d = addDays(d, 1)) {
      var dw = (d.getDay() + 6) % 7; if (dows.indexOf(dw) < 0) continue;
      var md = (d.getMonth() + 1) * 100 + d.getDate();
      if (md === 1225 || md === 101) { T['Training Calendar'].push([off, series, iso(d), '', '', 'Holiday break', '', '']); continue; }
      T['Training Calendar'].push([off, series, iso(d), TOPICS[tI++ % TOPICS.length], TRAINERS[(tI + off.length) % TRAINERS.length], '', d < NOW ? 'TRUE' : '', '']);
    }
  }
  calRows('Orange County', 'Correlation', [0]); calRows('Orange County', 'Combine', [3]); calRows('Riverside', 'Correlation', [1, 3]);

  // Contacts, Info, Promotions
  T['Contacts'] = [['Category', 'Name', 'Description', 'Phone', 'Email', 'Hours', 'Order', 'Visible']];
  [['HR and payroll', 'People Team', 'Questions about pay, benefits and paperwork', '9495550140', 'people@demo.example', 'Mon–Fri 8–5', 1], ['HR and payroll', 'Payroll Desk', 'Pay dates and corrections', '9495550141', 'payroll@demo.example', 'Mon–Fri 8–5', 2], ['Operations', 'Install Scheduling', 'Changing or confirming an install date', '9495550150', 'scheduling@demo.example', 'Mon–Sat 7–6', 1], ['Operations', 'Customer Care', 'A customer has a question after signing', '9495550151', 'care@demo.example', 'Mon–Sat 7–6', 2], ['Tech', 'App Help Desk', 'Login or app problems', '9495550160', 'helpdesk@demo.example', 'Every day 7–9', 1]]
    .forEach(function (c) { T['Contacts'].push([c[0], c[1], c[2], c[3], c[4], c[5], c[6], 'Yes']); });
  T['Info'] = [['Category', 'Title', 'Content', 'Office', 'Order', 'Visible'],
    ['Your office', 'Office address', '**Address:** 100 Demo Way, Irvine, CA 92618', 'Orange County', 1, 'Yes'],
    ['Your office', 'Meeting times', 'Monday at 9:00am\nThursday at 9:00am', 'Orange County', 2, 'Yes'],
    ['Your office', 'Office address', '**Address:** 200 Sample Road, Riverside, CA 92501', 'Riverside', 1, 'Yes'],
    ['Your office', 'Meeting times', 'Tuesday at 9:00am\nThursday at 9:00am', 'Riverside', 2, 'Yes']];
  var promoStart = addDays(NOW, -4), promoEnd = addDays(NOW, 10);
  T['Promotions'] = [['Office', 'Start Date', 'End Date', 'Promotion', 'Details'], ['All', serial(promoStart), serial(promoEnd), 'Demo Double Points Week', 'Every IC counts double toward Level 1 for the next two weeks.']];

  // ── who the demo signs in as ───────────────────────────────────────────────
  var demoRep = reps.filter(function (r) { return r.office === 'Orange County' && (r.arch === 'solid' || r.arch === 'star') && !r.isLead && r.w.sra >= 1; })[0] || reps.filter(function (r) { return r.office === 'Orange County' && r.arch !== 'new' && !r.isLead && r.w.sra >= 1; })[0];
  var demoLead = reps.filter(function (r) { return r.office === 'Orange County' && r.isLead; })[0];
  var ME = {
    owner:  { name: 'Demo Owner', role: 'owner', repId: (reps.filter(function (r) { return r.office === 'Orange County' && r.arch === 'star' && !r.isLead; })[0] || demoRep).id },
    leader: { name: demoLead.name, role: 'leader', repId: demoLead.id },
    hr:     { name: 'Demo HR', role: 'hr', repId: '' },
    rep:    { name: demoRep.name, role: 'rep', repId: demoRep.id }
  };
  var ROLE = 'owner';
  try { ROLE = sessionStorage.getItem('consul_demo_role') || 'owner'; } catch (e) {}
  if (!ME[ROLE]) ROLE = 'owner';

  // what each role may see (same rules as the real gateway)
  var REP_TABS = ['Export', 'Last Week', 'Lessons', 'Promotions', 'QTD Points', 'QTD_Assists', 'Report', 'Rep Detail', 'Squad Structure', 'Stars', 'Totals', 'WTD', 'Office Goals', 'Countdown', 'Training Calendar', 'Info', 'Contacts', 'Roster'];
  var PEOPLE_TABS = ['In Combine', 'Training Progress', 'Closed Deals', 'Onboarding', 'New Hires'];
  function blank(values, names, keep) {
    var h = values[0].map(function (x) { return String(x).trim().toLowerCase(); }), idx = names.map(function (nm) { return h.indexOf(nm); }).filter(function (i) { return i > -1; });
    return values.map(function (row, ri_) { if (ri_ === 0 || (keep && keep(row))) return row; var c = row.slice(); idx.forEach(function (i) { c[i] = ''; }); return c; });
  }
  function tabsForRole(role) {
    var out = {}, names = role === 'rep' ? REP_TABS : REP_TABS.concat(PEOPLE_TABS);
    names.forEach(function (nm) {
      var v = T[nm]; if (!v) return;
      if (nm === 'Roster' && (role === 'rep' || role === 'hr')) v = blank(v, ['mobile', 'phone', 'email', 'address'], role === 'rep' ? function (row) { return String(row[0]) === ME.rep.repId; } : null);
      if ((nm === 'Onboarding' || nm === 'New Hires') && role === 'leader') v = blank(v, ['address', 'email', 'notes']);
      out[nm] = JSON.parse(JSON.stringify(v));
    });
    return out;
  }

  // ── the fake gateway ───────────────────────────────────────────────────────
  var URL_ = 'demo://consul';
  function reply(obj) { return Promise.resolve(new Response(JSON.stringify(obj), { status: 200, headers: { 'Content-Type': 'application/json' } })); }
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (url, opts) {
    if (String(url) !== URL_) return realFetch ? realFetch(url, opts) : Promise.reject(new Error('offline'));
    var b = {}; try { b = JSON.parse((opts && opts.body) || '{}'); } catch (e) {}
    switch (b.action) {
      case 'login_key': case 'login_verify': return reply({ ok: true, token: 'demo:' + ROLE, me: ME[ROLE] });
      case 'login_start': return reply({ ok: true, message: 'Demo: any code works.' });
      case 'data': return reply({ ok: true, me: ME[ROLE], tabs: tabsForRole(ROLE) });
      case 'write': { var v = T[b.tab]; if (v && v[b.row - 1]) { while (v[b.row - 1].length < b.col) v[b.row - 1].push(''); v[b.row - 1][b.col - 1] = b.value; } return reply({ ok: true }); }
      case 'append': { var a = T[b.tab]; if (a) a.push(b.values || []); return reply({ ok: true }); }
      case 'delete_row': { var d = T[b.tab]; if (d && d[b.row - 1]) d.splice(b.row - 1, 1); return reply({ ok: true }); }
      case 'read': return reply({ ok: true, values: [] });
      default: return reply({ ok: false, error: 'Not available in the demo.' });
    }
  };

  // sign in automatically as the chosen role
  try { localStorage.setItem('consul_gw', JSON.stringify({ token: 'demo:' + ROLE, me: ME[ROLE] })); } catch (e) {}

  // ── banner and role switcher ───────────────────────────────────────────────
  function bar() {
    var css = document.createElement('style');
    css.textContent = '#demo-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147483100;display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;max-width:96vw;padding:6px 10px;border-radius:999px;background:rgba(20,22,40,.92);border:1px solid rgba(165,201,255,.35);font:11px/1.2 "Helvetica Neue",Helvetica,Arial,sans-serif;color:#dfe6ff;box-shadow:0 4px 18px rgba(0,0,0,.35)}' +
      '#demo-bar b{letter-spacing:1.2px;color:#EE8C66;font-size:10px}#demo-bar span.sep{opacity:.35}#demo-bar button{all:unset;cursor:pointer;padding:4px 9px;border-radius:999px;border:1px solid rgba(165,201,255,.35);color:#dfe6ff;font-size:11px}' +
      '#demo-bar button.on{background:#EE8C66;border-color:#EE8C66;color:#1F2647;font-weight:700}@media (max-width:820px){#demo-bar{bottom:calc(70px + env(safe-area-inset-bottom,0px));flex-wrap:nowrap;gap:4px;padding:4px 8px;font-size:10px}#demo-bar .long{display:none}#demo-bar button{padding:3px 7px;font-size:10px}#ver-stamp{display:none !important}}';
    document.head.appendChild(css);
    var el = document.createElement('div'); el.id = 'demo-bar';
    el.innerHTML = '<b>DEMO<span class="long"> · SAMPLE DATA</span></b><span class="sep">|</span><span class="long">View as</span>' +
      ['rep', 'leader', 'hr', 'owner'].map(function (r) { return '<button data-r="' + r + '" class="' + (r === ROLE ? 'on' : '') + '">' + ({ rep: 'Rep', leader: 'Leader', hr: 'HR', owner: 'Owner' })[r] + '</button>'; }).join('');
    el.addEventListener('click', function (e) {
      var r = e.target && e.target.getAttribute && e.target.getAttribute('data-r'); if (!r || r === ROLE) return;
      try { sessionStorage.setItem('consul_demo_role', r); localStorage.removeItem('consul_me'); localStorage.removeItem('consul_gw'); } catch (x) {}
      location.reload();
    });
    document.body.appendChild(el);
  }
  if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);

  // the Countdown screen has a fixed end date in the page; point it at the end of this quarter
  document.addEventListener('DOMContentLoaded', function () { try { window.CD_END = iso(QEND); } catch (e) {} });

  window.CONSUL_DEMO = { tabs: T, role: ROLE, reps: reps, me: ME };
})();
