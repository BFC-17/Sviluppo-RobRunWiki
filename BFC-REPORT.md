# ROB RUN Wiki · Feature Improvements & UX Refactoring

Consegna locale del 18 dicembre 2026 per la revisione del proprietario. **51 gruppi verificati su 52**. La corrispondenza di tutti i dati con il server in uso resta parziale. Il numero di gruppi misura la [checklist](BFC-CHECKLIST.md), non la percentuale di statistiche confermate.

## 1. Branch e vincoli

Solo `features/BFC`. Al primo controllo l'unico file non tracciato era `goal-objective.md`. Il messaggio /goal sostituisce le istruzioni Git del documento. Nessun recupero dal remoto, cambio o creazione di branch, commit, push, merge, PR, deploy o reset. Lavoro locale in attesa di autorizzazione. L'originale è rimasto al suo posto con SHA256 `98564FBC9F0259286FD647A4759AEDC8BA811FFE18D83B5ADEA9B5F5ED99B0F3`. Durante la ripresa è comparsa anche una modifica esterna a `.unsnooze/update-check.json`, lasciata intatta. Il precedente registro è conservato in [PROGRESS_TERZO.md](PROGRESS_TERZO.md).

## 2. Architettura iniziale

Applicazione statica a pagina singola. Prima della revisione usava 28 moduli JavaScript nativi e 29 archivi JSON. `index.html` carica `src/app.js`, che sceglie la vista in base al frammento URL. Il catalogo risolve gli ID, `ui.js` forniva controlli, collegamenti e stato v1. Le viste combinavano stringhe di interfaccia e contenuti bilingui. I modelli economici calcolavano il singolo ciclo. My Plan disegna un grafo delle ricerche distinto dalle mappe geografiche. Node avvia il server locale e controlla la copia statica. I test usano il runner di Node e Chromium via DevTools.

## 3. Funzionalità

| Area | Stato | Risultato per chi usa la Wiki |
|---|---|---|
| Lingue | COMPLETATA | ITA, ENG e RU con bandiere SVG vicino al timer. Cambio immediato, scelta da tastiera, rilevamento iniziale, preferenza persistente e fallback inglese. Descrizioni in una sola lingua. |
| Accuratezza rispetto al server | PARZIALMENTE COMPLETATA | Audit ripetibile per ID, riferimento e stato. Le incognite rimangono esplicite. |
| Statistiche, grafici e Cargo | COMPLETATA | Indicatori indisponibili esclusi. Curve abbinate alla variante con limiti dichiarati. Un solo slot per elemento Cargo, senza colonna ridondante. |
| Reperibilità | COMPLETATA | 400 sezioni visibili su 620 schede. Le altre 220 sono prive di indicazioni utilizzabili o non pertinenti. |
| Storage | COMPLETATA | Salvataggio, migrazione, caricamento e aggiornamento tra schede, anche dopo reset. |
| Shipments | COMPLETATA | Azzeramento immediato del piano e del suo percorso sul grafo, comprese le importazioni ancora in corso. |
| Preferiti | COMPLETATA | Stella sulle pagine pertinenti e lista con immagini, ricerca, categoria, accesso diretto e rimozione in `#/favorites`. |
| Motore e Plants | COMPLETATA | Postazioni indipendenti in `#/plants`, immagini, slot, anteprime, copia, comandi collettivi, riepilogo e timer. |
| Production | COMPLETATA | In `#/production` si sceglie il prodotto, si indicano domanda e scorte e si configurano i laboratori. La previsione distingue il lotto avviato dal successivo. |
| Timer | COMPLETATA | Timer rapidi e configurati, avvio singolo e multiplo, pausa, ripresa, annullamento, scadenze persistenti. |
| Impostazioni | COMPLETATA | In `#/settings` sei azioni selettive più Nuovo server e Ripristina tutto. Conferma con indicazione dei dati interessati. |
| Crediti | COMPLETATA | Interfaccia ripulita dai rimandi facoltativi. Restano provenienza, titolari e registri tecnici. |
| UX e prove | COMPLETATA | Tema originale, controlli adattivi, tastiera, contrasto, verifiche funzionali e grafiche. |
| Server corrente, sospensione fisica, diritti di pubblicazione | DA VERIFICARE | Vedere sezioni 9 e 15. Nessuna ulteriore funzione indipendente è bloccata. |

## 4. Componenti creati e modificati

- `src/i18n.js`, `src/language-menu.js` e tre YAML in `src/locales` gestiscono traduzioni, menu e formati Intl. Ogni lingua ha 1.880 chiavi, incluse 463 descrizioni, 28 caratteristiche e 13 diciture supplementari. Si usano identificativi del client e messaggi sorgente come chiavi. Le viste HTML esistenti passano da un adattatore per testo, attributi e frammenti dinamici. I nomi propri e gli ID restano separati.
- `src/features.js`, `src/availability.js`, catalogo, schede, confronti, mappe e grafici gestiscono visibilità e reperibilità. `data/rules.json` contiene il default di Cargo, sostituibile per ID.
- `src/storage.js`, `src/favorites.js`, `src/settings.js`, `src/app.js` e `src/ui.js` collegano stato, percorsi e comandi. Shipments e garage scartano letture tardive.
- `src/production-model.js` estende il calcolo condiviso. `src/stations.js`, `src/production.js`, `src/timer-model.js` e `src/timers.js` servono le tre viste. `activities.js` conserva i calcolatori economici avanzati. `assets/studio.css` integra il tema.
- Server e supporto Chromium estesi per YAML e profili di prova. Aggiunti audit, verifica russa, prove di lingua, calcolo, storage, sessione e flusso completo. Aggiornate le verifiche che si aspettavano contenuti bilingui.

## 5. File aggiunti e modificati

L'elenco completo nelle sezioni 17 e 18 comprende i percorsi non tracciati, inclusi i cataloghi, gli esempi visivi e il CSV. `goal-objective.md` è preesistente. [PROGRESS.md](PROGRESS.md) conserva ordine di lavoro, errori intermedi, correzioni e controlli ripetuti. Il piano iniziale e i riferimenti per righe sono in [BFC-CHECKLIST.md](BFC-CHECKLIST.md).

## 6. Dipendenze

Nessuna nuova dipendenza npm, nessun servizio esterno richiesto. Verifica su Node 26.15. Il modulo YAML interno accetta mappe piatte di stringhe su una riga, con valori tra virgolette doppie. Non interpreta tag o alias. Il server deve servire i tre file YAML. La Wiki mantiene il router esistente con percorsi `#/`.

## 7. Statistiche verificate

Il [registro per campo](BFC-DATA.md) e `qa-bfc/statistiche.csv` coprono 620 schede, dati collegati e regole. Le 10.003 righe contengono anche gruppi JSON. Ogni riga riporta ID, campo, valore, stato, snapshot e riferimento. La verifica del client è circoscritta alle tabelle disponibili.

| Stato dei riscontri | Righe | Interpretazione |
|---|---:|---|
| Confermato | 2.804 | 2.755 riscontri sulla build Steam 27322087, 47 valori Cargo indicati dal proprietario, 2 regole comunicate dagli sviluppatori |
| Non verificato | 7.120 | Dati documentati da fonti secondarie, scenari o valori privi di conferma sul server corrente |
| Non disponibile | 76 | Campi assenti, non pertinenti o nulli |
| Non ancora implementato o sospeso | 2 | Smoke Grenade sospesa nel grafo attivo e Plasma Cargo Cutter non ottenibile nello snapshot |
| Obsoleto | 1 | Vecchio livello iniziale 4 di Mixed |

Sono stati ricontrollati 551 nomi, 551 associazioni descrittive, 550 sprite, 28 diciture di inventario, 171 presenze, 171 scostamenti e 29 categorie iniziali del grafo, 33 indici, 7 indicazioni di trazione, 8 identificativi di slot, 77 famiglie di componenti per modello, 550 coordinate del mondo, 28 serrature e il numero di insediamenti per distretto. L'impronta in `qa-bfc/riscontri-client.json` include anche la ricerca sospesa. I test rifiutano una modifica non verificata. L’[annuncio del 10 dicembre](https://store.steampowered.com/news/app/4262460/view/717924069889016062) conferma il livello iniziale 5 in solitaria in Mixed e l’[hotfix dell’11 dicembre](https://steamcommunity.com/games/4262460/announcements) il ritorno a quattro agenti. La presenza di un nodo non prova il costo effettivo della ricerca. La corrispondenza verticale tra due nodi non identifica univocamente il prerequisito. Il riscontro sul server per ID e versione rimane bloccato per mancanza di una fonte primaria accessibile. Le curve hanno 46 ID con estremi e 92 punti interni già documentati. Sono stati ricontrollati abbinamenti, presentazione e letture ai punti. Nessun punto aggiuntivo privo di fonte è stato inserito.

## 8. Statistiche disabilitate

`features.itemWeight` è falso. Il [sito ufficiale](https://robrun.com/en), gli [annunci Steam](https://store.steampowered.com/news/app/4262460) e il [riferimento sull'inventario](https://robrunguide.com/carry-weight-and-inventory) non hanno fornito un riscontro sufficiente per attribuire un peso agli oggetti nello snapshot. La massa dei veicoli ha un significato diverso e resta disponibile. Il filtro comune esclude anche Resistenza, Rinculo, Durabilità, Penalità di movimento, Precisione (%), Velocità del proiettile e Distanza massima per assenza di valori documentati. Per riabilitarli servono fonte e variante.

## 9. Dati mancanti o non verificabili

La [documentazione delle lacune](MISSING_DATA.md) e [SOURCES.md](SOURCES.md) distinguono i riferimenti della build 4055 dalle misurazioni del server. Mancano conferme dirette per prezzi e condizioni, statistiche numeriche di origine comunitaria, soglie intermedie delle curve, regole di protezione, probabilità di qualità e di bottino, resa di polvere e alcuni oggetti tecnici. Le stime sono separate. Non si converte un valore ignoto in zero. Restano sette lacune di immagine su 558 entità autonome.

## 10. Formule e fonti

Le [tabelle di produzione 4055](https://robrunwikijp.com/en/production/), la [guida alle adiacenze](https://robrunwikijp.com/en/guides/settlement-benefits/) e la [guida agli insediamenti](https://www.robrun.space/guides/where-to-settle/) sono riferimenti comunitari. I parametri risiedono in `data/rules.json`, le compatibilità in `data/recipes.json` e gli effetti in `data/module-effects.json`. [ECONOMY.md](ECONOMY.md) raccoglie convenzioni, costi e ipotesi.

- **Grow Table**. Fino a sei cespugli. Durata in secondi = 3.600 × (1 − somma delle riduzioni) + 5 × cespugli. Fan, Water Pump e UV Lamp incidono del 12%, 14% e 24% sulla crescita. Resa prevista = cespugli × (sacchi per cespuglio + extra scelto). L'intervallo base è 2–4, con 3 come scenario iniziale. La raccolta in sequenza e il medesimo extra Reservoir su ogni cespuglio sono ipotesi di pianificazione.
- **Laboratorio**. Un canister alimenta un ciclo. La [tabella dei reattori](https://robrunwikijp.com/en/data/tables/cargoProductionWorkbenchDescriptions/) indica 900, 530 e 337 secondi per risultato. Per 4, 6 e 8 unità servono rispettivamente 60 min, 53 min e 44 min 56 s. Il freezer segue il livello del reattore o si imposta a parte. La [capacità](https://robrunwikijp.com/en/data/tables/cargoChargeWorkbenches/) è 4, 6 o 8. Si arrotonda per eccesso il rapporto tra resa e capacità e si calcolano 60 minuti per lotto, con [riduzioni](https://robrunwikijp.com/en/data/tables/cargoChargeWorkbenchSpeedupUpgrades/) dell'11,7% e del 13%. La stima prevede fasi consecutive senza sovrapposizione per canister. L'adiacenza a Laboratory sottrae il 20% della base in ciascuna fase interessata. Per la polvere si aggiungono 10 secondi per gruppo, arrotondando il numero di gruppi per eccesso. Si lavora un cristallo per gruppo o due con la bilancia. La resa di polvere richiede una stima esplicita. Nessuna probabilità attribuita ai moduli qualitativi.
- **Piano**. Il criterio di assegnazione è una scelta della Wiki. Per ogni postazione si contano i cicli interi disponibili entro T dopo il tempo residuo e si moltiplicano per la resa. Una ricerca binaria trova il primo T che copre la domanda. A parità prevale l'ordine delle card. Le postazioni in pausa sono escluse. In automatico si prevede un ciclo per postazione. La prossima fine è il minimo delle prime scadenze, la fine complessiva è il massimo delle ultime. I tempi paralleli non si sommano.
- **Scorte**. Mancanti = massimo fra zero e necessari meno disponibili. Se il valore disponibile è ignoto, anche il deficit resta ignoto. Una carenza dichiarata impedisce l'avvio del piano. Le scorte si aggiornano a mano. Il piano considera il residuo in previsione e richiede postazioni libere per partire. Non accoda lavori sul server.
- **Timer**. Durate arrotondate al millisecondo per fase e sommate per ciclo. Scadenza = istante iniziale + durata. Residuo = massimo fra zero e scadenza meno ora corrente. La pausa congela il residuo e la ripresa ricostruisce la scadenza. La configurazione modificata vale per gli avvii successivi.

## 11. Storage locale

`rob-run-atlante.v2` raccoglie lo schema versionato in localStorage. La migrazione rimuove `rob-run-atlante.v1` dopo la scrittura riuscita. Si verificano ID, valori, limiti, duplicati e campi annidati. I dati corrotti vengono isolati, gli schemi futuri protetti. Un errore di accesso o quota viene segnalato. La sincronizzazione usa l'evento storage e controlla il valore precedente prima di scrivere. Una vista obsoleta rilegge l'ultima copia disponibile.

Si salvano lingua, preferiti, stato grafico, filtri, ordinamenti, inventario, garage, scelte, moduli, tavoli, laboratori, quantità, scorte, calcolatori, Shipments e timer. Si ricalcolano i risultati e si conservano i dati di partenza dei lotti avviati. Nuovo server conserva lingua, preferiti e preferenze grafiche. Ripristina tutto rimuove solo le due chiavi della Wiki. Nessun account o cookie di configurazione.

## 12. Risultati dei test

Comandi ripetibili in [README.md](README.md). Tutte le suite finali hanno restituito codice 0.

| Controllo | Risultato osservato |
|---|---|
| `npm.cmd run lint` | 81 script validi, 39 moduli collegati, 9 CSS e 29 JSON. Avviso previsto di Node per VM Modules sperimentale. |
| `npm.cmd run typecheck` | 7/7 test sui tipi dei dati e dei modelli a esecuzione. Il progetto usa JavaScript nativo. |
| `npm.cmd run test:all` | 79/79 prove Node, poi immagini, revision, expansion, integrations, identity, browser, BFC e sessions superate. |
| `npm.cmd run images:report` e test immagini | 551 associazioni su 558, 539 file decodificati da Chromium, 504 contenuti distinti nel catalogo. |
| `node scripts/audit-stats.mjs` e verificatori client | CSV ricostruibile. Verificati manifesto Steam, griglia, auto, chiavi, luoghi, sprite e testi sul client. Test negativo con un nome alterato solo in memoria. |
| Lingue e console | Cataloghi allineati e test di fallback. 125 schede con 270 caratteristiche monolingua. Giro delle 620 schede, controlli delle viste dinamiche e della console senza errori rilevati nelle sequenze finali. |
| Integrazione e regressioni | 7 mappe con 711 punti, 170 righe Collection, 46 grafici con 368 controlli, 12 veicoli, 47 schede Cargo. Scarto massimo del grafo di 0,93 px. |
| Quattro tavoli | Durate 52 min 53 s, 52 min 53 s, 60 min 05 s e 38 min 29 s. Copia, modifica indipendente, rimozione moduli, selezione, reset e timer persistenti verificati. |
| Produzione | Richiesta di 15 concentrati con Epic e Uncommon, 16 unità in 3 cicli e 106 minuti. Con 2 canister manca 1 e il piano è bloccato. Con 3 parte e si ripristina dopo il refresh. |
| Shipments | Piano con più obiettivi e percorso visibile, reset, lettura file ritardata, verifica immediata e dopo reload. Restano 172 nodi permanenti. |
| Sessioni e reset | Lingua iniziale, tastiera, preferiti, due schede, migrazione, dati corrotti, quota, pausa, riavvio del browser, scadenza durante l'assenza, reset selettivi e totali. La chiave estranea resta intatta. |
| `npm.cmd run test:visual` | 180 immagini nella matrice finale, comprese le 15 viste del freezer. Ripetute le prove dopo la correzione dei pulsanti dei moduli. Controlli di ingombro, chiavi visibili, collegamenti esterni ed errori. Contrasto minimo misurato da identity pari a 5,39 su 1. |

Nel sandbox di sviluppo il primo avvio ordinario di Chrome non ha risposto. Le prove riuscite usano il profilo temporaneo locale con `RR_TEST_SINGLE_PROCESS=1`. I test dei dialoghi simulano le risposte di conferma e rifiuto. Sono state corrette le regressioni rilevate su testi monolingua, selezione del venditore, link mappa, titoli dei preferiti e ricerca su schermi piccoli.

## 13. Build

`npm.cmd run build` prepara una copia statica locale temporanea e confronta i file byte per byte. Il controllo finale comprende 19 documenti e 659 file complessivi, senza la cattura di riferimento dei test, le immagini QA, l’impronta di verifica e il CSV. Nessuna pubblicazione.

## 14. Screenshot

Per ciascuna lingua sono state provate 12 viste a 1920×1080, 1366×768, 768×1024, 390×844 e 360×800. La cartella temporanea `rob-run-bfc-qa` contiene la matrice rigenerabile. In `qa-bfc/` rimangono i seguenti esempi.

| Lingua | File |
|---|---|
| ITA | `it-360-home.jpg`, `it-1920-slots.jpg`, `it-1366-production.jpg`, `it-1366-freezer.jpg`, `it-1366-summary.jpg`, `it-1920-shipments.jpg` |
| ENG | `en-1920-find.jpg`, `en-390-favorites.jpg`, `en-1366-settings.jpg`, `en-1920-freezer.jpg` |
| RU | `ru-768-plants.jpg`, `ru-360-freezer.jpg`, `ru-390-slots.jpg`, `ru-390-scheda.jpg`, `ru-360-timers.jpg` |

## 15. Problemi residui e decisioni da conoscere

- **Dati**. D1 resta parziale. Le fonti secondarie e le misure del client non certificano la configurazione di ogni server. Le prove sui grafici verificano la fedeltà allo snapshot.
- **Shipments**. Nel progetto My Plan ha obiettivi e prerequisiti con quantità derivate. Il percorso visualizzato è il grafo SVG. Non esistono quantità libere o un secondo itinerario geografico del piano. Si azzerano anche selezione, filtri, evidenziazioni, vista, URL e risultati. Il solo reset My Plan mantiene il profilo livello e detenzione. Il reset Shipments nelle impostazioni rimuove anche il profilo.
- **Affidabilità**. Chiusura e riapertura di Chromium sono reali. Per la sospensione sono stati usati congelamento della pagina e avanzamento simulato dell'orologio. Restano da provare lo standby fisico e altri browser. Cambiare l'ora di sistema incide sui timestamp.
- **Traduzioni**. La validazione controlla chiavi e parametri. Le viste storiche usano anche corrispondenze di frammenti. Nuove combinazioni di frasi richiedono un controllo contestuale. Non è stata svolta una revisione madrelingua indipendente.
- **Crediti**. La Wiki mantiene il richiamo a Kefir e ai rispettivi titolari. Le immagini del gioco includono estrazioni locali e file forniti dal proprietario. Il [registro immagini](IMAGE_COVERAGE.md) riporta zero file acquisiti da MetaForge. Non è emerso un rimando obbligatorio ai portali rimossi. I registri di provenienza interni sono conservati. I diritti di redistribuzione restano da accertare prima di pubblicare.

## 16. Sviluppi suggeriti

1. Confrontare il CSV con una cattura autorizzata dello stesso server e della stessa build. Aggiornare valori e fonti per ID, poi ripetere le prove di confronto e produzione.
2. Verificare su dispositivi fisici le sessioni lunghe, lo standby e le traduzioni con uno schermo stretto. Per le nuove frasi preferire chiavi con parametri espliciti.
3. Riesaminare i sette ID tecnici privi di immagine e le condizioni di riuso prima di qualsiasi distribuzione. Le attività di manutenzione sono in [TODO.md](TODO.md).

## 17. Stato Git e file locali

Il primo blocco riporta `git status --short --branch`. Il secondo espande tutti i percorsi non tracciati con `git ls-files --others --exclude-standard`.

<!-- GIT -->

```text
## features/BFC...origin/features/BFC
 M .unsnooze/update-check.json
 M CHANGELOG.md
 M ECONOMY.md
 M MISSING_DATA.md
 M PROGRESS.md
 M README.md
 M SOURCES.md
 M TODO.md
 M assets/interface.css
 M assets/theme.css
 M data/recipes.json
 M data/rules.json
 M data/shipment-layout.json
 M index.html
 M package.json
 M scripts/chromium.mjs
 M scripts/server.mjs
 M scripts/verify-client.mjs
 M scripts/verify-descriptions.mjs
 M src/activities.js
 M src/app.js
 M src/catalog.js
 M src/characteristics.js
 M src/collections.js
 M src/comparisons.js
 M src/explore.js
 M src/falloff.js
 M src/garage.js
 M src/maps.js
 M src/module-effects.js
 M src/production-model.js
 M src/records.js
 M src/repacking.js
 M src/shipments.js
 M src/ui.js
 M src/vehicle-model.js
 M src/visuals.js
 M tests/browser.mjs
 M tests/coverage.test.mjs
 M tests/expansion.mjs
 M tests/identity.mjs
 M tests/integrations.mjs
 M tests/revision.mjs
?? BFC-CHECKLIST.md
?? BFC-DATA.md
?? BFC-REPORT.md
?? PROGRESS_TERZO.md
?? assets/studio.css
?? goal-objective.md
?? qa-bfc/
?? scripts/audit-stats.mjs
?? scripts/verify-ru.mjs
?? src/availability.js
?? src/favorites.js
?? src/features.js
?? src/i18n.js
?? src/language-menu.js
?? src/locales/
?? src/production.js
?? src/settings.js
?? src/stations.js
?? src/storage.js
?? src/timer-model.js
?? src/timers.js
?? tests/audit.test.mjs
?? tests/bfc.mjs
?? tests/locales.test.mjs
?? tests/production.test.mjs
?? tests/sessions.mjs
?? tests/storage.test.mjs
```

```text
BFC-CHECKLIST.md
BFC-DATA.md
BFC-REPORT.md
PROGRESS_TERZO.md
assets/studio.css
goal-objective.md
qa-bfc/en-1366-settings.jpg
qa-bfc/en-1920-find.jpg
qa-bfc/en-1920-freezer.jpg
qa-bfc/en-390-favorites.jpg
qa-bfc/it-1366-freezer.jpg
qa-bfc/it-1366-production.jpg
qa-bfc/it-1366-summary.jpg
qa-bfc/it-1920-shipments.jpg
qa-bfc/it-1920-slots.jpg
qa-bfc/it-360-home.jpg
qa-bfc/riscontri-client.json
qa-bfc/ru-360-freezer.jpg
qa-bfc/ru-360-timers.jpg
qa-bfc/ru-390-scheda.jpg
qa-bfc/ru-390-slots.jpg
qa-bfc/ru-768-plants.jpg
qa-bfc/statistiche.csv
scripts/audit-stats.mjs
scripts/verify-ru.mjs
src/availability.js
src/favorites.js
src/features.js
src/i18n.js
src/language-menu.js
src/locales/en.yaml
src/locales/it.yaml
src/locales/ru.yaml
src/production.js
src/settings.js
src/stations.js
src/storage.js
src/timer-model.js
src/timers.js
tests/audit.test.mjs
tests/bfc.mjs
tests/locales.test.mjs
tests/production.test.mjs
tests/sessions.mjs
tests/storage.test.mjs
```

## 18. Output di git diff --stat

Il conteggio riguarda i percorsi tracciati. Per le aggiunte locali vedere la sezione 17.

```text
 .unsnooze/update-check.json     |   2 +-
 CHANGELOG.md                    |  10 +
 ECONOMY.md                      |   8 +
 MISSING_DATA.md                 |   8 +
 PROGRESS.md                     | 750 ++++++----------------------------------
 README.md                       |  29 +-
 SOURCES.md                      |  19 +-
 TODO.md                         |   3 +-
 assets/interface.css            |   2 +-
 assets/theme.css                |  46 ++-
 data/recipes.json               |   2 +-
 data/rules.json                 |  13 +-
 data/shipment-layout.json       |   2 +-
 index.html                      |  18 +-
 package.json                    |   4 +-
 scripts/chromium.mjs            |  20 +-
 scripts/server.mjs              |   2 +-
 scripts/verify-client.mjs       |  12 +-
 scripts/verify-descriptions.mjs |   9 +-
 src/activities.js               |  21 +-
 src/app.js                      | 142 +++++---
 src/catalog.js                  |   3 +-
 src/characteristics.js          |   4 +-
 src/collections.js              |   3 +-
 src/comparisons.js              |  13 +-
 src/explore.js                  |   3 +-
 src/falloff.js                  |   4 +-
 src/garage.js                   |   5 +-
 src/maps.js                     |  15 +-
 src/module-effects.js           |  17 +-
 src/production-model.js         | 113 +++++-
 src/records.js                  |  42 +--
 src/repacking.js                |   2 +-
 src/shipments.js                |  54 ++-
 src/ui.js                       |  38 +-
 src/vehicle-model.js            |   4 +-
 src/visuals.js                  |   8 +-
 tests/browser.mjs               |  41 ++-
 tests/coverage.test.mjs         |   2 +-
 tests/expansion.mjs             |  19 +-
 tests/identity.mjs              |  10 +-
 tests/integrations.mjs          |   8 +-
 tests/revision.mjs              |  26 +-
 43 files changed, 675 insertions(+), 881 deletions(-)
```

## 19. Checklist finale per requisito

I codici rimandano alle righe della specifica indicate nella [checklist persistente](BFC-CHECKLIST.md). Ogni esito si riferisce ai controlli descritti e ai limiti esplicitati nelle sezioni 7–15.

| Requisito | Stato | Riscontro |
|---|---|---|
| A1 · Solo features/BFC già aggiornato, status iniziale, conservazione file, sostituzione integrale direttive su main e sviluppo-doke | COMPLETATA | Stato iniziale e finale in sezione 1 e 17. Unico ramo autorizzato confermato. |
| A2 · Architettura, dipendenze, dati, stato, componenti, piano, lettura completa e checklist | COMPLETATA | Rilettura integrale, analisi in sezione 2, piano e primo checkpoint anteriori alle modifiche applicative. |
| A3 · Fino alla revisione solo locale, nessun cambio branch, commit, push, PR, merge, deploy, reset hard o perdita dati | COMPLETATA | Stato di lavoro locale, nessuna operazione di pubblicazione. Originale e registro precedente conservati. |
| I1 · Libreria centralizzata YAML IT EN RU, fallback inglese e parametri, plurali, date, durate, numeri | COMPLETATA | src/i18n.js e locali YAML. Parametri, plurali e Intl. Fallback provato omettendo una traduzione. |
| I2 · Navbar timer e SVG ITA ENG RU, menu tastiera desktop/mobile, browser, cambio immediato e persistenza | COMPLETATA | src/language-menu.js e tests/sessions.mjs. SVG, menu, tasti, ru-RU, fr-FR, ricarica e seconda scheda. |
| I3 · Descrizioni e caratteristiche monolingua, ID e nomi ufficiali, conservazione traduzioni | COMPLETATA | tests/locales.test.mjs verifica ogni descrizione IT ed EN conservata. verify-ru confronta il client. tests/browser.mjs verifica la resa monolingua. |
| I4 · Navigazione, home, footer, titoli, metadati, accessibilità, pulsanti, placeholder, tooltip | COMPLETATA | index.html, app e catalogo. Controlli automatici di titoli, descrizioni di categoria e suggerimenti, ispezione di menu e attributi. |
| I5 · Dati, filtri, tabelle, calcolatori, grafici, legende e stati dinamici in tutte le viste | COMPLETATA | Viste dinamiche, dati delle 620 schede, filtri, mappe, tabelle, calcolatori e grafici ispezionati. Cautela sulle nuove frasi nella sezione 15. |
| I6 · Timer, preferiti, impostazioni, conferme, errori, modali, notifiche, stati vuoti | COMPLETATA | Controllati messaggi e stati di preferiti, timer, avvisi e reset. Conferme tradotte prima della chiamata al dialogo. |
| I7 · Validatore sintassi, parità, duplicati, parametri, vuoti e chiavi tecniche | COMPLETATA | tests/locales.test.mjs per sintassi, parità, parametri, duplicati e valori. tests/bfc.mjs cerca anche chiavi tecniche e segnaposto nella pagina. |
| D1 · Inventario e fonti per snapshot, riscontro client, patch, sviluppatore, community, classificazione 5 stati | PARZIALMENTE COMPLETATA | Inventario, cinque stati e fonti nelle sezioni 7–9. Manca una verifica primaria del server per le righe identificate dal CSV. |
| D2 · Weight e altre statistiche, flag e rimozione da viste filtri calcoli ordinamenti confronti e grafica | COMPLETATA | src/features.js e filtri delle statistiche. Controllati viste e confronti, distinta la massa dei veicoli. |
| D3 · Grafici, punti per variante, assi unità tooltip legende responsività, traduzioni e incognite senza interpolazioni arbitrarie | COMPLETATA | tests/expansion.mjs per ID, punti, unità, soglie, tooltip e touch. Dati stimati separati ed estremi esplicitati. Validità sul server trattata in D1. |
| D4 · Dove trovarlo condizionale, zone POI contenitori NPC ricompense ricette vincoli probabilità e link mappa | COMPLETATA | src/availability.js usa solo relazioni presenti per luoghi, bottino, offerte, ricette, scambi, ricompense e ricerche. Ispezione delle 400 sezioni e dei link. |
| D5 · Solo Cargo senza Ingombro, nota uno slot sopra tabella, proprietà del modello | COMPLETATA | Verificati nota contestuale e slot sui 47 Cargo, mantenuta la proprietà nelle altre categorie. |
| D6 · Tavoli, laboratori, componenti, livelli, tempi rese limiti compatibilità bonus malus e cumulo verificati | COMPLETATA | Regole dello snapshot e fonti in sezione 10. tests/production.test.mjs verifica moduli compatibili, riduzioni, capacità, livelli e rese ignote. |
| S1 · Locale con namespace e schema, migrazione, caricamento sicuro, privacy e assenza backend | COMPLETATA | src/storage.js e tests/storage.test.mjs per caricamento e passaggio v1 → v2 senza perdita degli ID. |
| S2 · Validazione, corruzione, indisponibilità e quota, default e sincronizzazione schede | COMPLETATA | Prove di quota, accesso negato, schema futuro, corruzione, conflitto e due finestre effettive. |
| S3 · Autosave input lingua preferiti tavoli laboratori moduli produzione calcolatori Shipments timer filtri ordinamenti preferenze, ricalcolo derivati | COMPLETATA | Riapertura di filtri, ordinamenti, calcolatori, mappe, configurazioni, timer e selezioni. Ricalcolo dai parametri e conservazione dei lotti. |
| H1 · Azione unica immediata, obiettivi quantità selezioni tappe percorsi marker linee evidenziazioni riepiloghi totali derivati persistiti | COMPLETATA | resetShipmentPlan elimina gli input e la vista e forza il ricalcolo. Profilo distinto. Verifiche di percorso e costi in tests/revision.mjs. |
| H2 · Protezione asincrona e conservazione POI indipendenti | COMPLETATA | Token di revisione e controllo della vista ancora collegata dopo File.text. Verificato il mantenimento del grafo e delle mappe indipendenti. |
| F1 · Stella con feedback su pagine categorie schede calcolatori strumenti produzione Shipments e mappe | COMPLETATA | Stelle sulle schede e sui titoli pertinenti. Pulsante con stato accessibile, incluse pagine di strumenti, produzione, mappe e Shipments. |
| F2 · Navigazione /favorites immagini titolo categoria descrizione link ricerca filtri rimozione singola e totale confermata | COMPLETATA | tests/bfc.mjs controlla ricerca 545, filtro pagine, apertura della scheda, singola rimozione e svuotamento. |
| F3 · ID e riferimenti stabili, persistenza e deduplica | COMPLETATA | ID oggetto o riferimento page con eventuale ID della mappa. Provati ripetizione del clic, passaggio al russo e ricarica. |
| M1 · Servizio deterministico condiviso, tempi componenti bonus quantità per ciclo e richiesta, cicli e risorse | COMPLETATA | production-model.js conserva il modello economico e calcola cicli, fabbisogno e deficit. Verifica di resa ignota, scorte dichiarate e nove coppie reattore/freezer. |
| M2 · Parallelismo eterogeneo, residui, prossimo e ultimo completamento, totale e dettaglio calcolo | COMPLETATA | Due laboratori con tempi diversi, postazioni in pausa, residui, parità e domanda esplicita. Esempio verificato in sezione 12. |
| P1 · Aggiunta singola/multipla, modifica nome e configurazione, elimina, reset singolo e globale | COMPLETATA | tests/bfc.mjs e sessions verificano aggiunta individuale e multipla, nome, modifica, reset ed eliminazione. |
| P2 · Duplica indipendente senza ID timer avanzamento, copia precedente, applica tutti o selezione e conferma sovrascrittura | COMPLETATA | Copie con structuredClone e nuovi ID. Provati copia precedente, tutti, selezionati e indipendenza dei timer. |
| P3 · Griglia card immagini stato tempo quantità avanzamento, slot visuali vuoti/compatibili, tooltip bonus anteprima immediata e rimozione moduli | COMPLETATA | Slot per modulo compatibile con immagine, stato, tooltip ed effetto. Controllati tavolo senza moduli, modifica di un singolo modulo e anteprima. |
| P4 · Riepilogo totale attive inattive resa prossima e ultima fine, avvio singolo e tutti | COMPLETATA | Riepilogo di disponibilità e scadenze. Riscontro della quantità avviata dopo modifica della configurazione e dell'avvio singolo e multiplo. |
| R1 · Flusso produzione quantità postazioni componenti calcolo riepilogo avvio, condivisione componenti e motore | COMPLETATA | tests/bfc.mjs percorre domanda, componenti, configurazione, calcolo, riepilogo e timer con lo stesso modello di Plants. |
| R2 · Card immagini selettori incrementi ricerca filtri badge tooltip avanzamento stati vuoti e sezioni avanzate | COMPLETATA | Controllati ricerca del concentrato, card e selettori, comandi quantità, avanzamento, stati iniziali e sezioni avanzate. |
| R3 · Riepilogo live materiali necessari disponibili mancanti resa cicli postazioni durata e ora fine | COMPLETATA | Scorte da 2 a 3, quantità e lotto ripristinati dopo ricarica. Con Legendary e freezer Uncommon il prossimo ciclo dura 2 h 44 min 56 s, senza alterare la scadenza attiva. |
| T1 · Navbar rapido/configurato, recupero configurazioni, azioni affiancate Avvia e Configura, singolo multiplo tutti | COMPLETATA | Timer rapido, selettore di postazioni salvate, singola e multipla, selezione totale, collegamenti alle configurazioni. |
| T2 · Timestamp assoluti, pausa ripresa annulla scadenza, snapshot indipendenti e niente notifiche duplicate | COMPLETATA | tests/production.test.mjs e tests/bfc.mjs per scadenze assolute, pausa, ripresa, annullamento, snapshot e prevenzione dei doppi avvii. |
| T3 · Cambio pagina refresh chiusura riapertura browser e sospensione | COMPLETATA | tests/sessions.mjs verifica riapertura dello stesso profilo e recupero dopo sospensione simulata. Limite fisico in sezione 15. |
| X1 · Dati e preferenze, reset distinti plants produzione spedizioni timer preferiti e preferenze | COMPLETATA | src/settings.js, tests/storage.test.mjs e prove browser per i sei domini selettivi. |
| X2 · Nuovo server cancella sessione e preserva lingua preferiti grafica, ripristina tutto come primo accesso | COMPLETATA | Nuovo server mantiene lingua, grafica e stelle. Ripristina tutto rimuove le chiavi Wiki e riparte dal rilevamento iniziale. |
| X3 · Conferme esplicite, solo chiavi Wiki, annulla salvataggi pendenti | COMPLETATA | Rifiuto e accettazione del dialogo, chiave foreign intatta, scrittura obsoleta respinta e importazione tardiva scartata. |
| C1 · Rimuovere portali facoltativi da tutte le superfici pubbliche, traduzioni link e metadati | COMPLETATA | Ispezione di markup, testi, cataloghi e collegamenti. Verifica degli URL esterni nelle viste Chromium. |
| C2 · Provenienza verificata e tradotta, licenze attribuzioni e registri tecnici conservati | COMPLETATA | Crediti tradotti, titolari e registro tecnico conservati. Limiti della verifica dei diritti in sezione 15. |
| Q1 · Tema palette spaziature controlli riuso gerarchia e feedback, azioni distruttive e animazioni | COMPLETATA | CSS ereditato e studio.css, card e azioni comuni, feedback e conferme. Prove di movimento ridotto. |
| Q2 · Leggibilità tastiera focus contrasto responsive, niente overflow duplicati N/A inutili o refresh | COMPLETATA | identity, revisione desktop e mobile, focus, tastiera e contrasto. Correzione del testo stretto e dei titoli nei preferiti. |
| Q3 · Lint typecheck unità integrazione E2E console dipendenze regressione immagini build | COMPLETATA | Tutti i comandi e i risultati tecnici delle sezioni 12 e 13. Nessun pacchetto da installare. |
| Q4 · ITA ENG RU refresh niente duplicati o chiavi e cirillico | COMPLETATA | Passaggio ITA → ENG → RU e ricarica. Test di cirillico, chiavi e descrizione singola. |
| Q5 · Quattro tavoli, clonazione applicazione modifica indipendente senza moduli calcoli e timer multipli ripristinati e scaduti | COMPLETATA | Eseguita la sequenza dei quattro tavoli e delle modifiche indipendenti, timer multipli, ripristino e scadenza. |
| Q6 · Shipments sequenza 5.2 completa con più elementi, mappa e refresh | COMPLETATA | tests/revision.mjs copre i dieci passi sul grafo effettivo, incluso piano vuoto dopo ricarica. |
| Q7 · Preferiti aggiungi rimuovi deduplica persistenza lingua link | COMPLETATA | tests/bfc.mjs verifica aggiunta, rimozione, duplicati, persistenza, lingua e destinazione. |
| Q8 · Storage ripristino corruzione selettivi nuovo server completo dati estranei | COMPLETATA | tests/storage.test.mjs, tests/bfc.mjs e tests/sessions.mjs coprono corruzione, isolamento, ripristino e sincronizzazione. |
| Q9 · Screenshot e verifica visiva navbar lingua timer plants production shipments favorites schede impostazioni IT EN RU a 1920×1080 1366×768 768×1024 390×844 360×800 | COMPLETATA | Matrice completa nelle tre lingue e nei cinque formati. Esempi conservati nella sezione 14. |
| Z1 · Rilettura integrale e confronto requisito per requisito, limiti e classificazione | COMPLETATA | Documento originale riletto integralmente e confrontato per sezione. Vincoli Git sostituiti secondo il messaggio /goal. |
| Z2 · Report punti 1–19 del prompt compresi dipendenze fonti formule prove screenshot problemi sviluppi git status e diff stat | COMPLETATA | Report locale in 19 sezioni, con inventario dei file, risultati, riferimenti, limiti e stato Git. |
