# Requiem za frontend — časovaná osnova (v2)

Plánovaný čas 18:10, se smíchem a tichem kolem 19 a půl minuty.
V hranatých závorkách je všechno, co musí být tvoje a pravdivé.

## Verze u piva

1. Frontend umřel. Narodil se v roce 1995 za deset dní, v patnácti objevil dolar a zanechal po sobě jen dluhy. Technické.
2. Půlku sálu uživil vlastní select. Agent ho napsal dřív, než jsem dočetl fakturu z roku 2016. Pak jsem ho smazal a necítil nic.
3. Nic z toho se nestalo poprvé, jen se to poprvé stalo lidem s MacBookem. Když přijel traktor, oráč mohl ukázat na fabriku a říct si, že v pondělí to zkusí tam.
4. Ta fabrika letos výrobu v Brně ukončila. Dotklo se to třiatřiceti lidí. Takový konec se oznamuje, až když se skoro nikoho netýká.
5. Kurz na traktoristu udělalo dvacet lidí. Traktory byly tři. A z koní zbyli do roku 1995 čtyři ze sta. Z těch se stal koníček.
6. Stavět mě nikdy nebavilo víc a z mého řemesla se zároveň stává koníček. Kus těch faktur byl z-index, ten ať si agent nechá. Jenže v těch samých hodinách jsem se naučil poznat, že je select špatně.
7. Jana připne k pozvánce, kudy se jde do sálu. Jednou odpoví a trefí všichni. Když si pak v tomtéž vlákně píšou dva agenti, klíče má pořád Jana.
8. Agent potřebuje harness: co uvidí, co může udělat, kam se vrátí výsledek. Člověk taky. Patnáct let jsme tomu říkali frontend.
9. Příště jde pro návod rovnou agent. Web hlásí nulu. Jeden řádek SDK na MCP serveru přidá každému nástroji povinný argument `context`, takže agent sám napíše, proč volá. Hledal vchod, dostal adresu. Přes `send_feedback` napíše, co mu chybělo. Přidám jedno pole. Na webu pořád nula.
10. Všem, kdo slibují nové profese, věřím. Jen se ptám, kam mám v pondělí přijít. Místo bude upřesněno.

## Osnova

### 1 · 0:00–1:15 · Hlášení místního rozhlasu

**Scéna.** Než začneš, svítí nejnudnější titulní slide, jaký jde udělat: název a agenda v pěti odrážkách. Tma, osm vteřin dechovky s praskáním. Slide dostane černý rámeček a stane se z něj parte. Jediná věta na něm, kterou nečteš nahlas: „Zemřel tiše, obklopen svými závislostmi.“ Na rukávu mikiny máš smuteční pásku a mluvíš hlasem obecního hlasatele.

- „Je [čtvrtek, datum] a posloucháte hlášení místního rozhlasu.“
- „Vážení spoluobčané, s lítostí oznamujeme, že nás po dlouhé a těžké migraci navždy opustil frontend. Poslední rozloučení se koná dnes v [čas, místo]. Rekvalifikační kurz pro pozůstalé začíná v pondělí. Místo bude upřesněno.“
- „Dále oznamujeme, že drůbežárna Prace bude zítra od osmi do čtvrt na devět prodávat před obecním úřadem mladé kuřice, krmné směsi a tokeny. Dále pak vykupuje králičí kožky a ručně psaný kód, deset korun za kus. Konec hlášení.“
- *(světlo, tvůj hlas)* „Vážení pozůstalí. Vím, že mnozí z vás měli k zesnulému blízko. Někteří ho máte dodnes v titulku na LinkedInu.“

Převzato od Fireshipa: úvod The Code Report („It is [datum] and you're watching…“) a střih na sponzora uprostřed vážné věci.

### 2 · 1:15–3:10 · Život zesnulého za 100 sekund

**Scéna.** V rohu odpočet 100 → 0. Na každou větu jeden obraz, žádný text. U průhledného GIFu je plátno prázdné. Jediná rychlá pasáž večera.

- „Jak se sluší, připomeneme si život zesnulého. Mám na to sto sekund. Formát jsem ukradl Fireshipovi; kdyby se ptal, vygeneroval to agent.“
- „Narodil se v květnu 1995. Trvalo to deset dní a je to dodnes poznat.“
- „Dětství strávil v tabulkách a v průhledném GIFu jeden krát jeden pixel.“
- „V šesti potkal Internet Explorer 6. Vydrželi spolu třináct let. Nebyl to zdravý vztah.“
- „V patnácti objevil dolar. Nejdřív v Sassu, potom v sazbě.“ *(obraz: `$primary`, pak `$120/h`)*
- „V pubertě chodil s Backbonem, Angularem a Emberem. S každým to bylo navždy.“ *(Klik. Všechna tři srdce puknou.)*
- *(Další klik, čtvrtá karta obklopená srdíčky.)* „Nakonec našel pravou lásku v Reactu.“
- „V osmnácti začal psát HTML do JavaScriptu. Rodiče to nepochopili.“
- „Ve dvaceti mu někdo smazal jedenáct řádků a spadla půlka internetu.“
- „Přibral.“ *(obraz: node_modules)*
- „Kolem třicítky se odstěhoval zpátky na server. K rodičům.“
- „Zemřel letos, ve věku jedenatřiceti let. Majetek nezanechal. Jen dluhy. Technické.“
- *(odpočet na nule)* „Tohle byl frontend za sto sekund.“

### 3 · 3:10–3:50 · Pohřeb už jsme jednou měli

**Scéna.** Věnec se stuhou „Thanks for the good times, IE6“.

- „Pohřeb už jsme jednou měli. Čtvrtého března 2010 pohřbili v Denveru Internet Explorer 6. Rakev, řečníci, asi sto lidí. Microsoft poslal květiny. Nevymýšlím si.“
- „Tenkrát jsme se smáli. Umřel nástroj a řemeslníci šli na pivo.“

### 4 · 3:50–8:10 · Select, který uživil půl sálu

**a) Ruce (0:30)**

- „Kdo z vás někdy psal vlastní select? … Kdo víc než jednou? … Kdo za to dostal zaplaceno? Děkuju. Půlku tohohle sálu uživil dropdown.“

**b) Co všechno to bylo (1:30)**

**Scéna.** Rozbalený select přes celé plátno. Ty vyjmenováváš, co musel umět. V položkách svítí, co která věc zaplatila. Nahlas to neřekneš ani jednou.

- „Nativní select uměl všechno. Klávesnici, čtečky, mobil. Měl jedinou vadu: designér chtěl zakulacené rohy. Z téhle jedné věty jsme si postavili domy.“
- „Protože jakmile ho napíšete sami, musíte mu vrátit všechno, co uměl zadarmo.“

| Říkáš | V selectu svítí |
|---|---|
| „Šipky, Home, End, Escape.“ | [Kuchyň] |
| „Čtečka obrazovky.“ | [Rovnátka, 2×] |
| „Internet Explorer 11.“ | [Chorvatsko 2017] |
| „Dropdown v modálu s overflow hidden. Takže portál. Takže z-index 9999. Takže kolegův z-index 99999.“ | [Zimní pneumatiky] |
| „Combobox podle ARIA. Specifikace se mezi verzemi 1.0 a 1.2 dvakrát změnila, takže jsme ho napsali třikrát a třikrát vyfakturovali.“ | [Octavia kombi] |
| „A empty state. Ten jsme odbývali vždycky.“ | *(prázdný řádek)* |

- „V roce 2025 nám Chrome konečně dal nativní select, který jde nastylovat. Čekali jsme dvacet let. Brno čeká na nové nádraží sto, takže si nestěžuju. Jen přišel přesně ve chvíli, kdy ho přestal kdokoliv psát ručně.“

**c) Agent proti faktuře (1:45)**

**Scéna.** Na plátně jednovětý prompt a tentýž odpočet jako v bloku 2. Ty u pultíku s papírem, brýle, tón předčítání z Písma. Skutečný záznam běhu, ne živé demo.

- Prompt na plátně: „Napiš přístupný vlastní select. Klávesnice, čtečky, portál, mobil. A dej si záležet na empty state.“
- „Zatímco pracuje, přečtu vám fakturu z roku [2016].“
- „Položka jedna: komponenta Select, analýza, osm hodin. Položka dvě: klávesová navigace, šestnáct hodin. Položka tři: Internet Explorer 11…“ *(cinknutí, agent je hotový)* „…dvacet čtyři hodin.“
- *(pohled na plátno, zpátky do papíru)* „Jestli dovolíte, dočtu to. Z piety.“
- „Položka čtyři: oprava z-indexu, šest hodin. Položka pět: oprava opravy z-indexu, šest hodin. Splatnost čtrnáct dní. Uhrazeno za devadesát.“

**d) Smazání (0:30)**

- „Je dobrý. Má chybu, ale opravit ji by trvalo déle než ho nechat napsat znovu. Tak ho smažu.“ *(cvak)*
- „Necítím nic. O ten z roku [2016] jsem se tři dny hádal v code review. Tenhle jsem ani nepojmenoval.“
- „Mám dobrou a špatnou zprávu. Je to jedna a tatáž.“

### 5 · 8:10–8:55 · Dolar se vrací

**Scéna.** Tvůj skutečný výpis za předplatné.

- „V patnácti objevil dolar, pamatujete. Dolar je zpátky. Jen teče opačným směrem.“
- „Platím [dvě stě dolarů] měsíčně za to, abych směl dělat práci, za kterou mi dřív platili.“
- „Na pohřeb IE6 poslal Microsoft kytky. Mně letos přišel jen e-mail o změně ceníku.“

### 6 · 8:55–12:25 · Traktor

**Scéna.** Pole, kůň s pluhem, na obzoru tečka. Celou pasáž se blíží a dojede přesně na otázku.

- „Nic z toho se nestalo poprvé. Jen se to poprvé stalo lidem s MacBookem.“
- „Jsme v Brně, takže ten traktor má jméno. První tři Zetory odevzdala Zbrojovka v březnu 1946.“
- „Oráč, kterému ten traktor vzal práci, měl jednu věc, kterou my nemáme. Mohl ukázat přes pole a říct si: v pondělí to zkusím tam. Ve fabrice, která ty traktory dělá.“
- *(rovně, bez vtipu)* „Zetor letos v červenci oznámil, že po osmdesáti letech končí s výrobou traktorů v Brně. Stěhuje ji do Indie.“
- *(klik, na plátně přibude 33 lidí)* „Podle tiskové zprávy se to dotkne třiatřiceti lidí.“ *(pauza)* „Loni jich tam pracovalo sto padesát. Většinu traktorů montují v Indii už od roku 2020. Takový konec se oznamuje, až když se skoro nikoho netýká.“
- „Oráčova adresa vydržela osmdesát let. Ta naše jedenatřicet.“
- „Náš traktor má fabriku taky. V San Franciscu.“

**Dvě fotky**

- „Rekvalifikace existovala i tehdy. Kurz pro traktoristy. Dvacet absolventů, řidičák dostali všichni.“ *(cvak, fotka 1)*
- „Úspěšnost kurzu: sto procent.“ *(cvak, fotka 2: tři lidi na stejných místech, stejné úsměvy, mezi nimi prázdno. Pět vteřin ticha.)*
- „Traktory byly tři.“
- „Dneska se ten kurz jmenuje ‚AI pro vývojáře‘. Řidičák má každý v tomhle sále.“
- *(volitelně, bude-li fotka generovaná)* „Ta fotka je mimochodem vygenerovaná. Dřív bych na ni potřeboval fotografa a dvacet komparzistů.“

**Otázka**

- „Všem, kdo mi říkají, že AI vytvoří nové profese, věřím. Zatím to tak dopadlo pokaždé. Jen mám jednu praktickou otázku.“ *(pauza)* „Fajn. Kam mám v pondělí přijít?“
- „Oráč dostal adresu. Já zatím jen pozvánku na webinář.“

**Kůň**

- „A ještě jeden účastník, na kterého se zapomíná. Kůň. Kůň po příjezdu traktoru nevymřel.“ *(pauza)*
- „Statistici to spočítali. V roce 1995 zbyla v Česku čtyři procenta koní z roku 1946. Čtyři ze sta.“ *(ticho)*
- „Dneska jich je zase přes sto tisíc. Ministerstvo zemědělství u nich jako využití uvádí rekreační ježdění a hobby. Z koně se stal koníček.“

### 7 · 12:25–13:55 · Radost a ztráta

**Scéna.** Plátno zhasne, jen ty. Změnu tónu ohlásí tma, ne věta.

- „Stavění softwaru mě nikdy nebavilo víc.“
- „[Za poslední měsíc jsem postavil tři věci, které jsem roky nosil v hlavě a nikdy by se nevyplatily. Jednu používá přesně jeden člověk. Lepšího klienta jsem neměl.]“ Půl minuty na jednu konkrétní věc: co to je, kdo ji používá, kolik bys za ni dřív musel chtít.
- „Jako člověk, který staví software, z toho mám radost. Jako člověk, který se tím živil, cítím ztrátu. Obojí je pravda a navzájem se to nevyruší. Zkoušel jsem to.“
- „A nebudu si lhát o tom, co se ztrácí. Kus těch faktur byl z-index. Válka s Internet Explorerem. Combobox, který jsme psali pořád znova. To ať si agent nechá.“ *(pauza)* „Jenže v těch samých hodinách jsem se naučil poznat, že je select špatně. Jinde se to naučit nedalo.“
- „Agent napíše select za dvaačtyřicet sekund. Poznat, že je špatně, trvá pořád deset let. A těch deset let už nikdo nezaplatí.“
- „[V sobotu jsem si ručně napsal animaci v CSS. Čtyři hodiny, bez agenta, nejhezčí odpoledne za půl roku.] Vyfakturovat by to nešlo. Mám koníčka.“

### 8 · 13:55–18:10 · Místo bude upřesněno

**13:55 · Kudy dovnitř?** Pod pozvánkou na sraz píše Tomáš „Stojím u hlavního vchodu. Je zamčeno.“ Jana odpoví „Zezadu přes dvůr. Jdu ti otevřít.“ Její odpověď je připnutá.

- „Představte si sraz v budově se třemi vchody. Adresa v pozvánce je správně u všech tří.“
- „Jana ví, kudy dovnitř. Když Tomášovi odepíše soukromě, trefí Tomáš. Když odpověď připne pod pozvánku, trefí i těch šest lidí, co teprve vystupujou ze šaliny.“
- „Tohle byla celá naše práce. Dostat správnou větu tam, kde ji uvidí ten, kdo ji potřebuje.“

**14:22 · Dead Internet Theory.** Klik. Pod stejnými zprávami se teď podepisují Tomášův agent a Janin agent. Nech sál přečíst jména.

- „Představte si, že má Dead Internet Theory pravdu. Že za tím ruchem na webu jsou hlavně boti, co si píšou mezi sebou.“
- „Dva aktivní uživatelé. Odpověď do minuty.“ *(Pauza.)* „Kterej z nich má klíče?“

**14:45 · Harness.** Tabulka se třemi řádky: co uvidí, co může udělat, kam se vrátí výsledek. Nejdřív svítí jen sloupec Agent s názvy z protokolu MCP. Klikem přibude sloupec Člověk.

| | Agent | Člověk |
|---|---|---|
| Co uvidí | kontext, `tools/list`, `description` | obrazovka, `<label>`, `placeholder` |
| Co může udělat | `tools/call`, `inputSchema` | `<button>`, `<form>`, `disabled` |
| Kam se vrátí výsledek | tool result, `structuredContent` | toast, chybová hláška, empty state |

- „Kolem agentů teď vzniká celej obor. Harness engineering. Model je chytrej, ale sám nic nevidí a na nic nedosáhne. Harness je všechno kolem něj. Co uvidí. Co může udělat. A kam se vrátí výsledek.“
- *(klik)* „Co uvidí. Obrazovka, label, placeholder. Co může udělat. Tlačítko, formulář, a když nemůže, tak disabled. Kam se vrátí výsledek. Toast, chybová hláška, empty state.“
- „Tohle jsme dělali patnáct let. Jen pro jinou inteligenci. Frontend je harness pro lidskou inteligenci.“

**15:30 · Jeden řádek na serveru.** Vlevo nula zobrazení pozvánky, zůstane tam přes všechny tři obrazy. Vpravo `instrument(server, posthog, { collectFeedback: true })` a pod ním, co ten řádek změnil v `tools/list`: nástroj `get_meetup` dostal povinný argument `context` a přibyl nástroj `send_feedback`.

- „A teď obráceně. Příště Tomáš pošle pro návod svýho agenta. Ten se přes MCP zeptá rovnou našeho serveru a pozvánku vůbec neotevře. Podle webový analytiky byl v Brně klidnej večer.“
- „Měřit se to dá až na serveru. PostHog na to má SDK a je to jeden řádek. Ten řádek ale změní, co agent uvidí v tools/list. Každýmu nástroji přibude povinnej argument context. Agent do něj musí napsat, proč volá. A přibude nástroj send_feedback.“

**16:00 · Záměr agenta.** Skutečná událost `$mcp_tool_call` z lokálního běhu, řádek po řádku. Zvýrazněný je `$mcp_intent`.

- „Tohle zapsalo SDK. Klienta jsem si pro pódium naskriptoval sám, model by mi tu improvizoval. Událost je ale tak, jak ji SDK zachytilo.“
- „Nástroj get_meetup. Žádná chyba. Jedna milisekunda. Správná adresa. Podle všech čísel úspěch.“
- „A jeden řádek, kterej web nikdy neměl. Záměr. Na webu jsme ho hádali z kliků. Tady ho návštěvník napsal sám, protože ho o to požádalo schéma. Hledal vchod. Dostal adresu. Tu už Tomáš měl.“

**16:30 · Co agentovi chybělo.** Událost `$mcp_feedback` typu `missing_capability` a pod ní odpověď `get_meetup` po opravě, s přidaným polem `entrance_note`.

- „Přes send_feedback agent napsal, co mu chybělo. Typ missing_capability a jedna věta.“ *(Počkej, až si přečtou otázku.)* „Je to uživatelský testování, na který účastník přišel sám.“
- „Oprava je jedno pole v odpovědi. Jedna věta od Jany. Klíče má pořád ona. Agent teď aspoň ví, na kterej zvonek zazvonit.“ *(Ukaž na nulu.)* „Na webu mi návštěva nepřibyla. Tu nulu si zapamatujte. Budete ji vídat čím dál častěji.“

**16:58 · Sázím na vás.**

- „Schéma je formulář. Popis nástroje je label. Odpověď je obrazovka. Je to naše řemeslo, jen pro jinýho čtenáře.“
- „Adresa na pondělí to není. Je to jeden zvonek. Ale tady sedí lidi, kteří patnáct let stavěli věci, kterým musel rozumět člověk. Jestli tu adresu někdo najde, sázím spíš na vás než na autory webinářů.“

**17:25 · Kam mám v pondělí přijít?** Select z dema. V 17:35 ho rozbal. „Načítám…“ Pět vteřin ticha.

- „Empty state jsme odbývali vždycky. Na tomhle bych si dal záležet.“
- *(hlasatel, potichu dechovka)* „Kar se koná hned teď u baru. Leží tam kondolenční kniha; kdo zná adresu na pondělí, ať ji tam napíše. Nástup v pondělí v sedm. Místo bude upřesněno. Konec hlášení.“

Tma. „Načítám…“ zůstane svítit přes celý kar.

## Motivy, které se vracejí

| Motiv | Poprvé jako vtip | Podruhé v jiném významu |
|---|---|---|
| Místo bude upřesněno | úřední fráze v hlášení (blok 1) | jediná poctivá odpověď na pondělní otázku (blok 8) |
| Sto sekund | formát od Fireshipa (blok 2) | agent to stihl za dvaačtyřicet, dřív než životopis (bloky 4 a 7) |
| Empty state | odrážka, kterou jsme odbývali (blok 4) | řádek v tabulce harnessu a poslední obraz: „Načítám…“ (blok 8) |
| Cvak | smazání selectu (blok 4) | spoušť u fotek (blok 6), rozbalení posledního selectu (blok 8) |
| Kůň a koníček | čtyři ze sta a slovní hříčka (blok 6) | ručně psané CSS v sobotu (blok 7) |
| Klíče a zvonek | „Kterej z nich má klíče?“ (blok 8) | agent ví, na který zvonek zazvonit, klíče má pořád Jana (blok 8) |
| Webinář | co jsi dostal místo adresy (blok 6) | na koho nesázíš (blok 8) |
| Dolar | `$` v Sassu a v sazbě (blok 2) | předplatné, teče opačně (blok 5) |
| Kytky | Microsoft na pohřbu IE6 (blok 3) | e-mail o změně ceníku (blok 5) |

Poslední dva jsou první na škrt. Koníček nese tezi (frontend nezmizí, jen se jím přestane živit), takže ten se neškrtá. A nevysvětluje se: komu dojde, že v příběhu s traktorem možná není oráč, tomu to dojde cestou domů.

## Ověřeno a neověřeno

**Ověřeno 27. 11. 2026:**

- Zetor: ČTK 13. 7. 2026. Po 80 letech končí výroba traktorů v Brně a stěhuje se do Indie. Týká se 33 lidí, centrála a vývoj zůstávají. První tři traktory převzali zákazníci v březnu 1946, do dnešního areálu se firma přestěhovala v polovině 50. let.
- Pohřeb IE6: 4. 3. 2010, Denver, Aten Design Group, 80–100 lidí. Tým IE poslal květiny s kartou „Thanks for the good times, IE6…“.
- Stylovatelný select: Chrome a Edge od verze 135 (2025). Safari a Firefox před přednáškou zkontrolovat.
- Drůbežárna Prace: skutečná firma, v obecních hlášeních prodává kuřice a krmivo a vykupuje králičí kožky za 10 Kč.

**Ověřeno 28. 11. 2026:**

- Zetor, obě zprávy ČTK z 13. 7. 2026: „Ukončení výroby se dotkne 33 lidí.“ „Loni pro Zetor Tractors v Brně pracovalo 150 lidí.“ Většina strojů vzniká od roku 2020 v Indii ve spolupráci s firmou VST, vlastní motory a převodovky skončily v roce 2024. Zprávy neříkají, jestli těch 33 lidí dostane výpověď, proto na pódiu jen „dotkne se“. Líšeň nezmiňují.
- Koně: ČSÚ, Statistika & My 6/2011: „Koní bylo nejméně v roce 1995, a to pouze 4 % stavů z roku 1946.“ MZe, Situační a výhledová zpráva Koně 2022: k 31. 12. 2022 bylo v ústřední evidenci 101 887 koní, mezi využitím uvádí „rekreační ježdění a hobby“.
- PostHog SDK, čteno ze zdrojáků `@posthog/mcp` 1.8.2: `instrument(server, posthog, { collectFeedback: true })`. Argument `context` je povinný string doplněný do `inputSchema` každého nástroje, jeho výchozí popis začíná „A few words on why you are calling this tool“. Hodnota se ukládá jako `$mcp_intent`. Nástroj `send_feedback` má povinná pole `feedback_type` a `summary` a jeho volání vytvoří událost `$mcp_feedback`, ne `$mcp_tool_call`.
- Demo selectu: skutečný běh trval 41,8 s. Plátno ukazuje 42 s a blok 7 říká dvaačtyřicet sekund.

**Z hlavy, přeměřit:** JavaScript za deset dní v květnu 1995, IE6 2001–2014, proměnné s dolarem v Sassu kolem roku 2010, React květen 2013, left-pad březen 2016 a jedenáct řádků, tři podoby ARIA comboboxu, sto let debaty o brněnském nádraží, Líšeň jako adresa fabriky.

**Zbývá doplnit:** obě závorky v bloku 7. Jsou to jediná místa, která za tebe nikdo nenapíše.

## Na 15 minut

Pro patnáctiminutový slot přeskoč bloky 3 a 5, při rozbalování selectu vynech výčet položek a větu o nádraží. V osobním bloku si vyber jednu vzpomínku. Vynech Dead Internet Theory a první obraz s PostHogem. U zbylých dvou stačí: „Agent napsal, že hledá vchod. Dostal adresu. Tu už Tomáš měl.“ Klik. „Řekl si o zvonek, tak jsme přidali jedno pole. Na webu mi návštěva nepřibyla.“ Tabulku harnessu nevynechávej.

## Zdroje

- https://www.ceskenoviny.cz/zpravy/zetor-po-80-letech-ukoncuje-vyrob-traktoru-v-brne/2850350
- https://ct24.ceskatelevize.cz/clanek/regiony/jihomoravsky-kraj/zetor-tractors-ukoncuje-vyrobu-traktoru-v-cesku-presune-se-do-indie-375512
- https://www.computerworld.com/article/2762965/mourners-eulogize-ie6-at-funeral-for-aged-browser.html
- https://www.theregister.com/2010/03/05/microsoft_sends_flowers_to_ie6_funeral/
- https://developer.chrome.com/blog/a-customizable-select
- https://bzenec.cz/wp-content/uploads/2024/08/HLASENI-27082024.pdf
- https://thelastboringslide.com/
- https://csu.gov.cz/docs/107508/2e973bcb-5087-8aca-b0d3-1a2c5a7ac02e/1804110636_37.pdf
- https://mze.gov.cz/public/portal/mze/-q382471---7fafxJeX/situacni-a-vyhledova-zprava-kone-2022
- https://www.npmjs.com/package/@posthog/mcp/v/1.8.2
- Původ teorie a rozhovor s autorem příspěvku z fóra Agora Road popisuje Kaitlyn Tiffany. [The Atlantic, 31. srpna 2021](https://www.theatlantic.com/technology/archive/2021/08/dead-internet-theory-wrong-but-feels-true/619937/)
- PostHog popisuje událost `$mcp_tool_call`, zobrazení volání v Sessions a hlášení `missing_capability` přes volitelný nástroj `send_feedback`. [Přehled MCP Analytics](https://posthog.com/docs/mcp-analytics) · [Sessions](https://posthog.com/docs/mcp-analytics/surfaces/web-app) · [Missing capabilities](https://posthog.com/docs/mcp-analytics/missing-capability)
- Příklad z praxe pro diskusi po přednášce. Podle PostHogu v listopadu 2026 přes MCP probíhala skoro polovina toho, co lidé v jeho produktu vytvořili nebo změnili. [PostHog, 17. listopadu 2026](https://posthog.com/blog/accidentally-launched-new-ui)
