import './history.css';

// Historic images are photographic props, typographic cuts or stage objects.
// The spoken punch line always stays in the separate presenter window.
const dollar = value => `<div class="hx-dollar"><span>$</span><code>${value}</code></div>`;

const html = {
  historyIntro: `<div class="hx-watch"><div><b>100</b><i>sekund</i></div></div>`,
  birth: `<figure class="hx-disk" aria-label="Disketa s ručním popiskem JavaScript, květen 1995">
    <div class="hx-shutter"></div><div class="hx-disk-label"><small>KVĚTEN 1995</small><i>JavaScript</i><span>první prototyp</span></div><b class="hx-disk-notch"></b>
  </figure>`,
  table: `<div class="hx-aside hx-table" aria-label="Vnořená tabulka">
    <code>&lt;table&gt;</code><code>&lt;tr&gt;</code><code>&lt;td&gt;</code><code>&lt;table&gt;</code>
  </div>`,
  gif: '',
  ie: `<div class="hx-aside hx-browser"><span>Internet<br>Explorer</span><b>6</b></div>`,
  sass: dollar('primary'),
  rate: dollar('120<span>/h</span>'),
  loves: `<div class="hx-loves" aria-label="Svatební oznámení pro Backbone, Angular a Ember">
    ${['Backbone','Angular','Ember'].map(name => `<div class="hx-invitation"><small>Frontend <i>&amp;</i></small><strong>${name}</strong><span aria-hidden="true">♡</span></div>`).join('')}
  </div>`,
  jsx: `<div class="hx-jsx"><div class="hx-filetab">.jsx</div><code><span>return</span> &lt;<em>div</em> /&gt;</code></div>`,
  leftpad: `<div class="hx-diff"><div class="hx-diff-result"><code>left-pad</code><strong>−11</strong><em>řádků</em></div>
    <div class="hx-redlines" aria-hidden="true">${[65,40,76,54,68,91,76,42,55,65,30].map((w,i) =>
      `<div style="--hx-row:${i}"><span>${String(i+1).padStart(2,'0')}</span><i style="width:${w}%"></i></div>`).join('')}</div>
  </div>`,
  packages: `<div class="hx-aside hx-parcels"><span>node_</span><span>modules/</span></div>`,
  server: `<div class="hx-aside hx-server"><code>cd ~</code><i>Domů.</i></div>`,
  debt: `<div class="hx-estate"><article><header>Pozůstalost</header><div class="hx-estate-name">Frontend</div>
    <small>1995 — 2026</small><dl><div><dt>Majetek</dt><dd>—</dd></div><div><dt>Závazky</dt><dd><code>// TODO</code></dd></div></dl>
  </article></div>`,
  wreath: `<div class="hx-aside hx-wreath"><i>Poslední rozloučení</i><strong>Denver</strong><span>4. března 2010</span></div>`,
};

export function historySlide(beat) {
  return Object.hasOwn(html, beat.kind) ? html[beat.kind] : null;
}
