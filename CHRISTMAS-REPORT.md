# ROB RUN Wiki · aggiornamento natalizio del 18 dicembre 2026

Consegna locale del 19 dicembre su `features/BFC`. Il [report BFC](BFC-REPORT.md) documenta architettura iniziale, motore, preferiti, reset, impostazioni, fonti, formule e risultati della prima fase. La [checklist BFC](BFC-CHECKLIST.md) resta separata dalla [checklist natalizia](CHRISTMAS-CHECKLIST.md). Le quantità qui sotto sostituiscono quelle storiche per il catalogo corrente.

## Versione, confronto e inventario

Il riferimento installato è Steam **27506826**, cartella `D:\SteamLibrary\steamapps\common\Rob Run\ROB RUN_Data\StreamingAssets\aa\StandaloneWindows64`. La schermata del proprietario riporta 0.7.4.4084. La precedente estrazione è la 27322087. Nessuna scrittura nell’installazione. Il confronto ripetibile in `qa-christmas/comparison.json` esamina 30 archivi JSON contro 49a710d e confronta separatamente i 2.756 riscontri Steam precedenti. 2.753 coincidono, uno riguarda Smoke Grenade sospesa e due sono diversi. Parcel usa lo sprite Package_1 e la serratura di Safe Key 13 passa da (−257,185 / 49,065) a (−257,140 / 49,119). Il confronto non certifica che il server abbia mantenuto tutti i parametri della Wiki.

| Contenuto | Quantità e perimetro |
|---|---|
| Schede | Da 620 a 638. Ora 513 oggetti, 51 Cargo, 12 veicoli, 34 Collection e 28 luoghi. Nessuna rimozione tra gli oggetti. |
| Oggetti della patch | 13 in totale, di cui 11 apribili in inventario e 2 moduli per le recinzioni. Recuperata a parte una quattordicesima scheda storica, Electronic Fuse Exotic. |
| Apribili | Small, Medium e Large Gift, U-Pax Parcel, Jewelry Box, quattro Matryoshka (Sheriff, Robber, Crime Boss e Skull), Police Case e Poker Case. Con il Parcel storico sono 12 azioni Open. |
| Cargo | Quattro nuove schede, tutte da uno slot. Tre New Year's Gift distinti per ID e colore e una seconda variante di Valuable Cargo. Apertura al Cargo Workbench in 30 minuti di base. |
| Skin | 6 in Merry Christmas e 7 nel pacchetto Veteran, quest’ultimo assente dall’annuncio. 13 voci di galleria, incluse varianti già presenti in file precedenti. Prezzi segnalati di 1.049 e 3.299 B-Coins. |
| Immagini | 43 nuovi file di gioco. 13 icone di oggetti, 4 Cargo, Parcel, 24 immagini del negozio (4 copertine e 20 anteprime) e una risorsa del grafo. Electronic Fuse Exotic condivide lo sprite verificato. Nessun nuovo segnaposto. |
| Record esistenti | In items.json cambiano due oggetti, Parcel e Grenade Launcher Shell. In vehicles.json cambia Longhorn Guard. Le relazioni dinamiche aggiungono informazioni anche a schede i cui record di base non cambiano. |
| Confronto dati | 513 chiavi inventario e 85 configurazioni Cargo comprese le casse dei set e le varianti raggruppate. 480 testi inglesi confrontati, 569 schede con descrizione e 7 record tecnici esclusi. Controllate anche le 28 etichette delle caratteristiche. |

Il registro per campo in `qa-bfc/statistiche.csv` contiene 10.797 righe. 3.473 risultano confermate, 7.229 non verificate, 92 non disponibili, 2 sospese o non implementate e 1 obsoleta. Il riscontro della build in `qa-bfc/riscontri-27506826.json` vincola 3.418 righe, di cui 3.417 confermate e una sospesa. Nessuna nuova rarità necessaria. Peso rimane disattivato. La verifica del client comprende anche 58 finiture, 33 indici di 11 auto, 8 slot e famiglie di 77 pezzi. Non conferma autonomamente prezzi, equipaggiamento per singola auto o regole del server.

## Riscontro delle note ufficiali

Ogni numero rinvia al punto in ordine della [specifica originale, sezione 25](christmas-update-objective.md). La premessa descrive l’obiettivo stagionale e di stabilità. La Wiki lo presenta nella panoramica `#/christmas`. Le fonti secondarie sono [Status](https://robrunstatus.com/patch-notes/update-2026-12-18), [Database](https://robrundb.com/guide/december-18-2026-update), [Info](https://robrun.info/en/updates/patch-2026-12-18/) e [Guide](https://robrunguide.app/en-US/news/christmas-update). Dettagli per campo e data in [SOURCES.md](SOURCES.md). La colonna stato classifica la documentazione della Wiki e segnala esplicitamente le parti non verificabili.

| Punto | Stato | Pagine e risultato | Riscontri oltre alla nota |
|---|---|---|---|
| 1 · Decorazioni e Cargo | PARZIALMENTE COMPLETATA | Mappa di Looty Bay con livello disattivabile e 64 decorazioni. Tre pacchi in Cargo, schede, ricerca e banco. Luoghi di spawn dei carichi ignoti. | Scena city, verify-key-map, verify-descriptions, Database |
| 2 · Pacchetto natalizio | PARZIALMENTE COMPLETATA | Galleria in christmas/pack, cinque famiglie di armi tra i due pack, collegamenti alle schede e ritorno. Scadenza e vincoli per Mk da verificare. | Tabelle Steam, atlas, Status |
| 3 · Gift Boxes | PARZIALMENTE COMPLETATA | Tre regali nelle schede inventario con apertura. Elenco premi, probabilità, icone e relazioni di drop BLOCCATI dalla mancanza di tabelle. | Azioni Open, Status |
| 4 · Altri oggetti | COMPLETATA | Otto ulteriori apribili in christmas/loot e inventario. Rarità, immagini, valori, dimensioni e apertura. | Client, Database, registro per ID |
| 5 · Evento cittadino | PARZIALMENTE COMPLETATA | christmas/event, due schede, confronto per cinque livelli, banco e trasporto. Possibile sostituzione con Exotic, frequenza ignota. | Viste Cargo, Status, Database |
| 6 · Parcheggi | PARZIALMENTE COMPLETATA | Veicoli e christmas/cars. Posizionamento casuale sperimentale, 122 posti e 7 modelli segnalati. Esclusi dai veicoli utilizzabili. | Status, nessuna identità individuale certificata |
| 7 · Auto della polizia | COMPLETATA | Longhorn Guard da quattro posti a due. Database, scheda, riepiloghi e confronto. Esclusione dal trasporto preservata. | Riferimenti veicoli e Status |
| 8 · Movimento | PARZIALMENTE COMPLETATA | christmas/speed e 11 schede collegate. Confronto di corsa, cammino e movimento accovacciato per medicinali e piastre. Nessun numero attribuito alle granate. | Status |
| 9 · Pagamenti | COMPLETATA | Economia, banca, Shipments, offerte e Connections. Priorità, conto richiesto e conferma del pagamento misto. Commissioni da verificare. | Testi Steam e Status |
| 10 · Zone di danno | PARZIALMENTE COMPLETATA | Abandoned Checkpoint, moduli, Mesh, Metal e Concrete Fence, Shipments. Slot dedicato, rallentamento e danno. Immunità ignote. | DamageZoneEffectViewDescriptions, schermata del proprietario, Guide e Database |
| 11 · Sfratto | COMPLETATA | Lenny’s Motel, Decoder Epic e Legendary, Eviction Right, confronto e timer. Quantità e durata indicate come dati della community. | Info, Status, codex_barter_description per il luogo |
| 12 · Resa | COMPLETATA | Inventario e christmas/raid. Avviso durante il blocco, possibile rilascio del contenuto e sua esclusione dal computo della detenzione. | Avviso del client e Status |
| 13 · Distruzione | PARZIALMENTE COMPLETATA | Schede e Raid Block distinguono distruzione e rilascio a terra. Elenco di categorie segnalate senza estensione a tutto l’inventario. | Client e Status |
| 14 · Finestre | COMPLETATA | Panoramica. Spiegazione della conferma mista. Nessuna imitazione delle finestre del gioco. | Status segnala anche suggerimenti per pile, fiches e sblocco |
| 15 · Interventi tecnici | COMPLETATA | Panoramica. Nessun cambiamento numerico desunto dal solo annuncio tecnico. | Nota ufficiale e confronto archivi |
| 16 · Correzioni minori | COMPLETATA | Panoramica e sezione aggiuntiva. Nessuna attribuzione di bug specifici in assenza di dettagli. | Nota ufficiale e confronto archivi |

## Funzioni e bilanciamenti

- **Shipments e rarità · COMPLETATA.** In Construction il nuovo ramo parte da Barbed Wire Uncommon tra Car Lift ed Electronic Fuse. Electrified Barbed Wire Epic è il figlio superiore. Il piano richiede prima 60.000 e poi 180.000, per un totale di 240.000. Le offerte sono separate dalla ricerca. I valori di Jail Time restano ignoti. Il test geometrico confronta sette centri sulla cattura del proprietario, oltre ai 172 storici. Il grafo conta 173 ricerche attive, 30 radici e una sospesa.
- **Barter · COMPLETATA.** In `#/scheda/decoder-epic` e `#/scheda/decoder-legendary` compare l’impiego. In `#/scheda/eviction-right-exotic` compare la ricetta per ottenerlo. Ora servono 50 Epic più 5 Legendary. Il confronto usa il ricavo alternativo al Fence per quantità e livello. Differenza di −446.000 al primo livello e −669.000 al quinto. Il timer passa da 15 a 45 secondi secondo la community. Resta DA VERIFICARE il dato direttamente sul server.
- **Banco ed economia · COMPLETATA per i valori documentati.** Il banco usa otto combinazioni. Il confronto Smuggler applica i moltiplicatori esistenti a ogni variante. A livello 1 il carico dell’evento passa da 150.000 a 400.000 in caso di sostituzione. Sequestro da 25.000 a 100.000. I pacchi dorato, verde e blu valgono rispettivamente 40.000, 25.000 e 25.000. Le formule e le provenienze sono in [ECONOMY.md](ECONOMY.md).
- **Movimento e moduli · PARZIALMENTE COMPLETATA.** Differenza assoluta tra valori nuovi e precedenti in m/s. Con i medicinali la corsa passa da 6,3 a 6 e la camminata da 4,35 a 4,25. Per le piastre restano 5,3 e 3,95. Accovacciati si passa da 2,95 a 2,25 per entrambi i gruppi. Le schede dei fili usano il danno per intervallo diviso per la durata. 10 o 15 ogni 0,2 secondi equivalgono a 50 o 75 al secondo, prima di effetti non verificati.
- **Variazioni ulteriori.** Oltre a Veteran, la community segnala Grenade Launcher Shell da 260.000 a 500.000 di listino e da 104.000 a 200.000 al Fence, nuove conseguenze per i cartelli stradali e parametri alternativi per gli insediamenti. La mappa supporta RealmGrid v0 e v1 con note separate. Nessuna attivazione generalizzata della seconda configurazione. Il corpus consultato non documenta altre modifiche applicabili a Collection, ricette di produzione, tempi di crescita o potenziamenti. I valori pregressi conservano la provenienza originale.
- **Architettura e persistenza · COMPLETATA.** La SPA statica aggiunge src/christmas.js e data/christmas.json. App, catalogo, disponibilità, schede, scambi, mappe, Shipments, banco, timer, moduli e i tre YAML usano i componenti condivisi. Nuovi strumenti di confronto ed estrazione e test Chromium. Nessuna dipendenza aggiunta. Restano localStorage rob-run-atlante.v2, migrazione da v1, validazione, sincronizzazione per scheda, ID stabili e scadenze assolute. Nessun servizio esterno obbligatorio.

## Verifiche e prove locali

I test in Chromium usano il normale ingresso della Wiki. La suite natalizia visita le 17 schede della patch in italiano, inglese e russo a 360, 820, 1366 e 1920 px. Controlla il gradiente di ciascuna delle 51 icone Cargo tra le due pagine, i link in entrambe le direzioni, il confronto economico, la pausa del timer di sfratto attraverso la ricarica, la mappa e i preferiti. La verifica grafica BFC copre anche 390 e 768 px con la matrice di cinque formati nelle tre lingue. Sono stati esaminati esempi delle schermate di navigazione, galleria, scambio, moduli, piano, schede, produzione e impostazioni. Nessun taglio o errore di console riscontrato nei percorsi controllati.

Le schermate selezionate sono nella cartella locale `qa-christmas`. Aprire construction.jpg, construction-plan.jpg, it-360-decoder-epic.jpg, it-360-eviction-right-exotic.jpg, it-360-electrified-barbed-wire.jpg, it-360-cargo-newyear-1.jpg, skin-packs-1600.jpg e it-1920-overview.jpg. Le prove complete sono rigenerabili con test:christmas e test:visual. La suite ha permesso di correggere la data di verifica mancante di Parcel e la navigazione troppo rapida durante le prove automatiche.

| Controllo | Esito |
|---|---|
| npm.cmd run test:all | Superato. Unitari, immagini, revisione, espansione, integrazioni, identità visiva, browser, BFC, sessioni, Natale e Realm. |
| npm.cmd run test:browser | Superato anche dopo aver rimosso la frase ripetuta dei Gift. 638 schede con fonte e 271 caratteristiche in 126 pannelli. |
| npm.cmd run test:visual | Superato in 15 combinazioni. Ulteriori 12 combinazioni natalizie e 84 catture automatiche. |
| npm.cmd run images:report e test:images | 569 associazioni su 576. 581 file decodificati. Le sette eccezioni storiche sono in [IMAGE_COVERAGE.md](IMAGE_COVERAGE.md). |
| Lint, typecheck, build | 87 script, 40 moduli collegati, 9 CSS, 30 JSON. Otto test di tipo a esecuzione. Build statica locale da 708 file. Il parser VM Modules di Node segnala lo stato sperimentale dell’API. |
| Audit e registro | Controllati CSV e impronta. Dopo la suite è stato aggiunto lo stato Riscontri parziali. Il test di avanzamento, che inizialmente lo saltava, ora confronta anche ogni ID e stato con la checklist. |

## Stato e prossime verifiche

**412 criteri verificati su 448 (92% arrotondato)**. I restanti 36 sono identificati da ? nella [checklist](CHRISTMAS-CHECKLIST.md). Il [registro dei limiti](MISSING_DATA.md#verifiche-residue-per-criterio) riporta i riscontri parziali e i dati mancanti per ciascun ID. Priorità alla raccolta di tabelle di apertura, prove in partita per scambio e Raid Block, compatibilità per variante e condizioni del server. Per la ripresa consultare [PROGRESS.md](PROGRESS.md) e [TODO.md](TODO.md). I diritti sugli asset vanno verificati prima di ogni pubblicazione.

**Git**. Il lavoro resta nella working tree su features/BFC. Nessun commit, push, cambio di branch, merge, PR o deploy eseguito dall’assistente. Il riferimento locale è 49a710d. La specifica BFC originale ha mantenuto la sua impronta. La copia natalizia è identica all’allegato. L’inventario completo dei file modificati e nuovi e l’output di git diff --stat sono in `qa-christmas/git-status.txt`. Il diff standard non include i file nuovi non tracciati. Attesa la revisione del proprietario.
