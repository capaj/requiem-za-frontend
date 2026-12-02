# Requiem za frontend

Česká přednáška pro brněnský sraz frontendistů. Plán sedmi kapitol je 17:30, se smíchem a pauzami přibližně 19 minut.

Otevři `index.html` v prohlížeči. Celý večer včetně Three.js, videa, fontů a znělky se vejde do toho jediného souboru. Jde ho zkopírovat na přednáškový notebook a otevřít bez připojení. Při vypnuté 3D akceleraci přehrávač použije statické záběry stejných scén.

| Klávesa | Co dělá |
| --- | --- |
| →, mezerník, Page Down | Další obraz nebo další odhalení |
| ←, Page Up | Předchozí krok |
| N | Samostatné okno řečníka s replikami, stopkami a náskokem či skluzem vůči plánu |
| F | Celá obrazovka |
| M | Zapnout nebo vypnout zvuk prezentace |
| O | Přehled kapitol |
| Home, End | Titul nebo poslední obraz |

Na dotykové obrazovce listuj klepnutím nebo tahem do strany. Pro vystoupení přesuň hlavní okno na projektor a okno řečníka si nech na notebooku. Zvuk začíná vypnutý. Zapni ho na titulním obrazu, pokud má zaznít rozhlasová znělka. Všechny střihy řídí řečník. Poslední obraz vydrží svítit i po konci.

Klip z Tropic Thunder se po parte spustí automaticky. Zvuk klipu zapneš klávesou M nebo přímo v ovládání videa.

Záznam ukázky zachycuje skutečný běh z přípravy přednášky. Od zobrazení zadání do uložení vlastního selectu uplynulo 41,8 sekundy. Původní [nahrávka](demo/zaznam.webm) a [výsledný select](demo/select.html) jsou přiložené pro zkoušku. Při čtení faktury lze poslední střih podržet. Po kliknutí se objeví výsledek a záznam ovládání šipkami. Faktura je modelová a částku předplatného si řečník může doplnit podle svého výpisu.

V závěru skriptovaný MCP klient hledá vchod na sraz. Slidy čtou [výřez ze záznamu SDK](demo/mcp-session.json) z lokálního běhu s `@posthog/mcp` 1.8.2 a `collectFeedback: true`. První volání vrací adresu, následuje hlášení chybějícího vchodu a opakované volání po doplnění pole `entrance_note`. Tři obrazy je ukazují postupně: řádek `instrument()` a co změnil v `tools/list`, událost `$mcp_tool_call` se záměrem agenta a událost `$mcp_feedback` s opravenou odpovědí. Volání `instrument()` a popis argumentu `context` jsou opsané ze zdrojáků SDK 1.8.2, všechny hodnoty událostí čte přehrávač ze záznamu. Na pódiu ukázka funguje offline.

## Úpravy

Repliky, orientační časy a poznámky k osobním příkladům jsou v `src/beats.js`. Původní časovaná osnova je v `requiem-za-frontend-osnova.md`.

Po úpravách spusť `npm ci` a `npm run build`. Nově sestavený `index.html` je připravený k promítání.

Při změně modelů nebo kamery obnov záložní fotografie příkazem `npm run build:stills`. Skript používá místní Chrome. Cestu k jinému Chromiu lze předat přes `CHROME_BIN`.

Dvojice portrétů v `src/photos/` vznikla v ImageGen pro tuto přednášku. Zadáním byla poválečná skupinová fotografie kurzu traktoristů na Moravě, deset lidí vsedě a deset vestoje. Druhá expozice vychází z první a ponechává oba krajní stojící absolventy a pátého sedícího zleva na jejich místech.
