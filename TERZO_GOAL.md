# ROB RUN Wiki · Terzo aggiornamento

18 dicembre 2026 · Solo consultazione locale. [Avanzamento](PROGRESS.md) · [Dati da completare](MISSING_DATA.md) · [Registro delle fonti](data/revision-sources.json)

Il database dei prezzi conserva lo snapshot 4055. La build Steam 27283535 fornisce i livelli grafici, le posizioni e alcune informazioni di interfaccia. Una variazione tra versioni richiede una nuova verifica. Tutte le statistiche si riferiscono al videogioco ROB RUN.

## Interfaccia del 14 dicembre

Il componente di intestazione in [index.html](index.html) usa [il marchio locale](assets/rob-run-wiki.svg). L’immagine è trasparente, con proporzioni 700 × 340. I tracciati della firma e della scritta WIKI non richiedono font esterni. La scritta ROB RUN è il PNG originale incorporato. Il collegamento riporta alla panoramica. Su smartphone la ricerca mostra il suggerimento breve. Sotto i 581 px Timer e Preferiti rimangono nel menu a scomparsa. I contatori nelle scorciatoie indicano le schede salvate e le scadenze conservate, incluse quelle già trascorse.

In [app.js](src/app.js) `mountPrices` colloca lo stesso selettore nei filtri del catalogo, nelle metriche delle schede, nella classifica della panoramica o accanto ai calcolatori. Il comando Tutti i livelli compare nei cataloghi e nelle pagine con confronto espandibile. I dati continuano a usare `state.level` e `state.all` nel salvataggio `rob-run-atlante.v1`. I coefficienti di vendita e le formule delle Collection restano inalterati.

[theme.css](assets/theme.css) assegna gli accenti alle categorie tramite `data-category`. Le immagini e i nomi degli oggetti continuano a usare `--grade` e `--letter` di [interface.css](assets/interface.css). La preferenza di movimento ridotto disattiva le transizioni. Il server accetta il formato SVG con MIME `image/svg+xml`.

### Verifiche ripetibili

- `npm.cmd run test:identity` controlla ogni voce del menu, quattro pagine di dettaglio, le proporzioni e la destinazione del logo, i contatori, i comandi economici, il contrasto di un campione di colori, il movimento ridotto e la scorciatoia della ricerca. Le risoluzioni della prova sono 2560 × 1440, 1920 × 1080, 820 × 1180, 390 × 844 e 360 × 780.
- Il test locale `tests/content.test.mjs` confronta il marchio incorporato con il PNG originale. La prova LZ4 in `tests/bundle.test.mjs` controlla riferimenti sovrapposti lunghi, distanze non valide e dati troncati. Il lettore ora copia intervalli già decodificati. Sul file della localizzazione condivisa, 30 letture normali hanno dato lo stesso SHA-256 del confronto con ottimizzazione JIT disattivata, `c3792e586c7582b9cfd7ce052d90fc76564b8eb7a95c6f2d6a527e21f3590cf4`.
- Il 18 dicembre la verifica in sola lettura sulla build Steam 27322087 ha confermato i testi per 551 schede, 28 etichette delle caratteristiche, i controlli degli sprite e delle mappe, le posizioni verticali di 171 nodi attivi e gli indici dei veicoli. Restano validi gli snapshot originali di ciascuna fonte. Il controllo non aggiorna i prezzi della build 4055.

## Integrazioni del 13 dicembre

- La funzione `variesByLevel` in [economy.js](src/economy.js) confronta i ricavi unitari arrotondati ai cinque livelli per il venditore del record. Mancanza di prezzo, prezzo invariato, contanti e record non vendibili escludono il confronto. Il pannello contestuale di [app.js](src/app.js) legge solo elenchi primari marcati `data-sales-list` e si disattiva in presenza di una tabella per livelli. Preferiti e classifica di vendita lo usano. I riferimenti di navigazione, le ricette e i risultati dei simulatori restano esclusi.
- La Collection Table usa le righe dell’analisi economica per avere lo stesso ID e la stessa quantità del dettaglio, comprese le alternative selezionate. Il nome e ogni icona sono link separati. Le 34 Collection hanno 116 righe di requisiti, 108 ID distinti e 16 quantità multiple. Le 170 righe delle ricompense coprono le 34 Collection per cinque livelli.
- Gli otto [Barter](data/barter.json) attivi contengono `gameKey`, identificativo univoco della ricetta, `give`, un elenco di coppie ID e quantità, e `receive`, la coppia restituita. [barter-model.js](src/barter-model.js) valida le quantità e gli ID prima di generare gli indici nelle due direzioni. I contanti sono un materiale collegato per ID. Le due ricette di Decoder Epic sono alternative. Le varianti con stato Completo e le due ID Card hanno chiavi diverse. [exchanges.js](src/exchanges.js) genera le icone con lo stesso renderer di Items. L’elenco completo è nella [scheda della mappa del Motel](http://127.0.0.1:4173/#/mappa/lair/hub-hubbar).
- [module-effects.js](src/module-effects.js) usa regole di produzione, ricette, banco Cargo e slot dei set. [module-effects.json](data/module-effects.json) aggiunge solo effetti privi di regola preesistente. I 17 componenti auto leggono il medesimo motore del garage. Altri 29 moduli hanno un effetto quantitativo o funzionale. Il banco Crypto prevede sei slot per schede e uno per ciascuno dei due moduli. Le quattro voci tecniche mostrano potenza e punti risorsa delle schede, modificatore di velocità e fattore di consumo. Rimangono fuori dai calcolatori perché disponibilità e produzione effettiva non sono documentate. I valori qualitativi del reattore non entrano nelle stime numeriche.
- I bonus dei contatori si applicano alla velocità oraria di base. La durata di crescita, congelamento o riconfezionamento segue invece la regola di riduzione della durata. La Fan da sola porta la crescita da 60 a 52,8 minuti. La bilancia aggiunge un posto al Lab Table e non modifica il tempo per unità.

## Cargo Workbench

[Expensive Safe](http://127.0.0.1:4173/#/scheda/cargo-expensive-safe-exotic) permette di provare il banco su un carico da un’ora. Il configuratore memorizza le scelte per tutti i carichi. La selezione si basa sulla lista di ID in [workbench.json](data/workbench.json). Tra i 47 record risultano apribili tre carichi da 15 minuti, 27 da 30 minuti e due da un’ora. Le altre 15 varianti riguardano lavorazioni differenti, reagenti, coltivazione o la statua. L’indicazione Lab Table rimane distinta.

La [guida della produzione](https://robrunwikijp.com/en/production/) e la [tabella Cargo](https://robrunwikijp.com/en/cargo/) riportano due utensili compatibili e una Bench Vise. La durata è calcolata in secondi da [workbench-model.js](src/workbench-model.js).

- Ogni tipo è selezionabile una volta. Con Locksmith Tools e Cargo Saw, ciascuno da 0,20, la riduzione totale della durata è 0,40. Il banco ha uno slot di base. La morsa porta gli slot a due.
- Con riduzione `r`, il tempo è `T = T0 × (1 − r)`, il risparmio è `T0 − T` e la velocità aggiuntiva per slot è `100 × (T0/T − 1)`.
- Con entrambi gli utensili, 60 minuti diventano 36. Il guadagno di velocità è 66,67%. La portata oraria teorica è `3600 × slot / T`. Quella giornaliera è 24 volte tanto, a ciclo continuo.
- Le otto combinazioni mostrano il costo dei moduli al listino. Un prezzo ignoto rende il totale N/A. Cutter al plasma escluso per indisponibilità nella versione della guida. Nessun tetto ulteriore verificato.
- Trasporto escluso per Longhorn Guard, Wild Guard e Outrider. Il valore storico rimane in `serviceCapacity`. I salvataggi del calcolatore con un mezzo di servizio ignorano la capacità e il costo associati. Tutti e tre restano nel confronto generale.

## Veicoli

[Compare Vehicles](http://127.0.0.1:4173/#/confronta-veicoli) accetta 2–4 configurazioni, comprese copie dello stesso modello. I selettori permettono la ricerca per modello, nome, livello e rarità. Le pagine dei veicoli bloccano il modello. Quelle dei componenti conservano gli altri slot e confrontano tutte le versioni dello slot in esame, compresa la configurazione senza quel pezzo.

[vehicle-model.js](src/vehicle-model.js) usa gli ID delle 12 schede, le famiglie e gli slot di [tuning.json](data/tuning.json), la ricerca di [shipments.json](data/shipments.json) e la [tabella di controllo](data/vehicle-reference.json). I sette modelli acquistabili sono separati dai tre mezzi di servizio, dal noleggio e dall’elicottero. Un singolo slot accetta un solo componente della propria famiglia. I preset non creano livelli mancanti. I tre nomi interni Car Alarm, Car Horn e Nitro System non hanno una variante acquistabile accertata nel catalogo e restano fuori dai controlli.

| Famiglia | Effetto e ordine del calcolo |
|---|---|
| ECU | Valore interno del livello corrispondente × 3,6. La differenza viene ricavata prima dell’arrotondamento. Le [velocità interne](https://robrun.kulink.app/wiki/cars/) riproducono tutte le sette basi e i 21 incrementi del catalogo alla precisione pubblicata. |
| Intercooler e Turbo | Incrementi assoluti della forza motrice. Slot distinti 5 e 4. Il [calcolatore della community](https://robrun.city/calculators/vehicle-build) specifica che entrambi si aggiungono alla forza motrice. Il risultato è contrassegnato come calcolato, in m/s². |
| Sterzo e freni | Gli incrementi `fwLat` e `bwLat` dello sterzo sono separati per asse. Per i profili riscontrati, ciascun incremento si aggiunge al coefficiente Stock dello stesso asse. Per ogni asse i freni usano il valore `Block` Stock più il contributo `Block` del disco. La forza frenante rimane una grandezza diversa. |
| Bagagliaio | Celle Stock più sei volte la somma delle righe, entro gli slot della vettura. |
| Portacarichi | Slot Cargo Stock più gli incrementi dei rack. Il Van accetta tre rack, fino a 12 Cargo. Buletti Soltempra non ne accetta. |
| Radio | Gadget dedicato dell’auto di proprietà secondo la [guida alle modifiche](https://robrunwiki.com/en/mechanics/vehicle-mods/). Slot 1 del client. [Police Radio Legendary](https://robrun.city/items/police-radio) compare in tutte le sette schede dei modelli di proprietà ed è selezionabile nei preset compatibili. Nessun coefficiente numerico. |

La spesa somma i prezzi di acquisto documentati dei pezzi selezionati. Sedici pezzi hanno un’offerta. [Brake Rotor](https://robrun.city/items/brake-rotor) ha un listino di $11.500 ma manca il venditore. Il preventivo resta parziale. Nel calcolatore Cargo una selezione esplicita consente di stimare l’investimento con il [listino](ECONOMY.md). [Fukurou Spark](https://robrun.city/vehicles/fukurou-spark) ha noleggio gratuito per chi non possiede un’auto. Il Cargo Calculator consente una spesa personale separata. Il totale somma veicolo e spesa. La ricerca cumulativa dell’auto è distinta. I prerequisiti dei pezzi rimandano al pianificatore che evita di sommarli due volte. Un prezzo mancante lascia visibile solo la quota nota. Le differenze assolute sono `v − riferimento`. Il delta percentuale divide la differenza per il valore assoluto del riferimento e moltiplica per 100. Il rapporto è N/A quando il denominatore è nullo o manca. Le barre confrontano la stessa unità e sono relative al massimo della riga. I costi favoriscono il valore minore. Nessun punteggio aggregato. I prezzi per unità sono mostrati solo per modifiche monodimensionali.

La combinazione Fukurou Tensa con Improved ECU, Intercooler e Turbo Kit Epic costa $226.500 in componenti, $426.500 con auto, prima delle ricerche. Il valore di velocità è 89,82 km/h. La forza motrice di base è 8,2 m/s². Con gli incrementi da 0,5 per ciascun componente il risultato calcolato è 9,2 m/s². Il motore precedente rifiutava più modificatori della stessa statistica eccetto per bagagliaio e Cargo. La funzione `combinedStat` normalizza decimali e unità e somma gli incrementi assoluti con aritmetica decimale. Un valore ignoto resta nullo. Percentuali e fattori hanno semantiche distinte. Nessun componente corrente richiede una composizione mista senza ordine documentato. Le 63 combinazioni derivano da sette auto e tre possibilità per ciascun componente, Stock, Epic e Legendary. Le prove confrontano questi dati con le tre pagine dei componenti, la scheda auto e il comparatore.

Il catalogo consente 710.213 assegnazioni di slot. Per ciascun mezzo si moltiplicano i termini `1 + numero di componenti ammessi` di tutti gli slot, poi si sommano i prodotti. Il conteggio include cinque profili fissi e gli ordini equivalenti dei pezzi. In 473.477 assegnazioni tutti i componenti hanno un prezzo di acquisto. In 473.472 di queste è acquistabile anche la vettura modificabile. Il numero di assegnazioni descrive le scelte disponibili nel configuratore. La reperibilità di ciascun pezzo nella sessione del giocatore può variare.

Per le 11 automobili sono documentati avviamento, attesa fra cambiate, accelerazione in retromarcia, ripartizione frenante, freno a mano, aderenza a ruote bloccate, massa, passo, percentuale anteriore, sterzata, tempo di cambiata, aderenza generale per asse e 41 coppie di valori di spinta e cambio marcia. Le [schede dei modelli](data/vehicle-reference.json) distinguono i dati fisici dagli indicatori su 100 di velocità, accelerazione e maneggevolezza. I 33 indicatori della scheda corrispondono alla finitura di riferimento indicata per ogni modello fra le 58 lette sul client. Altre finiture possono avere barre diverse. Non si trasformano tali differenze grafiche in prestazioni. Scheda e confronto rapido usano `vehicleSummary` e la stessa precisione del garage.

### Confronto con il veicolo di serie · 17 dicembre

`vehicleSummary` usa le velocità di serie in m/s di tutte le 11 automobili e moltiplica per 3,6 prima del calcolo delle differenze. L’ultima marcia visualizza lo stesso dato. I valori interi di catalogo sono conservati. La velocità potenziata rimane N/A per i veicoli privi di ECU. Le quattro velocità precise sono 100,98 km/h per Longhorn Guard, 115,2 per Wild Guard, 102,6 per Outrider e 75,6 per Fukurou Spark.

I campi `handlingKey` e `wheelsKey` seguono i rimandi della [finitura](https://robrunwikijp.com/en/data/tables/carDescriptions/) alle tabelle [guida](https://robrunwikijp.com/en/data/tables/carHandlingDescriptions/) e [geometria](https://robrunwikijp.com/en/data/tables/carWheelsBaseDescriptions/). Per la Spark di noleggio `fukurou_spark_6` usa la guida della variante 1 e la geometria della 2. Il passo è 2,63639 m e la carreggiata è 1,38106 m. La Wild Guard usa il telaio della Wild e un profilo di guida separato. La carreggiata rimane neutra nel confronto.

Le cinque [finiture del Romanov R8](https://robrunwikijp.com/en/data/tables/helicopterDescriptions/) condividono il profilo fisico `romanov_r8_1`, la guida `romanov_r_8_1` e il motore `helicopter`. Sono disponibili massa, limite lineare, inclinazione massima e tempi di avvio e spegnimento. La velocità orizzontale resta N/A. La scheda sintetica mostra salita, discesa e quota.

`stockChanges` usa i contributi restituiti dal configuratore. Il grafico confronta la variazione di ogni configurazione rispetto alla propria vettura di serie. La scala di ogni statistica comprende lo zero e gli estremi delle sole differenze note. A parità di segno ogni incremento additivo occupa un segmento di lunghezza proporzionale al suo valore assoluto. Con più componenti identici la legenda raggruppa ID e quantità, mantenendo i singoli segmenti. Un contributo mancante rimane N/A. Quando è noto solo il bonus si omette la percentuale. La somma Turbo e Intercooler è identificata anche sulle card. Il parametro calcolato è distinto da una misura di accelerazione su strada.

### Trazione e variazioni di aderenza

Il 17 dicembre 2026 la verifica in sola lettura di `CarViewDescriptions` ha confrontato il campo `WheelDrive` con i tre stati di `CharacteristicsTransport` in quattro pannelli del client Steam 27322087. Sulle 50 finiture delle sette auto acquistabili la sigla è stabile per modello. FWD indica la trazione anteriore, RWD la posteriore e AWD l’integrale. La sigla descrive la scheda di inventario. La ripartizione anteriore resta una statistica distinta. Mancando una scheda con quel profilo, ai mezzi di servizio, alla Spark e al Romanov R8 non viene attribuita alcuna sigla.

Nelle sette chiavi le 49 tessere leggono da `vehicleEngine` trazione, velocità, accelerazione, maneggevolezza, posti, celle del bagagliaio e slot Cargo. I tre indici sono su 100 e si riferiscono alla finitura registrata. Non entrano nei calcoli della forza motrice. Le tre etichette dei contatori con icona sono traduzioni redazionali.

`steeringDifference` interviene se manca la base e restituisce **bonus B − bonus A** su ogni asse della stessa auto. Solo lo slot di sterzo vuoto produce un contributo nullo per scelta del giocatore. Modelli diversi, componenti privi di valore e operatori diversi dalla somma escludono il confronto. Sulla Tensa il passaggio da Steering Rack Epic a Reinforced Steering Rack Legendary aumenta il modificatore di 0,0525 davanti e 0,15 dietro. Su una Tensa di serie si parte da 2,34 e 2,46. Lo sterzo Epic porta i due valori a 2,3925 e 2,61. Con la variante Legendary diventano 2,445 e 2,76. Per i profili futuri senza base verificata restano disponibili gli incrementi e le loro differenze, con N/A su totale e percentuale. Le prove coprono 126 confronti, dati mancanti e cambi di modello.

I salvataggi locali si integrano con `rob-run-atlante.v1`. I confronti sono esportati come JSON versione 1 con i soli ID modello e slot. L’URL porta il medesimo JSON codificato Base64URL nel frammento. I dati passano per il medesimo controllo di compatibilità prima di modificare il confronto. Il file di importazione ha un limite di 32 KiB. La condivisione non invia dati a servizi remoti.

Per le sette vetture modificabili sono stati riscontrati 77 abbinamenti fra modello e componente della [tabella dei modificatori](https://robrunwikijp.com/en/data/tables/carUpgradeDescriptions/). Delle 56 variazioni per asse, 17 erano arrotondate. Il catalogo in [tuning.json](data/tuning.json) conserva fino a cinque decimali. Il profilo `tireKey` individua la coppia Stock della [tabella degli pneumatici](https://robrunwikijp.com/en/data/tables/carTireFrictionDescriptions/) anche quando la finitura e gli pneumatici hanno chiavi diverse. Sulla Tensa il Racing Rotor porta il coefficiente posteriore a ruote bloccate da 2,5 a 2,668. La misura generale di 2,46 rimane distinta. Le due serie di incrementi motore riguardano il parametro di serie `driveForceAcceleration`. La [regola documentata](https://robrun.city/calculators/vehicle-build) descrive contributi additivi. Non occorre imporre un ordine tra somme. Le misure di guida effettive dipendono anche da terreno e marcia.

## Grafici delle varianti virtuali

Le 46 schede, il confronto e la simulazione di protezione leggono la funzione `shot` in [compare-model.js](src/compare-model.js). Ogni [riferimento di variante](data/weapon-details.json) è associato per ID a una coppia distanza finale e valore minimo in [comparison.json](data/comparison.json). Si mantengono il valore pieno fino alla soglia inclusa e il minimo a partire dalla fine degli intervalli riportati. Il minimo è distinto dalla portata massima, che resta N/A. Il totale per le varianti con più impatti presuppone che tutti contino. Il valore mantenuto è `100 × valore / valore iniziale`, la riduzione è il complemento a 100.

### Curve per variante · verifica del 18 dicembre

Ogni ID ha quattro punti ordinati. La fine della fascia a valore pieno proviene da `stats`, i due punti interni da `curves` e l’ultimo da `plateaus`. I valori in archivio sono per singolo impatto. Per un intervallo da `(x₀, y₀)` a `(x₁, y₁)` il valore di gioco a distanza `d` è `y₀ + (y₁ − y₀) × (d − x₀) / (x₁ − x₀)`. Il totale moltiplica il risultato per il numero di impatti una sola volta. Il primo punto al minimo può precedere la fine della tabella. Non si arrotonda durante il calcolo.

La [scheda JP-7](https://robrunwikijp.com/en/weapons/jp_7_m_1/) descrive la progressione lineare in ciascun intervallo. La [tabella della build 4055](https://robrunwikijp.com/en/data/tables/weaponDescriptions/) censisce tre intervalli per ID. Le coordinate intermedie sono state riscontrate su più fonti della community riportate in [SOURCES.md](SOURCES.md) e in `curveReview.byId`. La verifica riguarda i valori per variante, senza attribuire la stessa versione a tutte le fonti.

Il [componente dei controlli](src/chart-ui.js) conserva la scelta in localStorage e la applica alle tre viste.

- **Curve documentate** è l’impostazione iniziale. Il modello richiede entrambi i punti interni, distanze strettamente crescenti e valori coerenti con gli estremi. In caso di profilo incompleto conserva solo gli estremi verificati.
- **Solo estremi** mostra la fascia iniziale e il valore alla fine della tabella. Le distanze interne rimangono N/A.
- **Campioni ogni 25 m · stima** aggiunge alle fasce certe le [misure facoltative dei giocatori](https://robrun.fun/en/duel/), con simboli isolati. La versione delle misure è ignota.

Le regole del server relative alla protezione restano separate. La simulazione è facoltativa e il suo grafico mostra il conteggio intero a passi di un metro.

### Scala dei confronti · 17 dicembre

Le schede e i due confronti usano `distanceScale` per ricavare le distanze dalle varianti selezionate. La scala estesa aggiunge un margine grafico di 10 m all’ultima soglia, come nelle schede. Il bordo destro del grafico non rappresenta una portata. La scala iniziale dei confronti va da 1 a 100 m. Scegliendo una soglia superiore a 100 m si attiva automaticamente la scala estesa. Tornando alla scala iniziale o cambiando famiglia si conserva la distanza entro i limiti della vista. `duel.fullRange` e `duel.meters` sono salvati insieme.

`plotSegments` interrompe il tratto in corrispondenza di un dato mancante o di un campione facoltativo. Il rombo identifica il campione anche quando il cursore si trova altrove. Nella tabella delle varianti lo stesso simbolo indica le differenze che dipendono da una misura non confermata, anche nella colonna di riferimento. Le serie della simulazione di protezione si aggiornano quando cambiano i modelli, le armature o le opzioni. Lo spostamento del cursore riusa le serie già calcolate.

Nel progetto sorgente, `tests/compare.test.mjs` e `tests/expansion.mjs` confrontano le quattro soglie di ciascuna delle 46 schede in entrambi gli strumenti, per 368 letture. I test Node verificano ogni metro dei 138 segmenti e la coerenza con le cinque armature. La prova copre anche il ripristino della scala, il cambio di famiglia, il clic e il tocco in cinque risoluzioni.

## Shipments

[All Shipments](http://127.0.0.1:4173/#/shipments) apre un unico piano. Il ritratto di Larry è centrato 30 unità a sinistra dell’origine. Documents e Construction si sviluppano in alto a sinistra, Vehicles in basso a sinistra, Furnishings, Production e Gadgets in alto a destra, Weapons e Gear in basso a destra. Posizioni fisse e dati di controllo sono in [shipment-layout.json](data/shipment-layout.json). I valori di asse delle categorie provengono dai RectTransform del client. I passi verticali sono quelli di SelfSlideY, con segno secondo il ramo. Le ascisse sono state rilevate sulla cattura completa fornita dal proprietario il 14 dicembre. I 172 ID sono stati associati in base a icone, rarità, ramo, requisiti e predecessori. Il [riferimento web](https://metaforge.app/rob-run/shipments) rimane separato dalla fonte delle coordinate.

Il client fornisce la griglia 60 × 90, il nodo 100 × 100 e il riferimento del ritratto di 286 × 306. Le otto illustrazioni di categoria da 312 × 348 pixel conservano la trasparenza dei rispettivi sprite. Sono registrate con gli identificativi in [shipment-layout.json](data/shipment-layout.json). Sono verificati anche i 29 raccordi iniziali alle rispettive categorie. Il comando a schermo intero mantiene il selettore dei rami e supporta Esc.

Le griglie per tastiera e touch coincidono. In `Shipments_2` la linea centrale cade a 240,5 px, i raccordi superiori a 97,5 e quelli inferiori a 431. Due colonne adiacenti distano circa 101 px per 120 unità. Da queste misure [il modello](src/shipments-model.js) usa uno scarto grafico di 40 unità dagli attacchi, cioè −170 e +226 rispetto all’asse centrale. La verifica locale legge in memoria i pixel originali e ne controlla l’impronta, la scala e lo scarto in sei punti con tolleranza 1,5 px. I rami che condividono una linea sono disegnati per ultimi se selezionati. Le immagini del tutorial non fissano le ascisse attuali. In particolare, a destra del ritratto il tutorial mostra Weapons e il prefab attuale colloca Furnishings.

La prova Chromium in `tests/shipments-reference.mjs` legge solo per i test il file locale `assets/shipments/shipment_tree.png` (1497 × 805). Verifica l’impronta SHA-256 e legge le linee colorate di 30–31 pixel. Usa i 1237 px fra Documents e Gadgets per calcolare un’unica scala sui due assi. Confronta gli ID nell’ordine rilevato per riga, le rarità e le posizioni dei centri delle miniature della wiki. Verifica gli otto gruppi, Larry e i 58 tratti orizzontali dei raccordi. Nelle cinque risoluzioni lo scarto massimo equivalente sulla cattura è di 0,93 px. Il file non è richiesto dalla pagina ed è escluso dalla build. Non è nota la versione della cattura.

In `Shipments_3` si leggono quattro riquadri e quattro profili parziali. Il passo locale di 46 px conferma la distanza tra le due radici di Production. L’asse del vecchio tutorial passa tra le due radici e il raccordo è a −180 unità. Nella cattura completa l’asse si allinea alla seconda radice, con raccordo a −170 come negli altri rami superiori. Prevale quest’ultima misura.

Il filtro di categoria ritaglia il piano e ne conserva le distanze relative. I 142 archi di ricerca sono distinti dai raccordi grafici alle categorie. Il totale lordo è di 172 schede e $36.182.000. Smoke Grenade non ha una posizione attiva nel client di riferimento. La vista completa ne conserva il posto visibile nella cattura nella decima riga di griglia in basso. L’arco di ricerca la aggira senza includerla nei prerequisiti. Il filtro **Stato → Solo ricerche attive** elimina lo spazio riservato e ripristina la posizione del successore secondo il client. Per il piano valgono 171 nodi e $36.132.000. Lo sprite Vendor è quello collegato al pannello centrale del client. La grafica originale contiene la scritta Lenny. La funzione è chiamata Larry nel riferimento.

## Mappe e misure

I 7 fondi sono locali. World usa GlobalMap, la sua anteprima e il dettaglio GlobalMap_City del secondo canale UV. Looty Bay, Lenny’s Motel, Sales Center, due varianti Settlement e Prison sono proiezioni ortografiche dei livelli originali MapMeshView del client. La procedura disegna i triangoli nelle coordinate delle scene, rispettando materiali, contorni e colori dei livelli. L’illuminazione del client e i dati dinamici di una sessione non sono riprodotti.

[map-model.js](src/map-model.js) conserva le coordinate storiche di [maps.json](data/maps.json). I punti locali hanno un ancoraggio X/Z da [cartography.json](data/cartography.json). Con limiti sinistra, alto, larghezza e altezza, la proiezione è `u = (X − sinistra) / larghezza`, `v = (alto − Z) / altezza`. L’asse positivo Z sale verso l’alto. Sul mondo, il rettangolo è `[−47,22; 50,06; 100; 100]`. Le celle usano `X = (colonna + |riga mod 2| / 2) × 1,0132785` e `Z = −riga × 0,8775`. La misura somma le lunghezze euclidee X/Z tra i punti selezionati. Le unità locali e mondiali non sono convertite in metri o in itinerari.

711 punti comprendono 157 POI preesistenti, 510 insediamenti, 27 edifici speciali e 17 ulteriori marker. La verifica indipendente sulle mesh copre 537 celle e 13 centri con scarto inferiore a 0,001 unità. Le altre verifiche coprono limiti, proiezione inversa, ancoraggi, conteggi, controlli visivi e collegamenti. Si possono selezionare punti sovrapposti dalla lista. Le celle numerate vengono mostrate al dettaglio, oppure tramite ricerca o filtro. I marker di edifici omonimi irrisolti non ereditano automaticamente il bottino di una scheda.

Nel [layout A](https://robrunwikijp.com/en/places/settlement-a/) la build 4055 descrive 15 alternative di dieci lotti. Il lotto 10 non compare in alcun gruppo. Nel [layout B](https://robrunwikijp.com/en/places/settlement-b/) le posizioni attive sono 9, 10, 12–17, 19 e 20. Il tratteggio conserva le posizioni censite ma inattive. Il filtro nasconde i lotti estranei al gruppo e mantiene gli altri punti di interesse. La scelta personale viene memorizzata per mappa e origine e condivisa con il link. [La mappa attiva è scelta dal server](https://robrun.city/sources). «Riconosci il layout» confronta i numeri osservati con tutti i gruppi e restituisce ogni corrispondenza, mantenendo visibili i casi ambigui. Il salvataggio esplicito memorizza per ciascuna cella l’ultima osservazione personale con data e nota facoltativa. Il link dalla World Map recupera la scelta. Il testo privato è escluso dai link condivisi. Il layout visibile non attesta la proprietà o l’occupazione di un lotto.

Il collegamento diretto `#/mappa/world/district-9-23` apre Highlands 23. Il link generato dalla mappa codifica posizione normalizzata, fattore di zoom, punto, ricerca, livelli e origine. Dopo la prima modifica a una vista aperta da link, l’indirizzo passa a `#/mappa` per conservare le modifiche locali al ricaricamento. Usare **Copia link** per ottenere il collegamento alla vista aggiornata. Le mappe usano materiali del gioco locale. La redistribuzione richiede una verifica dei diritti.

## Riproduzione delle verifiche

Dalla radice del progetto, con il client del proprietario, eseguire le verifiche di sola lettura seguenti. La suite crea un profilo temporaneo di Chromium e un server locale di prova.

```powershell
$client = 'D:\SteamLibrary\steamapps\common\Rob Run\ROB RUN_Data\StreamingAssets\aa\StandaloneWindows64'
node scripts/verify-world.mjs $client
node scripts/verify-client.mjs $client
node scripts/verify-descriptions.mjs $client
node scripts/verify-sprites.mjs $client
node scripts/verify-key-map.mjs $client
$env:RR_TEST_SINGLE_PROCESS = '1'
npm.cmd run test:all
```

Per rigenerare i fondi dopo aver controllato versione e permessi, usare `node scripts/export-maps.mjs $client`. Un ID finale limita la rigenerazione a una mappa, ad esempio `prison`, `world` o `region`. La modalità `node scripts/export-icons.mjs $client --vendor` aggiorna solo il ritratto centrale. Con `node scripts/export-icons.mjs $client --branches` si aggiornano le otto illustrazioni dei rami. Gli esportatori scrivono nel progetto. Confrontare gli esiti con la versione precedente prima di sostituire i dati verificati.

## Schede degli oggetti · 13 dicembre

Le 551 schede di inventario, veicoli e Cargo con un testo autentico usano `data/descriptions.json`. La chiave di inventario può differire dalla chiave dello sprite. Il client può anche riutilizzare il testo di un altro livello. Per esempio, Decoder Uncommon ed Epic condividono la descrizione che indica il baratto. Legendary ha un testo distinto. Le 463 stringhe di gioco provengono dalla tabella en-US. Le traduzioni in verde sono della wiki. I parametri delle tre Action Camera da completare sono i livelli 2, 3 e 4 di Notoriety. I due testi usano lo stesso valore. Il componente rispetta i paragrafi del gioco, rimuove i tag di stile e tratta il contenuto come testo. Le voci tecniche prive di testo specifico conservano le note della wiki.

Le mini-mappe usano il catalogo `keyUses` in `data/cartography.json`. L’identificativo della scheda porta al POI e, se presente, alla coordinata della serratura. `project` calcola la stessa coppia normalizzata per il riquadro di dettaglio, la panoramica e la mappa estesa. L’indirizzo termina in `/uso/ID`. La posizione del POI ordinario resta immutata. Un link con una chiave estranea al luogo apre solo il luogo. Gli oggetti utilizzabili in un edificio sono distinti dai suoi possibili ritrovamenti.

I 33 accessi di Looty Bay comprendono 14 Safe Key, 13 Room Key, 4 Keycard e 2 ID Card. La scena city conferma 28 punti di utilizzo. Gli altri cinque segnaposto identificano l’edificio. A Loraine Hills Room Key, Safe Key e Keycard conducono rispettivamente ai cottage 5, 4 e 3. La Room Key di Downtown per il Convenience Store punta all’esercizio a nord. Quella degli hotel di Sunny Beach porta al Reef Hotel. Deposit Box Keys da completare rimanda alla banca. Il mazzo completo e il Code Tablet completo si scambiano al Motel. La Master Key non ha una posizione fissa.

Per ripetere i controlli in sola lettura, impostare `$client` sulla cartella `StandaloneWindows64` dell’installazione locale del proprietario ed eseguire i comandi seguenti.

```powershell
node scripts/verify-descriptions.mjs $client
node scripts/verify-key-map.mjs $client
```

Le anteprime nelle Collection collegate e nella classifica condividono la stessa funzione. Su 108 schede di requisiti e tre schede di casse si generano 150 righe con 520 icone per risoluzione. La quantità in tabella riguarda la scheda visitata, mentre ogni contatore indica il requisito del singolo componente. Il bordo identifica l’oggetto corrente.

Lo zoom di Shipments mantiene il riferimento al cursore anche quando cambiano i margini automatici dell’albero o compaiono le barre di scorrimento. Con due dita usa distanza e centro del gesto. La modalità di adattamento reagisce al ridimensionamento del riquadro. Lo zoom manuale resta indipendente.

### Finestra delle caratteristiche

I riquadri a destra della descrizione mostrano 270 caratteristiche su 125 oggetti. `src/characteristics.js` risolve solo le proprietà della variante corrente. `src/records.js` usa lo stesso componente per entrambe le finestre. Le due righe hanno il rispettivo attributo di lingua e i valori condividono la stessa origine numerica. I decimali sono formattati in base alla lingua. Le 28 etichette di `characteristics` in [descriptions.json](data/descriptions.json) sono verificate con la tabella en-US. Le diciture di `supplementary` sono integrazioni redazionali per dati del catalogo, tra cui i valori del garage per asse. Non sono trascrizioni del gioco.

- Per le Versatile Pouch si leggono le tasche della scheda. Per le Sports Bag si moltiplicano le righe aggiunte per le sei colonne dell’inventario. I bonus risultano +12, +24 e +36. La capienza totale rimane separata.
- Gli altri dati di equipaggiamento si basano sui campi della scheda. Le righe di cura distinguono l’effetto immediato dal recupero per secondo. Le statistiche virtuali riusano il modello condiviso e segnalano i calcoli derivati.
- Gli incrementi del garage mostrano gli estremi fra le auto compatibili del configuratore. Gli interventi sugli assi mantengono gli intervalli anteriore e posteriore distinti. I valori sono aggiunte, non prestazioni assolute.
- Le diciture dei potenziamenti di velocità riflettono il testo dell’interfaccia originale. I coefficienti provengono dalle regole dei simulatori. La trascrizione di un bonus non costituisce una verifica della durata effettiva del processo. Per i moduli con sola indicazione qualitativa si conserva il testo.
- I testi dei riquadri hanno fondo #14201f e usano #ffffff per EN e #79ff9b per IT. La descrizione è a sinistra. Ogni caratteristica occupa un quadrato di lato uniforme a destra, da 156 a 196 pixel in base alla larghezza dello schermo. Su schermi stretti si scorre orizzontalmente all’interno del gruppo. La descrizione può crescere in altezza per mostrare il testo integrale.
