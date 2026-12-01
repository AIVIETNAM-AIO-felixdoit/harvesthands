/* HarvestHands — a tiny, offline-first toolkit for local nonprofits.
   No build step, no backend: state lives in localStorage. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const DAY = 864e5;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const iso = d => new Date(d).toISOString().slice(0, 10);
  const inDays = n => iso(today.getTime() + n * DAY);
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CATS = {
    food: { label: 'Food', emoji: '🥫' },
    clothing: { label: 'Clothing', emoji: '🧥' },
    shelter: { label: 'Shelter', emoji: '🏠' },
    education: { label: 'Education', emoji: '📚' },
    animals: { label: 'Animals', emoji: '🐾' },
    funds: { label: 'Funds', emoji: '💵' },
  };
  const URG = { high: 3, medium: 2, low: 1 };

  const SEED = {
    needs: [
      { id: 1, org: 'Riverside Food Pantry', title: 'Canned food for 120 families', category: 'food', goal: 500, raised: 388, unit: 'cans', urgency: 'high', deadline: inDays(3), desc: 'Our shelves are nearly empty after Thanksgiving week. Beans, soup and vegetables help most.' },
      { id: 2, org: 'Warm Hearts Coat Drive', title: 'Winter coats for kids', category: 'clothing', goal: 200, raised: 104, unit: 'coats', urgency: 'high', deadline: inDays(6), desc: 'Sizes 4–14. New or gently used. First freeze is next week.' },
      { id: 3, org: 'Second Chance Shelter', title: 'Blankets & sleeping bags', category: 'shelter', goal: 150, raised: 61, unit: 'blankets', urgency: 'high', deadline: inDays(5), desc: 'We are opening 30 extra overnight beds for the cold season.' },
      { id: 4, org: 'Bright Futures Tutoring', title: 'Laptops for homework club', category: 'education', goal: 25, raised: 17, unit: 'laptops', urgency: 'medium', deadline: inDays(14), desc: 'Refurbished laptops so students can finish assignments after school.' },
      { id: 5, org: 'Oak Street Animal Rescue', title: 'Pet food for the winter', category: 'animals', goal: 300, raised: 245, unit: 'lbs', urgency: 'medium', deadline: inDays(10), desc: 'Dry dog and cat food for 60 animals waiting for homes.' },
      { id: 6, org: 'Green Roots Community Garden', title: 'Greenhouse repair fund', category: 'funds', goal: 2000, raised: 760, unit: 'dollars', urgency: 'low', deadline: inDays(30), desc: 'Fix the roof so we can grow fresh vegetables for the pantry all winter.' },
      { id: 7, org: 'Riverside Food Pantry', title: 'Holiday meal kits', category: 'food', goal: 80, raised: 52, unit: 'kits', urgency: 'medium', deadline: inDays(8), desc: 'Each kit feeds a family of four: rice, vegetables, protein and a pie.' },
      { id: 8, org: 'Bright Futures Tutoring', title: 'Backpacks & school supplies', category: 'education', goal: 120, raised: 98, unit: 'backpacks', urgency: 'low', deadline: inDays(20), desc: 'Notebooks, pencils and calculators for the spring semester.' },
      { id: 9, org: 'Warm Hearts Coat Drive', title: 'Gloves, hats & scarves', category: 'clothing', goal: 300, raised: 132, unit: 'sets', urgency: 'medium', deadline: inDays(9), desc: 'Warm accessories for adults at the downtown outreach center.' },
    ],
    shifts: [
      { id: 1, day: 0, start: '09:00', end: '12:00', org: 'Riverside Food Pantry', role: 'Sort & shelve donations', spots: 8, taken: 5 },
      { id: 2, day: 0, start: '13:00', end: '16:00', org: 'Warm Hearts Coat Drive', role: 'Coat sizing & packing', spots: 6, taken: 2 },
      { id: 3, day: 0, start: '17:00', end: '20:00', org: 'Second Chance Shelter', role: 'Serve evening meal', spots: 5, taken: 4 },
      { id: 4, day: 1, start: '10:00', end: '13:00', org: 'Oak Street Animal Rescue', role: 'Dog walking & kennel care', spots: 4, taken: 1 },
      { id: 5, day: 1, start: '15:00', end: '17:00', org: 'Bright Futures Tutoring', role: 'Homework helper (grades 3–6)', spots: 6, taken: 3 },
      { id: 6, day: 2, start: '08:00', end: '11:00', org: 'Green Roots Community Garden', role: 'Greenhouse cleanup', spots: 10, taken: 4 },
      { id: 7, day: 2, start: '18:00', end: '21:00', org: 'Second Chance Shelter', role: 'Overnight check-in desk', spots: 3, taken: 1 },
      { id: 8, day: 3, start: '09:00', end: '13:00', org: 'Riverside Food Pantry', role: 'Meal kit assembly line', spots: 12, taken: 7 },
      { id: 9, day: 4, start: '12:00', end: '15:00', org: 'Warm Hearts Coat Drive', role: 'Pop-up coat giveaway', spots: 8, taken: 6 },
      { id: 10, day: 5, start: '10:00', end: '14:00', org: 'Oak Street Animal Rescue', role: 'Adoption day greeter', spots: 5, taken: 2 },
      { id: 11, day: 6, start: '14:00', end: '17:00', org: 'Bright Futures Tutoring', role: 'Laptop setup volunteers', spots: 4, taken: 0 },
    ],
    pledges: [
      { id: 1, needId: 1, name: 'Daniel K.', amount: 24, note: 'For the families!', at: Date.now() - 1000 * 60 * 6 },
      { id: 2, needId: 5, name: 'Priya S.', amount: 20, note: '', at: Date.now() - 1000 * 60 * 31 },
      { id: 3, needId: 2, name: 'Marcus L.', amount: 3, note: 'Stay warm', at: Date.now() - 1000 * 60 * 72 },
      { id: 4, needId: 4, name: 'Aisha N.', amount: 1, note: '', at: Date.now() - 1000 * 60 * 60 * 5 },
      { id: 5, needId: 7, name: 'Sofia G.', amount: 4, note: 'Happy Thanksgiving', at: Date.now() - 1000 * 60 * 60 * 9 },
    ],
    weekly: [42, 55, 49, 71, 88, 96, 134, 162],
    booked: [],
  };

  const KEY = 'harvesthands.v1';
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || null; } catch { S = null; }
  if (!S || !S.needs) S = structuredClone(SEED);
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  /* ---------- router ---------- */
  const routes = ['home', 'needs', 'volunteer', 'post', 'thanks', 'impact'];
  function go() {
    const r = routes.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
    $$('.view').forEach(v => v.classList.toggle('show', v.id === 'view-' + r));
    $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.route === r));
    window.scrollTo({ top: 0, behavior: 'instant' });
    ({ home: renderHome, needs: renderNeeds, volunteer: renderVolunteer, post: renderPostPreview, thanks: renderStudio, impact: renderImpact })[r]();
  }
  addEventListener('hashchange', go);

  /* ---------- helpers ---------- */
  function countUp(el, to, dur = 1400) {
    const from = 0, t0 = performance.now();
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  const daysLeft = d => Math.max(0, Math.round((new Date(d + 'T00:00:00') - today) / DAY));
  const pct = n => Math.min(100, Math.round(n.raised / n.goal * 100));
  function totals() {
    const meals = S.needs.filter(n => n.category === 'food').reduce((a, n) => a + n.raised, 0) * 3 + S.pledges.length * 12;
    const hours = S.shifts.reduce((a, s) => a + s.taken * (parseInt(s.end) - parseInt(s.start)), 0) + 1240;
    const orgs = new Set(S.needs.map(n => n.org)).size;
    const donors = new Set(S.pledges.map(p => p.name)).size + 312;
    return { meals, hours, orgs, donors };
  }

  /* ---------- need card ---------- */
  function needCard(n) {
    const p = pct(n), c = CATS[n.category] || CATS.funds, dl = daysLeft(n.deadline);
    return `<article class="need ${p >= 100 ? 'funded' : ''}" data-id="${n.id}">
      <div class="need-top"><span class="need-emoji">${c.emoji}</span><span class="urg ${n.urgency}">${n.urgency === 'high' ? 'Urgent' : n.urgency}</span></div>
      <h3>${esc(n.title)}</h3>
      <div class="org">${esc(n.org)}</div>
      <p>${esc(n.desc || '')}</p>
      <div class="bar"><i data-w="${p}"></i></div>
      <div class="need-meta"><span><b>${fmt(n.raised)}</b> of ${fmt(n.goal)} ${esc(n.unit)}</span><span><b>${p}%</b></span></div>
      <div class="need-foot"><small>⏳ ${dl === 0 ? 'Due today' : dl + ' days left'}</small><button class="btn btn-primary btn-sm" data-pledge="${n.id}">Pledge</button></div>
    </article>`;
  }
  function animateBars(root) {
    requestAnimationFrame(() => requestAnimationFrame(() => $$('.bar i[data-w]', root).forEach(i => i.style.width = i.dataset.w + '%')));
  }

  /* ---------- home ---------- */
  function renderHome() {
    const top = [...S.needs].filter(n => pct(n) < 100).sort((a, b) => URG[b.urgency] - URG[a.urgency] || daysLeft(a.deadline) - daysLeft(b.deadline)).slice(0, 3);
    $('#featured').innerHTML = top.map(needCard).join('');
    animateBars($('#featured'));
    const t = totals();
    $$('[data-count]').forEach(el => countUp(el, t[el.dataset.count]));
  }

  /* ---------- needs ---------- */
  let catFilter = 'all';
  function renderNeeds() {
    $('#catChips').innerHTML = [['all', 'All'], ...Object.entries(CATS).map(([k, v]) => [k, v.emoji + ' ' + v.label])]
      .map(([k, l]) => `<button class="chip ${k === catFilter ? 'on' : ''}" data-cat="${k}">${l}</button>`).join('');
    const q = $('#needSearch').value.trim().toLowerCase();
    const sort = $('#sortNeeds').value;
    let list = S.needs.filter(n => (catFilter === 'all' || n.category === catFilter) && (!q || (n.title + n.org + n.desc).toLowerCase().includes(q)));
    list.sort(sort === 'deadline' ? (a, b) => daysLeft(a.deadline) - daysLeft(b.deadline)
      : sort === 'progress' ? (a, b) => pct(b) - pct(a)
      : (a, b) => (pct(a) >= 100) - (pct(b) >= 100) || URG[b.urgency] - URG[a.urgency] || daysLeft(a.deadline) - daysLeft(b.deadline));
    $('#needsGrid').innerHTML = list.length ? list.map(needCard).join('') : '<div class="empty">No needs match — try another filter.</div>';
    animateBars($('#needsGrid'));
  }
  $('#catChips').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) { catFilter = b.dataset.cat; renderNeeds(); } });
  $('#needSearch').addEventListener('input', renderNeeds);
  $('#sortNeeds').addEventListener('change', renderNeeds);

  /* ---------- pledge modal ---------- */
  let pmNeed = null, pmAmount = 0;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pledge]'); if (!b) return;
    openPledge(S.needs.find(n => n.id == b.dataset.pledge));
  });
  function openPledge(n) {
    pmNeed = n;
    const c = CATS[n.category] || CATS.funds;
    $('#pmEmoji').textContent = c.emoji; $('#pmOrg').textContent = n.org; $('#pmTitle').textContent = n.title;
    $('#pmUnit').textContent = n.unit;
    const base = n.unit === 'dollars' ? [10, 25, 50, 100] : n.goal <= 30 ? [1, 2, 3, 5] : [5, 10, 25, 50];
    pmAmount = base[1];
    $('#pmAmounts').innerHTML = base.map(a => `<button data-amt="${a}" class="${a === pmAmount ? 'on' : ''}">${n.unit === 'dollars' ? '$' : ''}${a}</button>`).join('');
    updatePm();
    $('#pledgeModal').hidden = false;
  }
  function updatePm() {
    const p = Math.min(100, Math.round((pmNeed.raised + pmAmount) / pmNeed.goal * 100));
    $('#pmBar').style.width = p + '%'; $('#pmPct').textContent = `${pct(pmNeed)}% → ${p}%`;
    $('#pmConfirm').textContent = `Pledge ${pmNeed.unit === 'dollars' ? '$' + pmAmount : pmAmount + ' ' + pmNeed.unit}`;
  }
  $('#pmAmounts').addEventListener('click', e => {
    const b = e.target.closest('[data-amt]'); if (!b) return;
    pmAmount = +b.dataset.amt; $$('#pmAmounts button').forEach(x => x.classList.toggle('on', x === b)); updatePm();
  });
  $('#pmConfirm').addEventListener('click', () => {
    const name = $('#pmName').value.trim() || 'Anonymous';
    pmNeed.raised += pmAmount;
    S.pledges.unshift({ id: Date.now(), needId: pmNeed.id, name, amount: pmAmount, note: $('#pmNote').value.trim(), at: Date.now() });
    S.weekly[S.weekly.length - 1] += 1;
    save();
    $('#pledgeModal').hidden = true;
    const id = pmNeed.id;
    go();
    const card = $(`.view.show .need[data-id="${id}"]`);
    if (card) { card.classList.add('flash'); card.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    confetti();
    toast(`🧡 Thank you, ${name}! Your pledge is on its way.`);
  });
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.hidden = true; }));
  addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal').forEach(m => m.hidden = true); });

  /* ---------- volunteer ---------- */
  let dayIdx = 0;
  function renderVolunteer() {
    $('#dayStrip').innerHTML = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today.getTime() + i * DAY), n = S.shifts.filter(s => s.day === i).length;
      return `<div class="day ${i === dayIdx ? 'on' : ''}" data-day="${i}"><small>${i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}</small><b>${d.getDate()}</b><div class="dots">${n} shift${n === 1 ? '' : 's'}</div></div>`;
    }).join('');
    const list = S.shifts.filter(s => s.day === dayIdx);
    $('#shiftList').innerHTML = list.map(s => {
      const left = s.spots - s.taken, mine = S.booked.includes(s.id), p = Math.round(s.taken / s.spots * 100);
      return `<div class="shift ${mine ? 'booked' : ''}">
        <div class="time">${s.start}<small>to ${s.end}</small></div>
        <div><h3>${esc(s.role)}</h3><div class="who">${esc(s.org)}</div></div>
        <div class="spots"><div class="bar"><i data-w="${p}"></i></div><small>${left > 0 ? `${left} of ${s.spots} spots left` : 'Full — join waitlist'}</small></div>
        ${mine ? '<span class="badge-ok" style="justify-self:end">✔ You\'re in!</span>' : `<button class="btn ${left > 0 ? 'btn-primary' : 'btn-ghost'} btn-sm" data-shift="${s.id}">${left > 0 ? 'Sign up' : 'Waitlist'}</button>`}
      </div>`;
    }).join('') || '<div class="empty">No shifts this day yet.</div>';
    animateBars($('#shiftList'));
    $('#myShiftsNote').innerHTML = `You have <b>${S.booked.length}</b> shift${S.booked.length === 1 ? '' : 's'} booked`;
  }
  $('#dayStrip').addEventListener('click', e => { const d = e.target.closest('[data-day]'); if (d) { dayIdx = +d.dataset.day; renderVolunteer(); } });
  let smShift = null;
  $('#shiftList').addEventListener('click', e => {
    const b = e.target.closest('[data-shift]'); if (!b) return;
    smShift = S.shifts.find(s => s.id == b.dataset.shift);
    const d = new Date(today.getTime() + smShift.day * DAY);
    $('#smOrg').textContent = smShift.org; $('#smTitle').textContent = smShift.role;
    $('#smWhen').textContent = `${d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} · ${smShift.start}–${smShift.end}`;
    $('#shiftModal').hidden = false;
  });
  $('#smConfirm').addEventListener('click', () => {
    if (smShift.taken < smShift.spots) smShift.taken++;
    S.booked.push(smShift.id); save();
    $('#shiftModal').hidden = true; renderVolunteer(); confetti();
    toast(`🙌 See you there, ${$('#smName').value.trim() || 'friend'}! A reminder is on its way.`);
  });

  /* ---------- post ---------- */
  $('#postCategory').innerHTML = Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v.emoji} ${v.label}</option>`).join('');
  $('#postForm').deadline.value = inDays(7);
  function formNeed() {
    const f = new FormData($('#postForm'));
    return {
      org: f.get('org') || 'Your nonprofit', title: f.get('title') || 'What you need', category: f.get('category'),
      goal: Math.max(1, +f.get('goal') || 100), raised: 0, unit: f.get('unit') || 'items', urgency: f.get('urgency'),
      deadline: f.get('deadline') || inDays(7), desc: f.get('desc') || 'A short description helps donors understand who this helps.',
    };
  }
  function renderPostPreview() { $('#postPreview').innerHTML = needCard({ id: 0, ...formNeed() }); }
  $('#postForm').addEventListener('input', renderPostPreview);
  $('#postForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = { id: Date.now(), ...formNeed() };
    S.needs.unshift(n); save(); e.target.reset(); e.target.deadline.value = inDays(7);
    catFilter = 'all'; location.hash = 'needs'; confetti();
    toast('✅ Your need is live on the board!');
  });

  /* ---------- thank-you studio ---------- */
  const TEMPLATES = {
    Warm: n => `Because of you, ${n}, families in our community will have a warm meal this season. We are so grateful.`,
    Short: n => `Thank you, ${n}! Your kindness made a real difference this week.`,
    Volunteer: n => `${n}, thank you for giving your time. Our team couldn't do this without people like you.`,
  };
  const THEMES = {
    harvest: { bg: ['#fff7ed', '#fed7aa'], ink: '#7c2d12', accent: '#ea580c', leaf: ['#ea580c', '#d97706', '#b45309'] },
    cranberry: { bg: ['#fff1f2', '#fecdd3'], ink: '#881337', accent: '#be123c', leaf: ['#be123c', '#e11d48', '#9f1239'] },
    midnight: { bg: ['#1e1b4b', '#312e81'], ink: '#fef3c7', accent: '#fbbf24', leaf: ['#f59e0b', '#fb923c', '#fde68a'] },
    sage: { bg: ['#f7fee7', '#d9f99d'], ink: '#365314', accent: '#4d7c0f', leaf: ['#65a30d', '#a16207', '#4d7c0f'] },
  };
  let tyTheme = 'harvest';
  function renderStudio() {
    $('#tyDonation').innerHTML = S.pledges.slice(0, 12).map(p => {
      const n = S.needs.find(x => x.id === p.needId);
      return `<option value="${p.id}">${esc(p.name)} — ${p.amount} ${n ? esc(n.unit) : ''} for ${n ? esc(n.org) : ''}</option>`;
    }).join('');
    $('#tyTemplates').innerHTML = Object.keys(TEMPLATES).map(k => `<button data-tpl="${k}">${k}</button>`).join('');
    $('#tyThemes').innerHTML = Object.entries(THEMES).map(([k, t]) => `<button data-theme="${k}" class="${k === tyTheme ? 'on' : ''}" title="${k}" style="background:linear-gradient(135deg,${t.bg[0]},${t.accent})"></button>`).join('');
    if (!$('#tyMsg').value) $('#tyMsg').value = TEMPLATES.Warm($('#tyName').value);
    drawCard();
  }
  $('#tyDonation').addEventListener('change', () => {
    const p = S.pledges.find(x => x.id == $('#tyDonation').value); if (!p) return;
    const n = S.needs.find(x => x.id === p.needId);
    $('#tyName').value = p.name; if (n) $('#tyOrg').value = n.org;
    $('#tyMsg').value = TEMPLATES.Warm(p.name); drawCard();
  });
  $('#tyTemplates').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (b) { $('#tyMsg').value = TEMPLATES[b.dataset.tpl]($('#tyName').value); drawCard(); } });
  $('#tyThemes').addEventListener('click', e => { const b = e.target.closest('[data-theme]'); if (b) { tyTheme = b.dataset.theme; $$('#tyThemes button').forEach(x => x.classList.toggle('on', x === b)); drawCard(); } });
  ['#tyName', '#tyOrg', '#tyMsg'].forEach(s => $(s).addEventListener('input', drawCard));

  function leaf(ctx, x, y, s, rot, color) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(14, -10, 16, 8, 0, 20); ctx.bezierCurveTo(-16, 8, -14, -10, 0, -20); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, 22); ctx.stroke();
    ctx.restore();
  }
  function wrap(ctx, text, x, y, maxW, lh) {
    const words = text.split(/\s+/); let line = '', lines = [];
    for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
    if (line) lines.push(line);
    lines.slice(0, 5).forEach((l, i) => ctx.fillText(l, x, y + i * lh));
  }
  function drawCard() {
    const c = $('#tyCanvas'), ctx = c.getContext('2d'), t = THEMES[tyTheme], W = c.width, H = c.height;
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, t.bg[0]); g.addColorStop(1, t.bg[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // leaves (deterministic scatter)
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) {
      const edge = i % 4, x = edge === 0 ? rnd() * W : edge === 1 ? W - rnd() * 140 : edge === 2 ? rnd() * W : rnd() * 140;
      const y = edge === 0 ? rnd() * 120 : edge === 2 ? H - rnd() * 120 : rnd() * H;
      ctx.globalAlpha = .55 + rnd() * .4; leaf(ctx, x, y, 1.2 + rnd() * 1.6, rnd() * 6.28, t.leaf[i % 3]);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = t.accent; ctx.lineWidth = 3; ctx.setLineDash([2, 10]); ctx.lineCap = 'round';
    ctx.strokeRect(70, 70, W - 140, H - 140); ctx.setLineDash([]);
    ctx.fillStyle = t.accent; ctx.font = '600 26px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('WITH GRATITUDE', W / 2, 190);
    ctx.fillStyle = t.ink; ctx.font = '800 92px Fraunces, Georgia, serif';
    ctx.fillText(`Thank you, ${$('#tyName').value || 'friend'}!`, W / 2, 300);
    ctx.font = '400 34px Inter, sans-serif'; ctx.fillStyle = t.ink; ctx.globalAlpha = .85;
    wrap(ctx, $('#tyMsg').value, W / 2, 390, W - 320, 50); ctx.globalAlpha = 1;
    ctx.font = 'italic 600 36px Fraunces, Georgia, serif'; ctx.fillStyle = t.accent;
    ctx.fillText('— ' + ($('#tyOrg').value || 'Your nonprofit'), W / 2, H - 150);
    ctx.font = '500 20px Inter, sans-serif'; ctx.fillStyle = t.ink; ctx.globalAlpha = .55;
    ctx.fillText('sent with HarvestHands', W / 2, H - 100); ctx.globalAlpha = 1;
  }
  $('#tyDownload').addEventListener('click', () => {
    const a = document.createElement('a'); a.download = `thank-you-${($('#tyName').value || 'friend').replace(/\W+/g, '-')}.png`;
    a.href = $('#tyCanvas').toDataURL('image/png'); a.click(); toast('💌 Card downloaded — ready to share!');
  });
  $('#tyCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#tyMsg').value); toast('📋 Message copied'); } catch { toast('Copy not available here'); }
  });
  document.fonts && document.fonts.ready.then(() => { if ($('#view-thanks').classList.contains('show')) drawCard(); });

  /* ---------- impact ---------- */
  const tip = $('#chartTip');
  function bindTips(root) {
    $$('[data-tip]', root).forEach(el => {
      el.addEventListener('mousemove', e => { tip.textContent = el.dataset.tip; tip.style.opacity = 1; tip.style.left = e.clientX + 14 + 'px'; tip.style.top = e.clientY - 34 + 'px'; });
      el.addEventListener('mouseleave', () => tip.style.opacity = 0);
    });
  }
  function renderImpact() {
    const t = totals();
    const k = [['🍽️', 'meals', 'Meals funded', '+18% this week'], ['⏱️', 'hours', 'Volunteer hours', '+64 this week'], ['🤝', 'donors', 'Unique supporters', '+27 new'], ['🏛️', 'orgs', 'Nonprofits helped', 'all active']];
    $('#kpis').innerHTML = k.map(([e, key, l, d]) => `<div class="kpi"><span class="k-emoji">${e}</span><strong data-k="${key}">0</strong><span>${l}</span><br><span class="delta">${d}</span></div>`).join('');
    $$('[data-k]').forEach(el => countUp(el, t[el.dataset.k]));

    // line chart — single series, one hue
    const W = 640, H = 260, P = { l: 40, r: 34, t: 20, b: 34 }, data = S.weekly, max = Math.ceil(Math.max(...data) / 50) * 50;
    const x = i => P.l + i * (W - P.l - P.r) / (data.length - 1), y = v => H - P.b - v / max * (H - P.t - P.b);
    const pts = data.map((v, i) => [x(i), y(v)]);
    const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const area = path + ` L${x(data.length - 1)} ${H - P.b} L${x(0)} ${H - P.b} Z`;
    let grid = ''; for (let v = 0; v <= max; v += max / 4) grid += `<line class="grid-l" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    const labels = data.map((_, i) => `<text class="ax" x="${x(i)}" y="${H - 10}" text-anchor="middle">${i === data.length - 1 ? 'This wk' : 'W' + (i + 1)}</text>`).join('');
    const dots = pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i === pts.length - 1 ? 6 : 4}" fill="#c2410c" stroke="#fff" stroke-width="2"/><rect x="${p[0] - 20}" y="${P.t}" width="40" height="${H - P.t - P.b}" fill="transparent" data-tip="${i === data.length - 1 ? 'This week' : 'Week ' + (i + 1)}: ${data[i]} pledges"/>`).join('');
    const len = 2000;
    $('#lineChart').innerHTML = `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ea580c" stop-opacity=".22"/><stop offset="1" stop-color="#ea580c" stop-opacity="0"/></linearGradient></defs>${grid}${labels}
      <path d="${area}" fill="url(#ga)"/><path d="${path}" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${len}"><animate attributeName="stroke-dashoffset" to="0" dur="1.4s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1" keyTimes="0;1"/></path>
      ${dots}<text class="val" x="${pts.at(-1)[0] - 8}" y="${pts.at(-1)[1] - 12}" text-anchor="end">${data.at(-1)} pledges</text></svg>`;

    // bar chart — % of goal by category
    const cats = Object.entries(CATS).map(([key, c]) => {
      const ns = S.needs.filter(n => n.category === key); const g = ns.reduce((a, n) => a + n.goal, 0), r = ns.reduce((a, n) => a + n.raised, 0);
      return { label: c.emoji + ' ' + c.label, v: g ? Math.round(r / g * 100) : 0 };
    }).filter(c => c.v > 0);
    const BW = 460, rowH = 38, BH = cats.length * rowH + 10, bx = 120;
    $('#barChart').innerHTML = `<svg viewBox="0 0 ${BW} ${BH}">${cats.map((c, i) => {
      const w = (BW - bx - 50) * Math.min(c.v, 100) / 100, yy = 6 + i * rowH;
      return `<text class="ax" x="0" y="${yy + 17}" style="fill:#2a1a12;font-size:13px">${c.label}</text>
        <rect x="${bx}" y="${yy + 4}" width="${BW - bx - 50}" height="18" rx="4" fill="#f6ede3"/>
        <rect x="${bx}" y="${yy + 4}" width="0" height="18" rx="4" fill="#ea580c" data-tip="${c.label}: ${c.v}% of goals met"><animate attributeName="width" to="${w.toFixed(1)}" dur="1.1s" begin="${i * .08}s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1" keyTimes="0;1"/></rect>
        <text class="val" x="${BW - 42}" y="${yy + 18}">${c.v}%</text>`;
    }).join('')}</svg>`;
    bindTips($('#impact-grid') || document);

    const colors = ['#c2410c', '#9f1239', '#b45309', '#4d7c0f', '#7c2d12'];
    $('#feed').innerHTML = S.pledges.slice(0, 8).map((p, i) => {
      const n = S.needs.find(x => x.id === p.needId), mins = Math.max(1, Math.round((Date.now() - p.at) / 6e4));
      const ago = mins < 60 ? mins + ' min ago' : Math.round(mins / 60) + ' h ago';
      return `<li style="animation-delay:${i * .06}s"><span class="av" style="background:${colors[i % 5]}">${esc(p.name.split(' ').map(w => w[0]).join(''))}</span><div><b>${esc(p.name)}</b> pledged ${p.amount} ${n ? esc(n.unit) : ''}<small>${n ? esc(n.org) : ''} · ${ago}</small></div></li>`;
    }).join('');

    const byOrg = {}; S.needs.forEach(n => { byOrg[n.org] = byOrg[n.org] || { r: 0, g: 0 }; byOrg[n.org].r += n.raised; byOrg[n.org].g += n.goal; });
    const ranked = Object.entries(byOrg).map(([o, v]) => [o, Math.round(v.r / v.g * 100)]).sort((a, b) => b[1] - a[1]);
    $('#leader').innerHTML = ranked.map(([o, p], i) => `<li><span class="rk">${i + 1}</span><div>${esc(o)}<div class="bar"><i data-w="${p}"></i></div></div><b>${p}%</b></li>`).join('');
    animateBars($('#leader'));
  }
  $('#exportCsv').addEventListener('click', () => {
    const rows = [['Nonprofit', 'Need', 'Category', 'Goal', 'Raised', 'Unit', 'Percent', 'Deadline']]
      .concat(S.needs.map(n => [n.org, n.title, n.category, n.goal, n.raised, n.unit, pct(n) + '%', n.deadline]));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'harvesthands-impact.csv'; a.click();
    toast('📊 Impact report exported');
  });

  /* ---------- confetti ---------- */
  function confetti() {
    const c = $('#confetti'), ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#ea580c', '#f59e0b', '#9f1239', '#4d7c0f', '#fdba74'];
    const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .45, vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 4, r: Math.random() * 6.28, s: 6 + Math.random() * 8, c: cols[Math.random() * 5 | 0], leaf: Math.random() < .4 }));
    let f = 0;
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      P.forEach(p => { p.vy += .45; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += .12;
        if (p.leaf) leaf(ctx, p.x, p.y, p.s / 22, p.r, p.c);
        else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); } });
      if (++f < 110) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  // small hook for demo automation / tests
  window.HarvestHands = { reset() { localStorage.removeItem(KEY); location.reload(); } };
  go();
})();
