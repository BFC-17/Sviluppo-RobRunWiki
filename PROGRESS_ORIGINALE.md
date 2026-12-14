# Avanzamento di ROB RUN Wiki

Ultimo aggiornamento **2026-12-12 08:27:50 +01:00 (Europe/Rome)** · Obiettivo originale conservato in [GOAL.md](GOAL.md).

**Completamento complessivo 100%** `██████████` · 109 verifiche soddisfatte su 109. Ogni verifica elencata ha peso unitario. Le percentuali misurano il lavoro verificato sulla wiki. La copertura delle fonti è riportata nella tabella dei dati.

**Stato attuale.** 26 funzionalità completate, 0 in sviluppo, 0 da implementare per la versione consegnata. I dati ancora da confermare sono elencati in [MISSING_DATA.md](MISSING_DATA.md).

## Stato per funzionalità

| Funzionalità | Stato | Avanzamento | Evidenza acquisita | Verifica aperta |
|---|---|---|---|---|
| Identità e fonti | Completata | `██████████` 100% | Steam 4262460 e sito Kefir · build 4055 identificata · nomi confrontati con il client locale · registro fonti completo | — |
| Catalogo e schede | Completata | `██████████` 100% | 499 record importati · ID univoci e riferimenti validi · scheda e prezzo Black Pirate Bottle verificati nel browser · revisione trasversale delle schede · provenienza e descrizione di ciascun record · verifica delle fonti di ottenimento per i 108 requisiti | — |
| Mappa e località | Completata | `██████████` 100% | 28 edifici collegati al bottino · 6 aree e 157 coordinate · pagina aperta nel browser · test del cambio area e del filtro · schede contestuali di luoghi e attività · validazione delle 510 coordinate degli insediamenti · verifica in pagina per tutti i distretti | — |
| Tavoli e postazioni | Completata | `██████████` 100% | schede accessibili · ricette e moduli collegati · test delle relazioni · verifica dei cicli su scheda · rendimento del riconfezionamento con moduli e distretto | — |
| Veicoli | Completata | `██████████` 100% | 12 modelli importati · prezzi e capacità distinti · scheda Longhorn Van aperta · test capacità dopo il tuning · vantaggi e limiti per modello con riscontro della fonte | — |
| Potenziamenti veicolo | Completata | `██████████` 100% | 17 componenti indicizzati · 7 configurazioni specifiche importate · test del costo e dell’incremento in configurazione · confronto originale e configurato per ogni famiglia installabile | — |
| Armi | Completata | `██████████` 100% | 46 varianti con statistiche · 46 schede fonte con dispersione · pagina navigabile · test del confronto tra varianti | — |
| Armature | Completata | `██████████` 100% | 5 giubbotti con punti protezione · comparatore aperto su Armor · controllo valori su due modelli | — |
| Dotazioni | Completata | `██████████` 100% | zaini e cinture con capacità · 7 consumabili e piastre con effetti · pagina navigabile · test delle schede per variante | — |
| Coltivazione e Farming Calculator | Completata | `██████████` 100% | tre qualità · resa e durata documentate · avvio timer da un ciclo · test numerico delle opzioni · scenari del raccolto con Reservoir | — |
| Laboratorio e calcolatore | Completata | `██████████` 100% | reattori e freezer di tre qualità · pagina navigabile · test delle tre uscite · test dei modificatori | — |
| Collection Profit e Notoriety | Completata | `██████████` 100% | 34 ricette con ricompensa · 34 totali base riprodotti · test inversione, parità, commissione · controllo UI di tutte le ricompense | — |
| Collection Tracker e ricerca inversa | Completata | `██████████` 100% | quantità persistenti dopo reload · valore mancante e posseduto testati · alternativa meno costosa testata · test degli elementi condivisi nelle viste · marcatura diretta e assegnazione delle scorte · luoghi e acquisto dei requisiti direttamente nel tracker | — |
| Classifica Collection | Completata | `██████████` 100% | tabella consultabile · profitto calcolato per livello · test filtri, ordinamento e intervalli | — |
| Selettore globale e Notoriety | Completata | `██████████` 100% | cinque livelli e due scale · livello persistente · prezzi ricalcolati dopo cambio · verifica delle soglie in pagina | — |
| Tabelle economiche | Completata | `██████████` 100% | confronto dei cinque livelli · quantità e costo manuale testati · ricavi e costi assenti testati · test del costo per venditore · confronto di ciascun lotto con i costi e i tempi dei calcolatori | — |
| Cargo e Cargo Calculator | Completata | `██████████` 100% | 47 Cargo importati · test dei viaggi e dei costi · calcolo verificato nel browser · test confronto tra due profili Cargo · costo dei componenti nel capitale investito e controllo dei viaggi incapienti | — |
| Economy Dashboard | Completata | `██████████` 100% | classifiche navigabili · grafici di valore presenti · verifica confronto investimenti · test ROI e rientro integrati | — |
| Comparatori | Completata | `██████████` 100% | comparatore navigabile · selezione Armor testata · verifica veicoli e armi | — |
| Timer persistenti | Completata | `██████████` 100% | timer avviato da Farming · timer sopravvissuto al reload · test scadenza e rimozione | — |
| Preferiti | Completata | `██████████` 100% | salvataggio da scheda · preferito ritrovato dopo il reload | — |
| Ricerca, filtri e navigazione | Completata | `██████████` 100% | suggerimento per Gold Bar · ricerca ordinamento e paginazione testati · menu mobile e larghezza verificati | — |
| Immagini e interfaccia | Completata | `██████████` 100% | 432 immagini locali con ID validati · icona e homepage ispezionate · 93 riferimenti esterni supplementari individuati · controllo dei fallback | — |
| Motore economico | Completata | `██████████` 100% | formule di vendita, trasporto e produzione verificate · valori assenti e negativi coperti · regole distinte per venditore · regressioni delle ultime estensioni | — |
| Architettura e localizzazione | Completata | `██████████` 100% | dati separati dalla presentazione · interfaccia italiana e nomi inglesi · guida manutenzione e localizzazione · relazioni esplicite a venditori, fonti e versione | — |
| Documentazione, lacune e aggiornamenti | Completata | `██████████` 100% | checkpoint leggibile su disco · cronologia presente nella wiki · otto documenti completi · verifica finale dei limiti | — |

## Copertura dei dati

| Insieme | Inseriti / individuati | Riferimento |
|---|---:|---|
| Voci inventario | 499 / 499 | Build 4055, compresi sette segnaposto tecnici |
| Requisiti distinti con provenienza nota | 108 / 108 | 100 con edifici e punti di bottino possibili, 8 con contenitori o Cargo casuali |
| Righe dei requisiti delle Collection | 116 / 116 | 246 unità in 34 set |
| Collegamenti inversi al bottino delle Collection | 428 / 428 associazioni univoche | 17 edifici con nome univoco e bottino segnalato |
| Tipi di Cargo | 47 / 47 | Varianti estetiche raggruppate dalla fonte |
| Collection | 34 / 34 | 7 Basic, 7 Additional, 10 Special, 10 Unique |
| Modelli di veicoli | 12 / 12 | 12 profili, 8 mezzi con prezzo e sblocco cumulativo, 7 auto configurabili |
| Configurazioni di armi con statistiche | 46 / 46 | Varianti Mk |
| Edifici con scheda bottino | 28 / 28 | Catalogo edifici della fonte |
| Coordinate cartografiche | 157 / totale da verificare | Sei aree, snapshot 21 novembre |
| Distretti statali | 10 / 10 | 51 insediamenti per distretto |
| Insediamenti | 510 / 510 | Griglia del client Steam 27283535 |
| Edifici speciali | 27 / 27 | Coordinate verificate nel client |
| Venditori | 13 / 13 identificati nel registro | 292 offerte di acquisto su 235 voci |
| Icone locali | 432 / 558 entità inventario, Cargo e veicoli | 93 ulteriori riferimenti esterni, 33 entità senza corrispondenza grafica |

## Test effettuati

- `npm test` ha superato 18 test di economia, integrità e coerenza delle percentuali del checkpoint, compreso il confronto dei 34 totali con i valori pubblicati.
- `npm run test:browser` ha aperto le 19 sezioni oltre alla homepage e verificato ricerca, inventario, preferiti, Notoriety, timer, ricaricamento e menu mobile. La nuova esecuzione è terminata con codice 0 su 620 schede e sui confronti di cinque livelli dei 34 set.
- Controllati i collegamenti ai cinque documenti dalla pagina Fonti e aggiornamenti. I 432 percorsi delle icone locali sono risolvibili. Verificata la consultazione del tracker a 390 px e della scheda Longhorn Van a 1190 px.
- Ispezione visiva della homepage a 1450 × 960 e confronto dell’icona Black Pirate Bottle con l’asset locale.

## Criticità e attività da implementare

La prima prova in Chromium ha rilevato un errore sintattico nel comparatore. La correzione ha superato la prova successiva. Le immagini esterne richiedono rete. Costi di loot, tempi di viaggio e rese sconosciute restano N/A fino a inserimento personale. I numeri economici provengono dalla build 4055, le icone locali dalla build Steam 27283535.

**Prossimi passaggi.** Alla prossima patch confrontare prezzi, ricette e modificatori con la build 4055. Verificare le immagini mancanti e i nomi degli edifici omonimi prima di aggiungere collegamenti. Ripetere le prove di [README.md](README.md) e aggiornare questo file.

**Dati ancora da verificare.** Restano aperti, tra gli altri, i pesi degli oggetti, il rischio dei luoghi, alcuni contenuti dei Cargo, il rendimento delle lavorazioni con rese ignote e la corrispondenza dei prezzi con le build successive. Il registro dettagliato è in [MISSING_DATA.md](MISSING_DATA.md).

### Fase verificata · 2026-12-11 17:48:10 +01:00

Completati e controllati gli otto documenti richiesti. AGENTS.md rende permanente il checkpoint per fase. README.md documenta avvio, verifiche e localizzazione. Prossimo passo: test estesi di tutte le schede, configurazioni e investimenti.

### Fase verificata · 2026-12-11 17:50:03 +01:00

Eseguiti 11 gruppi di test con Node, tutti superati. Il test esteso in Chromium ha segnalato una differenza nel separatore delle migliaia per un importo di quattro cifre. Il controllo ora confronta il valore numerico della cella Acquisition Cost con 4590. È in corso una nuova esecuzione dell’intera suite browser.

### Fase verificata · 2026-12-11 22:46:40 +01:00

Chromium ha aperto 620 schede e 19 sezioni. Sono passati i controlli su tuning, Cargo, selezione area e filtro, statistiche delle varianti, collegamenti dei set, soglie Notoriety, costo al venditore, rimozione dei timer e immagini mancanti. I criteri aperti includono quattro verifiche esplicite per requisiti già presenti nel Goal.

### Fase verificata · 2026-12-11 22:49:12 +01:00

Aggiunti i comandi «In scorta» e la ripartizione delle scorte tra righe con alternative sovrapposte. Il browser ha confrontato tutte le 170 righe delle Collection con importi, percentuali e decisioni ricalcolati. Per Basic 1 ha verificato investimento, profitto, ricavo orario, ROI e ore al rientro. Superati 12 test Node e la suite Chromium.

### Fase verificata · 2026-12-11 22:53:19 +01:00

Chromium ha verificato provenienza e descrizione di tutte le 620 schede, mappa di Highlands, evento della banca, listino della farmacia e acquisto distrettuale del Contraband Cargo. Superati 13 test Node. GOAL.md è una copia del file originale con lo stesso hash SHA-256. La fonte della postazione conferma tempi e modificatori sufficienti per calcolare anche il rendimento del riconfezionamento.

### Fase verificata · 2026-12-11 22:55:53 +01:00

Calcolatore del Contraband Workbench collegato alla scheda e al confronto degli investimenti. Superate le prove per lotti da una e tre unità, costo ignoto e distretto. Il browser ha confermato 135.000 di Net Profit nello scenario verificato. Il server locale risponde con HTTP 200 per wiki, script, checkpoint, obiettivo e dati dei distretti.

### Fase verificata · 2026-12-11 22:57:47 +01:00

Verificati in Chromium gli incrementi di aderenza anteriori e posteriori per la configurazione Longhorn Van e tutte le 620 schede. Superati 15 test Node. Controllati i collegamenti Markdown locali e il servizio HTTP per pagine, dati e documentazione.

### Fase verificata · 2026-12-12 08:00:26 +01:00

Ricalcolate le percentuali sulle 26 aree funzionali della wiki. Aggiunti i controlli cartografici ora possibili grazie ai dati della mappa statale.

### Fase verificata · 2026-12-12 08:02:34 +01:00

Importate le coordinate del client. Superati 8 controlli di copertura, inclusi l’unicità di 537 celle, gli 11 insediamenti adiacenti a più edifici e il riscontro dei conteggi per quattro tipi di edificio.

### Fase verificata · 2026-12-12 08:04:57 +01:00

La mappa in Chromium permette di selezionare gli insediamenti in tutti e dieci i distretti. Testati il filtro Laboratory, la selezione di Highlands #23 e la vista mobile a 390 px. Nell’analisi economica l’attuale confronto unitario richiede di reinserire le quantità del calcolatore.

### Fase verificata · 2026-12-12 08:09:01 +01:00

Testate le tabelle sui lotti di trasporto, coltivazione, laboratorio e riconfezionamento, inclusi viaggio a capacità zero, garage, costi, sacchi extra, ricavi per livello e differenze. Ripristinato l’import necessario al timer. Superati 16 test Node e la suite Chromium. Ispezionate le schermate della mappa a 390 px e del calcolatore a 1260 px.

### Fase verificata · 2026-12-12 08:15:34 +01:00

Integrate le fonti per 108 requisiti distinti. I 17 test Node superati controllano anche la corrispondenza fra ID, prezzi, indirizzi e somme dei punti per edificio. Due etichette numerate Cottage erano state conteggiate due volte durante la raccolta. I conteggi salvati corrispondono ai totali pubblicati. In corso la nuova verifica Chromium delle schede.

### Fase verificata · 2026-12-12 08:19:47 +01:00

Verificati i dodici profili dei veicoli e i prezzi cumulativi degli otto mezzi acquistabili. Il Cargo Calculator gestisce lo sblocco facoltativo e i mezzi a capacità zero. Eseguiti con esito positivo 18 test Node, 19 sezioni, 620 schede, 170 righe delle Collection e verifiche su desktop e mobile in Chromium. Ispezionati Longhorn Van e la colonna dei luoghi di Basic 1 a 390 px. Scorrendo in orizzontale, il nome dell’oggetto esce dall’area visibile.

### Fase verificata · 2026-12-12 08:27:50 +01:00

Terminata la prova in Chromium con codice 0. La colonna del tracker ripete il nome dell’oggetto accanto ai luoghi anche su mobile. Controllati 428 collegamenti inversi su 17 edifici, senza abbinamenti arbitrari per le sedi omonime. Verificata l’apertura dal browser di PROGRESS.md e degli altri documenti collegati. Confermata la corrispondenza SHA-256 fra GOAL.md e l’allegato originale. Tutti i 18 test Node sono passati.
