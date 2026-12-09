import './land.css';
import stengerPhoto from './photos/stenger-vr.webp';

// The ploughman could point across the field to the factory that replaced him.
function factoryAddress() {
  return `<section class="land-address">
    <p class="land-dateline">Březen 1946</p>
    <p class="land-subject">Výroba traktorů</p>
    <h2 class="land-place"><span>Brno</span></h2>
  </section>`;
}

// MCP names the agent's side. The other column is the trade this room knows,
// shown with an early VR rig: a person strapped into a harness of their own.
const harnessRows = [
  ['Co uvidí', ['kontext', 'tools/list', 'description'], ['obrazovka', '<label>', 'placeholder']],
  ['Co může udělat', ['tools/call', 'inputSchema'], ['<button>', '<form>', 'disabled']],
  ['Kam se vrátí výsledek', ['tool result', 'structuredContent'], ['toast', 'chybová hláška', 'empty state']],
];
const terms = list => list.map(term => `<code>${term.replace('<', '&lt;').replace('>', '&gt;')}</code>`).join('');

function harness(people) {
  return `<section class="harness${people ? ' harness--people' : ''}" aria-label="Harness pro agenta a pro člověka">
    <header><p>Harness engineering · harness = postroj</p><h2>Všechno kolem <em>inteligence</em></h2></header>
    <figure class="harness-photo harness-people" aria-hidden="${!people}">
      <img src="${stengerPhoto}" alt="Žena s brýlemi pro virtuální realitu na hlavě a datovou rukavicí na ruce, od obou vedou kabely">
      <figcaption>Nicole Stenger · CC BY-SA 3.0</figcaption>
    </figure>
    <table>
      <thead><tr><td></td><th scope="col">Agent</th><th scope="col" class="harness-people">Člověk</th></tr></thead>
      <tbody>${harnessRows.map(([question, agent, person]) =>
        `<tr><th scope="row">${question}</th><td>${terms(agent)}</td><td class="harness-people">${terms(person)}</td></tr>`).join('')}</tbody>
    </table>
  </section>`;
}

// One invitation in two harnesses. The left one is dressed for the eye, the
// right one is the same content as plain Markdown. Under each stands what
// that harness asks of whoever builds it.
const invitation = [
  ['# ', 'Sraz frontendistů'],
  [],
  ['- **', 'Kdy:', '** ', 'dnes v 18:00'],
  ['- **', 'Kde:', '** ', 'Dvorní 3, Brno'],
  [],
  ['[', 'Chci přijít', '](/sraz/rsvp)'],
];
const agentDemands = ['čistý Markdown', 'dobře navržené rozhraní', 'explicitní chybové hlášky'];

// The invitation as people were meant to see it. It is shown in a browser on
// the visitor slide and returns beside its Markdown source on the demands slide.
const invitePoster = `<div class="invite-poster" aria-hidden="true">
  <span class="poster-sun"></span>
  <small>Dnes · 18:00</small>
  <strong>Sraz <em>frontendistů</em></strong>
  <span>Dvorní 3, Brno</span>
  <b>Chci přijít</b>
</div>`;

function demands() {
  // Markdown syntax sits at the even positions of each line.
  const source = invitation.map(line => line.map((part, i) =>
    i % 2 ? part : `<i>${part}</i>`).join('')).join('\n');
  return `<section class="demands" aria-label="Co vyžadoval harness pro člověka a co vyžaduje harness pro agenta">
    <header>
      <p>Stejná pozvánka · dva postroje</p>
      <h2>Komu má <em>lahodit</em>?</h2>
    </header>
    <div class="demands-pair">
      <article class="demands-eye">
        <p class="demands-tag">Dřív · harness pro člověka · UI</p>
        ${invitePoster}
        <footer><p>Vyžadoval</p><ul><li>lahodit oku</li></ul></footer>
      </article>
      <article class="demands-agent">
        <p class="demands-tag">Dnes · harness pro agenta</p>
        <pre class="demands-source"><code>${source}</code></pre>
        <footer><p>Vyžaduje</p><ul>${agentDemands.map(demand => `<li>${demand}</li>`).join('')}</ul></footer>
      </article>
    </div>
  </section>`;
}

export function landSlide(beat) {
  switch (beat.kind) {
    case 'field':
      return beat.progress === 0
        ? '<h2 class="land-opening">Pole<br><em>za Brnem</em></h2>'
        : factoryAddress();
    case 'harness':
      return harness(beat.phase === 'people');
    case 'demands':
      return demands();
    case 'portrait20':
      return '<p class="land-reader">Na skupinovém portrétu pózuje ve dvou řadách dvacet absolventů s řidičákem.</p>';
    case 'portrait3':
      return '<p class="land-reader">Na stejném portrétu zůstali tři absolventi. Každý má v rukou řidičák.</p>';
    case 'monday':
      return '<h2 class="land-question">Kam mám<br><em>v&nbsp;pondělí</em> přijít?</h2>';
    case 'horse':
      return '<p class="land-reader">Dřevěný houpací kůň.</p>';
    case 'visitor':
      return `<section class="visitor-split" aria-label="Nový návštěvník webu">
        <header>
          <p>Dědic na návštěvě · pozvánka na dnešní sraz</p>
          <h2>Stránka bez <em>diváka</em></h2>
        </header>
        <div class="visitor-pair">
          <article class="visitor-page">
            <p class="visitor-tag">Naše pozvánka · web</p>
            <div class="visitor-browser" role="img" aria-label="Pozvánka v prohlížeči na adrese sraz.brno/pozvanka: dnes v 18:00, Dvorní 3, Brno. Jana: Hlavní vchod je zamčený, zezadu přes dvůr. Počítadlo ukazuje 0 návštěv.">
              <div class="visitor-bar" aria-hidden="true">
                <span class="visitor-dots"><i></i><i></i><i></i></span>
                <code>sraz.brno/pozvanka</code>
                <span class="visitor-zero">0 návštěv</span>
              </div>
              <div class="visitor-site" aria-hidden="true">
                <nav><b>FE Brno</b><span>Program</span><span>Místo</span><i class="visitor-mode"></i></nav>
                ${invitePoster}
                <div class="visitor-entry"><strong>Kudy dovnitř?</strong><p>Jana: „Hlavní vchod je zamčený. Zezadu přes dvůr.“</p></div>
                <div class="visitor-cookies"><span>Souhlasíte s cookies?</span><b>Přijmout vše</b></div>
              </div>
            </div>
            <footer>Layout · animace · typografie · <b>nikdo neotevřel</b></footer>
          </article>
          <article class="visitor-agent">
            <p class="visitor-tag">Tomášův agent · 17:58 ze šaliny</p>
            <p class="visitor-prompt"><span aria-hidden="true">›</span>„Kde je dneska sraz a kudy dovnitř?“</p>
            <ul class="visitor-log">
              <li><code>GET sraz.brno/pozvanka</code></li>
              <li class="visitor-fail"><code>&lt;div class="cookie-wall"&gt;Souhlasíte s cookies?&lt;/div&gt;</code></li>
              <li class="visitor-fail"><code>412 × &lt;div&gt; · žádný MCP server</code></li>
            </ul>
            <p class="visitor-reply">„Adresa je Dvorní 3. Kudy dovnitř jsem nenašel.“</p>
          </article>
        </div>
      </section>`;
    default:
      return null;
  }
}
