import { notes } from './notes.js';

// The evening follows a funeral programme in three parts. Chapters are the
// smaller sections the speaker can jump between.
export const parts = [
  { numeral: 'I', name: 'Vzpomínka na zesnulého', hint: 'co nám dal' },
  { numeral: 'II', name: 'Čtení závěti', hint: 'kdo to po něm zdědí' },
  { numeral: 'III', name: 'Posmrtný život', hint: 'myšlenkový experiment' },
];

export const chapters = [
  { name: 'Hlášení místního rozhlasu', part: 1 },
  { name: 'Život zesnulého za sto sekund', part: 1 },
  { name: 'Kondolence', part: 1 },
  { name: 'Smrt poslíčka z Figmy', part: 1 },
  { name: 'Traktor', part: 2 },
  { name: 'Postroj pro dědice', part: 2 },
  { name: 'Uživatelský výzkum pro agenty', part: 2 },
  { name: 'Kabel do mozku', part: 3 },
  { name: 'Oprava hlášení', part: 3 },
];

function beat(chapter, kind, label, title, text, noteId, details = {}) {
  return {
    chapter,
    kind,
    label,
    title,
    text,
    noteId,
    noteFile: `notes/${noteId}.md`,
    note: notes[noteId] ?? '',
    ...details,
  };
}

export const beats = [
  beat(1, 'cover', 'Před začátkem', 'Requiem za frontend', '', '01-pred-zacatkem'),
  beat(1, 'part', 'Pořad rozloučení', 'Vzpomínka na zesnulého', '', '02-porad-rozlouceni', { part: 1 }),
  beat(1, 'black', 'Znělka místního rozhlasu', '', '', '03-znelka-mistniho-rozhlasu', { jingle: true }),
  beat(1, 'parte', 'Parte', 'Frontend', 'Zemřel tiše, obklopen svými závislostmi.', '04-parte'),

  beat(2, 'html1991', 'Narození · 1991', 'Rok 1991 · HTML', '', '05-narozeni-1991'),
  beat(2, 'birth', 'JavaScript', 'Květen 1995', '', '06-javascript'),
  beat(2, 'gif', 'Průhledný GIF', '', '', '07-pruhledny-gif'),
  beat(2, 'table', 'Tabulkový layout', '<table>', '', '08-tabulkovy-layout'),
  beat(2, 'xhr', 'XMLHttpRequest', 'Březen 1999', '', '09-xmlhttprequest'),
  beat(2, 'ie', 'Internet Explorer', 'Internet Explorer 6', '', '10-internet-explorer'),
  beat(2, 'wreath', 'Pohřeb IE6', 'Denver, 2010', 'Thanks for the good times, IE6.', '11-pohreb-ie6'),
  beat(2, 'loves', 'Tři velké lásky', 'Backbone · Angular · Ember', '', '12-tri-velke-lasky'),
  beat(2, 'loves', 'Tři zlomená srdce', 'Backbone · Angular · Ember', '', '13-tri-zlomena-srdce', { phase: 'broken' }),
  beat(2, 'loves', 'Pravá láska', 'Frontend & React', '', '14-prava-laska', { phase: 'react' }),
  beat(2, 'jsx', 'JSX', 'return <div />', '', '15-jsx'),
  beat(2, 'leftpad', 'left-pad', '−11 řádků', 'left-pad', '16-left-pad'),
  beat(2, 'packages', 'Závislosti', 'node_modules', '', '17-zavislosti'),
  beat(2, 'server', 'Návrat domů', 'Server', '', '18-navrat-domu'),
  beat(2, 'film', 'Smrt frontendu', 'Tropic Thunder', '', '19-smrt-frontendu'),
  beat(2, 'debt', 'Pozůstalost', '1991–2026', '', '20-pozustalost'),

  beat(3, 'soChart', 'Hádanka', 'Co je tohle za graf?', '', '21-hadanka', { revealed: false }),
  beat(3, 'soChart', 'Stack Overflow', 'Monthly StackOverflow Posts', '', '22-stack-overflow', { revealed: true }),
  beat(3, 'condolences', 'Kondolence', 'Kondolenční kniha', '', '23-kondolence', { step: 0 }),
  beat(3, 'condolences', 'Kondolence · Bromley', 'Kondolenční kniha', '', '24-kondolence-bromley', { step: 1 }),
  beat(3, 'condolences', 'Kondolence · Arcanist', 'Kondolenční kniha', '', '25-kondolence-arcanist', { step: 2 }),
  beat(3, 'condolences', 'Kondolence · Tornhill', 'Kondolenční kniha', '', '26-kondolence-tornhill', { step: 3 }),

  beat(4, 'hands', 'Ruce nahoru', 'Kdo letos překládal Figmu do kódu?', '', '27-ruce-nahoru'),
  beat(4, 'pipeline', 'Lidská inference kódu', 'Štafeta, která nás živila', '', '28-lidska-inference-kodu', { phase: 'relay' }),
  beat(4, 'pipeline', 'Bez pozvánky', 'Štafeta bez prostředníka', '', '29-bez-pozvanky', { phase: 'bypass' }),
  beat(4, 'excuses', 'Pojistka · 2023', 'Pět věcí, které nás měly zachránit', '', '30-pojistka-2023', { step: 1 }),
  beat(4, 'excuses', 'Pojistka · 2024', 'Pět věcí, které nás měly zachránit', '', '31-pojistka-2024', { step: 2 }),
  beat(4, 'excuses', 'Pojistka · 2025', 'Pět věcí, které nás měly zachránit', '', '32-pojistka-2025', { step: 3 }),
  beat(4, 'excuses', 'Pojistka · jaro 2026', 'Pět věcí, které nás měly zachránit', '', '33-pojistka-jaro-2026', { step: 4 }),
  beat(4, 'excuses', 'Pojistka · podzim 2026', 'Pět věcí, které nás měly zachránit', '', '34-pojistka-podzim-2026', { step: 5 }),
  beat(4, 'verdict', 'Příčina úmrtí', 'Kód přestal být vzácný.', '', '35-pricina-umrti', {}),
  beat(4, 'black', 'Jen ty a sál', '', '', '36-jen-ty-a-sal'),

  beat(5, 'part', 'Pořad rozloučení', 'Čtení závěti', '', '37-porad-rozlouceni', { part: 2 }),
  beat(5, 'field', 'Oráč', 'Pole za Brnem', '', '38-orac', { progress: 0 }),
  beat(5, 'field', 'Přijíždí Zetor', 'Březen 1946', 'Brno', '39-prijizdi-zetor', { progress: 0.5 }),
  beat(5, 'portrait20', 'Absolventi', 'Absolventi kurzu', '', '40-absolventi'),
  beat(5, 'portrait3', 'Nástup v pondělí', '', '', '41-nastup-v-pondeli'),
  beat(5, 'monday', 'Otázka', 'Kam mám v pondělí přijít?', '', '42-otazka', { progress: 1 }),
  beat(5, 'horse', 'Kůň', '', '', '43-kun'),

  beat(6, 'will', 'Závěť', 'Poslední vůle', '', '44-zavet', { step: 0 }),
  beat(6, 'will', 'Šetření o dědici', 'Dead Internet Theory', '', '45-setreni-o-dedici', { step: 1 }),
  beat(6, 'will', 'Jméno dědice', 'User-Agent', '', '46-jmeno-dedice', { step: 2 }),
  beat(6, 'visitor', 'Dědic na návštěvě', 'Stránka bez diváka', '', '47-dedic-na-navsteve'),
  beat(6, 'stat', 'Dědic už sedí u stolu', 'Skoro polovina', '', '48-dedic-uz-sedi-u-stolu', { phase: 'half' }),
  beat(6, 'harness', 'Harness pro agenta', 'Harness engineering', '', '49-harness-pro-agenta'),
  beat(6, 'harness', 'Frontend jako harness pro lidi', 'Harness engineering', '', '50-frontend-jako-harness-pro-lidi', { phase: 'people' }),
  beat(6, 'demands', 'Komu má lahodit', 'Komu má lahodit?', '', '51-komu-ma-lahodit'),
  beat(6, 'toolCopy', 'Popis nástroje je label', 'Popis nástroje je label', '', '52-popis-nastroje-je-label'),

  beat(7, 'mcp', 'Jeden řádek na serveru', 'instrument()', '', '53-jeden-radek-na-serveru', { phase: 'instrument' }),
  beat(7, 'mcp', 'Záměr agenta', '$mcp_tool_call', '', '54-zamer-agenta'),
  beat(7, 'mcp', 'Co agentovi chybělo', '$mcp_feedback', '', '55-co-agentovi-chybelo', { phase: 'feedback' }),
  beat(7, 'analytics', 'Analytika pro jiného čtenáře', 'PostHog MCP Analytics', '', '56-analytika-pro-jineho-ctenare'),
  beat(7, 'agentReady', 'Vchod pro agenty', 'isitagentready.com', '', '57-vchod-pro-agenty'),
  beat(7, 'todo', 'Rozvrh na pondělí', 'Pondělí', '', '58-rozvrh-na-pondeli'),

  beat(8, 'part', 'Pořad rozloučení', 'Posmrtný život', '', '59-porad-rozlouceni', { part: 3 }),
  beat(8, 'stat', 'Člověk se přijde podívat', 'Asi 40 000', '', '60-clovek-se-prijde-podivat', { phase: 'return' }),
  beat(8, 'bandwidth', 'Neuralink', 'Kabel do mozku', '', '61-neuralink', { phase: 'neuralink' }),
  beat(8, 'bandwidth', 'Oko', 'Kabel do mozku', '', '62-oko', { phase: 'eye' }),
  beat(8, 'glasses', 'Pixely do očí', 'Brýle', '', '63-pixely-do-oci'),

  beat(9, 'black', 'Znělka', '', '', '64-znelka', { jingle: true }),
  beat(9, 'correction', 'Oprava hlášení', 'Frontend', '', '65-oprava-hlaseni'),
];
