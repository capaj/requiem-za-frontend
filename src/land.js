import './land.css';

function factoryAddress(month, moved) {
  return `<section class="land-address">
    <p class="land-dateline">${month}</p>
    <p class="land-subject">Výroba traktorů</p>
    <h2 class="land-place">${moved
      ? '<del>Brno</del><em>Indie</em>'
      : '<span>Brno</span>'}</h2>
  </section>`;
}

export function landSlide(beat) {
  switch (beat.kind) {
    case 'field':
      return beat.progress === 0
        ? '<h2 class="land-opening">Pole<br><em>za Brnem</em></h2>'
        : factoryAddress('Březen 1946', false);
    case 'factory':
      return factoryAddress('Červenec 2026', true);
    case 'portrait20':
      return '<p class="land-reader">Na skupinovém portrétu pózuje ve dvou řadách dvacet absolventů s řidičákem.</p>';
    case 'portrait3':
      return '<p class="land-reader">Na stejném portrétu zůstali tři absolventi. Každý má v rukou řidičák.</p>';
    case 'monday':
      return '<h2 class="land-question">Kam mám<br><em>v&nbsp;pondělí</em> přijít?</h2>';
    case 'horse':
      return '<p class="land-reader">Dřevěný houpací kůň.</p>';
    case 'hope':
      return '<h2 class="land-hope">Sázím na <em>vás.</em></h2>';
    default:
      return null;
  }
}
