# Requiem za frontend

Česká přednáška pro brněnský sraz frontendistů. Plán devíti kapitol ve třech částech je 19:50, se smíchem a pauzami přibližně 21 minut.

Večer je pořad rozloučení o třech částech:

1. **Vzpomínka na zesnulého.** Hlášení místního rozhlasu, život frontendu za sto sekund, smrt poslíčka z Figmy s pojistkou proti výpovědi a kondolence.
2. **Čtení závěti.** Kdo frontend zdědí. Traktor a kůň, pak samotná závěť s nevyplněným dědicem, kterého dohledá Dead Internet Theory. MCP jako frontend pro agenty a harness: ten pro lidi musel lahodit oku, ten pro agenty chce čistý Markdown, dobře navržené rozhraní a explicitní chybové hlášky. Pak praktická část: popis nástroje jako label, měření přes PostHog MCP Analytics, kontrola na isitagentready.com a rozvrh na pondělí.
3. **Posmrtný život.** Krátký myšlenkový experiment, jestli lidi s Neuralinkem ještě budou potřebovat frontend. Graf propustnosti mezi mozkem a světem a brýle, které svítí do očí.

Otevři `index.html` v prohlížeči. Celý večer včetně Three.js, videa, fontů a znělky se vejde do toho jediného souboru. Jde ho zkopírovat na přednáškový notebook a otevřít bez připojení. Při vypnuté 3D akceleraci přehrávač použije statické záběry stejných scén.

| Klávesa | Co dělá |
| --- | --- |
| →, mezerník, Page Down | Další obraz nebo další odhalení |
| ←, Page Up | Předchozí krok |
| N | Samostatné okno řečníka s replikami, stopkami a náskokem či skluzem vůči plánu |
| F | Celá obrazovka |
| M | Zapnout nebo vypnout zvuk prezentace |
| O | Přehled částí a kapitol |
| Home, End | Titul nebo poslední obraz |

Na dotykové obrazovce listuj klepnutím nebo tahem do strany. Pro vystoupení přesuň hlavní okno na projektor a okno řečníka si nech na notebooku. Zvuk začíná vypnutý. Zapni ho na titulním obrazu, pokud má na začátku a na konci zaznít rozhlasová znělka. Všechny střihy řídí řečník. Poslední obraz vydrží svítit i po konci.

Klip z Tropic Thunder se v životopisu spustí automaticky. Zvuk klipu zapneš klávesou M nebo přímo v ovládání videa.

Ve druhé části skriptovaný MCP klient hledá vchod na sraz. Slidy čtou [výřez ze záznamu SDK](demo/mcp-session.json) z lokálního běhu s `@posthog/mcp` 1.8.2 a `collectFeedback: true`. První volání vrací adresu, následuje hlášení chybějícího vchodu a opakované volání po doplnění pole `entrance_note`. Tři obrazy je ukazují postupně: řádek `instrument()` a co změnil v `tools/list`, událost `$mcp_tool_call` se záměrem agenta a událost `$mcp_feedback` s opravenou odpovědí. Volání `instrument()` a popis argumentu `context` jsou opsané ze zdrojáků SDK 1.8.2, všechny hodnoty událostí čte přehrávač ze záznamu. Na pódiu ukázka funguje offline. Následuje přehled záložek PostHog MCP Analytics, karta isitagentready.com a rozvrh na pondělí.

Ve třetí části graf propustnosti kreslí všechny pruhy v jednom lineárním měřítku. Při odhalení oka se osa plynule rozšíří z 12 na 10 000 000 bit/s a každý snímek animace zůstává v měřítku. Prohlížeč bez CSS `pow()` ukáže zjednodušenou animaci, při omezeném pohybu jen konečný stav. Čísla a zdroje jsou v poznámkách řečníka i v osnově.

## Úpravy

Repliky, orientační časy a poznámky k osobním příkladům jsou uložené jako samostatné Markdown soubory ve složce `notes/` (pořadí a struktura obrazů je v `src/beats.js`). Časovaná osnova se stejnými replikami, motivy a ověřenými zdroji je v `requiem-za-frontend-osnova.md`.

Při úpravách spusť `npm run dev`. Vite otevře přehrávač přímo ze `src/` a v okně řečníka (`N`) můžeš poznámky přímo upravovat a ukládat (`Uložit` nebo `Ctrl+S` / `Cmd+S`) rovnou zpět do odpovídajícího souboru `notes/*.md`. Úpravy souborů v `notes/` z editoru se do okna řečníka promítnou živě bez zavření okna. Pro promítání spusť `npm ci` a `npm run build` — skript všechny soubory z `notes/` zabalí do jediného offline `index.html`.

Při změně modelů nebo kamery obnov záložní fotografie příkazem `npm run build:stills`. Skript používá místní Chrome se softwarovým WebGL. Cestu k jinému Chromiu lze předat přes `CHROME_BIN`. Jen vybrané záběry obnovíš, když jejich jména předáš přímo skriptu, například `npm run build && node scripts/render-stills.mjs glasses field-0.5 && npm run build`. Softwarové WebGL po několika scénách ztrácí kontext. Skript pak stránku znovu načte a pokračuje od aktuálního záběru.

Dvojice portrétů v `src/photos/` vznikla v ImageGen pro tuto přednášku. Zadáním byla poválečná skupinová fotografie kurzu traktoristů na Moravě, deset lidí vsedě a deset vestoje. Druhá expozice vychází z první a ponechává oba krajní stojící absolventy a pátého sedícího zleva na jejich místech.
