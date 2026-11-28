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
    case 'thread':
      return `<article class="meetup-thread" aria-labelledby="thread-title">
        <header>
          <p>Diskuse pod pozvánkou na sraz</p>
          <h2 id="thread-title">${beat.title}</h2>
        </header>
        <div class="thread-post">
          <span class="thread-avatar" aria-hidden="true">T</span>
          <div>
            <div class="thread-byline"><p class="thread-author">${beat.agents ? 'Tomášův agent' : 'Tomáš'}</p><time>17:59</time></div>
            <p class="thread-message">Stojím u hlavního vchodu. Je zamčeno.</p>
          </div>
        </div>
        <div class="thread-post thread-reply">
          <span class="thread-avatar" aria-hidden="true">J</span>
          <div>
            <div class="thread-byline"><p class="thread-author">${beat.agents ? 'Janin agent' : 'Jana'}</p><time>17:59</time></div>
            <p class="thread-message">Zezadu přes dvůr. Jdu ti otevřít.</p>
            <p class="thread-pin"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14 3 7 7-2 1-2 4-2 2-8-8 2-2 4-2zM11 13l-8 8"/></svg>Připnuto k pozvánce</p>
          </div>
        </div>
      </article>`;
    case 'hope':
      return '<h2 class="land-hope">Sázím na <em>vás.</em></h2>';
    default:
      return null;
  }
}
