import './afterlife.css';

// Part three. Neuralink: 11.32 bit/s cursor record (October 2026), no human
// Blindsight implant yet. Eye: about 10 million bit/s over about a million
// ganglion cells (Koch et al. 2006). Each phase draws all bars on one linear
// scale. The second phase animates the change of scale from the first.
// The footer shows that Blindsight still feeds the brain an image: a camera
// frame turned into stimulation of the visual cortex.
const channels = [
  { key: 'out', who: 'Neuralink', way: 'z mozku ven', value: 11, label: '11', unit: 'bit/s' },
  { key: 'in', who: 'Neuralink', way: 'do mozku', value: 0, label: '0', unit: '' },
  { key: 'eye', who: 'Oko', way: 'do mozku', value: 1e7, label: '10&#8239;000&#8239;000', unit: 'bit/s' },
];
const scales = {
  neuralink: { max: 12, caption: 'Celá šířka: 12 bit/s' },
  eye: { max: 1e7, caption: 'Celá šířka: 10&#8239;000&#8239;000 bit/s · v měřítku' },
};
const mouse = [8, 10];

const percent = (value, max) => Math.min(100, value / max * 100).toPrecision(4) + '%';

function track(key, value, phase) {
  if (!value) return '';
  const { max } = scales[phase];
  // Only the Neuralink bar existed on the previous scale. The eye starts at zero.
  const from = phase === 'eye' && key === 'out' ? percent(value, scales.neuralink.max) : '0%';
  const bar = `<i class="band-bar" style="--value:${value};--from:${from};--to:${percent(value, max)}"></i>`;
  if (key !== 'out') return bar;
  const [low, high] = mouse;
  const old = scales.neuralink.max;
  return bar + `<span class="band-mouse" style="--from-left:${percent(low, old)};--from-width:${percent(high - low, old)};--left:${percent(low, max)};--width:${percent(high - low, max)}"><small>myš 8–10</small></span>`;
}

function bandwidth(phase) {
  const notes = {
    out: phase === 'eye' ? 'rekord · tady menší než 1 px' : 'rekord, říjen 2026',
    in: 'zatím nikomu',
    eye: 'asi milion vláken zrakového nervu',
  };
  const rows = channels.map(({ key, who, way, value, label, unit }) => `<li class="band-row band-row--${key}">
      <p class="band-label"><strong>${who}</strong><span>${way}</span></p>
      <div class="band-track">${track(key, value, phase)}</div>
      <p class="band-value"><b>${label}</b>${unit ? ` <span>${unit}</span>` : ''}<small>${notes[key]}</small></p>
    </li>`).join('');
  return `<section class="bandwidth bandwidth--${phase}" aria-label="Propustnost mezi mozkem a světem">
    <header><p>Na Twitteru, každý týden</p><h2>„S Neuralinkem nebudou lidi frontend <em>potřebovat.</em>“</h2></header>
    <ol class="band-rows">${rows}
      <li class="band-scale" aria-hidden="true"><span>${scales[phase].caption}</span></li>
    </ol>
    <footer class="band-sight">
      <p class="band-sight-label">Neuralink Blindsight · jak má fungovat</p>
      <ol>
        <li>obraz z&nbsp;kamery nebo obrazovky</li>
        <li>pixely</li>
        <li>impulsy do zrakové kůry</li>
        <li class="band-sight-end">a&nbsp;zase koukáte na <code>&lt;div&gt;</code></li>
      </ol>
      <p class="band-sight-quote">Elon Musk na X, září 2024: <q lang="en">the vision will at first be low resolution, like Atari graphics</q></p>
    </footer>
  </section>`;
}

function glasses() {
  return `<section class="afterlife-glasses">
    <p class="glasses-kicker">Meta Ray-Ban Display · v USA od září 2025</p>
    <h2>Pixely <em>do očí</em></h2>
    <blockquote lang="en">“Personal devices like glasses that […] can see what we see, hear what we hear […] will become our primary computing devices.”</blockquote>
    <cite>Mark Zuckerberg · Personal Superintelligence · červenec 2025 · zkráceno</cite>
    <p class="glasses-bet"><small>Můj tip</small><b>5–10 let</b><span>s AI přes cokoliv, co nám svítí do očí</span></p>
    <p class="land-reader">Na stole leží brýle. Na vnitřní straně pravého skla svítí: Přes dvůr. Zvonek SÁL.</p>
  </section>`;
}

export function afterlifeSlide(beat) {
  switch (beat.kind) {
    case 'bandwidth': return bandwidth(beat.phase);
    case 'glasses': return glasses();
    default: return null;
  }
}
