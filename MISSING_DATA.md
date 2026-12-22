# Copertura e informazioni aperte

## Revisione del 20 dicembre 2026

Per i punti casuali rimangono aperte frequenze di occupazione e distribuzioni per tipo. Consultare RAID-REPORT.md per i conteggi verificati per singola stanza. Restano aperti la resa oraria Crypto, la corrispondenza di alcuni edifici omonimi, la versione delle curve sul server e i dettagli stagionali indicati nelle schede.

## Casse e Cargo · 19 dicembre 2026

I 170 punti casuali dei 28 edifici possono cambiare contenuto. Per questi punti mancano distribuzioni per tipo, frequenze e probabilità di trovarli vuoti. Le indicazioni delle guide riguardano le singole stanze. Per Reef Hotel restano da identificare due dei quattro Cargo segnalati nella stanza. La sezione Collection collegate indica ricette compatibili con gli oggetti segnalati nel luogo.

I valori economici descrivono lo snapshot indicato in ogni pagina. La copertura del catalogo può cambiare dopo una patch. Il registro delle lacune distingue fatti sconosciuti, variabilità di gioco e limiti delle fonti.

## Riscontro del 17 e 18 dicembre 2026

**9.2** ha un riscontro per tutti i 46 profili. La [tabella della build 4055](https://robrunwikijp.com/en/data/tables/weaponDescriptions/) indica tre intervalli senza espandere le coordinate. Le [fonti delle singole varianti](data/comparison.json) e la [guida delle differenze MK](https://rr-wiki.com/guides/oruzhie-modeli-harakteristiki-i-patrony) permettono di riscontrare i 92 punti interni. I [controlli](SOURCES.md) riguardano il profilo di gioco documentato. Manca una conferma che tutte le fonti descrivano la stessa versione del server. Per le prossime patch serve un riscontro per ID e build prima di aggiornare le curve.

**15.2** ha un nuovo riscontro documentale. La [scheda della Tensa](https://robrunwikijp.com/en/vehicles/fukurou_tensa/) presentava il cumulo come ipotesi. Il [calcolatore per vettura](https://robrun.city/calculators/vehicle-build) esplicita il cumulo dei due incrementi motore, la base laterale e quella a ruote bloccate. Le 11 schede riportate in [vehicle-reference.json](data/vehicle-reference.json) concordano con la [tabella dei pneumatici](https://robrunwikijp.com/en/data/tables/carTireFrictionDescriptions/) per entrambi gli assi. I risultati sono calcoli su valori documentati dalla community. Restano sconosciute le prestazioni effettive su percorsi specifici e le differenze introdotte da eventuali personalizzazioni del server.

**Romanov R8.** Il [profilo fisico](https://robrunwikijp.com/en/data/tables/helicopterPhysicsDescriptions/) specifica un limite lineare di 35 m/s. La [guida](https://robrunwikijp.com/en/data/tables/helicopterHandlingDescriptions/) distingue i limiti verticali. Il valore orizzontale effettivo in volo livellato rimane N/A nelle schede e nei confronti. Per determinarlo occorre la regola di movimento o una misura in gioco con versione e condizioni di volo note.

## Riscontro del 14 dicembre 2026

Il controllo locale della build Steam 27322087 conferma le ordinate dei 171 nodi attivi e gli assi delle otto categorie. Il criterio 5.3 è stato verificato sulla cattura integrale fornita il 14 dicembre. I 172 centri corrispondono alla cattura entro un pixel, inclusa la voce sospesa. La versione dell’immagine è ignota. La disponibilità resta quella del client locale. La [scheda Tensa](https://robrunwikijp.com/en/vehicles/fukurou_tensa/) mantiene l’ipotesi sui due componenti e la [tabella delle gomme](https://robrunwikijp.com/en/data/tables/carTireFrictionDescriptions/) non certifica una base separata per il coefficiente laterale. La [tabella delle varianti virtuali](https://robrunwikijp.com/en/data/tables/weaponDescriptions/) non ha permesso di confermare tutti i punti intermedi. Le verifiche 9.2 e 15.2 erano ancora aperte il 14 dicembre. Le sette voci tecniche prive di testo univoco sono confermate dai controlli della localizzazione.

## Terzo aggiornamento · 13 dicembre 2026

La [guida tecnica](TERZO_GOAL.md) descrive i calcoli e le verifiche effettuate. Il [registro per ambito](data/revision-sources.json) conserva le date di consultazione, le versioni note, le condizioni d’uso e i collegamenti originali. I due criteri aperti del [checkpoint](PROGRESS.md) sono indicati nella prima colonna.

Il criterio 11.2 è verificato. Le [sette schede dei modelli di proprietà](data/vehicle-reference.json) includono [Police Radio Legendary](https://robrun.city/items/police-radio) fra le modifiche disponibili. La [Spark](https://robrun.city/vehicles/fukurou-spark) ha noleggio gratuito per chi è senza auto di proprietà.

| Dato mancante | Funzionalità interessata | Materiale consultato | Motivo della lacuna | Evidenza necessaria |
|---|---|---|---|---|
| Portata massima effettiva delle 46 varianti | Schede e confronti | [Schede per ID](data/weapon-details.json) e [riferimenti](data/comparison.json) | L’ultima soglia indica la fine della tabella e può essere successiva al raggiungimento del minimo. Non prova la distanza limite del gioco | Serve una regola esplicita di portata per ID e versione. Il valore rimane N/A |
| Misure di guida in partita | Prestazioni e condizioni del server | [Calcolatore](https://robrun.city/calculators/vehicle-build), [parametri per auto](data/tuning.json), [pneumatici](https://robrunwikijp.com/en/data/tables/carTireFrictionDescriptions/) | La forza motrice e i coefficienti calcolati non determinano il tempo di percorrenza su una strada | Per verifiche dirette servono misure a parità di build, profilo, componenti e fondo |
| Stato della singola partita | Mappa attiva e personalizzazioni | [Base](https://robrun.city/base) e [fonti](https://robrun.city/sources), build 27322087 | Il server sceglie mappa e gruppo. Una tabella fissa delle 510 celle sarebbe fuorviante | La wiki distingue le due mappe e i 16 gruppi, consente il confronto con i lotti osservati e salva il risultato personale. Per lo stato live servirebbe un’interfaccia autorizzata del server |
| Probabilità di qualità superiori per Industrial Engine, Industrial Thermometer e Chemical Converter | Effetti del reattore | [Produzione](https://robrunwikijp.com/en/production/), [motore](https://robrun.city/items/industrial-engine), [termometro](https://robrun.city/items/industrial-thermometer) e [convertitore](https://robrun.city/items/chemical-converter) | Sono specificati tre miglioramenti qualitativi e le compatibilità. Non sono pubblicate le probabilità | Dati numerici per reattore, livello e combinazione nella stessa versione |
| Disponibilità del banco Crypto e dei quattro componenti | Rendimenti e installazione in partita | [Banco](https://robrunwikijp.com/en/data/tables/cryptoWorkbenchDescriptions/), [parametri](data/module-effects.json) e [inventario](https://robrunwikijp.com/en/data/tables/inventoryItemDescriptions/) | Le definizioni collegano le schede e i modificatori, ma usano nomi e immagini sostitutivi. Mancano disponibilità, durata dei cicli e resa | Riscontro in partita dei cicli, delle installazioni e degli oggetti utilizzabili |
| Eviction Right | Ricetta ripristinata il 18 dicembre | [Christmas Update](https://robrun.info/en/updates/patch-2026-12-18/) | Le quantità sono riportate dalla community. Il client descrive il Barter presso la porta del Motel e il funzionamento del titolo | Verificare direttamente l’offerta e la durata dello sfratto in partita |
| Plasma Cargo Cutter, limiti ulteriori e modifiche successive alla build 4055 | Durate e rese del banco | [Produzione](https://robrunwikijp.com/en/production/), [moduli](https://robrun.city/base), [altro elenco](https://robrun.pro/en/guides/ref-cargo), [Cargo](https://metaforge.app/rob-run/cargo) | Le fonti distinguono diversamente la presenza in catalogo e la possibilità di ottenere il modulo. La guida della build lo indica indisponibile | Confermare acquisizione, cumulabilità e durata con un ciclo della nuova versione prima di abilitarlo |
| Identità dei Cottage e di esercizi omonimi, bottino dinamico | Associazione fra marker, edifici e Collection | [Luoghi](https://robrunwikijp.com/en/city/), scene del client e [posizioni](data/cartography.json) | Un nome comune a più schede non identifica il contenuto del singolo edificio | Un ID di scena comune alle fonti o un riscontro in gioco per edificio e oggetto. I collegamenti ambigui sono segnalati |
| Scala metrica e rete viaria percorribile | Misuratore | GlobalMap, mesh del client e [proiezione](src/map-model.js) | Coordinate stabili per area, senza conversione confermata in metri o grafo stradale | Scala dichiarata per mappa ed eventuale rete connessa verificata. Le misure sono polilinee nelle unità dell’area |
| Facoltà di ridistribuzione | Eventuale pubblicazione della cartografia, del ritratto e degli altri asset | [Pagina del gioco](https://store.steampowered.com/app/4262460/), [condizioni API](https://metaforge.app/api-access) e [inventario](IMAGE_COVERAGE.md) | La disponibilità locale e l’attribuzione non certificano la licenza pubblica dei singoli file | Permesso dei titolari o licenza applicabile a ciascun asset prima della pubblicazione |

## Altre verifiche del catalogo

| Ambito | Dato da verificare | Trattamento nella wiki |
|---|---|---|
| Inventario | Pesi e probabilità di spawn per contenitore. Per molte voci manca un'offerta o una fonte di loot univoca | Dimensioni e pile documentate, fonti per le associazioni riproducibili, N/A per i campi ignoti |
| Disponibilità | Sette record con nomi tecnici sono classificati come segnaposto nella build 4055 | Unverified, esclusi dalle classifiche dei prezzi |
| Notoriety | Nomi distintivi dei livelli oltre alla numerazione e deroghe del singolo server | Livelli numerici, soglie al livello successivo, due curve economiche. Dati relativi al server esclusi dai ricavi |
| Armi e armature | Rinculo numerico per variante, caschi con protezione autonoma, penalità di movimento e durata specifica dei giubbotti | Dispersione, danno, capienza, segmenti e blocco dove documentati. N/A per le altre statistiche. Le varianti Mk incorporano gli accessori |
| Brake Rotor Uncommon | Prezzo di acquisto e venditore per il totale del garage | La [guida](https://robrunwikijp.com/en/guides/car-tuning/) riporta il listino di $11.500. La [scheda](https://robrun.city/items/brake-rotor) indica che non è in vendita. Il preventivo resta parziale fino alla verifica di un’offerta associata allo stesso ID nella versione pertinente |
| Veicoli | Velocità orizzontale del Romanov R8, accesso ai mezzi di servizio, indici assoluti di resistenza | I dodici modelli riportano vantaggi, limiti e fonti. I prezzi di otto veicoli sono separati dagli sblocchi. L’elicottero ha dati di volo e capacità Cargo zero. Le variazioni note sono separate dai risultati non calcolabili |
| Raccolta | Prezzo di semi separati, distribuzione esatta di ogni raccolto e tempi dipendenti dalla sessione | Ciclo da Growing Bush, resa 2–4, quantità scelta dal giocatore. La media 3 è una stima |
| Laboratorio | Distribuzione delle qualità e numero di sacchetti per cristallo. Le spese operative personali variano | Selettore qualità, resa manuale, N/A sul risultato se la resa necessaria manca |
| Collection | Difficoltà oggettiva, tempi medi, commissioni universali e alternative fungibili nei set importati | I 34 set usano requisiti fissi. Tempo e spese extra personali sono facoltativi. Oggetti condivisi collegati tramite ID |
| Bottino delle Collection | Probabilità per singola visita e posizione precisa per 8 requisiti | 100 varianti con punti possibili per edificio e 8 con indicazione di contenitori o Cargo casuali. I punti condivisi possono produrre oggetti differenti |
| Cargo | Contenuto effettivo delle casse casuali, spese sostenute e tempo del viaggio, costi specifici di alcuni distretti | Confronto con capacità e input personali. Il tempo di apertura ha una colonna distinta dal viaggio |
| Mappa | Copertura dei punti cittadini, coordinate degli edifici omonimi, probabilità o indice di rischio per zona | 711 punti su sette mappe, inclusi i 157 precedenti, 510 insediamenti, 27 edifici speciali e 17 ulteriori punti |
| Immagini | Sette record tecnici senza icona attendibile | 551 associazioni locali su 558. L'[elenco degli ID](IMAGE_COVERAGE.md) indica lo sprite sostitutivo escluso per ciascuna voce. Riscontro indipendente su [ROB RUN City](https://robrun.city/datamining) |
| Confronti di gioco | Precisione percentuale, velocità, portata massima e modificatori opzionali delle munizioni | I dati ignoti restano N/A. La versione dei campioni isolati dei giocatori non è documentata |
| Protezione nel gioco | Ripartizione sul server, arrotondamenti e penetrazione | Regole confermate vuote. Simulazione della community solo su richiesta, con stima esplicita e tempo N/A se occorrerebbe una ricarica |
| Shipments | Stato del singolo server e aggiornamenti oltre lo snapshot | 172 nodi consultabili. Smoke Grenade risulta sospesa secondo la seconda fonte ed è esclusa dal piano |
| Riuso | Permessi di pubblicazione degli asset, disponibilità e formato degli endpoint di ROB RUN | Uso locale. Nessun download diretto da MetaForge. Verifica simulata dello strumento di aggiornamento |
| Economia reale della sessione | Armi usurate, caricatori, commissioni, territorio, bonus clan e modifiche lato server | Lo snapshot usa valutazioni standard. Le stime orarie considerano un lotto sequenziale. Lo stato personale conserva le ipotesi |
| Versioni | Corrispondenza completa dei prezzi tra build 4055 e client Steam 27283535 | Fonte e data esposte. La corrispondenza del nome o dell’icona non certifica un prezzo nella build successiva |

Le segnalazioni dei giocatori diventano Community Reported con una fonte identificabile. Per promuovere un dato a Verified, conservare una prova primaria, il contesto di gioco e la versione. Quando una patch sostituisce un valore, conservare il riferimento storico come Outdated.

Le coordinate dei 510 insediamenti provengono dal client. Variante stradale e nomi assegnati dai giocatori sono specifici della partita. Gli edifici Arms Factory, Black Market e Bunker compaiono sulla griglia, con effetti da confermare sulla versione in uso. Per i Grand Heist la wiki indica l’annuncio pubblico in gioco. La probabilità di perdere il bottino per luogo resta sconosciuta. [Bonus degli insediamenti](https://robrunwikijp.com/en/guides/settlement-benefits/) · [Mappe degli insediamenti](https://robrunwikijp.com/en/places/).

Per sterzo e freni il configuratore mostra le variazioni di aderenza anteriore e posteriore fino a cinque decimali. Per esempio, sulla Longhorn Van il Brake Rotor aggiunge 0,05125 al coefficiente posteriore a ruote bloccate. Per l’aderenza laterale la Van parte da 1,84 davanti e 1,93 dietro. [Valori per componente e modello](https://robrunwikijp.com/en/data/tables/carUpgradeDescriptions/).

## Testi e posizioni di utilizzo · 13 dicembre 2026

- Le sette voci tecniche crypto_wallet, crypto_farm_1, crypto_workbench_1, crypto_workbench_cooling_upgrade, crypto_workbench_speedup_upgrade, broken_video_card e video_card_1 usano nel client Steam 27283535 il nome e la descrizione generici di Warehouse. Verificate le tabelle InventoryItemViewDescriptions ed en-US. Una build con stringhe dedicate o una schermata del gioco riferibile alla variante consentirà di aggiungere originale e traduzione.
- Cinque destinazioni sono certe a livello di edificio. Si tratta di Safe Key del Seasons Hotel, del Convenience Store centrale e della Pharmacy di Downtown, Keycard della Police Station e ID Card della banca. Le tabelle inglesi, la scena city e le due guide citate in [SOURCES.md](SOURCES.md) non forniscono in questi casi un’identità univoca della serratura con la sua coordinata. La mappa mostra il POI dell’edificio. Per passare al dettaglio occorre un riferimento esplicito tra ID e posizione. Il duplicato SafeKey9 nella farmacia non permette di attribuirgli SafeKey10.
- Master Key e Code Tablet da completare si usano in luoghi variabili. Yacht Key è classificata come bottino di vendita. Le chiavi dei veicoli rimandano al rispettivo modello. Nessun punto fisso è stato attribuito a queste voci.

### Finestre aggiuntive

Le etichette sono state controllate nel client en-US. Le viste native non archiviano un’istantanea renderizzata di ogni combinazione di parametri e stato del giocatore. I pannelli mostrano le caratteristiche disponibili per ID. Durabilità residua, carica corrente e stati del singolo esemplare dipendono dalla partita e rimangono esclusi. Le intestazioni di velocità dei banchi e la durata dei simulatori riguardano grandezze diverse. La [scheda del Fan](https://robrunguide.app/en-US/items/fan_1) riporta +12% velocità di crescita. Il [calcolatore della community](https://robrun.pro/en/farm) applica una formula diversa dal simulatore già presente. Per risolvere la discrepanza occorre una misura del ciclo su una build identificata. I tempi e i calcoli preesistenti restano invariati.


## BFC · 18 dicembre 2026

Vedere [audit e classificazione](BFC-DATA.md). I dati del server corrente restano da verificare separatamente dagli snapshot. In particolare i bonus territoriali possono cambiare e le fonti non usano tutte lo stesso nome per l’area di raccolta.

La verifica BFC ha trovato riscontro per il nome Reservoir nelle due guide geografiche elencate in SOURCES.md. Rimangono da misurare la probabilità effettiva nella partita, l’applicazione a ciascun cespuglio e l’esatto tempo osservato. Per la build 4055 la [guida di produzione](https://robrunwikijp.com/en/production/) documenta la riduzione additiva fino a 30 minuti di crescita. Il simulatore usa questo scenario. Le informazioni non consentono di generalizzarlo a ogni aggiornamento del server.

Il nuovo controllo sul client Steam 27322087 distingue i riscontri di presentazione e geometria dagli effetti dipendenti dal server. [BFC-DATA.md](BFC-DATA.md) contiene i risultati e le istruzioni per la ripetizione. I tempi unitari del reattore sono disponibili nello snapshot 4055. La durata reale di un lotto dipende anche da azioni del giocatore, trasferimenti e possibili sovrapposizioni delle fasi, che il piano sequenziale non simula.

## Christmas Update · build 27506826

Il client identifica 11 oggetti apribili, 2 moduli e 4 carichi aggiunti alla Wiki. Il proprietario conferma le due rarità dei moduli. Le altre 15 rarità provengono dal resoconto della community riportato in SOURCES.md. Per i moduli Jail Time rimane null. Non è documentato un vincolo di detenzione. I 14 limiti di pila integrati il 20 dicembre provengono dalla community. Restano da verificare sul server i punti di spawn, le probabilità e le quantità. Una fonte secondaria indica 30 minuti per ciascuno dei quattro Cargo. Mancano le tabelle di apertura. Nessuna relazione di drop specifica è confermata. Restano aperti le scadenze dei pacchetti, i requisiti e la compatibilità per Mk, i modificatori delle granate, il cumulo, la quantità, le eccezioni al Raid Block e l’effetto dell’armatura sul danno del filo. I tempi dello sfratto e le velocità pubblicate provengono dalla community.

### Verifiche residue per criterio

Il punto interrogativo nella checklist distingue un limite delle prove da un’attività di sviluppo. Riferimenti per il controllo successivo sulla build Steam 27506826 e sul server corrispondente in [SOURCES.md](SOURCES.md).

| Criteri | Stato e prova che manca |
|---|---|
| 2.16, 3.9–10, 3.14 | DA VERIFICARE. La patch indica cargo regalo nelle location. La scena identifica decorazioni, senza collegare una variante trasportabile a uno spawn preciso. Nessuna tabella dei contenuti o delle probabilità. |
| 4.6, 4.9–10 | PARZIALMENTE COMPLETATA. Nomi, famiglie e anteprime disponibili. Per confermare ciascun Mk, le limitazioni d’acquisto e la durata serve la schermata del negozio con le condizioni effettive. |
| 5.10, 5.12–19, 6.13 | BLOCCATA la lista dei premi specifici. Open prova l’azione. Non prova tempo, luogo, contenuto, intervalli di quantità, gruppi o probabilità. Senza una tabella affidabile non si possono collegare premi, icone e fonti inverse o calcolare la media attesa. Vale anche per i contenitori diversi dai tre Gift. |
| 6.6 | DA VERIFICARE. Nessun campo specifico riscontrato nell’inventario. Il flag del peso resta disattivato. |
| 7.8–11 | PARZIALMENTE COMPLETATA. Evento, bagagliaio e apertura identificati. Mancano parametri di generazione, eventuali requisiti aggiuntivi, probabilità di sostituzione e contenuto. |
| 8.2 | PARZIALMENTE COMPLETATA. Solo conteggi secondari di modelli e parcheggi, senza corrispondenze individuali o distribuzione. |
| 10.2, 10.8–10 | PARZIALMENTE COMPLETATA. Mancano elenco esaustivo per ID, velocità delle granate, misure laterali e in retromarcia, cumulo, quantità e combinazione con equipaggiamento e peso. |
| 11.6 | PARZIALMENTE COMPLETATA. Serve osservare la conferma di acquisti e Connections sul server per escludere commissioni, eccezioni e ulteriori vincoli. |
| 12.2, 12.15–16 | PARZIALMENTE COMPLETATA. Quattro effetti del client. Restano da verificare posizioni di ulteriori zone, mitigazione, immunità, costruzione e manutenzione. |
| 13.3 | DA VERIFICARE nel client o con cattura in partita. Ricetta e durata sono riscontri secondari. Il ritorno dello scambio e l’aumento del tempo sono ufficiali. |
| 14.6, 15.4–5, 15.7 | PARZIALMENTE COMPLETATA. Mancano durata esatta del blocco, casistiche della confisca, algoritmo dei valori, eventuale soglia ed eccezioni. Il messaggio sul rilascio a terra e la regola di distruzione non provano gli stessi controlli per ogni azione. |


## Raid · 19 dicembre 2026

Restano aperte le distribuzioni del loot lato server, il totale Cargo di Cottage 05, Strip Club, Gallery, primo accesso alla polizia e caveau interno e le quantità esatte di Cottage 03 e banca. Per la polizia va verificata la posizione delle tre casseforti. Mancano conferme in partita di installabilità per Mansion e Crypto Farm e di un pannello per Car Lift, Helipad e Farm Fence. Consultare il [registro per stanza](RAID-REPORT.md) prima di rinnovare le conferme.


## Mappa · 19 dicembre 2026

Sono associati 92 punti a 31 icone del client. Restano i numeri per lotti e insediamenti, i simboli della wiki per distretti, edifici della griglia e punti secondari senza una corrispondenza certa, tra cui bancone, contanti, cassonetti, telefono e letto. La corrispondenza dei marker con una sessione dal vivo e la visibilità condizionata dallo stato del personaggio non sono verificate.

## Verifiche del 20 dicembre 2026

Lo snapshot conta 10.807 campi. I 7.251 riscontri classificati come non verificati includono valori secondari e storici. Restano 76 dati non disponibili, due sospesi e una voce storica obsoleta. Gli sprite tecnici Crypto rimangono segnaposto. Non si deducono probabilità di apertura né disponibilità commerciale dalle sole stringhe del client. Restano da misurare in partita i tempi Raid, incluse le eccezioni al blocco.

Per Steel Plate divergono [tabella di combattimento](https://robrunwikijp.com/en/mechanics/combat/) e [scheda equipaggiamento](https://robrun-wiki.com/en/wiki/equipment/steel-plate/). Per ORDR-12 Mk1 [ROB RUN City](https://robrun.city/weapons) indica 205 anziché 206. Restano da accertare unità, arrotondamento e versione prima di sostituire i valori correnti.
