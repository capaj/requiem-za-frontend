import './rites.css';
import { parts } from './beats.js';
import { condolences } from './condolences.js';
import stackoverflowChart from './photos/stackoverflow.webp';

// The printed order of service opens each part of the evening. The same card
// returns three times, so the room always knows where in the funeral it is.
function order(current) {
  const rows = parts.map(({ numeral, name, hint }, i) => {
    const state = i + 1 === current ? 'current' : i + 1 < current ? 'past' : 'next';
    return `<li class="rite-${state}"${state === 'current' ? ' aria-current="step"' : ''}>
      <span class="rite-numeral">${numeral}</span><strong>${name}</strong><small>${hint}</small></li>`;
  }).join('');
  return `<section class="rite-order" aria-label="Pořad rozloučení">
    <header><span class="rite-cross" aria-hidden="true">†</span><p>Pořad rozloučení</p></header>
    <ol>${rows}</ol>
  </section>`;
}

// The blue badge is a twelve-lobed rosette with a tick, drawn rather than loaded.
const rosette = Array.from({ length: 96 }, (_, i) => {
  const angle = i / 96 * Math.PI * 2;
  const radius = 9.6 + .9 * Math.cos(angle * 12);
  return `${(11 + radius * Math.cos(angle)).toFixed(2)} ${(11 + radius * Math.sin(angle)).toFixed(2)}`;
}).join(' L');
const badge = `<svg class="tweet-badge" viewBox="0 0 22 22" role="img" aria-label="Ověřený účet"><path fill="#1d9bf0" d="M${rosette}Z"/><path fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="m6.9 11.3 2.8 2.8 5.5-5.8"/></svg>`;
const logo = '<svg class="tweet-logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

function tweet({ name, handle, avatar, verified, date, text, link }) {
  const body = text.split('\n\n').map(p => `<p>${escape(p).replace(/\n/g, '<br>')}</p>`).join('');
  return `<blockquote class="tweet" lang="en">
      <header>
        <img src="${avatar}" alt="">
        <span class="tweet-who"><strong>${escape(name)}${verified ? badge : ''}</strong><small>@${handle}</small></span>
        ${logo}
      </header>
      <div class="tweet-text">${body}${link ? `<p class="tweet-link">${link}</p>` : ''}</div>
      <footer>${date}</footer>
    </blockquote>`;
}
const escape = text => text.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

// The condolence book is a cloud of posts around its title. Each click sends
// one of the three read aloud out of the cloud to the middle; the one before
// flies back to its place. Places follow a sunflower spiral around the title,
// and a fixed hash per post sets its depth and tilt, so the cloud never moves
// between clicks.
const unit = (id, salt) => (([...id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0, salt) >>> 8) & 0xffff) / 0xffff;
const places = condolences.map(({ id, focus }, i, all) => {
  const r = Math.sqrt(.15 + .85 * (i + .5) / all.length);
  const angle = i * 2.39996 + .6;
  const depth = focus ? .65 + .35 * unit(id, 7) : unit(id, 7);
  return {
    x: (50 + 40 * r * Math.cos(angle)).toFixed(2),
    y: (50 + 37 * r * Math.sin(angle)).toFixed(2),
    tilt: ((unit(id, 13) - .5) * 11).toFixed(1),
    scale: (.27 + .2 * depth).toFixed(3),
    z: Math.round(10 + depth * 40),
    fade: (.8 + .2 * depth).toFixed(2),
    drift: (-unit(id, 29) * 9).toFixed(2),
    order: (unit(id, 31) * .5).toFixed(2),
  };
});

function cloud(focus = 0) {
  // The previous slide is still on screen while this one is rendered.
  const shown = typeof document === 'undefined' ? null : document.querySelector('.rite-cloud');
  const before = shown ? Number(shown.dataset.focus) : null;
  const cards = condolences.map((post, i) => {
    const { x, y, tilt, scale, z, fade, drift, order } = places[i];
    const state = post.focus && post.focus === focus ? ' is-out'
      : post.focus && post.focus === before ? ' is-back' : '';
    return `<li class="cloud-card${state}" style="--x:${x};--y:${y};--r:${tilt}deg;--s:${scale};--z:${z};--o:${fade};--drift:${drift}s;--order:${order}s">${tweet(post)}</li>`;
  }).join('');
  const veil = focus ? (before ? '' : ' is-coming') : (before ? ' is-going' : ' is-gone');
  return `<section class="rite-cloud${before === null ? ' is-new' : ''}" data-focus="${focus}" aria-label="Kondolenční kniha">
    <header class="cloud-title"><p>Kondolence z celého světa</p><h2>Kondolenční <em>kniha</em></h2></header>
    <ol>${cards}</ol>
    <div class="cloud-veil${veil}" aria-hidden="true"></div>
    <footer>${condolences.length} původních příspěvků z X · obrázky z profilů autorů</footer>
  </section>`;
}

// The funeral cross forged as an HTML5 shield, plus mourning framework logos.
const html5Cross = `<svg class="obit-cross" viewBox="0 0 100 120" role="img" aria-label="Kříž ve tvaru loga HTML5">
  <path fill="#24251f" d="M20.5 3h3.6v5.2h3.8V3h3.6v14h-3.6v-5.4h-3.8V17h-3.6zm15 0h11v3.4h-3.7V17h-3.6V6.4h-3.7zm15 0h3.8l3.7 6 3.7-6h3.8v14H62V8.8l-4 6.1-4-6.1V17h-3.5zm19 0h3.6v10.6h6.4V17h-10z"/>
  <path fill="#e34f26" d="M12 23h76l-7 79-31 9-31-9z"/>
  <path fill="#ef652a" d="M50 29.5h31.2l-5.7 66.5L50 103.2z"/>
  <path fill="#ebebeb" d="M41.5 38H50v54.5h-8.5V63H25.5V51.5h16z"/>
  <path fill="#ffffff" d="M50 38h8.5v13.5h16V63h-16v29.5H50z"/>
</svg>`;

const frameworkLogos = [
  ['React', '<svg viewBox="0 0 32 32"><g fill="none" stroke="#087ea4" stroke-width="1.8"><ellipse cx="16" cy="16" rx="13" ry="5"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)"/></g><circle cx="16" cy="16" r="2.6" fill="#087ea4"/></svg>'],
  ['Angular', '<svg viewBox="0 0 32 32"><path fill="#dd0031" d="M16 2 3.2 6.6l2 17L16 30l10.8-6.4 2-17z"/><path fill="#c3002f" d="M16 2v28l10.8-6.4 2-17z"/><path fill="#fff" d="M16 6.2 8.2 23.4h3l1.6-4h6.4l1.6 4h3zm2.2 10.6h-4.4L16 11.4z"/></svg>'],
  ['Vue', '<svg viewBox="0 0 32 32"><path fill="#41b883" d="M2 5h5.8L16 19.2 24.2 5H30L16 29z"/><path fill="#35495e" d="M7.8 5h4.9L16 10.8 19.3 5h4.9L16 19.2z"/></svg>'],
  ['Bootstrap', '<svg viewBox="0 0 32 32"><path fill="#7952b3" d="M6.4 6.5A3.5 3.5 0 0 1 9.9 3h12.2a3.5 3.5 0 0 1 3.5 3.5v4.3c0 1.9.7 3.8 2 4.7v1c-1.3.9-2 2.8-2 4.7v4.3a3.5 3.5 0 0 1-3.5 3.5H9.9a3.5 3.5 0 0 1-3.5-3.5v-4.3c0-1.9-.7-3.8-2-4.7v-1c1.3-.9 2-2.8 2-4.7z"/><path fill="#fff" d="M11.6 9h5.3c2.5 0 4.1 1.3 4.1 3.4 0 1.4-.8 2.6-2.2 3v.1c1.8.3 2.8 1.6 2.8 3.4 0 2.5-1.8 4.1-4.8 4.1h-5.2zm2.5 5.8h2.4c1.3 0 2.1-.6 2.1-1.8s-.7-1.7-2-1.7h-2.5zm0 6.2h2.7c1.5 0 2.4-.7 2.4-2s-.9-2-2.5-2h-2.6z"/></svg>'],
  ['Svelte', '<svg viewBox="0 0 32 32"><path fill="#ff3e00" d="M25.6 6.2c-2.5-3.6-7.4-4.6-11-2.3L8.2 8a7 7 0 0 0-3.1 4.6 7.3 7.3 0 0 0 .7 4.7 6.9 6.9 0 0 0-1 2.7 7.4 7.4 0 0 0 1.2 5.4c2.5 3.6 7.4 4.6 11 2.3l6.4-4.1a7 7 0 0 0 3.1-4.6 7.3 7.3 0 0 0-.7-4.7 6.9 6.9 0 0 0 1-2.7 7.4 7.4 0 0 0-1.2-5.4z"/><path fill="#fff" d="M14.1 25.4a4.9 4.9 0 0 1-5.2-1.9 4.4 4.4 0 0 1-.7-3.2l.2-.7.6-.4.7.5a7 7 0 0 0 2.1 1.1l.2.1v.3a1.5 1.5 0 0 0 .3 1 1.8 1.8 0 0 0 1.9.7 1.7 1.7 0 0 0 .6-.3l6.4-4.1a1.5 1.5 0 0 0 .7-1 1.6 1.6 0 0 0-.3-1.2 1.8 1.8 0 0 0-1.9-.7l-.6.3-2.4 1.5a4.8 4.8 0 0 1-1.6.6 4.9 4.9 0 0 1-5.2-1.9 4.4 4.4 0 0 1-.7-3.2 4.3 4.3 0 0 1 1.9-2.8l6.4-4.1a4.8 4.8 0 0 1 1.6-.6 4.9 4.9 0 0 1 5.2 1.9 4.4 4.4 0 0 1 .7 3.2l-.2.7-.6.4-.7-.5a7 7 0 0 0-2.1-1.1l-.2-.1v-.3a1.5 1.5 0 0 0-.3-1 1.8 1.8 0 0 0-1.9-.7l-.6.3-6.4 4.1a1.5 1.5 0 0 0-.7 1 1.6 1.6 0 0 0 .3 1.2 1.8 1.8 0 0 0 1.9.7l.6-.3 2.4-1.5a4.8 4.8 0 0 1 1.6-.6 4.9 4.9 0 0 1 5.2 1.9 4.4 4.4 0 0 1 .7 3.2 4.3 4.3 0 0 1-1.9 2.8l-6.4 4.1a4.8 4.8 0 0 1-1.6.6z"/></svg>'],
  ['Tailwind CSS', '<svg viewBox="0 0 32 32"><path fill="#0ea5e9" d="M16 7.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.29 1.96 1.12 2.86 2.03 1.48 1.5 3.19 3.22 6.89 3.22 4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.29-1.96-1.12-2.86-2.03C21.41 9.22 19.7 7.5 16 7.5zm-7.5 9c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.29 1.96 1.12 2.86 2.03 1.48 1.5 3.19 3.22 6.89 3.22 4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.29-1.96-1.12-2.86-2.03-1.48-1.5-3.19-3.22-6.89-3.22z"/></svg>'],
  ['Next.js', '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#18181b"/><path fill="#fff" d="M11 22V10h2.1l9.8 14.2-1.8 1.2L13 13.5V22zm8.2-12h2v8.4l-2-2.9z"/></svg>'],
  ['SolidJS', '<svg viewBox="0 0 32 32"><path fill="#76b3e1" d="M29 10.6c-1.8-3.8-6.4-5.5-10.4-4.2L9.4 9.5c3.5-1.2 7.4.3 9.2 3.7l10.4-2.6z"/><path fill="#4f88c6" d="M26.5 13.7 16.7 11c-3.9-1.2-8.4.4-10.3 4.2l11.4 3.5c3.9 1.1 7.8-.9 8.7-5z"/><path fill="#2c4f7c" d="M22.2 21.6 11.4 18.2c-3.6-1.1-7.4.4-9.2 3.7l9.8 3.2c4 1.3 8.5-.2 10.2-3.5z"/></svg>'],
  ['Astro', '<svg viewBox="0 0 32 32"><path fill="#1f2024" d="M11.6 4.2c.4-.8 1-1.2 1.9-1.2h5c.9 0 1.5.4 1.9 1.2L27 22.8c-2.6-1.4-5.2-2.2-8-2.4l-2.8-9.2c-.1-.4-.4-.4-.5 0L13 20.4c-2.8.2-5.4 1-8 2.4z"/><path fill="#ff5d01" d="M11.8 22.8c1.5 1.3 3.7 1.6 5.6.9 1.1-.4 2-1.2 2.4-2.1.6 1.8.3 4-1.2 5.4-1.2 1.1-2.5 1.6-2.5 3.1 0 .3 0 .6.1.9-2.2-.8-3.5-2.6-3.7-4.8-.1-1.2.2-2.4-.7-3.4z"/></svg>'],
  ['jQuery', '<svg viewBox="0 0 32 32"><g fill="none" stroke="#0769ad" stroke-linecap="round"><path stroke-width="2.5" d="M8.5 7.5A12.5 12.5 0 0 0 24.5 23.5"/><path stroke-width="2.2" d="M13 6.8a8.8 8.8 0 0 0 12.2 12.2"/><path stroke-width="2" d="M17.8 6.8a5 5 0 0 0 7.4 7.4"/></g></svg>'],
];

function parte() {
  const logos = frameworkLogos.map(([name, svg]) =>
    `<li title="${name}" aria-label="${name}">${svg}</li>`).join('');
  return `<article class="obit obit-parte">
    <span class="cross">${html5Cross}</span>
    <h2>Frontend</h2>
    <div class="micro">1991 — 2026</div>
    <p>Zemřel tiše, obklopen svými závislostmi.</p>
    <ul class="obit-deps" aria-label="Frontend frameworky">${logos}</ul>
  </article>`;
}

// The correction keeps the opening notice and changes only what was wrong.
function correction() {
  return `<article class="obit rite-correction">
    <span class="rite-stamp">Oprava</span>
    <span class="cross" aria-hidden="true">${html5Cross}</span>
    <h2>Frontend</h2>
    <div class="micro">1991 — <del>2026</del></div>
    <p>Nezemřel. Stěhuje se.</p>
    <dl>
      <div><dt>Pro agenty</dt><dd>MCP server</dd></div>
      <div><dt>Pro lidi</dt><dd>2 cm před očima</dd></div>
    </dl>
    <p class="rite-place">Místo bylo upřesněno.</p>
  </article>`;
}

// The will is the document part two is named after. Two bequests are settled
// on the spot. The third names the heir only by what they will do, and the
// field for the name was left empty. The second click files the notary's
// inquiry, the third types the name the deceased sent in every request.
const bequests = [
  ['Technický dluh', 'pozůstalým, rovným dílem'],
  ['Složku <code>node_modules</code>', 'obci'],
  ['Všechny své uživatele', 'tomu, kdo se o&nbsp;ně postará po&nbsp;mně'],
];
// Share of all web traffic in 2025, Imperva Bad Bot Report 2026. Imperva
// counts every kind of automated traffic, not only AI agents.
const traffic = [['boti', 53], ['lidé', 47]];
const heirName = 'User-Agent';

function will(step = 0) {
  // The previous step is still on screen while this one is rendered, so only
  // the part that is new on this click moves.
  const shown = typeof document === 'undefined' ? null : document.querySelector('.rite-will');
  const advancing = shown && Number(shown.dataset.step) === step - 1;
  const inquiry = `<aside class="will-inquiry" aria-hidden="${step < 1}">
        <p>Šetření o dědici</p>
        <strong lang="en">Dead Internet Theory</strong>
        <div class="will-traffic" role="img" aria-label="Provoz webu v roce 2025: ${traffic.map(([who, share]) => `${who} ${share} %`).join(', ')}">${
          traffic.map(([who, share]) => `<span style="flex:${share}">${who} ${share}&nbsp;%</span>`).join('')}</div>
        <small>Provoz webu 2025 · Imperva</small>
      </aside>`;
  // One element per letter, so the typing does not depend on font metrics.
  const name = step > 1 ? [...heirName].map((letter, i) =>
    `<span${i < heirName.indexOf('Agent') ? '' : ' class="will-agent"'} style="--i:${i}">${letter}</span>`).join('') : '';
  const field = `<p class="will-field"><span class="will-label">Jméno dědice</span>
        <b role="img" aria-label="${name ? heirName : 'Pole je prázdné'}">${name}<i></i></b></p>`;
  const rows = bequests.map(([estate, heir], i) => {
    const open = i === bequests.length - 1;
    return `<li${open ? ' class="will-open"' : ''}>
      <span class="rite-numeral">${'I'.repeat(i + 1)}</span><strong>${estate}</strong><em>${heir}</em>
      ${open ? inquiry + field : ''}</li>`;
  }).join('');
  return `<article class="rite-will will--${step}${advancing ? ' is-advancing' : ''}" data-step="${step}" aria-label="Závěť zesnulého">
    <header><p>Poslední vůle</p><p>Frontend · 1991–2026</p></header>
    <p class="will-preamble">Já, Frontend, při plném vědomí a&nbsp;obklopen svými závislostmi, odkazuji:</p>
    <ol>${rows}</ol>
    <footer><span>V Brně · 2026</span><span class="will-signature">Frontend<small>v. r.</small></span></footer>
  </article>`;
}

function soChart(revealed) {
  return `<section class="rite-chart${revealed ? ' rite-chart--revealed' : ''}" aria-label="${revealed ? 'Měsíční počet příspěvků na Stack Overflow v čase' : 'Graf bez popisku'}">
    <figure class="so-frame">
      <img src="${stackoverflowChart}" alt="${revealed ? 'Graf: Monthly StackOverflow Posts (incl. deleted) over time' : 'Graf poklesu po roce 2022 bez popisku'}">
      <div class="so-mask" aria-hidden="true"></div>
    </figure>
  </section>`;
}

export function riteSlide(beat) {
  switch (beat.kind) {
    case 'part': return order(beat.part);
    case 'parte': return parte();
    case 'soChart': return soChart(beat.revealed);
    case 'condolences': return cloud(beat.step);
    case 'will': return will(beat.step);
    case 'correction': return correction();
    default: return null;
  }
}
