import './craft.css';
import { selectOptions } from './beats.js';
import clockFrames from './demo-clock.webp';
import take from './demo-run.json';
import waitingFrame from './demo-wait.webp';
import recordedResult from './demo-result.webp';
import mcpRecording from '../demo/mcp-session.json';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

// The mock control is a stage prop. All reveals belong to the scene's clicker.
function selectFace(value, open = false) {
  return `<div class="prop-face"><span>${escapeHtml(value)}</span><i class="prop-chevron${open ? ' up' : ''}" aria-hidden="true"></i></div>`;
}

function listProp(option) {
  if (option < 0) return selectFace('Vyberte možnost');
  const rows = selectOptions.slice(0, option + 1).map((name, i) => {
    const active = i === option;
    return `<li class="${active ? 'prop-active' : ''}">${escapeHtml(name) || '&nbsp;'}${active && name ? '<span aria-hidden="true">✓</span>' : ''}</li>`;
  }).join('');
  return selectFace('Vyberte možnost', true) + `<ol class="prop-list">${rows}</ol>`;
}

function invoice(completed) {
  const items = [
    ['Analýza', '8 h'],
    ['Klávesová navigace', '16 h'],
    ['Internet Explorer 11', completed ? '24 h' : '…'],
  ];
  if (completed) items.push(['Oprava z-indexu', '6 h'], ['Oprava opravy z-indexu', '6 h']);
  return `<article class="bill">
    <div class="bill-type">Modelová faktura</div>
    <h2>Komponenta <em>Select</em></h2>
    <dl>${items.map(([item, hours]) => `<div><dt>${item}</dt><dd>${hours}</dd></div>`).join('')}
    ${completed ? '<div class="sum"><dt>Celkem</dt><dd>60 h</dd></div>' : ''}</dl>
  </article>`;
}

function address(value, loading = '') {
  return `<div class="craft-address${loading ? ' final-reveal' : ''}"><h2>Kam mám<br>v pondělí <em>přijít?</em></h2>
    <div class="address-prop">${selectFace(value, Boolean(loading))}${loading ? `<div class="prop-list"><div class="final-option">${escapeHtml(loading)}</div></div>` : ''}</div></div>`;
}

const measuredTime = Math.round(take.seconds).toLocaleString('cs-CZ');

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

function recordedDemo(completed) {
  const caption = completed ? `Hotovo za <em>${measuredTime} s.</em>` : 'Záznam běhu';
  return `<div class="craft-result">
    <div class="result-paper">${invoice(completed)}</div>
    <figure class="run-recording">
      <figcaption class="${completed ? 'run-finished' : 'craft-kicker'}">${caption}</figcaption>
      <div class="demo-screen" data-recording></div>
    </figure>
  </div>`;
}

let promptStart = 0, clockTick;

// Before the save, only the recorded timer changes. Replay its original pixels
// over the captured frame. The result is a separate cut of the same recording.
// Neither cut requires a video decoder sharing the projector's WebGL context.
export function syncDemo(beat, previousBeat) {
  clearTimeout(clockTick);
  if (beat.kind === 'prompt') promptStart = performance.now();
  if (beat.kind !== 'invoice' && beat.kind !== 'done') return;
  const mount = document.querySelector('[data-recording]');
  const frame = new Image();
  mount.append(frame);
  if (beat.kind === 'done') {
    frame.src = recordedResult;
    frame.alt = 'Skutečný výsledek běhu. Volba zastávky šipkami a Enterem.';
    return;
  }
  frame.src = waitingFrame;
  frame.alt = 'Zadání agentovi v nahrávce běhu.';
  const clock = document.createElement('span');
  clock.className = 'recorded-clock';
  clock.style.backgroundImage = 'url(' + clockFrames + ')';
  const lastSecond = Math.floor(take.seconds);
  clock.style.backgroundSize = '100% ' + ((lastSecond + 1) * 100) + '%';
  clock.setAttribute('aria-hidden','true');
  mount.append(clock);
  const start = previousBeat?.kind === 'prompt' ? promptStart : performance.now();
  function advanceClock() {
    const elapsed = (performance.now() - start) / 1000;
    const second = Math.min(lastSecond,Math.floor(elapsed));
    clock.style.backgroundPosition = '0 ' + second / lastSecond * 100 + '%';
    if (second < lastSecond) clockTick = setTimeout(advanceClock, Math.max(10,(second + 1 - elapsed) * 1000));
  }
  advanceClock();
}

export function craftSlide(beat) {
  switch (beat.kind) {
    case 'hands':
      return '<div class="craft-hands"><h2>Kdo někdy psal<br>vlastní <em>select?</em></h2></div>';
    case 'select':
      return `<div class="craft-select">
        <div class="spec-caption"><h2>Vlastní<br><em>select</em></h2><code>border-radius: 6px;</code></div>
        <div class="spec-prop">${listProp(beat.option)}</div>
      </div>`;
    case 'prompt':
      return `<div class="craft-prompt"><div class="craft-kicker">Záznam běhu</div>
        <p><span class="prompt-symbol" aria-hidden="true">›</span>${escapeHtml(beat.title)} ${escapeHtml(beat.text)}<i class="block-cursor" aria-hidden="true"></i></p></div>`;
    case 'invoice':
      return recordedDemo(false);
    case 'done':
      return recordedDemo(true);
    case 'delete':
      return '<div class="craft-deleted"><i class="block-cursor" aria-hidden="true"></i></div>';
    case 'subscription':
      return `<div class="craft-money"><div class="payment-flow" aria-hidden="true"><span>$</span><i></i></div>
        <div class="payment-caption"><div class="craft-kicker">${escapeHtml(beat.text)}</div><h2>Měsíční<br><em>předplatné</em></h2></div></div>`;
    case 'mcp':
      return mcpSession(beat);
    case 'destination':
      return address(beat.text);
    case 'loading':
      return `<div class="craft-final">${address('Vyberte místo', beat.title)}
        <p aria-hidden="true">${escapeHtml(beat.title)}</p></div>`;
    default:
      return null;
  }
}
