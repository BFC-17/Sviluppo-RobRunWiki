# Registro delle fonti

## Revisione del 20 dicembre 2026

La [scheda sulla disponibilità della Crypto Farm](https://games.gg/rob-run/guides/rob-run-crypto-farm-release-status-how-it-works/) e i [contenuti in preparazione](https://robrun.city/datamining) documentano i record presenti nel client. La patch natalizia non pubblica un tasso di produzione del banco.

I quattro Cottage sono associati attraverso la Room Key 7 e il profilo 3 nodi/10 contenitori di [house6](https://robrunwikijp.com/en/city/cottage-house6/), il profilo 2/7 e la Safe Key di [house8](https://robrunwikijp.com/en/city/cottage-house8/), la piantagione a nord e l’Elite Cottage rimanente. Le due schede dei minimarket con 7 nodi e 8 contenitori hanno lo stesso elenco di oggetti.

I conteggi del 20 dicembre derivano dalle planimetrie pubbliche della [sala VIP](https://unofficialrobrun.com/map/looty-bay?building=28), del [Cottage](https://unofficialrobrun.com/map/looty-bay?building=4), della [galleria](https://unofficialrobrun.com/map/looty-bay?building=0), della [banca](https://unofficialrobrun.com/map/looty-bay?building=19) e della [polizia](https://unofficialrobrun.com/map/looty-bay?building=24). Il confronto ripetibile con la build Steam 27506826 è in scripts/verify-raid.mjs.

## Mappa e Collection · 19 dicembre 2026

Il [censimento dei punti Cargo](https://unofficialrobrun.com/odds/cargo) distingue 170 punti casuali in 28 edifici e 8 posizioni fisse, 5 in banca e 3 in armeria. In `data/raid.json`, `randomSpots` è indicizzato per punto sulla mappa e `fixedRooms` rimanda alle stanze verificate. Per i cottage si confrontano le serrature della [Keycard a nord](https://unofficialrobrun.com/wiki/item/vip_key_3), della [Room Key centrale](https://unofficialrobrun.com/wiki/item/room_key_7) e della [Safe Key a sud](https://unofficialrobrun.com/wiki/item/safe_key_14). Il quarto cottage corrisponde per esclusione all’Elite Cottage. La seconda sede Downtown del Convenience Store è indicata come sud dalla fonte e come centrale nella mappa. Le schede omonime senza associazione univoca rimandano alla mappa.

Le guide delle stanze documentano solo alcuni tipi. Per esempio, la [guida a Reef e Seasons](https://rr-wiki.com/en/guides/oteli-reef-i-seasons) segnala quattro Cargo nella stanza chiusa del Reef, tra cui due Closed Money Bag. Un punto casuale può essere vuoto. I conteggi per stanza e i punti dell’intero edificio non si sommano.

La descrizione di gioco `description.collection_table_description` e le schermate di [Rob Run Collection Table and Collections Explained](https://allthings.how/rob-run-collections/) documentano il confezionamento degli oggetti alla Collection Table. La cassa è il risultato della ricetta. Le corrispondenze con i requisiti e le alternative servono alla ricerca e alla sezione «Collection collegate». Per il bottino restano le varianti del luogo e le segnalazioni di `data/collection-loot.json`, senza dedurre nuovi drop dalle ricette. Per le guide si usano gli ID degli accessi e le stanze di `data/raid.json`.

Consultazioni dall’11 al 19 dicembre 2026. La wiki distingue conferme primarie, estrazioni pubblicate dalla community, informazioni da verificare e numeri superati.

Il [registro del terzo aggiornamento](data/revision-sources.json) alimenta [Fonti e crediti](http://127.0.0.1:4173/#/fonti). Le [note tecniche](TERZO_GOAL.md) documentano i risultati riproducibili e le [lacune](MISSING_DATA.md) distinguono i dati da verificare dalle funzionalità disponibili.

Il 18 dicembre 2026 il riferimento di inventario `settlement_sale_1` della build Steam 27322087 ha confermato lo sprite `5049513860864210185` dell’atlante 4K. Il PNG di Settlement Title Uncommon misura 194 × 210 px. Lo sprite omonimo `3106610376606777871` è distinto. Le condizioni di uso locale sono nel [registro delle immagini](data/image-sources.json).

I fondi cartografici, il ritratto, le otto illustrazioni di categoria e gli assi dell’albero sono stati verificati sui livelli del client Steam 27283535. L’uso rimane locale. Il progetto cita [MetaForge](https://metaforge.app/rob-run) nel footer e riporta [le condizioni di accesso](https://metaforge.app/api-access) nei crediti. Nessuna chiamata a servizi esterni è necessaria durante la consultazione ordinaria.

Il 17 dicembre 2026 è stata verificata la corrispondenza tra le [finiture delle auto](https://robrunwikijp.com/en/data/tables/carDescriptions/), i [profili di guida](https://robrunwikijp.com/en/data/tables/carHandlingDescriptions/) e le [dimensioni](https://robrunwikijp.com/en/data/tables/carWheelsBaseDescriptions/) della build 4055. Il [Romanov R8](https://robrunwikijp.com/en/data/tables/helicopterDescriptions/) utilizza le proprie tabelle di [fisica](https://robrunwikijp.com/en/data/tables/helicopterPhysicsDescriptions/), [guida](https://robrunwikijp.com/en/data/tables/helicopterHandlingDescriptions/) e [motore](https://robrunwikijp.com/en/data/tables/vehicleEngineDescriptions/). I campi impiegati sono registrati in [vehicle-reference.json](data/vehicle-reference.json).

Il 17 dicembre 2026 sono stati ricontrollati i dati locali del client Steam 27322087. Le associazioni tra `WheelDrive`, le tre sigle, gli indici e le etichette inglesi di `CharacteristicsTransport` sono verificate da `scripts/verify-client.mjs` e `scripts/verify-descriptions.mjs`. I [profili](data/vehicle-reference.json) mantengono separati i parametri fisici, la trazione della scheda e la finitura di riferimento. [ROB RUN Companion](https://robruncompanion.com/vehicles/fukurou-tensa/) riporta anche indici stimati. Non vengono usati per derivare una forza motrice o un coefficiente laterale.

Il 17 dicembre sono state ricontrollate anche le [soglie delle varianti](https://robrunwikijp.com/en/data/tables/weaponDescriptions/) della build 4055. Il [catalogo JSON del 21 novembre](https://robrun-wiki.online/data/weapons.json) riporta la prima soglia e non documenta i punti intermedi. La [scheda dell’Intercooler](https://robrun-wiki.com/en/wiki/vehicles/intercooler/) lascia aperto il cumulo dei due incrementi motore. Il riscontro successivo sul calcolatore di RobRun City è descritto nella sezione dedicata all’aderenza e alla forza motrice.

Il 14 dicembre 2026 il proprietario ha fornito `assets/shipments/shipment_tree.png` (1497 × 805, versione non specificata) come riferimento di Shipments. [Coordinate e impronta](data/shipment-layout.json) e [metodo di verifica](TERZO_GOAL.md) documentano le 172 posizioni. Le immagini del tutorial Shipments_2 e Shipments_3 servono ai controlli degli interassi. La build locale Steam 27322087 resta il riferimento per le 171 voci attive, gli scostamenti verticali e le categorie delle 29 radici. Il controllo del 18 dicembre ha esaminato 3.929 oggetti di tipo 114 nel bundle scriptableobjects. VendorTreeNodeViewDescriptions permette di controllare la geometria rispetto ai genitori indicati dalla Wiki. Più nodi possono condividere la stessa ordinata. Per confermare ciascun prerequisito e costo servono dati del server con ID e versione. Anche il [calcolatore segnalato su Steam](https://steamcommunity.com/app/4262460/discussions/0/564799430246680270/?ctp=2) è un progetto della community che riutilizza dati Wiki. La cattura rimane nel progetto per i test. Non è prevista la sua distribuzione.

Il 13 dicembre sono state verificate le otto ricette del Motel tramite [ROB RUN Wiki](https://robrunwikijp.com/en/barter/), [Pro ROB RUN](https://pro-robrun.ru/en/barter/) e il [registro della porta](https://robrunwiki.net/barter/). Il catalogo è in [barter.json](data/barter.json). I dati di [nove ricette](https://robrunwikijp.com/en/data/tables/barterRecipes/) sono stati confrontati con le [otto offerte del venditore](https://robrunwikijp.com/en/data/tables/barterTraders/). Le chiavi delle ricette distinguono anche le due offerte con lo stesso risultato. Le immagini Barter_1 e Barter_2 del tutorial locale confermano la porta. La schermata dimostrativa Barter_3 mostra tre tablet per Glass Cutter e una Electronic Fuse Epic con 250.000 dollari per la Legendary. Per Drill mostra una sola USB e 10.000 dollari insieme alla camera. La tabella di gioco della build 4055 e gli elenchi degli scambi concordano invece su due USB complete, una Action Camera Epic completa e 50.000 dollari. Usiamo questi ultimi requisiti. Le immagini del tutorial restano nel client.

Per gli effetti delle postazioni si usano la [guida della produzione](https://robrunwikijp.com/en/production/), i [contatori](https://robrun.city/items/banknote-counter) e le [varianti di difesa e allarme](https://wikily.gg/rob-run/base-defense). Il [riscontro sulla scelta lato server](https://robrun.city/sources) distingue i dati della partita dai [layout](https://robrun.city/base). La [guida veicoli](https://robrunwikijp.com/en/guides/car-tuning/) distingue gli incrementi motore confermati dalla loro somma calcolata.

| Ambito | Fonte ed evidenza | Impiego |
|---|---|---|
| Identità | [Kefir](https://robrun.com/en) e [Steam, app 4262460](https://store.steampowered.com/app/4262460/ROB_RUN/) | Verified per titolo, sviluppatore, distribuzione su Windows e accesso anticipato dal 4 novembre |
| Versione dei numeri | [Metodo dello snapshot giapponese](https://robrunwikijp.com/en/about/) | Community Reported, 0.7.0 build 4055 del 27 novembre, Steam build 26866884 |
| Inventario e armi | [Items](https://robrunwikijp.com/en/items/), [Weapons](https://robrunwikijp.com/en/weapons/), [Gear](https://robrunwikijp.com/en/gear/) e [Combat](https://robrunwikijp.com/en/mechanics/combat/) | 499 record, 46 varianti con statistiche, inventario, protezione, guarigione e misure della dispersione. Ogni variante ha un riferimento specifico in weapon-details.json |
| Commercio e sblocchi | [Negozi](https://robrunwikijp.com/en/shops/) e [Shipments](https://robrunwikijp.com/en/shipments/) | Prezzi presso il commerciante, costo del singolo nodo di ricerca, prerequisiti |
| Bottino | [ROB RUN Wiki, Valuables](https://robrunwiki.com/en/items/category/valuables/) e [dati aperti](https://robrunwiki.com/en/data/) | Associazione del gruppo di spawn mediante corrispondenza di nome, rarità e prezzo. Il confronto esclude gli abbinamenti discordanti |
| Collection | [Indice dei quattro slot](https://robrunwikijp.com/en/collections/), [ricette della community](https://robrun.wiki/systems/collection-table/) e [riscontro del tracker](https://robrun.ro/en/colectii) | Per ogni slot, confronto dei requisiti con gli ID dello snapshot. I test ricalcolano i 34 totali pubblicati. I contenuti diffusi dai giocatori restano versionati |
| Cargo | [Tabella dei 47 tipi](https://robrunwikijp.com/en/cargo/), [guida ai Cargo](https://robrunwiki.com/en/mechanics/cargo/) e [verifica indipendente della cassa Unique](https://robrun.city/items/unique-collection-crate) | Tipologia, rarità, prezzi, tempi di apertura, ricompensa di sequestro e scala Smuggler |
| Notoriety | [Livelli e punti](https://robrunwikijp.com/en/mechanics/notoriety/), [riscontro dei punti](https://robrundb.com/guide/notoriety) e [regole aggiornate al 10 dicembre](https://robrunwiki.com/en/guides/notoriety/) | Punti al livello successivo e scale per venditore. La revisione del 10 dicembre supera l’indicazione precedente per il giocatore solo in Mixed |
| Veicoli e modifiche del 13 dicembre | [RobRun City per modello](https://robrun.city/vehicles/fukurou-tensa), [Police Radio](https://robrun.city/items/police-radio), [Brake Rotor](https://robrun.city/items/brake-rotor), [listini](https://robrunwikijp.com/en/guides/car-tuning/) e [noleggio gratuito](https://robrunwiki.com/en/how-to/free-car/) | [Registro degli 11 modelli](data/vehicle-reference.json) con URL, finitura di riferimento, stato delle verifiche e regole sui prezzi. Gli indicatori di serie e gli slot sono verificati sul client. Gli altri dati di guida provengono dalle schede della community |
| Veicoli | [Modelli e configurazioni](https://robrunwikijp.com/en/vehicles/), [guida alle spedizioni](https://robrunwikijp.com/en/guides/cars/) e [riscontro su prezzi e moduli](https://robrunbase.com/vehicles) | Ogni veicolo in vehicles.json ha un collegamento al modello e una valutazione in italiano basata sulle sue statistiche. Le varianti estetiche sono raggruppate. La guida conferma il noleggio della Spark e l’assenza di bagagliaio e slot Cargo sul [Romanov R8](https://robrunwikijp.com/en/vehicles/romanov_r8/) |
| Base e produzione | [Cicli di produzione](https://robrunwikijp.com/en/production/) | Postazioni virtuali, capacità, moduli, tempi, rese documentate e prezzi |
| Mappa | [Schede degli edifici](https://robrunwikijp.com/en/businesses/), [mappa del gioco](https://robrunwikijp.com/en/city/) e [coordinate di riferimento](https://robrun-wiki.online/data/map-points.json) | 28 edifici con bottino elencato e 157 punti leggibili della fonte del 21 novembre. Lo schema è disegnato dalla wiki nelle coordinate locali |
| Aggiornamenti e osservazioni | [News Steam](https://store.steampowered.com/news/app/4262460), [discussioni Steam](https://steamcommunity.com/app/4262460/discussions/), [guida Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=3838659344) | Contesto di patch e usi del Fence, dello Smuggler e della Collection Table |
| Community | [Discord del gioco](https://discord.gg/robrun), [discussione Reddit sul tracker](https://www.reddit.com/r/robrun/comments/1y4wa1x/rob_run_collections_helper/) | L’invito pubblico identifica il canale. I messaggi Discord non erano consultabili in modo riproducibile. Reddit documenta l’uso di screenshot per il riconoscimento delle Collection |
| Gameplay | [Trailer ufficiale](https://www.youtube.com/watch?v=4_y6ABpjjfc) e [gameplay con indice temporale](https://www.youtube.com/watch?v=89KdGaxjhFU) | Contesto visivo. Le descrizioni video non costituiscono misure dei prezzi |

## Risorse visive

Il marchio originale ROB RUN e il panorama provengono dalla cache della libreria Steam dell’app 4262460. Il [registro per ID](data/image-sources.json) documenta le immagini del client Steam 27283535 e i quattro file forniti dal proprietario. Il [rapporto](IMAGE_COVERAGE.md) mostra le associazioni e le correzioni. Il catalogo usa solo percorsi locali di data/art.json e l'immagine aggiuntiva del secondo slot. Le vecchie chiavi di icon-references.json restano per riscontro storico. © Kefir e rispettivi titolari. Il riuso pubblico richiede un controllo dei permessi.

Il 14 dicembre 2026 [il nuovo logo della wiki](assets/rob-run-wiki.svg) incorpora [l’originale](assets/rob-run.png) byte per byte. WIKI, by BFC & Doke, fiamme, fulmini e frammenti di roccia sono tracciati realizzati per questa wiki. Il marchio originale resta di proprietà del titolare. L’uso è locale.

Il client locale, build Steam 27322087, ha permesso di ripetere i cinque riscontri descritti in [TERZO_GOAL.md](TERZO_GOAL.md). I dati di acquisizione delle versioni precedenti rimangono associati ai rispettivi asset.

### Confronto con MetaForge

Il 12 dicembre 2026 sono state consultate 13 pagine del [database ROB RUN](https://metaforge.app/rob-run/database/all/page/1). Il campo meta conserva pagina e indice assoluto, a partire da 1. Sono state identificate 481 corrispondenze fra le 482 voci. Electronic Fuse Exotic manca nello snapshot locale. Per alcune chiavi omonime il controllo usa anche il luogo nella descrizione del client. Il campo acquisition registra la provenienza delle icone a risoluzione superiore. La wiki serve le copie locali.

Le [regole API](https://metaforge.app/api-access) richiedono attribuzione visibile, cache e identificazione del progetto, con un limite gratuito di 20 richieste al minuto per IP. La rete della shell ha negato l'accesso diretto. Il contenuto pubblico è stato verificato tramite il lettore web. Lo strumento di manutenzione accetta solo dati da export autorizzati e verifica la corrispondenza della singola immagine. Consultare le [condizioni](https://metaforge.app/terms) prima di qualunque riuso.

### Ricerche e confronti

Il [pianificatore MetaForge](https://metaforge.app/rob-run/shipments) conferma le otto categorie, i 172 nodi e $ 36.182.000 complessivi. La posizione metaIndex identifica ogni nodo nella sequenza delle immagini. gameKey ne conserva l'identità nel client. Il confronto ha incluso i requisiti Settlement e Jail Time. Il testo accessibile della pagina non espone tutti gli archi. Il grafo usa anche costi e prerequisiti di [ROB RUN WIKI](https://robrunwikijp.com/en/shipments/). I rami sono raggruppati localmente per famiglia e dipendenze. Il [modello di allarme del clan](https://robrunwikijp.com/en/items/clan_alarm_1/) è successivo a quello personale secondo le note della community. Questa distinzione tra omonimi rimane classificata Community Reported.

Per le 46 varianti virtuali si usano le [statistiche di gioco](https://robrunwikijp.com/en/weapons/) e i collegamenti puntuali in data/weapon-details.json. Le ipotesi facoltative seguono il [comparatore MetaForge](https://metaforge.app/rob-run/weapons/compare). La [nota metodologica](https://robrunwikijp.com/en/about/) segnala il limite dei comportamenti verificabili sul server. L'interfaccia, gli SVG, gli alberi e i calcoli sono implementazioni locali.

## Insediamenti e adiacenze

Il 12 dicembre 2026 la griglia del client Steam 27283535 ha fornito 510 posizioni e 27 edifici speciali. Lo script scripts/export-settlements.mjs legge le coordinate intere dal bundle space-realm_assets_all.bundle e le confronta con le posizioni sul piano X/Z. Ogni distretto usa l’indice di insediamento aumentato di uno. La prima cella è quindi la numero 1. I nomi e la distribuzione degli edifici per distretto corrispondono alla [mappa statale](https://robrunwikijp.com/en/map/).

La wiki individua le celle confinanti sulla griglia a righe sfalsate. Gli undici numeri con più edifici vicini corrispondono alla [guida alle posizioni](https://www.robrun.space/guides/where-to-settle/). I conteggi per Reservoir, Laboratory, Gear Factory e Abandoned Checkpoint sono rispettivamente 9, 17, 27 e 17. [Guida ai bonus](https://robrunwikijp.com/en/guides/settlement-benefits/).

## Aggiornamento

Per i dieci distretti, i tier e gli edifici speciali, vedere la [mappa statale della build 4055](https://robrunwikijp.com/en/map/). La scheda cittadina distingue i quattro Grand Heist annunciati agli altri giocatori. Gli esercizi omonimi conservano le proprie schede senza un abbinamento geografico presunto. [Mappa di Looty Bay](https://robrunwikijp.com/en/city/).

Il registro data/vendors.json associa le offerte agli ID dei commercianti. Per Contraband Cargo il confronto documenta due prezzi di acquisto, 10.000 e 5.000 in valuta di gioco, secondo il punto di acquisto. [Contraband Workbench e acquisti nel distretto](https://robrunwikijp.com/en/production/).

Conservare il nuovo riferimento di versione, confrontare record omonimi per rarità, dimensioni e prezzo, verificare gli ID nei salvataggi e annotare le differenze nel changelog. Aggiornare le tabelle JSON e confrontare i totali delle ricette con un valore di controllo indipendente. Il manifest Steam locale verifica la build installata. I prezzi dello snapshot richiedono un controllo separato quando cambia la build locale.

## Provenienza dei requisiti delle Collection

Il 12 dicembre 2026 sono stati confrontati nome e prezzo base di ogni requisito con le relative schede di [ROB RUN Database](https://robrundb.com/items/). Il file `data/collection-loot.json` conserva la parte finale dell’URL per ciascun ID e raggruppa le distribuzioni identiche. Le prove verificano la somma dei punti per edificio contro il totale pubblicato, per esempio per [Happy Forester Bottle](https://robrundb.com/items/happy-forester-bottle) e [Joker’s Choice Deck](https://robrundb.com/items/jokers-choice-deck). Per [Lacrocas Perfume](https://robrundb.com/items/lacrocas-perfume) e altri sette oggetti la scheda descrive solo il bottino casuale. Lo stato di queste segnalazioni è Community Reported. La build delle posizioni non è specificata. I collegamenti interni agli edifici richiedono un nome univoco.

### Dati del banco Crypto

Le chiavi tecniche nell’[inventario](https://robrunwikijp.com/en/data/tables/inventoryItemDescriptions/) conducono ai valori delle [schede](https://robrunwikijp.com/en/data/tables/videoCardDescriptions/), della [velocità](https://robrunwikijp.com/en/data/tables/cryptoWorkbenchSpeedupUpgradeDescriptions/) e del [raffreddamento](https://robrunwikijp.com/en/data/tables/cryptoWorkbenchEfficiencyUpgradeDescriptions/). La [scheda del banco](https://robrunwikijp.com/en/data/tables/cryptoWorkbenchDescriptions/) determina il numero di slot. L’assenza di nomi e icone specifici resta riportata nel [controllo delle immagini](IMAGE_COVERAGE.md).

### Statistiche dei veicoli della build 4055

Il 13 dicembre sono state incrociate le [chiavi dei modelli](https://robrunwikijp.com/en/data/tables/carDescriptions/) con [trasmissioni](https://robrunwikijp.com/en/data/tables/carTransmissionDescriptions/), [motori](https://robrunwikijp.com/en/data/tables/vehicleEngineDescriptions/), [dati di controllo](https://robrunwikijp.com/en/data/tables/carHandlingDescriptions/), [pneumatici](https://robrunwikijp.com/en/data/tables/carTireFrictionDescriptions/) e [modificatori](https://robrunwikijp.com/en/data/tables/carUpgradeDescriptions/). Per l’installazione prevale la [presenza degli slot](https://robrunwikijp.com/en/data/tables/carSlotDescriptions/). La Spark ha modificatori in tabella ma non ha gli slot necessari. Le 12 definizioni di statistiche del client includono le due famiglie motore con lo stesso codice di interfaccia. La corrispondenza non dimostra l’ordine di calcolo del server.

### Struttura dei dati delle ricerche e dei grafici

Il [registro dei nodi](https://robrunwikijp.com/en/data/tables/vendorTreeNodes/) contiene le 172 chiavi locali nello stesso ordine. La chiave numero 150, `CargoProductionWorkbenchUpgradeConverter1`, è normalizzata come nella verifica del client. Il [vincolo durante i raid](https://robrunwikijp.com/en/data/configs/vendorTreeConfig/) riguarda l’accesso in gioco. My Plan funziona anche offline. La [tabella delle 46 varianti virtuali](https://robrunwikijp.com/en/data/tables/weaponDescriptions/) conferma la prima soglia e il numero di intervalli per ogni ID. Il [secondo catalogo](https://robrunstash.pages.dev/about/) descrive la disponibilità dei grafici ma non pubblica nella scheda consultata i punti dei segmenti in un formato verificabile.

## Testi e chiavi · 13 dicembre 2026

Il registro [descrizioni](data/descriptions.json) distingue stringhe inglesi del client Steam 27283535, traduzioni italiane della wiki e ID di catalogo. Il controllo si basa sulla relazione originale fra ID di inventario e ID localizzato, inclusi i testi condivisi. Il client è la fonte del testo originale inglese, di proprietà di Kefir. L’uso è locale. Prima della pubblicazione occorre verificare le autorizzazioni. I valori del parametro variabile delle Action Camera sono riscontrati nella [tabella di Notoriety](https://pro-robrun.ru/en/guides/notoriety/).

Per le [destinazioni](data/cartography.json) sono state confrontate le chiavi en-US del gioco e le gerarchie della scena city con la [guida alle 33 chiavi](https://robrun-game.com/guides/keys) e la [guida degli accessi](https://rr-wiki.com/en/guides/klyuchi-ot-zdaniy). Il controllo diretto distingue anche SafeKey9 della Pharmacy da quello che corrisponde alla descrizione del Convenience Store. I punti precisi provengono dalle trasformazioni della scena. La [documentazione tecnica](TERZO_GOAL.md) descrive le verifiche.

### Caratteristiche degli oggetti

Le etichette provengono dalle viste degli oggetti nella build Steam 27283535 e dalla tabella en-US. Le traduzioni sono della wiki. I valori sono collegati ai record di equipaggiamento, ai profili del garage, alle regole dei banchi e agli effetti dei moduli. Per le tre varianti di Decoder sono stati confrontati i [dati sui Decoder](https://robrunwikijp.com/en/guides/decoder/) con il [calcolatore di gioco](https://robrun.fun/en/raid/). Le borse sono state riscontrate nel [catalogo equipaggiamento](https://robrunwiki.com/en/loadout/). Il dato di resistenza è verificato nella [tabella delle protezioni](https://rr-wiki.com/en/guides/bronya-sumki-poyasa-i-snaryazhenie). Il [registro delle fonti](data/revision-sources.json) include gli altri riscontri.

## Riscontro del client · 18 dicembre 2026

Sulla build Steam 27322087 sono stati rieseguiti i cinque controlli in sola lettura indicati nella [guida tecnica](TERZO_GOAL.md). Confermate 537 celle, 13 centri, 171 posizioni attive di Shipments, 29 collegamenti iniziali, otto assi, otto slot, 77 abbinamenti tra componenti e vetture, 58 finiture e 28 punti di uso delle chiavi. La localizzazione conferma 463 testi associati a 551 schede e 28 etichette. Le 34 casse delle Collection e 550 sprite corrispondono ai riferimenti del client. La Gold Statue usa l’immagine del proprietario.

## Curve delle 46 varianti · 17 e 18 dicembre 2026

[RobRun City](https://robrun.city/weapons) pubblica 15 schede, con riscontro dell’8 dicembre su [dati di gioco del 1º dicembre](https://robrun.city/sources). Nella vista iniziale di ciascuna scheda sono stati verificati il modello, la variante Mk1, il danno iniziale, la fine del danno pieno, il minimo e la fine della tabella. Esempio verificabile nella [scheda KL-545](https://robrun.city/weapons/kl-545). La tabella termina a 150 m, mentre il valore minimo è riportato anche a 120 m. Le coppie interne di tutti gli ID e i riferimenti puntuali sono in [comparison.json](data/comparison.json) sotto `curves` e `curveReview.byId`.

Il [confronto delle varianti](https://rr-wiki.com/guides/oruzhie-modeli-harakteristiki-i-patrony) riporta i punti e le differenze tra livelli. Riscontrate anche le singole schede, per esempio [KL-545 Mk2](https://rr-wiki.com/en/items/kl545_m2), [JP-7 Mk2](https://rr-wiki.com/en/items/jp7_m2), [PDW90 Mk3](https://robfun.ru/en/items/pdw90_m3/) e [LM 249 Mk2](https://robfun.ru/en/items/lmg_m2/). Le [schede della build 4055](data/weapon-details.json) indicano il comportamento lineare entro ciascun intervallo.

Il controllo incrociato sulle [schede di Rob Run Romania](https://robrun.ro/en/arme) ha restituito 223 corrispondenze su 45 varianti alla precisione pubblicata, incluse 136 distanze interne. Per [Vulture 50 Mk2](https://robrunmap.wiki/weapons/vulture-50-mk2/) sono stati confrontati i quattro punti con la guida delle varianti. Esclusi i profili storici incompatibili, come quello di KL-545 Mk2 con estremi di 31 e 136 m. Gli ID e le soglie prevalgono sulla somiglianza del nome.

Attendibilità Community Reported. Le fonti secondarie non dichiarano tutte lo stesso numero di build. Nessun codice, grafico o asset esterno è necessario per consultare i confronti. Non sono state importate le tabelle di Wikily.

## Aderenza e forza motrice · 17 dicembre 2026

Il [calcolatore per veicolo](https://robrun.city/calculators/vehicle-build) distingue coefficienti laterali e a ruote bloccate e specifica il cumulo di Turbo e Intercooler. La vista statica restituisce sempre il profilo iniziale della Royal E anche se si richiede un altro modello. Il riscontro è quindi avvenuto sulle [schede dei singoli modelli](https://robrun.city/vehicles), elencate in [vehicle-reference.json](data/vehicle-reference.json), e per chiave della [tabella dei pneumatici](https://robrunwikijp.com/en/data/tables/carTireFrictionDescriptions/) della build 4055. La Royal E riporta 2,35 e 2,48 in curva, 2,35 e 2,15 a ruote bloccate.

Confermate 11 coppie Stock e 10 profili distinti. Wild e Wild Guard condividono il profilo delle gomme. Le schede delle sette auto personalizzabili concordano con i 28 incrementi motore e con le 28 variazioni dello sterzo alla precisione visualizzata. Per il calcolo si conservano i valori della [tabella per componente](https://robrunwikijp.com/en/data/tables/carUpgradeDescriptions/). Attendibilità Community Reported. I risultati calcolati non sono misure di una sessione di guida.


## BFC · 18 dicembre 2026

[Inventario dei campi](BFC-DATA.md). Consultati [sito ufficiale](https://robrun.com/en), [annunci Steam](https://store.steampowered.com/news/app/4262460), [inventario](https://robrunguide.com/carry-weight-and-inventory) e [esempio a celle](https://robrun.city/items/jack). Nessuna attestazione primaria di Weight. Slot Cargo secondo il proprietario. [Produzione 4055](https://robrunwikijp.com/en/production/) per tempi e compatibilità. I 36 secondi indicati nella [scheda Grow Table](https://robrunhub.com.br/wiki/rob-run/itens/grow-table) sono il periodo di un tick. Per il ciclo si usa la durata di 60 minuti documentata nella prima fonte.
Le descrizioni russe e le 28 etichette provengono dalle tabelle ru-RU del client locale come verificato da scripts/verify-ru.mjs. Le 13 etichette supplementari sono redazionali. Restano valide le restrizioni di uso locale.

La [guida alle adiacenze](https://robrunwikijp.com/en/guides/settlement-benefits/) identifica Reservoir come origine dell’esito extra e indica le tre fasi di Laboratory a cui si applica il 20%. La [guida agli insediamenti](https://www.robrun.space/guides/where-to-settle/) concorda sui nomi e sulla vicinanza. Il riferimento generico a Farm nella guida alla produzione è trattato come incongruenza terminologica. Il simulatore lascia al giocatore la scelta dell’esito. Non estrae quantità casuali.

I cataloghi conservano gli identificativi di data/descriptions.json. Per l’inglese e il russo il confronto con le voci del client si ripete con scripts/verify-descriptions.mjs e scripts/verify-ru.mjs. Le traduzioni italiane e le diciture supplementari della Wiki non sono presentate come localizzazioni ufficiali.

## BFC · Riscontro aggiuntivo del 18 dicembre 2026

Il manifesto dell'applicazione Steam 4262460 riporta 27322087, coerente con la [cronologia della build](https://steamdb.info/patchnotes/27322087/). I controlli delle tabelle di presentazione sono stati ripetuti su questa installazione. Si conservano i riferimenti originari a 27283535 per documentare l'acquisizione. Nelle chiavi inglesi di statistiche, inventario, oggetti e suggerimenti si trova stat_slot_count. Il verificatore non ha trovato una voce specifica di peso o sovraccarico in queste famiglie. La conclusione è circoscritta alle etichette.

L'[aggiornamento Steam del 10 dicembre](https://store.steampowered.com/news/app/4262460/view/717924069889016062) conferma il livello iniziale 5 per chi gioca da solo in Mixed. L'[hotfix dell'11 dicembre](https://steamcommunity.com/games/4262460/announcements) riporta a quattro gli agenti in Mixed. La [cronologia della community](https://robrunstash.pages.dev/updates/) segnala stabilità di prezzi e costi rispetto alla patch precedente. La [nota metodologica della build 4055](https://robrunwikijp.com/en/about/) spiega i limiti di questa fonte per le regole del server.

Per il laboratorio sono state consultate le tabelle [durata per risultato e numero di risultati](https://robrunwikijp.com/en/data/tables/cargoProductionWorkbenchDescriptions/), [capacità e tempo di raccolta](https://robrunwikijp.com/en/data/tables/cargoChargeWorkbenches/) e [riduzioni degli accessori](https://robrunwikijp.com/en/data/tables/cargoChargeWorkbenchSpeedupUpgrades/). Il dato di 44,9 minuti della guida è arrotondato. Per il timer prevale il calcolo 337.000 × 8 ms. Le capacità 4, 6 e 8 derivano dal freezer scelto. La sequenza per lotto è illustrata in [ECONOMY.md](ECONOMY.md).

## Christmas Update · 18 dicembre 2026

La voce police_car_name del client Steam 27506826 identifica Longhorn Guard. In vehicle-reference la chiave grafica è police_car_1. Il punto 7 della sezione 25 di [Christmas Update](christmas-update-objective.md) riduce i posti da quattro a due. Le altre due varianti hanno chiavi distinte.

Il manifesto Steam 4262460 installato il 18 dicembre indica 27506826. Le note originali sono nella sezione 25 dell’obiettivo natalizio. Il client usa CargoViewDescriptions per cargo_newyear_1, cargo_newyear_common_1, cargo_newyear_common_2 e valuable_cargo_2. I riferimenti di InventoryItemViewDescriptions associano l'azione Open a gift_1–3, package_2, police_case_1, poker_case_1, trinketbox_1 e doll_1–4. Le descrizioni barbed_wire_1 e barbed_wire_electric_1 specificano lo slot e gli effetti qualitativi. Il registro delle immagini documenta l’uso locale. Verificare i diritti prima della distribuzione.

La pagina Christmas Update usa location_event_take_cargo_desc, mixed_payment_no_bank_account_description, mixed_payment_cash_first_description, mixed_payment_bank_account_first_description, surrender_to_feds_raid_lock_dialog_description, codex_buff_raid_lock_description e raid_lock_unset_valuable_item_notification. La possibilità di rilascio del bottino e il divieto di distruzione provengono dalle note. La notifica del client riguarda il rilascio di oggetti di valore. SkinCenterShopPacksViewDescriptions contiene merry_christmas_pack e i riferimenti ShopPack_Christmas_Big e ShopPack_Christmas_Small. I nomi delle skin nel catalogo da soli non dimostrano l'inclusione nel pacchetto.

Il 19 dicembre è stato ripristinato il nono scambio. La nota ufficiale del 18 dicembre conferma il ritorno di Eviction Right e l’aumento dei requisiti. Il proprietario ha segnalato il legame con Decoder Epic. [ROB RUN Info](https://robrun.info/en/updates/patch-2026-12-18/) riporta 50 Epic e 5 Legendary, con una unità di Eviction Right come risultato. La collocazione generale degli scambi è documentata da codex_barter_description. La singola offerta non è stata osservata in partita.

La build 27506826 contiene due gerarchie Runtime_RealmGrid. Il confronto dei vertici delle mesh conferma 537 celle per v0 e 551 per v1. Le 510 posizioni degli insediamenti v0 restano invariate. City conserva 28 punti di uso verificati, con la nuova posizione della serratura safe-key-uncommon-13 a X −257,14 e Z 49,119.

## Shipments e rarità del 18 dicembre 2026

Nella schermata 0.7.4.4084 fornita dal proprietario, Barbed Wire si trova tra Car Lift ed Electronic Fuse, con Electrified Barbed Wire sopra. Il proprietario conferma Uncommon ed Epic. La build 27506826 conferma i due identificativi e gli scostamenti verticali. Gli indici 173 e 174 sono locali. La cattura precedente resta il riferimento per i 172 nodi storici, con una traslazione di due colonne per 11 nodi Construction. Il test indipendente della nuova cattura confronta sette centri.

Il [resoconto della patch](https://robrunstatus.com/patch-notes/update-2026-12-18) documenta costi di sblocco, offerte del Black Market e rarità di 11 oggetti e 4 carichi. I tre New Year's Gift sono associati per variante grafica e chiave del client. Lo stato aggregato delle 17 schede riflette la presenza di dati secondari. I singoli riscontri sono nel CSV. Le 24 immagini di holiday provengono dagli atlanti locali indicati in data/image-sources.json, © Kefir e rispettivi titolari. Uso locale, diritti di redistribuzione da verificare.

Il resoconto del 18 dicembre indica per i due moduli 10 e 15 danni a intervalli di 0,2 secondi. Il rapporto tra danno e intervallo dà 50 e 75 danni al secondo, senza stime sulla protezione. Velocità residua del 10%, corsa e salto disabilitati. Quarto slot delle recinzioni di livello 1–3. Valori della community in data/module-effects.json.

Il [confronto delle build 27322087 e 27506826](https://robrunstatus.com/patch-notes/update-2026-12-18) documenta anche i valori di base degli 11 contenitori, le consegne allo Smuggler a Notoriety 1 e i tempi per i 4 Cargo. Il CSV mantiene questi valori come secondari. I file Steam confermano i nomi e la modalità di apertura.

## Cosmetici del 18 dicembre

data/christmas.json raccoglie i nomi dei pacchetti e delle 13 skin. scripts/verify-descriptions.mjs confronta tutte le chiavi con la tabella inglese di Steam. scripts/export-holiday.mjs usa atlanti e texture della build 27506826. Le 24 risorse comprendono quattro copertine e venti immagini delle skin, incluse sette coppie di anteprime per personaggio. Il [resoconto della patch](https://robrunstatus.com/patch-notes/update-2026-12-18) documenta la composizione e i prezzi di Merry Christmas e Veteran. Il secondo non è citato nelle note ufficiali. I collegamenti Mk rimandano alle schede della stessa serie.

## Movimento, blocco e sfratto

Il [confronto della community del 18 dicembre](https://robrunstatus.com/patch-notes/update-2026-12-18) documenta velocità con l’oggetto in mano, durata dello sfratto e gruppi di valori protetti. In data/christmas.json i riferimenti alle schede sono per famiglia. Nessuna velocità è assegnata a una granata. I valori appartengono alla famiglia riportata, senza misure distinte per rarità. Il confronto esprime la differenza in m/s rispetto alla versione precedente. Il timer usa la durata corrente di 45 secondi con lo stesso modello delle altre scadenze locali.

Controllati nel client surrender_to_feds_raid_lock_dialog_description, codex_buff_raid_lock_description, loading_tip_pro_5, raid_lock_unset_valuable_item_notification, cant_move_plot_when_raid_lock_active, vendor_tree_locked_by_raid_lock e le voci mixed_payment. Il client parla di confisca e di divieto di lasciare a terra gli oggetti. La nota ufficiale distingue possibilità di rilascio del bottino e divieto di distruzione.

## Decorazioni e zone di danno

scripts/verify-key-map.mjs risolve le trasformazioni gerarchiche della scena city nella build 27506826. Le 64 decorazioni comprendono 6 alberi di Natale, 1 albero a tema surf, 26 fiocchi, 26 pacchi scenografici e 5 ghirlande. Esclusi gli oggetti Editor e le repliche LOD. L’indicatore dorato non attesta loot. I 122 posti e 7 modelli decorativi provengono dal resoconto di Rob Run Status, senza conferma individuale dei parcheggi. Nessun modello aggiunto ai veicoli guidabili. DamageZoneEffectViewDescriptions include quattro tipi, default, fire, barbed_wire e barbed_wire_electric. La sola definizione visiva non identifica i punti di danno nel mondo.

## Dimensioni e ricavi del 18 dicembre

La [tabella ROB RUN Database](https://robrundb.com/guide/december-18-2026-update) documenta le dimensioni degli 11 oggetti, i premi di sequestro e il valore di base dei fili. Le diverse pagine degli oggetti di Rob Run Stash, RobRun City e ROB RUN Database documentano i ricavi al primo livello. Il CSV registra il riferimento per ID. Le rarità seguono il client e il proprietario per i fili e la tabella per gli altri oggetti, anche quando i siti usano etichette diverse.

La [guida natalizia](https://robrunguide.app/en-US/news/christmas-update) e ROB RUN Database confermano Mesh, Metal e Concrete Fence, il quarto slot separato dai tre allarmi e l’uso di Eviction Right sulla planimetria. [Rob Run Stash](https://robrunstash.pages.dev/guides/defending/) esclude la recinzione in legno. Per la scheda Grenade Launcher Shell il confronto Rob Run Status documenta il nuovo valore base, mentre [Rob Run Stash](https://robrunstash.pages.dev/) riporta 200.000 al Fence al 18 dicembre. I valori dello snapshot precedente, 260.000 e 104.000, restano nel registro storico.

## Controllo inverso inventario

Il controllo della build 27506826 legge anche le tabelle complete in ordine inverso rispetto al catalogo. Confronta 513 chiavi distinte, comprese 7 tecniche, e 85 configurazioni Cargo. Le 34 casse di Collection e le quattro statue hanno schede raggruppate. Le azioni Open sono 12. Parcel è preesistente, gli altri 11 oggetti sono natalizi.

La lacuna storica di Electronic Fuse Exotic è colmata. Il client risolve defense_module_4 sullo stesso sprite di defense_module_1. [ROB RUN Info](https://robrun.info/en/items/defense_module_4/) e [Rob Run Pro](https://robrun.pro/en/items/defense_module_4) documentano il bottino raro, la dimensione, i punti difesa e l’economia. Il listino non è un’offerta. La variante è precedente alla patch, senza nuovo sblocco Shipments.


## Raid · client 27506826 del 19 dicembre 2026

Le posizioni USB, Cargo e contanti sono confrontate con la scena city tramite `scripts/verify-raid.mjs`. Le descrizioni del client, i suggerimenti da loading_tip_pro_57 a loading_tip_pro_61 e gli effetti dei moduli distinguono pannelli e consumabili. Per basi, capienze e bonus si vedano [Wikily](https://wikily.gg/rob-run/base-defense), [Companion](https://robruncompanion.com/raid-calculator/), [Base Building](https://robrunmap.wiki/systems/base-building/) e [ROB RUN Database](https://robrundb.com/coming-soon).

Le quantità nelle stanze derivano dalle [guide per chiave](https://pro-robrun.ru/en/guides/keys/), con slug per variante in `data/raid.json`. Altri riscontri riguardano [USB](https://pro-robrun.ru/en/guides/usb-hacking-tool/), [punti e denaro](https://robrunstatus.com/guides/keys), [armadietti](https://robrunwiki.com/en/guides/keys/), [Growing Bushes](https://robrun.pro/en/guides/ref-bushes) e [mappa](https://robrunstatus.com/map). Il [report raid](RAID-REPORT.md) distingue collocazioni e probabilità.


## Icone dei luoghi · 19 dicembre 2026

Il manifesto Steam di ROB RUN indica la build 27506826. Le immagini in `assets/maps/markers/` sono estratte dall’atlante locale _FullSpriteAtlas_4K. Il registro `data/map-icons.json` conserva identificativo dello sprite, tabella e posizione del riferimento in scriptableobjects_assets_all.bundle. Le icone dei luoghi provengono da MapMarkerViewDescriptions, le destinazioni da LocationNameViewDescriptions, l’uscita da MarkerViewDescriptions, la posta e il tatuaggio da Marker3DViewDescriptions. La cartografia sottostante conserva la propria versione.

I riferimenti di localizzazione marker_cash_loot_title e marker_cargo_exchanger_title identificano rispettivamente il dollaro ShoppingVan del Fence e il pacco Collections dello Smuggler’s Van. I negozi sono stati confrontati con ClanConquestObjectTypeViewDescriptions. L’associazione dei restanti simboli ai punti della wiki è per funzione e tipo di edificio. © Kefir e rispettivi titolari. Uso locale, diritti di redistribuzione da verificare.

## Verifica del 20 dicembre 2026

Il [comunicato Steam](https://store.steampowered.com/news/app/4262460/view/398169224348959297) e lo [storico della build 27506826](https://steamdb.info/patchnotes/27506826/) collocano il Christmas Update al 18 dicembre. Il client Steam locale 4262460 ha la stessa build. Il confronto con [ROB RUN Status](https://robrunstatus.com/patch-notes/update-2026-12-18-game-files) e [ROBFUN](https://robfun.ru/en/updates/holiday-2026/) aggiunge Miami Paint, Laguna Paint e Caliper. Le chiavi inglesi del client risolvono il nome della finitura Vulture 50. I prezzi in B-Coins sono secondari. I pulsanti per il limite di 15 FPS in secondo piano, le tasse di clan e la segnalazione di bug sfruttati risultano dalle stringhe del client.

CargoViewDescriptions → cargo_statue_1 → Cargo_Statue_01 → -7069116742664799876. Il PNG proviene dall'atlante Steam 4K. Per riprodurre usare node scripts/export-icons.mjs seguito dal percorso del client e da --item cargo-golden-statue-legendary. I tre modelli alternativi mostrano DRAFT. Conservato l'ID del Cargo e verificata l'associazione con verify-sprites.mjs.

Il registro per campo qa-bfc/statistiche.csv conserva le URL per ID dei 14 limiti di pila e dei due listini. Esempi in [Kulink](https://robrun.kulink.app/wiki/items/defense_module_4/), [ROB RUN Wiki](https://robrunwiki.com/en/items/gift_1/) e [ROB RUN Guide](https://robrunguide.app/en-US/items/barbed_wire_electric_1). [Wikily](https://wikily.gg/rob-run/base-defense) e [ROB RUN City](https://robrun.city/raid) sono fonti secondarie per il Raid Block e i tempi di posa e riparazione. L'indicazione per combinazione è il numero di Decoder moltiplicato per 12 secondi, in sequenza, senza tragitto. Non modifica la potenza richiesta.

Ricontrollati anche [sfratto](https://robrun.info/en/updates/patch-2026-12-18/), [produzione](https://robrunguide.app/en-US/production?item=CargoDescription%3Abush_growing_3), [veicoli](https://robrun.city/vehicles?cars=fukurou-spark) e [armi](https://robrun.city/weapons). I valori di versioni diverse restano separati. Le informazioni non confermate sono elencate in MISSING_DATA.md.

## Archivio aggiornamenti ufficiali Steam

Il [centro notizie di ROB RUN](https://store.steampowered.com/news/app/4262460) espone 28 comunicati ufficiali nello storico consultato il 29 dicembre 2026. Il registro [src/patches.js](src/patches.js) copre gli otto eventi Steam classificati come aggiornamento o hotfix, più il resoconto delle modifiche di fine playtest del 4 novembre. Usa data UTC, ID dell’evento, titolo originale, elenco delle modifiche in italiano e liste pubblicate da Kefir in inglese e russo. Annunci, concorsi, FAQ, programmi non rilasciati e comunicati di terze parti restano fuori dal menu delle patch. Le regole superate da comunicati successivi restano nel loro contesto storico. I dati numerici di gioco che richiedono un nuovo snapshot rimangono legati alle build già documentate.
