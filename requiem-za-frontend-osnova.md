# Requiem za frontend — časovaná osnova (v3)

Plánovaný čas 19:50, se smíchem a tichem kolem 21 minut. Večer je pořad rozloučení o třech částech. Nejdelší je vzpomínka, nejkratší posmrtný život.

| Část | Čas | Kapitoly | Otázka |
|---|---|---|---|
| I · Vzpomínka na zesnulého | 0:00–8:22 | 1–4 | Co nám frontend dal a co s ním umřelo? |
| II · Čtení závěti | 8:22–16:44 | 5–7 | Kdo ho zdědí a jak se o dědice postarat? |
| III · Posmrtný život | 16:44–19:50 | 8–9 | Budou ho lidi s Neuralinkem ještě potřebovat? |

Repliky jsou stejné jako v okně řečníka. Kdyby se rozešly, platí soubory v `notes/*.md`. V hranatých závorkách je všechno, co musí být tvoje a pravdivé.

## Verze u piva

**I · Vzpomínka na zesnulého**

1. Frontend umřel. Narodil se v roce 1991 do devadesátek se standardem HTML, ve čtyřech dostal JavaScript za deset dní, přežil Internet Explorer 6 a zanechal po sobě jen dluhy. Technické.
2. Kondolence chodí z celého světa.
3. Patnáct let jsme byli lidský překladače z Figmy do kódu. Pak PM a designér otevřeli agenta a pozvánka do Figmy nepřišla. A jedna po druhé expirovaly i všechny naše výmluvy — až k té poslední: „Jeden člověk místo pěti.“ Stavět mě nikdy nebavilo víc. Jenže poznat, že je frontend špatně, trvá pořád deset let, a těch deset let už nikdo nezaplatí.

**II · Čtení závěti**

4. Nic z toho se nestalo poprvé. Oráč mohl ukázat přes pole na fabriku. Náš traktor má fabriku taky, v San Franciscu. Kurz na traktoristu udělalo dvacet lidí a traktory byly tři. Z koně se stal koníček.
5. Závěť: technický dluh pozůstalým, `node_modules` obci a všechny uživatele tomu, kdo se o ně postará po něm. Jméno dědice zesnulý nevyplnil, pole nebylo required. Podle Dead Internet Theory to člověk nebude: boti loni udělali 53 % provozu webu. A to jméno chodilo třicet let v každé hlavičce. User-Agent.
6. Dědic už sedí u stolu. Skoro polovina všeho, co lidi v PostHogu vytvoří nebo změní, jde přes MCP. Frontend nahrazuje frontend pro agenty.
7. Kůň táhl pluh v postroji, anglicky harness. Agent taky potřebuje harness: co uvidí, co může udělat, kam se vrátí výsledek. Pro lidi jsme tomu patnáct let říkali frontend. Harness pro člověka musel lahodit oku. Harness pro agenta chce čistý Markdown, dobře navržené rozhraní a explicitní chybové hlášky. Popis nástroje je label a chyba nástroje je chybová hláška.
8. Agent pozvánku neotevře, takže webová analytika hlásí nulu. Jeden řádek `instrument()` přidá každému nástroji povinný argument `context` a k tomu nástroj `send_feedback`. PostHog MCP Analytics pak má agentní dvojče session replay, error trackingu, heatmap i průzkumů.
9. Agent ale musí nejdřív najít dveře. isitagentready.com je Lighthouse pro agenty. MCP Server Card nebo API Catalog mělo letos na jaře méně než patnáct z dvou set tisíc nejnavštěvovanějších domén. Rozvrh na pondělí má pět bodů.

**III · Posmrtný život**

10. Agent udělá práci a člověk se na ni přijde podívat. Očima. Do PostHogu se tak za jeden týden vrátilo asi 40 000 lidí.
11. Neuralink dostane z mozku ven jedenáct bitů za vteřinu, zhruba tolik co myš. Do mozku zatím neposlal nic, a to je ten mnohem těžší směr. Oko zvládne asi deset milionů. V jeho měřítku je Neuralink menší než pixel. A i Blindsight má do mozku posílat obraz z kamery nebo obrazovky. Takže i lidi s Neuralinkem budou koukat na pixely. Na naše divy.
12. Příštích pět až deset let budeme s AI mluvit přes cokoliv, co nám svítí do očí. Širší dálnici do mozku jen tak nepostaví ani superinteligence. A ty pixely bude muset někdo navrhnout.
13. Oprava hlášení: frontend nezemřel, pouze se stěhuje. Pro agenty na MCP server, pro lidi dva centimetry před oči. Místo bylo upřesněno.

## Oblouk večera

- **Vzpomínka** odpoví, co umřelo: placená role lidského překladače z Figmy do kódu a postupná expirovanost všech našich výmluv. Schopnost poznat, že je produkt nebo architektura špatně, neumřela. Jen ji už nikdo nezaplatí. Část končí ve tmě, jen ty a sál.
- **Čtení závěti** odpoví, kdo to zdědí. Po traktoru a koni se přečte závěť s nevyplněným dědicem, Dead Internet Theory ho dohledá a jméno stálo celou dobu v hlavičce User-Agent: agenti přes MCP. Agent je jen jiný čtenář, takže se o něj staráme stejným řemeslem. Popis nástroje píšeme jako label a chybu jako chybovou hlášku. PostHog MCP Analytics nám dá uživatelský výzkum a isitagentready.com Lighthouse. Rozvrh na pondělí odpoví na otázku, na kterou dojel traktor.
- **Posmrtný život** odpoví, jestli frontend potřebují i lidi. Agent udělá práci, ale podívat se na ni přijde člověk, a to očima. Neuralink je do mozku na nule, oko na deseti milionech. Frontend se proto stěhuje před oči a oprava hlášení to oznámí celé obci.

## Osnova

### Část I · 0:00–8:22 · Vzpomínka na zesnulého

#### 1 · 0:00–0:28 · Hlášení místního rozhlasu

**Scéna.** Než začneš, svítí titul a pak pořad rozloučení: karta se třemi částmi večera, první část má červenou značku. Stejná karta otevře i druhou a třetí část, takže sál vždycky ví, kde je. Na rukávu můžeš mít černou pásku. S prvním slovem hlášení tma a osm vteřin znělky. Pak se rozsvítí parte. Jediná věta na něm, kterou nečteš nahlas: „Zemřel tiše, obklopen svými závislostmi.“ Mluvíš hlasem pána, který má ve středu službu na obecním úřadě.

- „Je [skutečný den a datum] a posloucháte hlášení místního rozhlasu.“
- „Vážení spoluobčané, s lítostí oznamujeme, že nás po dlouhé a těžké migraci navždy opustil frontend. Poslední rozloučení se koná dnes v [čas, místo]. Rekvalifikační kurz pro pozůstalé začíná v pondělí. Místo bude upřesněno.“ *(Větu o místě zdůrazni. Na konci večera ji opravíš.)*

Převzato od Fireshipa: úvod The Code Report („It is [datum] and you're watching…“).

#### 2 · 0:28–3:24 · Život zesnulého za sto sekund

**Scéna.** Rovnou zrození v roce 1991 (`<html> 1991`, standard HTML, 18 tagů) a v rohu odpočet 100 → 0. Na každou vzpomínku jeden obraz. Jediná rychlá pasáž večera.

- *(Vlastním hlasem.)* „Vážení pozůstalí. Vím, že mnozí z vás měli k zesnulému blízko. Někteří ho máte dodnes v titulku na LinkedInu.“
- „Rozloučení má tři části, program jste viděli na začátku. Nejdřív zavzpomínáme, co nám zesnulý dal. Pak přečteme závěť a uvidíme, kdo to po něm zdědí. A nakonec se podíváme, jestli existuje posmrtný život.“
- „Jak se sluší, připomeneme si život zesnulého. Mám na to sto sekund. Formát jsem ukradl Fireshipovi. Kdyby se ptal, vygeneroval to agent.“
- „Narodil se v roce 1991, přímo do skvělých devadesátek, se standardem HTML. Osmnáct tagů, žádný CSS, žádný JavaScript — a svět se zbláznil.“
- „Ve čtyřech dostal JavaScript. Trvalo to deset dní a je to dodnes poznat.“
- „V dětství byla jeho nejoblíbenější hračkou průhledný GIF.“ *(Plátno je prázdné. Zeptej se sálu: „Tuší někdo, proč měl zesnulý v tom dětství tak v oblibě neviditelné GIFy 1×1 pixel?“)*
  - *Pokud ví:* „Wow, tak to jsem rád, že je tady tolik lidí s intimní znalostí všech vrtochů zesnulého.“ 😂
  - *Pokud neví:* „No to nevadí, pak se optejte kolegů — tohle je vlastně docela intimní téma z raného věku zemřelého, nevhodné pro veřejné publikum. Jak se říká, o mrtvých jenom v dobrém.“ 😂 *(Ten pixel se vrátí ve třetí části.)*
- *(Vnořené `<table>`.)* „Z těch GIFů pak stavěl takovéhle nádherné tabulky.“
- *(1:25 · XMLHttpRequest)* „V osmi se naučil mluvit se serverem potají. Přišel XMLHttpRequest — stránka se najednou nemusela celá přenačítat a zrodil se AJAX. A jak už to u něj bývá: jmenuje se XML, ale posílali jsme přes něj JSON. A vymyslel ho Microsoft pro Outlook.“
- „V deseti potkal Internet Explorer 6. Vydrželi spolu devět let. Nebyl to zdravý vztah.“
- *(Věnec se stuhou „Thanks for the good times, IE6.“)* „Pohřeb už jsme jednou měli. Čtvrtého března 2010 pohřbili v Denveru Internet Explorer 6. Rakev, řečníci, asi sto lidí. Microsoft poslal květiny. Umřel na následky pracovního úrazu.“ „Tenkrát jsme se smáli. Umřel nástroj a řemeslníci šli na pivo.“
- „V pubertě chodil s Backbonem, Angularem a Emberem. S každým to bylo navždy.“ *(Klik. Všechna tři srdce puknou.)* „Nakonec našel pravou lásku v Reactu.“
- „S Reactem to nebylo hned jednoduché. Frontend začal najednou psát HTML v JavaScriptu a z toho rodiče neměli radost.“
- „V pětadvaceti mu někdo smazal jedenáct řádků a spadla půlka internetu.“
- „Přibral.“ *(node_modules)*
- „Po třicítce se odstěhoval zpátky na server. K rodičům.“
- *(2:35)* „Pak vstoupil do armády a bohužel tragicky a nečekaně skonal.“ Klip z Tropic Thunder se spustí sám a trvá 27 vteřin.
- „Zemřel letos, ve věku pětatřiceti let. Majetek nezanechal. Jen dluhy. Technické.“
- *(Nech na plátně pozůstalost a obrať se k sálu.)* „Tady na plátně jsme z Angularu přešli na React jedním kliknutím. V práci ten přepis živil pětičlennej tým celej rok. A nebyli jsme jen programátoři.“

#### 3 · 3:24–4:04 · Kondolence

**Scéna.** Nejdřív graf poklesu bez popisku — až na kliknutí se odkryje titulek „Monthly StackOverflow Posts (incl. deleted) over time“. Pak kondolenční kniha: oblak 45 původních příspěvků z X v angličtině, nakreslených jako jejich embedy, s profilovými fotkami. Každým klikem z oblaku vyletí doprostřed jeden ze tří, které překládáš, a předchozí zaletí zpátky.

- *(3:24 · Graf bez popisku)* „Než otevřeme kondolenční knihu, jedna malá hádanka. Co myslíte, že je tohle za graf?“ *(Nech sál hádat, pak klikni.)*
- *(3:36 · Odhalení popisku)* „Počet příspěvků na Stack Overflow za měsíc. Takhle v reálným čase vypadá pohřeb celýho jednoho rituálu. A nejsem v tom sám.“
- *(3:46 · Oblak)* „Kondolence chodí z celého světa.“
- *(3:50 · Vyletí Bromley)* „Michael Bromley se ptá: Znáte ta videa, kde japonský truhlář trpělivě a pečlivě něco vyrábí? Budou jednou videa, kde se díváte, jak někdo trpělivě a pečlivě píše malý program?“
- *(3:55 · Arcanist)* „Arcanist vzpomíná: Otevřít Stack Overflow. Najít člověka s přesně mým problémem. Nadšeně zkusit jeho řešení. Nefunguje. Trochu ho upravit. A když to konečně jede, připadat si jako génius. AI mi dává odpovědi. Stack Overflow mi dával cestu.“ 😂
- *(4:00 · Tornhill)* „A Adam Tornhill píše, že psaní kódu zabíralo už před AI jen pět procent pracovního týdne. Tak proč nám tolik chybí? Asi proto, že agenti převzali nepoměrně zábavnou část.“ *(Jeho příspěvek pokračuje větou, že jemu samotnému psaní kódu vlastně nechybí. Hodí se do diskuse.)*
#### 4 · 4:04–8:22 · Smrt poslíčka z Figmy

**a) Ruce (0:18)**

- *(Zvedni vlastní ruku.)* „Kdo z vás letos otevřel Figmu a přepsal ji do kódu? … Kdo u toho řešil, že se to na mobilu rozpadá? … A kdo za to dostal zaplaceno? Děkuju. Patnáct let jsme nebyli jen programátoři. Byli jsme lidský překladače.“

**b) Lidská inference kódu a zkratka (1:15)**

**Scéna.** Štafeta se čtyřmi stanicemi (`PM → Designér → Frontend → Produkce`). Pod stanicí Frontend svítí, co ten překlad v reálu zaplatil. Klikem se přes Frontend vykreslí šipka `PM / Designér + Agent → rovnou PR`, stanice Frontend dostane razítko `VYNECHÁNO` a dole zůstane jen věta „Pozvánka do Figmy nepřišla.“

- *(4:22 · Štafeta)* „Takhle vypadala naše štafeta. Produkt napsal zadání. Designér ho nakreslil do Figmy. A my jsme byli ten člověk uprostřed, co Figmu přeložil do prohlížeče.“
- „Každej předávací uzel byl placená práce. Posuň to o čtyři pixely doleva — kuchyň. Na Safari to ujíždí — dvoje rovnátka. Čekáme na Design System verze tři — Octavia kombi. A když firma po čtyřech letech přepisovala aplikaci z Angularu do Reactu, zaplatilo to pět hypoték.“
- *(5:07 · Zkratka, cvak)* „A pak se stalo něco, co nikdo z nás nečekal. Nevyhodili nás, protože bychom zapomněli CSS.“ „Designér si otevřel agenta a z prototypu udělal rovnou pull request. Produktovej manažer přes víkend postavil interní nástroj dřív, než jsme v pondělí stihli otevřít Jiru.“
- „Nikdo nám neřekl, že jsme zbyteční. Prostě nám přestaly chodit pozvánky do Figmy.“ *(Krátká pauza.)* „A tak jsme si v kuchyňce začali vyrábět pojistku proti výpovědi.“

**c) Pojistka proti výpovědi · 2023–2026 (1:45)**

**Scéna.** Úřední listina „Pět věcí, které nás měly zachránit“. Každým klikem přibude další výmluva a na ni dopadne razítko.

| Rok | Výmluva | Doklad | Razítko |
|---|---|---|---|
| 2023 | „Je to jen chytřejší autocomplete.“ | Neumí ani vycentrovat div. | EXPIROVÁNO |
| 2024 | „Velký codebase a migraci nezvládne.“ | OpenClaw: Lit → Solid, ~600 PR, kontrola obden (`@steipete`) | EXPIROVÁNO |
| 2025 | „Nemá vkus ani design systém.“ | `shadcn`: nechte agenta postavit celou knihovnu komponent | EXPIROVÁNO |
| Jaro 2026 | „Někdo to přece musí reviewovat!“ | * jeden člověk místo pěti | PLATÍ* |
| Podzim 2026 | „To se týká juniorů. Já jsem senior.“ | A odkud za pět let přijdou noví senioři? | DOČASNĚ |

- *(5:37)* „První pojistka z roku dvacet tři: Je to jen chytřejší autocomplete. Neumí ani vycentrovat div. Pamatujete, jak jsme si posílali screenshoty rozbitých tlačítek a smáli se? Dneska to působí jak vtip z minulýho století.“
- *(5:57)* „Rok nato jsme couvli o krok dozadu: Fajn, tlačítko umí, ale velkej produkční codebase a migraci nezvládne. Pamatujete ten přepis z Angularu do Reactu, co živil pět lidí celej rok? Peter Steinberger nechal letos agenta převést celej webovej frontend OpenClaw z Lit na Solid. Zhruba šest set pull requestů. Nahlížel do toho obden.“
- *(6:22)* „Tak jsme řekli: Dobře, kód napíše, ale nemá vkus, design systém ani cit pro rozhraní. A dneska autor nejpopulárnější knihovny komponent na světě — shadcn — rovnou píše: nechte si od agenta postavit celou knihovnu komponent. I s tím vaším design systémem.“
- *(6:42)* „Tady se na chvíli zastavme. Protože tahle výmluva ze začátku roku je poprvé pravda! Někdo to přece musí zkontrolovat a hlídat architekturu. Platí. Jen má dole malou hvězdičku. Jeden člověk místo pěti.“
- *(7:02)* „A poslední výmluva, kterou si říkáme teď na podzim. To se týká juniorů. Já jsem senior. Dobře. Jenže jak jste se stali seniorem vy? Tím, že vám někdo zaplatil deset let juniorních chyb. Deset let přepisování Figmy a hádání se v code review. A teď mi řekněte: odkud za pět let přijdou noví senioři?“

**d) Příčina úmrtí (0:35)**

**Scéna.** Tmavě zelené plátno: „Skutečná příčina úmrtí — Kód přestal být vzácný. Platili nás za překlad. Ne za úsudek.“

- *(7:22–7:47)* „Tohle je skutečná příčina úmrtí. Ne že by umřel JavaScript. Kód jen přestal být vzácnej.“
- „Patnáct let nám platili za překlad. Z hlavy do Figmy, z Figmy do kódu, z jednoho frameworku do druhýho. Když byl překlad drahej, potřebovali jste celý týmy překladačů. Když stojí pár korun a jeden člověk jich uřídí pět, celá profese se přepočítá.“
- „Mám dobrou a špatnou zprávu. Je to jedna a tatáž.“

**e) Jen ty a sál (0:35)**

**Scéna.** Plátno zhasne a zůstaneš jen ty. Změnu tónu ohlásí tma, ne věta.

- *(7:47, tma.)* „Stavění softwaru mě nikdy nebavilo víc.“ [TVOJE A PRAVDIVÉ, deset vteřin. Jedna věc, kterou jsi díky agentovi opravdu postavil. Pracovní verze: „Za poslední měsíc jsem postavil tři věci, které jsem roky nosil v hlavě. Jednu používá přesně jeden člověk. Lepšího klienta jsem neměl.“]
- „Jako člověk, který staví software, z toho mám radost. Jako člověk, který se tím živil, cítím ztrátu. Obojí je pravda a navzájem se to nevyruší. Zkoušel jsem to.“
- „Kus naší práce bylo posouvání pixelů a přepisování Figmy. To ať si agent nechá. Jenže přesně v těch samých hodinách jsme se naučili poznat, kdy produkt drhne a kdy architektura spadne.“ *(Pauza.)* „Agent dneska přepíše celý frontend za víkend. Poznat, že je špatně, trvá pořád deset let. A těch deset let už nikdo nezaplatí.“

### Část II · 8:22–16:44 · Čtení závěti

#### 5 · 8:22–11:02 · Traktor

**Scéna.** Pořad rozloučení se posune na druhou část. Pak pole, oráč s koněm, na obzoru tečka. Celou kapitolu se traktor blíží a dojede přesně na otázku.

- *(Rozsviť a změň tón.)* „Po smuteční řeči přichází čtení závěti. Kdo to po zesnulém zdědí? Podívejme se, jak to dopadlo minule.“
- „Nic z toho se nestalo poprvé. Jen se to poprvé stalo lidem s MacBookem.“
- „Jsme v Brně, takže ten traktor má jméno. První tři Zetory odevzdala Zbrojovka v březnu 1946.“
- „Oráč, kterému ten traktor vzal práci, měl jednu věc, kterou my nemáme. Mohl ukázat přes pole a říct si: v pondělí to zkusím tam. Ve fabrice, která ty traktory dělá.“ *(Krátká pauza.)* „Náš traktor má fabriku taky. V San Franciscu.“
- Delší verze, před San Franciskem: „Mimochodem, Zetor letos v červenci oznámil, že po osmdesáti letech končí s výrobou traktorů v Brně a stěhuje ji do Indie. Oráčova adresa vydržela osmdesát let. Ta naše pětatřicet.“

**Dvě fotky** (ilustrační, vytvořené pomocí AI)

- „Představte si kurz pro traktoristy. Dvacet absolventů, řidičák dostali všichni.“ *(Prohlédni si skupinu s nimi.)* „Úspěšnost kurzu: sto procent.“
- *(cvak, stejný záběr, zbyli tři lidé a mezi nimi prázdno. Pět vteřin ticha.)* „Traktory byly tři.“ „Dneska se ten kurz jmenuje AI pro vývojáře. Řidičák má každý v tomhle sále.“
- *(Podle nálady.)* „Tu fotku mimochodem udělala AI. Dřív bych na ni potřeboval fotografa a dvacet komparzistů.“

**Otázka**

- „Všem, kdo mi říkají, že AI vytvoří nové profese, věřím, protože jsem od přírody optimista. Jen mám jednu praktickou otázku.“ *(Pauza, klik.)* „Fajn. Kam mám v pondělí přijít?“ *(Traktor dojede.)*
- „Oráč dostal adresu. Já zatím jen pozvánku na webinář.“ 😂 „Do konce večera vám zkusím odpovědět. Ale nejdřív kůň.“

**Kůň**

- „A ještě jeden účastník, na kterého se zapomíná. Kůň.“ *(Houpací kůň.)* „Kůň po příjezdu traktoru nevymřel.“
- „Statistici to spočítali. V roce 1995 zbyla v Česku čtyři procenta koní z roku 1946. Čtyři ze sta.“ *(Ticho.)*
- „Dneska jich je zase přes sto tisíc. Ministerstvo zemědělství u nich jako využití uvádí rekreační ježdění a hobby. Z koně se stal koníček.“
- [TVOJE A PRAVDIVÉ. Něco, co jsi nedávno napsal ručně jen pro radost. Pracovní verze: „V sobotu jsem si ručně napsal animaci v CSS. Čtyři hodiny, bez agenta, nejhezčí odpoledne za půl roku. Vyfakturovat by to nešlo.“] „Mám koníčka.“

#### 6 · 11:02–14:02 · Postroj pro dědice

**11:02 · Závěť.** List ze stejného spisu jako pořad rozloučení: „Poslední vůle“, preambule „Já, Frontend, při plném vědomí a obklopen svými závislostmi, odkazuji:“ a tři body. Technický dluh pozůstalým, rovným dílem. Složku `node_modules` obci. Všechny své uživatele tomu, kdo se o ně postará po mně. Pod třetím bodem je formulářové pole „Jméno dědice“ a v něm jen bliká kurzor. Dole podpis „Frontend, v. r.“

- *(Úředním hlasem notáře, čti z plátna.)* „Tolik minule. Teď závěť našeho zesnulého.“
- „Já, Frontend, při plném vědomí a obklopen svými závislostmi, odkazuji. Za prvé. Technický dluh pozůstalým, rovným dílem.“ *(Zvedni oči do sálu.)* „To jste vy. Upřímnou soustrast.“ 😂
- „Za druhé. Složku node_modules obci. Odvoz si obec zajistí sama.“
- „Za třetí. Všechny své uživatele tomu, kdo se o ně postará po mně.“ *(Ukaž na prázdné pole.)* „Jméno dědice chybí. To pole nebylo required.“ 😂
- *(Zase vlastním hlasem.)* „Takže dědice musíme dohledat.“

**11:24 · Šetření o dědici.** Stejná závěť. Vedle prázdného pole přibude úřední záznam: „Šetření o dědici · Dead Internet Theory“ a pruh provozu webu v roce 2025, boti 53 %, lidé 47 %.

- „Notář má na hledání dědiců jednu teorii. Dead Internet Theory. Že internet je po smrti už dávno a za tím ruchem na webu jsou hlavně boti, co si píšou mezi sebou.“
- *(Ukaž na pruh.)* „Bývala to konspirace. Loni už boti udělali třiapadesát procent provozu na webu. Lidi jsou v menšině.“ *(Pauza.)* „A hlavní uživatelé našich webů a API už nebudou lidi. Budou to agenti.“
- Volitelně: „Sam Altman loni v září napsal, že tu teorii nikdy nebral vážně, ale že účtů, který řídí LLM, je teď fakt hodně. Od člověka, kterej je vyrábí, je to skoro přiznání.“ 😂

**11:44 · Jméno dědice.** Do pole se písmeno po písmenu dopíše `User-Agent`. „Agent“ je červeně.

- „Zesnulý to jméno ostatně znal celou dobu. Třicet let mu chodilo v každý hlavičce. User-Agent.“ 😂
- „Tak specifikace HTTP říká klientovi, kterej posílá request. Jako příklad uvádí prohlížeče, editory a roboty. Už v šestadevadesátým. Jen jsme vždycky čekali, že za tím agentem sedí člověk.“

**11:56 · Dědic na návštěvě.** Dvousloupcový řez. Vlevo ztlumená stránka s pozvánkou na dnešní sraz (`sraz.brno/pozvanka`, červený štítek `0 návštěv`, Janina věta „Hlavní vchod je zamčený. Zezadu přes dvůr.“). Vpravo tmavý panel Tomášova agenta ze šaliny: dotaz na sraz, náraz na `cookie-wall` a 412 `<div>`, žádný MCP server, výsledek „Adresa je Dvorní 3. Kudy dovnitř jsem nenašel.“

- „A takhle vypadá, když dědic přijde na návštěvu. Pozvánka na dnešní sraz. Jana na ni napsala, kudy dovnitř.“ *(Ukaž vlevo.)* „Ladili jsme ji dva týdny. Neotevřel ji nikdo.“
- *(Ukaž vpravo.)* „Tomáš se totiž ze šaliny zeptal svýho agenta a na stránku přišel on. Nezajímal ho layout, animace ani typografie. Narazil na cookie lištu a změť divů — a Tomáš skončil u zamčenýho vchodu.“
- „Dědic přišel. Jen jsme mu na to nic nepřipravili.“

**12:12 · Dědic už sedí u stolu.** Obří červená ½, nad ní „skoro“, vedle citát z blogu PostHogu.

- „Zní to jako vtip o budoucnosti. Jenže dědic už sedí u stolu.“ *(Ukaž na zlomek.)* „PostHog v listopadu napsal, že skoro polovina všeho, co lidi v jejich produktu vytvoří nebo změní, už jde přes MCP. Ne přes jejich krásný UI. Přes MCP. A oni to ještě podporujou.“
- „Kdo by MCP neznal: je to protokol, přes kterej agent zjistí, jaký nástroje máte, a zavolá je. Takže co nahrazuje frontend? Frontend pro agenty.“

**12:34 · Harness.** Tabulka se třemi řádky. Nejdřív svítí jen sloupec Agent s názvy z protokolu MCP. Klikem přibude sloupec Člověk.

| | Agent | Člověk |
|---|---|---|
| Co uvidí | kontext, `tools/list`, `description` | obrazovka, `<label>`, `placeholder` |
| Co může udělat | `tools/call`, `inputSchema` | `<button>`, `<form>`, `disabled` |
| Kam se vrátí výsledek | tool result, `structuredContent` | toast, chybová hláška, empty state |

- „Vzpomínáte na koně? Táhl pluh v postroji. Anglicky se postroji říká harness. A přesně tak se dneska jmenuje celej obor kolem agentů. Harness engineering.“
- „Model je chytrej, ale sám nic nevidí a na nic nedosáhne. Harness je všechno kolem něj. Co uvidí. Co může udělat. A kam se vrátí výsledek.“
- *(Klik.)* „Co uvidí. Obrazovka, label, placeholder. Co může udělat. Tlačítko, formulář, a když nemůže, tak disabled. Kam se vrátí výsledek. Toast, chybová hláška, empty state.“
- „Tohle jsme dělali patnáct let. Jen pro jinou inteligenci. Frontend je harness pro lidskou inteligenci.“

**13:17 · Komu má lahodit?** Jedna pozvánka ve dvou postrojích. Vlevo „Dřív · harness pro člověka · UI“: vyleštěná kartička s přechodem, sluncem a svítícím tlačítkem, pod ní „Vyžadoval: lahodit oku“. Vpravo „Dnes · harness pro agenta“: tatáž pozvánka jako zdroják v Markdownu, pod ním „Vyžaduje: čistý Markdown, dobře navržené rozhraní, explicitní chybové hlášky“.

- „Jen se změnilo, komu ten postroj musí lahodit.“ *(Ukaž vlevo.)* „Harness pro člověka, naše UI, musel lahodit oku. Layout, typografie, animace. Patnáct let jsme leštili pixely.“
- *(Ukaž vpravo.)* „Agent oči nemá. Jeho harness chce tři jiný věci. Čistě napsanej Markdown. Dobře navržený interfacy. A explicitní chybový hlášky.“ *(Pauza.)* „Je to stejná pozvánka. Jen bez těch čtyř set dvanácti divů.“ 😂

**13:37 · Popis nástroje je label.** Dvě karty nástroje `get_meetup`, jak je agent přečte v `tools/list`. Kód se nemění, jen texty.

| | Před | Po |
|---|---|---|
| `description` | „Vrátí sraz.“ | „Místo, čas a vchod srazu. Použij, když se někdo ptá, kam a kudy přijít.“ |
| `isError: true` | „Nenalezeno.“ | „Sraz 42 neexistuje. Zavolej list_meetups a vyber ho podle data.“ |

- „Jak vypadá dobrej harness v praxi? Úplně jako dobrej formulář.“ *(Ukaž vlevo.)* „Tohle je label, kterej jen řekne, jak se pole jmenuje. A chybová hláška ‚Nenalezeno‘. Agent pak hádá, stejně jako člověk.“
- *(Ukaž vpravo.)* „Dobrej popis řekne, kdy mě použít. A dobrá chyba řekne, co dál. Přesně to, co jste patnáct let psali pod formuláře.“

#### 7 · 14:02–16:44 · Uživatelský výzkum pro agenty

**14:02 · Jeden řádek na serveru.** Vlevo nula zobrazení pozvánky, zůstane tam přes všechny tři obrazy. Vpravo `instrument(server, posthog, { collectFeedback: true })` a pod ním, co ten řádek změnil v `tools/list`: nástroj `get_meetup` dostal povinný argument `context` a přibyl nástroj `send_feedback`.

- „A jak poznáte, jestli ten label funguje? U lidí jste to měřili. Příště Tomáš pošle pro návod svýho agenta. Ten se přes MCP zeptá rovnou našeho serveru a pozvánku vůbec neotevře. Podle webový analytiky byl v Brně klidnej večer.“
- „Měřit se to dá až na serveru. PostHog na to má SDK a je to jeden řádek. Ten řádek ale změní, co agent uvidí v tools/list. Každýmu nástroji přibude povinnej argument context. Agent do něj musí napsat, proč volá. A přibude nástroj send_feedback.“

**14:30 · Záměr agenta.** Skutečná událost `$mcp_tool_call` z lokálního běhu, řádek po řádku. Zvýrazněný je `$mcp_intent`.

- „Tohle zapsalo SDK. Klienta jsem si pro pódium naskriptoval sám, model by mi tu improvizoval. Událost je ale tak, jak ji SDK zachytilo.“
- „Nástroj get_meetup. Žádná chyba. Jedna milisekunda. Správná adresa. Podle všech čísel úspěch.“
- „A jeden řádek, kterej web nikdy neměl. Záměr. Na webu jsme ho hádali z kliků. Tady ho návštěvník napsal sám, protože ho o to požádalo schéma. Hledal vchod. Dostal adresu. Tu už Tomáš měl.“

**14:58 · Co agentovi chybělo.** Událost `$mcp_feedback` typu `missing_capability` a pod ní odpověď `get_meetup` po opravě, s přidaným polem `entrance_note`.

- „Přes send_feedback agent napsal, co mu chybělo. Typ missing_capability a jedna věta.“ *(Počkej, až si přečtou otázku.)* „Je to uživatelský testování, na který účastník přišel sám.“
- „Oprava je jedno pole v odpovědi. Jedna věta od Jany. Dveře pořád otvírá člověk. Agent teď aspoň ví, na kterej zvonek zazvonit.“ *(Ukaž na nulu.)* „Na webu mi návštěva nepřibyla. Tu nulu si zapamatujte. Budete ji vídat čím dál častěji.“

**15:25 · PostHog MCP Analytics.** Vlevo co znáte z webové analytiky, vpravo záložky webové aplikace MCP Analytics. Levý sloupec je přirovnání, ne funkce MCP Analytics.

| Web · lidé | MCP · agenti |
|---|---|
| Session replay | Sessions: cesta agenta po nástrojích, se záměrem u každého kroku |
| Error tracking | Tool quality: chybovost, latence a jak nástroj selhává |
| Heatmapy | Intent clustering: co agenti chtěli, seskupené do témat (podle dokumentace se teprve zavádí) |
| Průzkumy | Missing capabilities: co chtěli a nedostali |

- „Kolem toho má PostHog celou aplikaci. A skoro všechno, co znáte z webový analytiky, tam má agentní dvojče.“ *(Ukazuj po řádcích.)*
- „Session replay se tu jmenuje Sessions. Otevřete jednoho agenta a čtete jeho cestu po nástrojích, se záměrem u každýho kroku. Místo error trackingu je Tool quality: chybovost, latence a jak který nástroj selhává. Z heatmap jsme hádali, co lidi chtěli. Tady to agent napíše sám a Intent clustering to seskupí do témat. A místo průzkumů jsou Missing capabilities. Co agenti chtěli a nedostali. Je to jedinej uživatel, kterej ten dotazník opravdu vyplní.“

**15:52 · isitagentready.com.** Vlevo karta jako report z Lighthouse s pěti kategoriemi podle webu, bez skóre. Vpravo číslo „< 15“ z Cloudflare Radaru a pod ním QR kód na https://isitagentready.com/, ať si to sál může pustit hned.

| Kategorie | Co kontroluje |
|---|---|
| Discoverability | robots.txt, sitemap.xml, Link headers |
| Content Accessibility | Markdown pro agenty |
| Bot Access Control | pravidla pro AI boty, Content Signals, Web Bot Auth |
| Protocol Discovery | MCP Server Card, Agent Skills, WebMCP, API Catalog, OAuth |
| Commerce | x402, UCP, ACP (do skóre se zatím nepočítá) |

- „Náš agent hledal vchod. Jenže nejdřív musí vůbec najít dveře.“ *(Ukaž adresu.)* „Cloudflare na to letos pustil isitagentready.com. Je to Lighthouse pro agenty.“
- „Lighthouse nás naučil hlídat výkon a přístupnost. Tohle projede robots.txt a sitemapu, jestli umíte poslat stránku jako Markdown, jaká máte pravidla pro AI boty, jestli máte MCP Server Card, Agent Skills a WebMCP. A dokonce, jestli u vás agent může zaplatit.“
- *(Ukaž na číslo.)* „Mezi dvěma sty tisíci nejnavštěvovanějších domén měly na jaře MCP Server Card nebo API Catalog dohromady méně než patnáct webů. Kdo to v pondělí nasadí, je mezi patnácti nejlepšími na světě. Tak snadno jste se do žádnýho žebříčku ještě nedostali.“
- [TVOJE A PRAVDIVÉ. Pusť před přednáškou sken na web srazu nebo na svůj projekt a řekni výsledek jednou větou.]

**16:19 · Pondělí.** Rozvrh s pěti prázdnými políčky a pod ním „Schéma je formulář. Popis je label. Odpověď je obrazovka.“

- „Takže kam v pondělí? Tady je rozvrh.“ *(Svižně.)* „Pusťte isitagentready na svůj web. Dejte agentům MCP server, nebo aspoň WebMCP. Popis nástroje pište jako label. Jeden řádek instrument() a čtěte, proč agenti volají. A zapněte send_feedback, ať víte, co jim chybí.“
- „Schéma je formulář. Popis nástroje je label. Odpověď je obrazovka. Je to naše řemeslo, jen pro jinýho čtenáře. Jestli tu adresu na pondělí někdo najde, sázím spíš na vás než na autory webinářů.“

### Část III · 16:44–19:50 · Posmrtný život

#### 8 · 16:44–19:10 · Kabel do mozku

**Scéna.** Pořad rozloučení se posune na poslední část. Pak jedno číslo, jeden graf, který se v půlce změní, a jedny brýle. Je to myšlenkový experiment, ne přednáška z neurověd. Drž tempo a nech čísla mluvit.

- *(Pořad rozloučení.)* „Třetí část je nejkratší. Posmrtný život.“ *(Pauza.)* „Agenti dostanou MCP server. Ale co lidi? Potřebujou ještě vůbec frontend? Je to jen myšlenkovej experiment, takže se nebojte, nebude se zkoušet.“

**16:54 · Asi 40 000.** Stejný typ obrazu jako ½ ve druhé části.

- „Pamatujete tu nulu z webový analytiky? Tady je druhá strana. PostHog napsal, že za jeden listopadovej tejden se asi čtyřicet tisíc lidí do hodiny po volání MCP vrátilo do jejich webový aplikace. Nejvíc rovnou na dashboard.“ *(Ukaž na číslo.)* „Agent udělal práci a člověk se na ni přišel podívat.“ *(Pauza.)* „Očima.“

**17:14 · Neuralink.** Titulek je typický tweet: „S Neuralinkem nebudou lidi frontend potřebovat.“ Graf má jedno lineární měřítko, celá šířka je 12 bit/s. Horní řádek: Neuralink z mozku ven, 11 bit/s, pod pruhem závorka „myš 8–10“. Druhý řádek: Neuralink do mozku, 0, zatím nikomu. Řádek oka je zatím skrytý. Dole, jak má fungovat Blindsight: obraz z kamery nebo obrazovky → pixely → impulsy do zrakové kůry → a zase koukáte na `<div>`. Pod tím Muskova věta o Atari grafice v anglickém originále.

- *(Přečti titulek s despektem.)* „Jenže na Twitteru se každej tejden někdo dočte, že s Neuralinkem ani ty oči potřebovat nebudeme. Prostě nám to nahrajou rovnou do hlavy. Tak si to spočítejme.“
- „Z mozku ven má Neuralink skutečný výsledky. Ochrnutí lidi ovládají počítač myšlenkou a rekord je jedenáct bitů za vteřinu. Pro člověka, kterej nemůže hýbat rukama, je to zázrak. Pro vás je to myš. Zdravej člověk s myší dá osm až deset.“
- „A do mozku? Firma je tu deset let a zatím neposlala jedinej obraz do hlavy jedinýmu člověku. A to je ten mnohem těžší směr. Číst z mozku je jako poslouchat dav na náměstí Svobody. Psát do mozku je jako chtít, aby ten dav na povel zazpíval Pásla ovečky. Celou a čistě.“ 😂 „Musk slíbil, že až to přijde, bude to zpočátku jako grafika Atari.“
- *(Ukaž dolní řádek.)* „A podívejte se, jak to má fungovat. Kamera, nebo rovnou obrazovka, udělá obrázek. Ten se převede na impulsy pro elektrody ve zrakový kůře. Takže i člověk s Neuralinkem v hlavě se bude dívat na pixely. Na naše divy.“ *(Pauza.)* „Frontend s Neuralinkem nezmizí. Jen se vrátí do roku 1977.“

**18:07 · Oko.** Přibude řádek Oko, 10 000 000 bit/s. Osa se plynule rozšíří z 12 na 10 000 000 bit/s a každý snímek animace zůstává v měřítku. Pruh Neuralinku se scvrkne pod jeden pixel, závorka myši zmizí a zelený pruh oka vyplní celou šířku.

- „A tohle je oko. Asi milion vláken zrakovýho nervu, zhruba deset milionů bitů za vteřinu. Je to nakreslený v měřítku.“ *(Počkej, až Neuralink zmizí.)* „Neuralink tam pořád je. Jen je menší než jeden pixel. I ten průhlednej GIF jeden krát jeden by byl moc velkej.“
- „Nejširší kabel do mozku už máte. Je předinstalovanej, nabíjí se sám a dostali jste ho zadarmo.“
- Volitelně: „Dva neurovědci z Caltechu spočítali, že navenek se člověk projevuje rychlostí asi deset bitů za sekundu, ať mluví, píše, nebo hraje. A v časopise Neuron napsali: Místo svazku elektrod Neuralinku by Musk mohl prostě použít telefon.“

**18:32 · Pixely do očí.** Vlevo zkrácený Zuckerbergův citát v anglickém originále a tvůj tip „5–10 let“. Vpravo brýle na stole. Na vnitřní straně pravého skla svítí „Přes dvůr. Zvonek SÁL.“

- „Zuckerberg si vsadil jinak. Ne do lebky, ale před oči.“ *(Ukaž citát.)* „V létě 2025 napsal, že brýle, které vidí, co vidíme my, a slyší, co slyšíme my, se stanou našimi hlavními počítači. Brýle s displejem už prodává. A ovládají se náramkem, kterej čte svaly v zápěstí. Bez vrtačky.“
- *(Ukaž na sklo.)* „A podívejte, co v nich svítí. Přes dvůr, zvonek SÁL. Agent to zjistil přes MCP, člověk to uvidí očima.“
- „Myslím, že má pravdu. Příštích pět až deset let budeme s AI mluvit přes cokoliv, co nám svítí do očí. Brýle, headset, obyčejnej telefon. I kdyby zítra přišla superinteligence, širší dálnici do mozku než oko jen tak nepostaví. Evoluce na ní pracovala pár set milionů let. A ty pixely bude muset někdo navrhnout.“ *(Podívej se do sálu.)*

#### 9 · 19:10–19:50 · Oprava hlášení

**Scéna.** Tma a znělka podruhé. Rozsvítí se parte ze začátku s červeným razítkem Oprava. Rok 2026 je přeškrtnutý a pod jménem stojí „Nezemřel. Stěhuje se.“ Pod tím dvě kolonky, pro agenty MCP server a pro lidi 2 cm před očima, a úplně dole „Místo bylo upřesněno.“ Ty zase hlasem z obecního úřadu.

- „Vážení spoluobčané, opravujeme hlášení ze začátku večera. Frontend nezemřel. Pouze se stěhuje. Pro agenty na MCP server. Pro lidi dva centimetry před oči.“
- „Rekvalifikační kurz pro pozůstalé začíná v pondělí. Místo bylo upřesněno.“ *(Pauza.)* „Kar se přesto koná, hned teď u baru. Konec hlášení.“

Poslední obraz nech svítit i po konci.

## Motivy, které se vracejí

| Motiv | Poprvé | Znovu |
|---|---|---|
| Místo bude upřesněno | úřední fráze v hlášení (kap. 1) | „Místo bylo upřesněno.“ v opravě (kap. 9) |
| Znělka a hlas z obecního úřadu | otevírá večer (kap. 1) | otevírá opravu (kap. 9) |
| Parte | Frontend, 1991–2026 (kap. 1) | stejné parte s razítkem a přeškrtnutým rokem (kap. 9) |
| Pořad rozloučení | program před začátkem (kap. 1) | stejná karta otevírá druhou a třetí část (kap. 5 a 8) |
| Průhledný GIF 1 × 1 | prázdné plátno, pak z něj staví tabulky (kap. 2) | Neuralink je v měřítku oka menší než ten pixel (kap. 8) |
| Pivo | po pohřbu IE6 šli řemeslníci na pivo (kap. 2) | kar se koná u baru (kap. 9) |
| Jeden místo pěti | hvězdička pod „PLATÍ*“ u pojistky (kap. 4) | dvacet absolventů, tři traktory (kap. 5) |
| Cvak | vynechání frontendu ze štafety (kap. 4) | spoušť u fotek (kap. 5) |
| Závislosti | „obklopen svými závislostmi“ na parte (kap. 1), `node_modules` v životopisu (kap. 2) | preambule závěti a `node_modules` odkázané obci (kap. 6) |
| Technický dluh | jediná položka pozůstalosti (kap. 2) | první bod závěti, dědí ho sál (kap. 6) |
| Obec | hlášení místního rozhlasu (kap. 1) | dědí `node_modules` (kap. 6), oprava hlášení (kap. 9) |
| Layout, typografie, animace | dědice na návštěvě nezajímaly (kap. 6) | čemu musel lahodit harness pro člověka (kap. 6) |
| 412 divů | co agent našel místo vchodu (kap. 6) | stejná pozvánka v Markdownu, bez nich (kap. 6) |
| Kůň | z koně se stal koníček (kap. 5) | postroj, anglicky harness (kap. 6) |
| Kam mám v pondělí přijít? | traktor dojede přesně na otázku (kap. 5) | rozvrh Pondělí (kap. 7) a „Místo bylo upřesněno.“ (kap. 9) |
| Webinář | co jsi dostal místo adresy (kap. 5) | na koho nesázíš (kap. 7) |
| Přes dvůr | Janina věta na pozvánce (kap. 6) | „Přes dvůr. Zvonek SÁL.“ na skle brýlí (kap. 8) |
| Nula | stránka bez diváka (kap. 6) a 0 v analytice (kap. 7) | 40 000 lidí se přišlo podívat očima (kap. 8) |

Koníček a postroj se neškrtají. Koníček říká, že řemeslo nezmizí, jen se jím přestane živit. Postroj je most k harness engineeringu. A nevysvětluje se: komu dojde, že v příběhu s traktorem možná není oráč, tomu to dojde cestou domů.

## Ověřeno a neověřeno

**Ověřeno 27. 11. 2026:**

- Zetor: ČTK 13. 7. 2026. Po 80 letech končí výroba traktorů v Brně a stěhuje se do Indie. Týká se 33 lidí, centrála a vývoj zůstávají. První tři traktory převzali zákazníci v březnu 1946.
- Pohřeb IE6: 4. 3. 2010, Denver, Aten Design Group, 80–100 lidí. Tým IE poslal květiny s kartou „Thanks for the good times, IE6…“.

**Ověřeno 28. 11. 2026:**

- Zetor, obě zprávy ČTK z 13. 7. 2026: „Ukončení výroby se dotkne 33 lidí.“ „Loni pro Zetor Tractors v Brně pracovalo 150 lidí.“ Většina strojů vzniká od roku 2020 v Indii ve spolupráci s firmou VST. Zprávy neříkají, jestli těch 33 lidí dostane výpověď.
- Koně: ČSÚ, Statistika & My 6/2011: „Koní bylo nejméně v roce 1995, a to pouze 4 % stavů z roku 1946.“ MZe, Situační a výhledová zpráva Koně 2022: k 31. 12. 2022 bylo v ústřední evidenci 101 887 koní, mezi využitím uvádí „rekreační ježdění a hobby“.
- PostHog SDK, čteno ze zdrojáků `@posthog/mcp` 1.8.2: `instrument(server, posthog, { collectFeedback: true })`. Argument `context` je povinný string doplněný do `inputSchema` každého nástroje, jeho výchozí popis začíná „A few words on why you are calling this tool“. Hodnota se ukládá jako `$mcp_intent`. Nástroj `send_feedback` má povinná pole `feedback_type` a `summary` a jeho volání vytvoří událost `$mcp_feedback`, ne `$mcp_tool_call`.
- Doklady v pojistce proti výpovědi (kap. 4): Peter Steinberger (`@steipete`, migrace OpenClaw z Lit na Solid, ~600 PR, kontrola obden), `shadcn` (`@shadcn`, celá knihovna komponent od agenta) a Boris Cherny (`@bcherny`, 2+ měsíce bez ruční úpravy) — odkazy v `tweety-pro-requiem.md`.

**Ověřeno 5. 12. 2026:**

- PostHog, We accidentally launched our new UI, 17. 11. 2026: „Nearly half of everything people create or change in PostHog now happens through the MCP, and we’re actively encouraging it.“ A: „Last week, about 40,000 users came back to the web app within an hour of an MCP call.“ A: „Most went straight to a dashboard (~11K people).“ Tahle věta je citát na slidu.
- PostHog MCP Analytics: záložky Sessions, Tool quality, Intent clustering a Missing capabilities podle dokumentace webové aplikace. Intent clustering se podle dokumentace teprve zavádí.
- Specifikace MCP 2025-11-25: chyby nástroje patří do výsledku s `isError: true`, aby je model viděl a mohl to zkusit znovu. Karta Před a Po je ilustrační příklad.
- Cloudflare, 17. 4. 2026: Radar prošel 200 000 nejnavštěvovanějších domén a vyřadil přesměrování, reklamní servery a podobné kategorie. MCP Server Cards a API Catalogs se dohromady objevily na méně než 15 webech. Markdown content negotiation prošla na 3,9 % webů, robots.txt má 78 %. Přirovnání k Lighthouse je přímo v článku. Platby (x402, UCP, ACP) se podle blogu zatím do skóre nepočítají. Názvy kategorií na slidu jsou podle isitagentready.com.
- Neuralink, 1. 10. 2026: rekord 11,32 bit/s v ovládání kurzoru. Neuralink, 28. 1. 2026: zdravý člověk s myší dá v průměru 8 až 10 bit/s. Blindsight má od září 2024 status Breakthrough Device od FDA, v člověku zatím není. Musk na X v září 2024: „the vision will at first be low resolution, like Atari graphics“.
- Koch a kol., Current Biology 2006: lidská sítnice přenáší zhruba 10 milionů bitů za sekundu, odhad pro asi milion gangliových buněk.
- Zheng a Meister, Neuron 2025: lidské chování má propustnost asi 10 bit/s. Věta o telefonu je v kapitole The Musk illusion.
- Mark Zuckerberg, Personal Superintelligence, 30. 7. 2025: „Personal devices like glasses that understand our context because they can see what we see, hear what we hear, and interact with us throughout the day will become our primary computing devices.“ Citát na slidu je zkrácený originál.
- Meta Ray-Ban Display s náramkem Meta Neural Band, který čte svaly v zápěstí (sEMG), se v USA prodává od 30. 9. 2025.

**Ověřeno 8. 12. 2026:**

- Imperva (Thales), Bad Bot Report 2026, 29. 4. 2026: automatizovaný provoz dělal „more than 53% of all web traffic in 2025, up from 51% the year before“. A: „Human activity has declined to just 47% and continues to fall.“ A: „AI agents are a new category of internet participant.“ Imperva počítá všechny boty ve své síti, tedy i vyhledávače a útočné skripty, ne jen AI agenty. Proto řečník říká „boti“ a věta o agentech je jeho předpověď.
- RFC 1945, HTTP/1.0, květen 1996. User agent: „The client which initiates a request. These are often browsers, editors, spiders (web-traversing robots), or other end user tools.“ Citát je z terminologie v oddílu 1.2. Hlavičku User-Agent popisuje oddíl 10.15, jeho znění zbývá přeměřit.
- Sam Altman na X, 3. 9. 2025, že Dead Internet Theory nikdy nebral moc vážně, ale že účtů řízených LLM je teď opravdu hodně. Ověřeno jen z tisku (The Decoder, Futurism), ne z původního příspěvku. Proto je replika volitelná.

**Pro diskusi po přednášce:**

- Rekord 11,32 bit/s říkáš jako „jedenáct“. Je o fous nad myší, proto „Pro vás je to myš.“
- Zheng a Meister připouštějí, že smyslovému implantátu by mohlo stačit pár bitů za sekundu, pokud bude posílat jen to podstatné. Kdo se zeptá, jestli nestačí poslat do hlavy rovnou výsledek, má pravdu, že oko posílá hlavně surová data. Jenže to podstatné zatím nikdo do mozku zapsat neumí.
- Blindsight: Neuralink podrobný popis nezveřejnil. Podle IEEE Spectrum jde o běžný princip zrakových protéz: obraz z kamery, typicky v brýlích, se převede na vzorce stimulace elektrod ve zrakové kůře. Obrazovka místo kamery je stejný princip, jen bez čočky. Simulace z University of Washington ukazují, že jedna elektroda není jeden pixel a většina detailů se ztratí. Atari 2600 vyšlo v roce 1977.
- U sítnicových implantátů zůstávají podle stejných autorů po desítkách let pokusů všichni implantovaní pacienti právně slepí.

**Ověřeno 5. 12. 2026, kondolence:** texty tří příspěvků, jména, účty a data jsou převzaté v plném znění z X. Odkazy jsou v `tweety-pro-requiem.md`.

**Vědomě vynecháno:**

- isitagentready.com: číselnou škálu skóre ani názvy úrovní web ani blog neuvádějí, proto slide žádné skóre neukazuje.
- Technické parametry Meta Ray-Ban Display (rozlišení, jas, cena) slide nepoužívá.
- Všechny citáty na slidech jsou v původním jazyce, překlad říká řečník.
- Titulek grafu je souhrn častého názoru, ne citát konkrétního člověka. Proto nad ním stojí „Na Twitteru, každý týden“ a žádné jméno.

**Z hlavy, přeměřit:** první HTML Tags (18 tagů) 1991, JavaScript za deset dní v květnu 1995, IE6 2001–2014, React květen 2013, left-pad březen 2016 a jedenáct řádků, sto let debaty o brněnském nádraží, Neuralink založený v roce 2016 („firma je tu deset let“), oko staré pár set milionů let.

**Zbývá doplnit:** [skutečný den a datum] a [čas, místo] v hlášení. A tři místa [TVOJE A PRAVDIVÉ]: věc, kterou jsi s agentem opravdu postavil (kap. 4), co jsi nedávno napsal ručně pro radost (kap. 5) a výsledek skenu isitagentready.com (kap. 7). Jsou to jediná místa, která za tebe nikdo nenapíše.

## Na 15 minut

Volitelné repliky (Zetor a Indie, nádraží, fotka od AI, telefon místo elektrod) v plánu nejsou. Při kratší verzi je prostě neříkej. Pak škrtej v tomhle pořadí:

| Škrt | Ušetří |
|---|---|
| Věnec po IE6 (kap. 2) | 0:20 |
| První tři výmluvy v pojistce (2023–2025) proklikej rychle a zastav se až u 2026 (kap. 4) | 0:45 |
| Z kondolencí přečti jen Stack Overflow (kap. 3) | 0:15 |
| První dva obrazy s PostHogem zkrať na „Jeden řádek SDK a agent musí napsat, proč volá. Hledal vchod. Dostal adresu. Tu už Tomáš měl.“ (kap. 7) | 0:30 |
| U MCP Analytics přečti jen Sessions a Missing capabilities (kap. 7) | 0:10 |
| U isitagentready.com vynech výčet kontrol, nech číslo a žebříček (kap. 7) | 0:10 |
| 40 000 (kap. 8), z pořadu rozloučení rovnou na Neuralink | 0:20 |
| Šetření o dědici zkrať na „Podle Dead Internet Theory to člověk nebude. Loni už boti udělali víc než půlku provozu webu.“ a jméno v poli nekomentuj (kap. 6) | 0:30 |
| Komu má lahodit přeskoč a řekni to jednou větou už u tabulky harnessu: „Lidem musel lahodit oku. Agent chce čistej Markdown, dobrý interfacy a explicitní chyby.“ (kap. 6) | 0:15 |
| **Celkem** | **3:15, plán kolem 16:30** |

Na tvrdých patnáct minut vynech ještě výčet hypoték pod štafetou (0:25) a kartu Před a Po (0:25), protože tabulka harnessu říká totéž. Plán pak vyjde kolem 15:40. Ke čtrnácté minutě se dostaneš, když u Blindsightu vynecháš rok 1977 a řekneš jen „I s Neuralinkem budou lidi koukat na divy.“

Neškrtej tři karty pořadu rozloučení, tabulku harnessu, MCP Analytics, graf s okem, brýle a opravu hlášení. Nesou strukturu i pointu.

## Zdroje

- https://www.ceskenoviny.cz/zpravy/zetor-po-80-letech-ukoncuje-vyrob-traktoru-v-brne/2850350
- https://ct24.ceskatelevize.cz/clanek/regiony/jihomoravsky-kraj/zetor-tractors-ukoncuje-vyrobu-traktoru-v-cesku-presune-se-do-indie-375512
- https://www.computerworld.com/article/2762965/mourners-eulogize-ie6-at-funeral-for-aged-browser.html
- https://www.theregister.com/2010/03/05/microsoft_sends_flowers_to_ie6_funeral/
- https://bzenec.cz/wp-content/uploads/2024/08/HLASENI-27082024.pdf
- https://thelastboringslide.com/
- https://csu.gov.cz/docs/107508/2e973bcb-5087-8aca-b0d3-1a2c5a7ac02e/1804110636_37.pdf
- https://mze.gov.cz/public/portal/mze/-q382471---7fafxJeX/situacni-a-vyhledova-zprava-kone-2022
- https://www.npmjs.com/package/@posthog/mcp/v/1.8.2
- Boti 53 % provozu webu, lidé 47 %. [Imperva, Bad Bot Report 2026, 29. dubna 2026](https://www.imperva.com/blog/bad-bot-report-2026-bots-agentic-age/)
- User agent v HTTP/1.0. [RFC 1945, květen 1996](https://www.rfc-editor.org/rfc/rfc1945)
- Altman a Dead Internet Theory. [The Decoder](https://the-decoder.com/openai-ceo-sam-altman-discovers-there-really-are-a-lot-of-llm-run-twitter-accounts/)
- Skoro polovina přes MCP a 40 000 návratů do webové aplikace. [PostHog, 17. listopadu 2026](https://posthog.com/blog/accidentally-launched-new-ui)
- PostHog MCP Analytics. [Přehled](https://posthog.com/docs/mcp-analytics) · [Webová aplikace](https://posthog.com/docs/mcp-analytics/surfaces/web-app) · [Missing capabilities](https://posthog.com/docs/mcp-analytics/missing-capability)
- Nástroje a chyby nástrojů v MCP. [Specifikace 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
- Lighthouse pro agenty a čísla z Radaru. [Cloudflare, 17. dubna 2026](https://blog.cloudflare.com/agent-readiness/) · [isitagentready.com](https://isitagentready.com/)
- Jak má fungovat Blindsight. [IEEE Spectrum](https://spectrum.ieee.org/neuralink-blindsight) · [University of Washington, 29. 7. 2024](https://www.washington.edu/news/2024/07/29/uw-model-shows-cortical-implants-like-elon-musks-blindsight-unlikely-to-exceed-normal-human-vision/)
- Neuralink. [Aktuality](https://neuralink.com/updates/) · [Two years of Telepathy](https://neuralink.com/updates/two-years-of-telepathy/)
- Propustnost sítnice. [Koch a kol., Current Biology 2006](https://doi.org/10.1016/j.cub.2006.05.056)
- Deset bitů za sekundu a The Musk illusion. [Zheng a Meister, Neuron 2025](https://doi.org/10.1016/j.neuron.2024.11.008)
- Brýle jako hlavní počítač. [Mark Zuckerberg, Personal Superintelligence](https://www.meta.com/superintelligence/)
- Meta Ray-Ban Display a Meta Neural Band. [Meta, září 2025](https://about.fb.com/news/2025/09/meta-ray-ban-display-ai-glasses-emg-wristband/)
- Kondolence: `tweety-pro-requiem.md`
