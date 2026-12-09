import './craft.css';
import mcpRecording from '../demo/mcp-session.json';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

const relayStations = [
  { key: 'pm', name: 'PM', detail: 'zadání' },
  { key: 'design', name: 'Designér', detail: 'Figma' },
  { key: 'frontend', name: 'Frontend', detail: 'překlad do kódu' },
  { key: 'prod', name: 'Produkce', detail: 'web' },
];

const relayBills = [
  ['„Posuň to o 4 px doleva.“', 'Kuchyň'],
  ['„Na Safari to ujíždí.“', 'Rovnátka, 2×'],
  ['„Čekáme na Design System v3.“', 'Octavia kombi'],
  ['„Přepis z Angularu. Potřetí.“', 'Hypotéka'],
];

// The four-station handoff that funded frontend teams, and the bypass that skips it.
function pipeline(phase) {
  const bypass = phase === 'bypass';
  const stations = relayStations.map(({ key, name, detail }, i) => {
    const arrow = i < relayStations.length - 1 ? '<span class="relay-arrow" aria-hidden="true">→</span>' : '';
    return `<li class="relay-node relay-node--${key}">
      <strong>${name}</strong><span>${detail}</span>${key === 'frontend' && bypass ? '<em class="relay-skip">Vynecháno</em>' : ''}
    </li>${arrow}`;
  }).join('');
  const bills = relayBills.map(([quote, paid]) =>
    `<li><span>${quote}</span><b>${paid}</b></li>`).join('');
  return `<section class="relay-board${bypass ? ' relay-board--bypass' : ''}" aria-label="${bypass ? 'Štafeta bez prostředníka' : 'Štafeta, která nás živila'}">
    <header>
      <p>${bypass ? 'Štafeta · 2026' : 'Štafeta · patnáct let naší práce'}</p>
      <h2>${bypass ? 'Bez <em>prostředníka</em>' : 'Lidská <em>inference kódu</em>'}</h2>
    </header>
    <div class="relay-diagram">
      <div class="relay-bypass" aria-hidden="${!bypass}">
        <span class="relay-pill">PM / Designér + Agent → rovnou PR</span>
        <svg viewBox="0 0 1000 76" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 215 72 C 300 12, 760 12, 895 62" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
          <path d="M 878 49 L 900 64 L 874 68" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <ol class="relay-track">${stations}</ol>
    </div>
    <footer class="relay-footer">
      <ul class="relay-bills">${bills}</ul>
      <p class="relay-note">Pozvánka do Figmy nepřišla.</p>
    </footer>
  </section>`;
}

// Five stages of frontend denial, stamped one click at a time.
const policyRows = [
  {
    when: '2023',
    claim: '„Je to jen chytřejší autocomplete.“',
    proof: 'Neumí ani vycentrovat div.',
    stamp: 'Expirováno',
    tone: 'expired',
    tilt: '-6deg',
  },
  {
    when: '2024',
    claim: '„Velký codebase a migraci nezvládne.“',
    proof: 'OpenClaw: Lit → Solid, ~600 PR, kontrola obden (@steipete)',
    stamp: 'Expirováno',
    tone: 'expired',
    tilt: '-4deg',
  },
  {
    when: '2025',
    claim: '„Nemá vkus ani design systém.“',
    proof: 'shadcn: nechte agenta postavit celou knihovnu komponent',
    stamp: 'Expirováno',
    tone: 'expired',
    tilt: '-7deg',
  },
  {
    when: 'Jaro 2026',
    claim: '„Někdo to přece musí reviewovat!“',
    proof: '* jeden člověk místo pěti',
    stamp: 'Platí*',
    tone: 'asterisk',
    tilt: '-5deg',
  },
  {
    when: 'Podzim 2026',
    claim: '„To se týká juniorů. Já jsem senior.“',
    proof: 'A odkud za pět let přijdou noví senioři?',
    stamp: 'Dočasně',
    tone: 'warning',
    tilt: '-6deg',
  },
];

function excuses(step) {
  const rows = policyRows.map((row, i) => {
    const shown = i + 1 <= step;
    const current = i + 1 === step;
    const state = current ? ' policy-row--current' : shown ? ' policy-row--past' : ' policy-row--hidden';
    return `<li class="policy-row policy-row--${row.tone}${state}"${shown ? '' : ' aria-hidden="true"'}>
      <span class="policy-when">${row.when}</span>
      <div class="policy-body">
        <strong>${row.claim}</strong>
        <small>${row.proof}</small>
      </div>
      <span class="policy-stamp" style="--tilt:${row.tilt}">${row.stamp}</span>
    </li>`;
  }).join('');
  return `<section class="policy-sheet" aria-label="Pojistka proti výpovědi">
    <header>
      <p>Pojistka proti výpovědi · 2023–2026</p>
      <h2>Pět věcí, které nás měly <em>zachránit</em></h2>
    </header>
    <ol class="policy-list">${rows}</ol>
  </section>`;
}

function verdict() {
  return `<section class="craft-verdict" aria-label="Skutečná příčina úmrtí">
    <p class="craft-kicker">Skutečná příčina úmrtí</p>
    <h2>Kód přestal být <em>vzácný.</em></h2>
    <p class="verdict-sub">Platili nás za překlad. Ne za úsudek.</p>
  </section>`;
}

const codeLines = lines => lines.map(([mark, text]) =>
  `<span class="${mark === '+' ? 'mcp-added' : mark === '#' ? 'mcp-comment' : ''}">${mark === '+' ? '+' : ' '} ${escapeHtml(text)}</span>`).join('');

const eventRows = rows => `<dl class="mcp-event">${rows.map(([key, value, lesson]) =>
  `<div${lesson ? ' class="mcp-lesson"' : ''}><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}${lesson ? `<small>${escapeHtml(lesson)}</small>` : ''}</dd></div>`).join('')}</dl>`;

// Three cuts of one session. The setup call and the injected schema follow
// @posthog/mcp 1.8.2. Every event value is read from the recorded run.
function mcpSession(beat) {
  const [lookup, feedback, retry] = mcpRecording.events;
  const call = lookup.properties;
  const tool = call.$mcp_tool_name;
  const sdk = mcpRecording.sdk.replace(/@(?=[\d.]+$)/, ' ');
  const field = ([key, value]) => JSON.stringify(key) + ': ' + JSON.stringify(value);
  let title, body;
  if (beat.phase === 'instrument') {
    title = 'Jeden řádek na serveru';
    body = `<pre class="mcp-code">${codeLines([
      ['#', '// server.ts'],
      ['', "import { PostHog, instrument } from '@posthog/mcp'"],
      ['', 'instrument(server, posthog, { collectFeedback: true })'],
    ])}</pre>
      <h3><code>tools/list</code> · co teď vidí agent</h3>
      <pre class="mcp-code">${codeLines([
      ['', tool + '.inputSchema'],
      ['+', '  context: string, required'],
      ['+', '  "A few words on why you are calling this tool…"'],
      ['+', 'send_feedback'],
    ])}</pre>`;
  } else if (beat.phase === 'feedback') {
    const before = call.$mcp_response.structuredContent;
    const after = retry.properties.$mcp_response.structuredContent;
    const added = Object.keys(after).filter(key => !Object.hasOwn(before, key));
    title = 'Co agentovi chybělo';
    body = eventRows([
      ['event', feedback.event],
      ['$mcp_feedback_type', feedback.properties.$mcp_feedback_type],
      ['$mcp_feedback_summary', '„' + feedback.properties.$mcp_feedback_summary + '“', 'nástroj send_feedback'],
    ]) + `<h3><code>${escapeHtml(tool)} → structuredContent</code> · po opravě</h3>
      <pre class="mcp-code">${codeLines(Object.entries(after).map(entry =>
        [added.includes(entry[0]) ? '+' : '', field(entry)]))}</pre>`;
  } else {
    title = 'Co zapsalo SDK';
    body = eventRows([
      ['event', lookup.event],
      ['$mcp_tool_name', tool],
      ['$mcp_intent', '„' + call.$mcp_intent + '“', 'z argumentu context'],
      ['$mcp_is_error', String(call.$mcp_is_error)],
      ['$mcp_duration_ms', String(call.$mcp_duration_ms)],
      ['$mcp_response', '{ ' + Object.entries(call.$mcp_response.structuredContent).map(field).join(', ') + ' }'],
    ]);
  }
  return `<section class="mcp-cut" aria-label="Průchod klienta přes MCP">
    <figure class="mcp-visits"><span>0</span><figcaption>zobrazení pozvánky</figcaption></figure>
    <article class="mcp-ledger">
      <header><p>PostHog MCP Analytics · ${escapeHtml(sdk)}</p><h2>${title}</h2></header>
      ${body}
      <footer>Lokální běh · skriptovaný klient</footer>
    </article>
  </section>`;
}

export function craftSlide(beat) {
  switch (beat.kind) {
    case 'hands':
      return '<div class="craft-hands"><h2>Kdo letos překládal<br>Figmu do <em>kódu?</em></h2></div>';
    case 'pipeline':
      return pipeline(beat.phase);
    case 'excuses':
      return excuses(beat.step);
    case 'verdict':
      return verdict();
    case 'mcp':
      return mcpSession(beat);
    default:
      return null;
  }
}
