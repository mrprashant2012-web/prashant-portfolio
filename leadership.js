// Social Media & Team Leadership section. Uses $, el, calm, toast, csvCell from script.js.
(() => {
const SOCIAL = {"linkedin": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z\"/></svg>", "instagram": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg>", "reddit": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z\"/></svg>", "x": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\"/></svg>", "youtube": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>"};

// Animated counters
const counters = document.querySelectorAll('[data-count]');
if (!calm && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const end = +e.target.dataset.count, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 1100);
      e.target.textContent = Math.round(end * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  counters.forEach(c => io.observe(c));
}

function expandable(parent, cls, icon, name, body, closed, opened) {
  const b = el('button', '', { type: 'button', className: 'skill ' + cls });
  if (icon) { const i = el('span', '', { className: 'skill-icon' }); i.innerHTML = icon; b.append(i); }
  const d = el('span', body, { className: 'skill-desc' }), more = el('span', '', { className: 'skill-more' });
  b.append(el('span', name, { className: 'skill-name' }), d, more);
  const set = open => { b.setAttribute('aria-expanded', open); d.hidden = !open; more.textContent = open ? opened : closed; };
  set(false); b.onclick = () => set(d.hidden);
  parent.append(b);
}

[
  ['LinkedIn', 'linkedin', 'Coordinating employer branding, recruitment and hiring campaigns, company achievements and employee welcome posts.'],
  ['Instagram', 'instagram', 'Planning and reviewing Reels on technology, AI and office culture, along with festival and special occasion creatives.'],
  ['Reddit', 'reddit', 'Coordinating educational, technical and trending content suited to discussion-led communities.'],
  ['X (Twitter)', 'x', 'Coordinating trending content, technology and AI topics, and company updates within the publishing schedule.'],
  ['YouTube', 'youtube', 'Planning and reviewing YouTube Shorts, employee engagement videos and educational content.'],
].forEach(([name, key, text]) => expandable($('platforms'), 'platform p-' + key, SOCIAL[key], name, text, 'Responsibilities +', 'Show less −'));

[
  ['Technology and AI Reels', 'Short videos on technology and AI topics.'],
  ['Office Culture Reels', 'Short videos showing the team and everyday life at work.'],
  ['Employee Engagement Videos', 'Videos built around employees, activities and internal moments.'],
  ['Corporate Branding', 'Creatives that keep the company’s look and message consistent.'],
  ['Recruitment and Hiring Campaigns', 'Posts and campaigns for open roles and hiring drives.'],
  ['Educational and Technical Content', 'Explainers and posts on technical subjects.'],
  ['Trending Social Media Content', 'Researching current formats and topics and adapting them for the brand.'],
  ['Company Achievements', 'Posts that share company news and milestones.'],
  ['Employee Welcome Posts', 'Creatives introducing people who have joined the team.'],
  ['Festival and Special Occasion Creatives', 'Planned creatives for festivals and dates on the content calendar.'],
  ['YouTube Shorts and Instagram Reels', 'Vertical short-form video planned, reviewed and scheduled for both platforms.'],
].forEach(([name, text]) => expandable($('content-cards'), 'content-card', '', name, text, 'Details +', 'Show less −'));

// Dashboard demo. All data is fictional and lives in memory only.
const PLATFORMS = ['LinkedIn', 'Instagram', 'Reddit', 'X (Twitter)', 'YouTube'];
const MEMBERS = ['Alex (sample)', 'Sam (sample)'];
const now = new Date(), year = now.getFullYear(), month = now.getMonth();
const days = new Date(year, month + 1, 0).getDate();
const monthName = now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const seed = () => [
  ['Hiring campaign carousel', 0, 0, 3, true], ['Office culture Reel', 1, 1, 6, true],
  ['AI explainer Short', 4, 0, 9, true], ['Tech discussion post', 2, 1, 11, false],
  ['Trending topic thread', 3, 0, 14, true], ['Employee welcome post', 0, 1, 17, false],
  ['Festival creative', 1, 0, 21, false], ['Employee engagement video', 4, 1, 24, true],
  ['Company update post', 3, 1, 26, false], ['Technical explainer post', 0, 0, 28, false],
].map(([title, p, m, day, done], id) => ({ id, title, platform: PLATFORMS[p], member: MEMBERS[m], day, done }));
let tasks, reports, nextId, member = 'All', filter = 'All';
const visible = () => tasks.filter(t => member === 'All' || t.member === member);

function options(select, list) { select.replaceChildren(...list.map(x => el('option', x))); }
function choices(box, list, current, pick) {
  box.replaceChildren(...list.map(x => {
    const b = el('button', x, { type: 'button', onclick: () => { pick(x); render(); [...box.children].find(c => c.textContent === x)?.focus(); } });
    b.setAttribute('aria-pressed', x === current); return b;
  }));
}
function render() {
  const mine = visible(), done = mine.filter(t => t.done).length;
  choices($('member-tabs'), ['All', ...MEMBERS], member, x => { member = x; if (x !== 'All') $('task-member').value = $('eod-member').value = x; });
  choices($('task-filters'), ['All', 'Pending', 'Completed'], filter, x => filter = x);
  const stats = [['Assigned', mine.length], ['Completed', done], ['Pending', mine.length - done], ['Completion', (mine.length ? Math.round(done / mine.length * 100) : 0) + '%']];
  $('summary').replaceChildren(...stats.map(([k, v]) => { const d = el('div', ''); d.append(el('span', k), el('b', v)); return d; }));

  const shown = mine.filter(t => filter === 'All' || t.done === (filter === 'Completed')).sort((a, b) => a.day - b.day);
  $('task-list').replaceChildren(...(shown.length ? shown.map(t => {
    const li = el('li', '', { className: t.done ? 'done' : '' }), lab = el('label', '');
    const cb = el('input', '', { type: 'checkbox', checked: t.done });
    cb.onchange = () => { t.done = cb.checked; render(); };
    const txt = el('span', '');
    txt.append(el('b', t.title), el('em', `${t.platform} · ${t.member} · due ${t.day}`));
    lab.append(cb, txt, el('i', t.done ? 'Completed' : 'Pending')); li.append(lab); return li;
  }) : [el('li', 'No tasks in this view.', { className: 'empty' })]));

  const max = Math.max(1, ...PLATFORMS.map(p => mine.filter(t => t.platform === p).length));
  $('chart').replaceChildren(...PLATFORMS.map(p => {
    const all = mine.filter(t => t.platform === p), c = all.filter(t => t.done).length, q = all.length - c;
    const row = el('div', '', { className: 'bar-row', title: `${p}: ${c} completed, ${q} pending` });
    const track = el('span', '', { className: 'track' });
    for (const [n, cls] of [[c, 'c'], [q, 'q']]) if (n) { const s = el('i', '', { className: cls }); s.style.width = n / max * 100 + '%'; track.append(s); }
    row.append(el('span', p), track, el('span', `${c} / ${all.length}`, { className: 'val' })); return row;
  }));

  const offset = (new Date(year, month, 1).getDay() + 6) % 7, cells = [];
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(d => cells.push(el('span', d, { className: 'dow' })));
  for (let i = 0; i < offset; i++) cells.push(el('span', ''));
  for (let d = 1; d <= days; d++) {
    const due = mine.filter(t => t.day === d);
    if (!due.length) { cells.push(el('span', d, { className: 'day' })); continue; }
    const b = el('button', d, { type: 'button', className: 'day has' + (due.every(t => t.done) ? ' all-done' : '') });
    b.setAttribute('aria-label', `${d} ${monthName}: ${due.length} scheduled`);
    b.onclick = () => $('day-detail').textContent = `${d} ${monthName}: ` + due.map(t => `${t.title} (${t.platform}, ${t.done ? 'completed' : 'pending'})`).join('; ');
    cells.push(b);
  }
  $('calendar').replaceChildren(...cells);

  const eods = reports.filter(r => member === 'All' || r.member === member);
  $('eod-list').replaceChildren(...eods.map(r => { const li = el('li', ''); li.append(el('b', r.member), el('span', r.text)); return li; }));
}
function reset() {
  tasks = seed(); nextId = tasks.length; member = filter = 'All';
  reports = [{ member: MEMBERS[0], text: 'Drafted two post captions and shared them for review.' }];
  $('task-form').reset(); $('eod-form').reset(); $('task-day').value = Math.min(now.getDate(), days);
  $('day-detail').textContent = 'Select a highlighted date to see what is scheduled.';
  render();
}
options($('task-platform'), PLATFORMS); options($('task-member'), MEMBERS); options($('eod-member'), MEMBERS);
$('task-day').max = days;
document.querySelectorAll('.month-name').forEach(n => n.textContent = monthName);
$('task-form').onsubmit = e => {
  e.preventDefault();
  const title = $('task-title').value.trim(), day = +$('task-day').value;
  if (!title) { toast('Enter a task name.'); $('task-title').focus(); return; }
  if (!Number.isInteger(day) || day < 1 || day > days) { toast(`Choose a due date from 1 to ${days}.`); $('task-day').focus(); return; }
  const t = { id: nextId++, title, day, done: false, platform: $('task-platform').value, member: $('task-member').value };
  tasks.push(t);
  if (member !== 'All') member = t.member;
  filter = 'All'; $('task-title').value = ''; render(); toast('Sample task assigned');
};
$('eod-form').onsubmit = e => {
  e.preventDefault();
  const text = $('eod-text').value.trim();
  if (!text) { toast('Write a short update first.'); $('eod-text').focus(); return; }
  reports.unshift({ member: $('eod-member').value, text });
  if (member !== 'All') member = $('eod-member').value;
  $('eod-text').value = ''; render(); toast('Sample EOD report submitted');
};
$('dash-reset').onclick = () => { reset(); toast('Sample data reset'); };
$('report-csv').onclick = () => {
  const rows = [['SAMPLE DATA - fictional, for demonstration only'], ['Month', monthName], ['Team member', member], [],
    ['Task', 'Platform', 'Assigned to', 'Due day', 'Status'],
    ...visible().map(t => [t.title, t.platform, t.member, t.day, t.done ? 'Completed' : 'Pending']), [],
    ['EOD reports'], ...reports.filter(r => member === 'All' || r.member === member).map(r => [r.member, r.text])];
  const a = el('a', '', { href: URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' })), download: 'sample-monthly-report.csv' });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Download started');
};
reset();
})();