import './heirs.css';

// Part two reads the will. Every figure and product name on these slides comes
// from the source cited in the speaker's note for the same beat.
const stats = {
  half: {
    qualifier: 'skoro', figure: '½',
    claim: 'všeho, co lidé v PostHogu vytvoří nebo změní, už jde přes <em>MCP</em>.',
    quote: '…and we’re actively encouraging it.',
    source: 'PostHog · We accidentally launched our new UI · 17. 11. 2026',
  },
  return: {
    qualifier: 'asi', figure: '40&#8239;000',
    claim: 'lidí se za jediný týden do hodiny po volání MCP vrátilo do webové aplikace.',
    quote: 'Most went straight to a dashboard (~11K people).',
    source: 'PostHog · We accidentally launched our new UI · 17. 11. 2026',
  },
};

function stat(phase) {
  const { qualifier, figure, claim, quote, source } = stats[phase];
  return `<section class="heir-stat heir-stat--${phase}">
    <p class="heir-figure"><small>${qualifier}</small><b>${figure}</b></p>
    <div class="heir-claim">
      <p>${claim}</p>
      <blockquote lang="en">${quote}</blockquote>
      <cite>${source}</cite>
    </div>
  </section>`;
}

// One tool, described twice. Only the copy changes, never the code.
const toolVersions = [
  ['Před', 'Vrátí sraz.', 'Nenalezeno.'],
  ['Po', 'Místo, čas a vchod srazu. Použij, když se někdo ptá, kam a kudy přijít.',
    'Sraz 42 neexistuje. Zavolej list_meetups a vyber ho podle data.'],
];

function toolCopy() {
  return `<section class="tool-copy" aria-label="Popis nástroje před úpravou a po ní">
    <header><p>tools/list · co agent přečte, než zavolá</p><h2>Popis nástroje je <em>label</em></h2></header>
    <div class="tool-pair">${toolVersions.map(([tag, description, error], i) => `
      <article class="tool-card${i ? ' tool-card--after' : ''}">
        <p class="tool-tag">${tag}</p>
        <code class="tool-name">get_meetup</code>
        <dl>
          <div><dt>description</dt><dd>„${description}“</dd></div>
          <div><dt>isError: true</dt><dd>„${error}“</dd></div>
        </dl>
      </article>`).join('')}
    </div>
  </section>`;
}

// Tab names follow the PostHog MCP Analytics documentation.
const analyticsRows = [
  ['Session replay', 'Sessions', 'cesta agenta po nástrojích, se záměrem u každého kroku'],
  ['Error tracking', 'Tool quality', 'chybovost, latence a jak nástroj selhává'],
  ['Heatmapy', 'Intent clustering*', 'co agenti chtěli, seskupené do témat'],
  ['Průzkumy', 'Missing capabilities', 'co chtěli a nedostali'],
];

function analytics() {
  return `<section class="heir-analytics" aria-label="Webová analytika a PostHog MCP Analytics">
    <header><p>PostHog MCP Analytics</p><h2>Analytika pro <em>jiného čtenáře</em></h2></header>
    <table>
      <thead><tr><th scope="col">Web · lidé</th><td aria-hidden="true"></td><th scope="col" class="heir-agents">MCP · agenti</th></tr></thead>
      <tbody>${analyticsRows.map(([web, tab, detail]) =>
        `<tr><td>${web}</td><td class="heir-arrow" aria-hidden="true">→</td><td class="heir-agents"><strong>${tab}</strong><small>${detail}</small></td></tr>`).join('')}</tbody>
    </table>
    <footer>Záložky webové aplikace MCP Analytics · * podle dokumentace se teprve zavádí</footer>
  </section>`;
}

// Category names as isitagentready.com shows them. The site states no score
// scale and no level names, so the slide shows neither.
const readiness = [
  ['Discoverability', 'robots.txt · sitemap.xml · Link headers'],
  ['Content Accessibility', 'Markdown pro agenty'],
  ['Bot Access Control', 'pravidla pro AI boty · Content Signals · Web Bot Auth'],
  ['Protocol Discovery', 'MCP Server Card · Agent Skills · WebMCP · API Catalog · OAuth'],
  ['Commerce', 'x402 · UCP · ACP'],
];

// QR code for https://isitagentready.com/ (error correction M, 29 × 29
// modules), generated once with the qrcode package so the deck stays offline.
const readyQr = 'M0 0.5h7m2 0h1m1 0h2m2 0h5m2 0h7M0 1.5h1m5 0h1m2 0h2m6 0h1m2 0h1m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h2m1 0h1m2 0h1m1 0h1m1 0h1m3 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h2m1 0h2m3 0h2m1 0h2m1 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h1m3 0h4m2 0h3m1 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h1m1 0h1m1 0h7m3 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m1 0h2m1 0h1m1 0h1m4 0h1M0 8.5h1m1 0h5m3 0h1m1 0h1m1 0h2m1 0h1m4 0h5M0 9.5h1m2 0h1m1 0h1m1 0h1m2 0h1m1 0h1m2 0h10m3 0h1M2 10.5h1m2 0h3m3 0h2m4 0h1m2 0h2m2 0h1M1 11.5h1m5 0h2m1 0h3m1 0h1m1 0h1m6 0h3m1 0h1M0 12.5h2m1 0h2m1 0h1m1 0h1m1 0h3m3 0h2m5 0h1m1 0h2M2 13.5h2m6 0h1m1 0h4m1 0h8m3 0h1M2 14.5h2m1 0h2m3 0h2m1 0h4m3 0h1m2 0h4M1 15.5h1m1 0h1m1 0h1m2 0h2m1 0h1m1 0h1m1 0h1m4 0h1m1 0h1m4 0h1M3 16.5h1m1 0h5m4 0h2m1 0h2m6 0h2M0 17.5h1m2 0h3m1 0h3m1 0h2m2 0h10m1 0h1m1 0h1M0 18.5h1m1 0h3m1 0h1m4 0h1m5 0h1m5 0h1m2 0h1M0 19.5h1m2 0h1m3 0h4m3 0h1m1 0h1m2 0h1m4 0h1m2 0h1M0 20.5h1m1 0h1m2 0h3m1 0h2m1 0h1m3 0h1m1 0h1m1 0h5m1 0h3M8 21.5h1m2 0h1m1 0h3m1 0h4m3 0h5M0 22.5h7m2 0h2m1 0h6m1 0h2m1 0h1m1 0h3M0 23.5h1m5 0h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h4m3 0h1m3 0h1M0 24.5h1m1 0h3m1 0h1m1 0h5m1 0h2m4 0h5m1 0h3M0 25.5h1m1 0h3m1 0h1m1 0h1m4 0h1m1 0h2m1 0h1m4 0h1m1 0h2M0 26.5h1m1 0h3m1 0h1m1 0h2m1 0h1m2 0h1m3 0h2m1 0h7M0 27.5h1m5 0h1m3 0h4m2 0h1m2 0h2m1 0h4m1 0h1M0 28.5h7m1 0h2m1 0h3m2 0h1m1 0h2m1 0h2m3 0h1';

function agentReady() {
  return `<section class="agent-ready">
    <article class="ready-report" aria-label="Co kontroluje isitagentready.com">
      <header>
        <p class="ready-url"><span aria-hidden="true"></span>isitagentready.com</p>
        <h2>Lighthouse <em>pro agenty</em></h2>
      </header>
      <dl>${readiness.map(([area, checks]) => `<div><dt>${area}</dt><dd>${checks}</dd></div>`).join('')}</dl>
    </article>
    <figure class="ready-figure">
      <b>&lt;&#8239;15</b>
      <figcaption>webů z 200&#8239;000 nejnavštěvovanějších domén mělo MCP Server Card nebo API Catalog</figcaption>
      <small>Cloudflare Radar · duben 2026</small>
    </figure>
    <p class="ready-qr">
      <svg viewBox="-3 -3 35 35" shape-rendering="crispEdges" role="img" aria-label="QR kód na isitagentready.com"><rect x="-3" y="-3" width="35" height="35" fill="#fff"/><path stroke="#000" d="${readyQr}"/></svg>
      <span><b>Zkuste to hned</b>isitagentready.com</span>
    </p>
  </section>`;
}

const monday = [
  'Pustit <code>isitagentready.com</code> na vlastní web',
  'Dát agentům MCP server, nebo aspoň WebMCP',
  'Psát popis nástroje jako label',
  '<code>instrument()</code> a číst, proč agenti volají',
  '<code>send_feedback</code> a číst, co jim chybí',
];

function todo() {
  return `<section class="heir-todo" aria-label="Rozvrh na pondělí">
    <header><p>Kam mám v pondělí přijít</p><h2>Co bych měl udělat, pokud ještě <em>nemám</em></h2></header>
    <ol>${monday.map(task => `<li><i aria-hidden="true"></i><span>${task}</span></li>`).join('')}</ol>
    <footer>Schéma je formulář. Popis je label. Odpověď je obrazovka.</footer>
  </section>`;
}

export function heirSlide(beat) {
  switch (beat.kind) {
    case 'stat': return stat(beat.phase);
    case 'toolCopy': return toolCopy();
    case 'analytics': return analytics();
    case 'agentReady': return agentReady();
    case 'todo': return todo();
    default: return null;
  }
}
