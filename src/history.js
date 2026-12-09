import './history.css';

// Historic images are photographic props, typographic cuts or stage objects.
// The spoken punch line always stays in the separate presenter window.
const leftLobe = 'M32 15 C24 -1 5 4 6 21 C6 33 22 46 32 56';
const rightLobe = 'C42 46 58 33 58 21 C59 4 40 -1 32 15';
const wholeHeart = `<path d="${leftLobe} ${rightLobe} Z"/>`;
const splitHeart = `<path class="hx-heart-left" d="${leftLobe} L29 40 34 34 27 29 34 22 Z"/>
  <path class="hx-heart-right" d="M32 56 ${rightLobe} L34 22 27 29 34 34 29 40 Z"/>`;

function heart(broken = false) {
  return `<svg class="hx-heart" viewBox="0 0 64 64" aria-hidden="true">${broken ? splitHeart : wholeHeart}</svg>`;
}

const loveLogos = {
  Backbone: '<svg viewBox="0 0 32 32"><path fill="#002a41" d="M4 3v11.6l12 6.8v-4.6L8 12.3V7.7L16 12.2V7.6z"/><path fill="#0071b5" d="M28 3v11.6l-12 6.8v-4.6l8-4.5V7.7l-8 4.5V7.6z"/><path fill="#0071b5" d="M4 29V17.4l12-6.8v4.6L8 19.7v4.6l8-4.5v4.6z"/><path fill="#002a41" d="M28 29V17.4l-12-6.8v4.6l8 4.5v4.6l-8-4.5v4.6z"/></svg>',
  Angular: '<svg viewBox="0 0 32 32"><path fill="#dd0031" d="M16 2 3.2 6.6l2 17L16 30l10.8-6.4 2-17z"/><path fill="#c3002f" d="M16 2v28l10.8-6.4 2-17z"/><path fill="#fff" d="M16 6.2 8.2 23.4h3l1.6-4h6.4l1.6 4h3zm2.2 10.6h-4.4L16 11.4z"/></svg>',
  Ember: '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#e04e39"/><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M8.5 19.5c5.8-.3 11.8-3.8 11.8-7.7 0-2-1.5-3.4-3.6-3.4-3.4 0-6.5 3.8-6.5 8.2 0 4 2.7 6.5 6.8 6.5 2.7 0 5-1.1 6.7-2.8"/></svg>',
  React: '<svg viewBox="0 0 32 32"><g fill="none" stroke="#087ea4" stroke-width="1.8"><ellipse cx="16" cy="16" rx="13" ry="5"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)"/></g><circle cx="16" cy="16" r="2.6" fill="#087ea4"/></svg>',
};

function invitation(name, broken) {
  const logo = loveLogos[name] ? `<span class="hx-love-logo" aria-hidden="true">${loveLogos[name]}</span>` : '';
  return `<div class="hx-invitation">${logo}<small>Frontend <i>&amp;</i></small><strong>${name}</strong>${heart(broken)}</div>`;
}

// Positions around the fourth card, measured from its upper-left corner.
const halo = [
  [-12,12,-23,1], [13,-13,-15,.61], [42,-18,12,.97], [77,-12,21,.69],
  [102,-1,14,1.16], [114,29,25,.63], [110,70,15,.96], [92,105,-12,.68],
  [66,113,9,.99], [32,110,-21,.57], [-2,100,-12,.88], [-14,61,-24,.71],
].map(([x,y,turn,size], i) => `<span style="left:${x}%;top:${y}%;--tilt:${turn}deg;--size:${size};--delay:${i % 4 * 65}ms">${heart()}</span>`).join('');

function weddingCards(phase = 'together') {
  const broken = phase !== 'together';
  const trio = ['Backbone','Angular','Ember'].map(name => invitation(name, broken)).join('');
  const react = phase === 'react' ? `<div class="hx-true-love">${invitation('React', false)}
    <div class="hx-heart-halo" aria-hidden="true">${halo}</div></div>` : '';
  return `<div class="hx-loves hx-loves--${phase}"><div class="hx-trio">${trio}</div>${react}</div>`;
}

const html = {
  historyIntro: `<div class="hx-watch"><div><b>100</b><i>sekund</i></div></div>`,
  html1991: `<article class="hx-html91" aria-label="Standard HTML, rok 1991">
    <header><span>CERN · 1991</span><span>HTML Tags</span></header>
    <div class="hx-html91-head"><code>&lt;html&gt;</code><em>1991</em></div>
    <pre><code>&lt;title&gt;World Wide Web&lt;/title&gt;
&lt;h1&gt;Skvělé devadesátky&lt;/h1&gt;
&lt;p&gt;18 tagů. Žádné CSS. Žádný JS.&lt;/p&gt;
&lt;a href="#web"&gt;hypertext&lt;/a&gt;</code></pre>
    <footer>Standard HTML · první vydání</footer>
  </article>`,
  birth: `<figure class="hx-disk" aria-label="Disketa s ručním popiskem JavaScript, květen 1995">
    <div class="hx-shutter"></div><div class="hx-disk-label"><small>KVĚTEN 1995</small><i>JavaScript</i><span>první prototyp</span></div><b class="hx-disk-notch"></b>
  </figure>`,
  table: `<div class="hx-aside hx-table" aria-label="Vnořená tabulka">
    <code>&lt;table&gt;</code><code>&lt;tr&gt;</code><code>&lt;td&gt;</code><code>&lt;table&gt;</code>
  </div>`,
  gif: '',
  xhr: `<article class="hx-xhr" aria-label="XMLHttpRequest, březen 1999">
    <header><span>IE 5.0 · Březen 1999</span><span class="hx-xhr-ok">200 OK</span></header>
    <div class="hx-xhr-title"><em>XML</em>HttpRequest</div>
    <pre><code><span class="hx-k">var</span> xhr = <span class="hx-k">new</span> XMLHttpRequest();
xhr.open(<span class="hx-s">'GET'</span>, <span class="hx-s">'/data.json'</span>);
xhr.onreadystatechange = <span class="hx-k">function</span> () {
  <span class="hx-k">if</span> (xhr.readyState === <span class="hx-n">4</span>) {
    render(JSON.parse(xhr.responseText));
  }
};
xhr.send();</code></pre>
    <footer><span>Bez reloadu stránky</span><span>→ AJAX · 2005</span></footer>
  </article>`,
  ie: `<div class="hx-aside hx-browser"><span>Internet<br>Explorer</span><b>6</b></div>`,
  jsx: `<div class="hx-jsx"><div class="hx-filetab">.jsx</div><code><span>return</span> &lt;<em>div</em> /&gt;</code></div>`,
  leftpad: `<div class="hx-diff"><div class="hx-diff-result"><code>left-pad</code><strong>−11</strong><em>řádků</em></div>
    <div class="hx-redlines" aria-hidden="true">${[65,40,76,54,68,91,76,42,55,65,30].map((w,i) =>
      `<div style="--hx-row:${i}"><span>${String(i+1).padStart(2,'0')}</span><i style="width:${w}%"></i></div>`).join('')}</div>
  </div>`,
  packages: `<div class="hx-aside hx-parcels"><span>node_</span><span>modules/</span></div>`,
  server: `<div class="hx-aside hx-server"><code>cd ~</code><i>Domů.</i></div>`,
  debt: `<div class="hx-estate"><article><header>Pozůstalost</header><div class="hx-estate-name">Frontend</div>
    <small>1991 — 2026</small><dl><div><dt>Majetek</dt><dd>—</dd></div><div><dt>Závazky</dt><dd><code>// TODO</code></dd></div></dl>
  </article></div>`,
  wreath: `<div class="hx-aside hx-wreath"><i>Poslední rozloučení</i><strong>Denver</strong><span>4. března 2010</span></div>`,
};

export function historySlide(beat) {
  if (beat.kind === 'loves') return weddingCards(beat.phase);
  return Object.hasOwn(html, beat.kind) ? html[beat.kind] : null;
}
