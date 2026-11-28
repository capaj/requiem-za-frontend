import './history.css';

// Historic images are photographic props, typographic cuts or stage objects.
// The spoken punch line always stays in the separate presenter window.
const dollar = value => `<div class="hx-dollar"><span>$</span><code>${value}</code></div>`;

const leftLobe = 'M32 15 C24 -1 5 4 6 21 C6 33 22 46 32 56';
const rightLobe = 'C42 46 58 33 58 21 C59 4 40 -1 32 15';
const wholeHeart = `<path d="${leftLobe} ${rightLobe} Z"/>`;
const splitHeart = `<path class="hx-heart-left" d="${leftLobe} L29 40 34 34 27 29 34 22 Z"/>
  <path class="hx-heart-right" d="M32 56 ${rightLobe} L34 22 27 29 34 34 29 40 Z"/>`;

function heart(broken = false) {
  return `<svg class="hx-heart" viewBox="0 0 64 64" aria-hidden="true">${broken ? splitHeart : wholeHeart}</svg>`;
}

function invitation(name, broken) {
  return `<div class="hx-invitation"><small>Frontend <i>&amp;</i></small><strong>${name}</strong>${heart(broken)}</div>`;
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
  if (beat.kind === 'loves') return weddingCards(beat.phase);
  return Object.hasOwn(html, beat.kind) ? html[beat.kind] : null;
}
