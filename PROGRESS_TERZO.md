# ROB RUN Wiki · Terzo Goal e integrazioni · Cargo, configuratori, cartografia, Collections e Barter

Ultimo aggiornamento **2026-12-18 03:03:18 +01:00 (Europe/Rome)**

**Completamento complessivo 100%** `██████████` · 130 verifiche soddisfatte su 130. Ogni criterio verificato vale un punto. Le aree 1–29 coprono il terzo Goal, 30–32 la revisione mirata, 33–34 Barter ed effetti. L’area 35 verifica le integrazioni. L’area 36 verifica le anteprime delle Collection collegate. L’area 37 verifica le mappe delle chiavi. L’area 38 copre le descrizioni di gioco bilingui. L’area 39 copre i riquadri delle caratteristiche. Le aree 40–43 coprono navigazione, logo e restyling. Le integrazioni aggiungono 48 prove alle 82 iniziali. L’area 44 verifica l’icona di Settlement Title Uncommon.

[Goal originale](GOAL.md) · [Avanzamento originale](PROGRESS_ORIGINALE.md) · 109/109 superate, 100%. [Secondo Goal](PROGRESS_REVISIONE.md) · 63/63 superate, 100%.

**Prossimo passo** — Alla prossima patch riesaminare gli ID con node scripts/verify-sprites.mjs $client. Per rigenerare solo questa icona usare node scripts/export-icons.mjs $client --item settlement-title-uncommon e ripetere npm.cmd run test:all e npm.cmd run build.

| Macroarea | Stato | Avanzamento | Verifiche superate | Requisiti aperti |
|---|---|---|---|---|
| Analisi Cargo | Completata | `██████████` 100% | inventario delle 47 schede · elenco apribili con fonte · bonus e limiti di installazione riscontrati | — |
| Tempi di apertura | Completata | `██████████` 100% | durate standard e conversioni · formula di accumulo verificata · tabella costi e risparmio | — |
| Configuratore Workbench | Completata | `██████████` 100% | scelte compatibili per ID e collegamenti · tempo, riduzione e rese continue · prova Chromium su apribili ed esclusi | — |
| Compatibilità Cargo | Completata | `██████████` 100% | regola unica e vecchi salvataggi · assenza dei tre veicoli in tutti i flussi Cargo · schede generali e confronto preservati | — |
| Albero Shipments | Completata | `██████████` 100% | riferimento originale per le posizioni · 172 nodi, rami e Larry · confronto visivo e topologico | — |
| Navigazione Shipments | Completata | `██████████` 100% | albero completo e isolamento degli otto rami · centratura, zoom e filtri · piano, costi e persistenza in Chromium | — |
| Pulizia interfaccia | Completata | `██████████` 100% | controlli privi di marchi · stima, calcolo e N/A distinti | — |
| Attribuzioni | Completata | `██████████` 100% | Fonti e crediti e registro interno · link discreti e condizioni API | — |
| Grafici individuali | Completata | `██████████` 100% | grafico per ciascuna delle 46 schede · curve e soglie reali documentate · tabella, slider, tooltip e touch | — |
| Confronto MK | Completata | `██████████` 100% | varianti della famiglia e legenda · coerenza con entrambi i confronti | — |
| Statistiche potenziamenti | Completata | `██████████` 100% | censimento dei 17 componenti · effetti e compatibilità documentati · schede e requisiti verificati | — |
| Livelli potenziamenti | Completata | `██████████` 100% | famiglie e livelli reali · tabella varianti e selezione attiva | — |
| Configuratore potenziamenti | Completata | `██████████` 100% | ricerca veicolo e slot fisso · confronto stock e livelli a parità di altri slot · delta, costi, barre e trasferimento | — |
| Configuratore veicoli | Completata | `██████████` 100% | veicolo fisso e scelte compatibili · stock, configurazione e costi · preset, salvataggi e invio | — |
| Motore veicoli | Completata | `██████████` 100% | modello condiviso e compatibilità · modificatori, accumulo e gestione ignoti · test combinazioni e coerenza tra sezioni | — |
| Compare Vehicles | Completata | `██████████` 100% | sidebar e 2–4 configurazioni indipendenti · selezione, duplicazione e ripristino · prova Guard e Tensa Epic | — |
| Grafici veicoli | Completata | `██████████` 100% | barre e scostamenti per unità · migliori e peggiori, costi e requisiti | — |
| Salvataggio e condivisione | Completata | `██████████` 100% | salvataggi nominati e automatici · import ed export controllati · URL ripristinabile senza memoria locale | — |
| Recupero cartografia | Completata | `██████████` 100% | inventario di texture, geometrie e permessi · conversione locale ripetibile e fonti | — |
| World Map | Completata | `██████████` 100% | base cartografica reale · allineamento e verifica visiva · accesso ai distretti e agli insediamenti | — |
| Looty Bay | Completata | `██████████` 100% | cartografia reale e orientamento verificato · edifici, bottino, Collection e schede | — |
| Sales Center | Completata | `██████████` 100% | cartografia reale e orientamento verificato · punti, attività e accessi | — |
| Lenny’s Motel | Completata | `██████████` 100% | cartografia reale e orientamento verificato · punti, attività e accessi | — |
| Settlement | Completata | `██████████` 100% | layout reali distinti e orientamento · informazioni per insediamento e variabilità · accesso da World e ritorno | — |
| Marker e coordinate | Completata | `██████████` 100% | trasformazioni e limiti verificati · conservazione dei POI e delle 510 celle · controlli di allineamento e scala | — |
| Navigazione mappe | Completata | `██████████` 100% | zoom, touch, spostamento e centratura · schermo intero e cambio mappa · filtri e ricerca anche per oggetti e set · link, persistenza e URL · misura dove la scala è nota | — |
| Responsive | Completata | `██████████` 100% | Full HD · alta risoluzione · tablet · smartphone | — |
| Test e regressioni | Completata | `██████████` 100% | baseline Node e server · test unitari dei modelli · integrazioni Chromium · regressioni precedenti | — |
| Documentazione | Completata | `██████████` 100% | struttura, archivio e checklist · formule, asset e dati mancanti · audit finale del server e dei risultati | — |
| Notoriety | Completata | `██████████` 100% | censimento viste e varianti · regola condivisa e assenza di doppioni · controllo completo in Chromium | — |
| Collections | Completata | `██████████` 100% | icone per ID e quantità · collegamenti diretti e dettagli preservati · 34 set su desktop e mobile | — |
| Accelerazione e statistiche | Completata | `██████████` 100% | motore con regole e unità esplicite · combinazioni per auto e livello · concordanza tra le viste | — |
| Barter di Lenny’s Motel | Completata | `██████████` 100% | ricette verificate e varianti esatte · relazioni automatiche in entrambe le direzioni · icone quantità e collegamenti · censimento pagine e esclusioni | — |
| Effetti dei moduli | Completata | `██████████` 100% | inventario e riscontri per famiglia · descrizioni esplicite e fonti condivise · controllo di tutte le schede | — |
| Verifiche delle integrazioni | Completata | `██████████` 100% | suite Node e Chromium · controlli statici e build applicabili · documentazione e registro dei dati mancanti | — |
| Collection collegate nelle schede | Completata | `██████████` 100% | anteprime complete e quantità per ogni set · link indipendenti e oggetto corrente evidenziato · verifica economica e responsive in Chromium | — |
| Dove usare le chiavi | Completata | `██████████` 100% | destinazioni verificate per ID e distinte dai luoghi di ritrovamento · mini-mappe e link ai punti di Looty Bay · verifica delle varianti e dei collegamenti in Chromium desktop e mobile | — |
| Descrizioni di gioco bilingui | Completata | `██████████` 100% | testi inglesi associati all’ID del client per ogni voce disponibile · traduzioni italiane e distinzione visiva bianco e verde · verifica automatica di copertura, contrasto e varianti in Chromium | — |
| Riquadri bilingui delle caratteristiche | Completata | `██████████` 100% | censimento delle etichette e dei valori di variante · riquadri EN e IT con dati condivisi · controlli di tutte le varianti e verifica responsive · riquadri quadrati uniformi a destra della descrizione · scorrimento orizzontale e leggibilità senza ritagli | — |
| Barra di navigazione e Notoriety | Completata | `██████████` 100% | ricerca e scorciatoie senza comandi economici nell’intestazione · livelli e confronti di prezzo nelle viste pertinenti · persistenza e ricalcolo verificati dopo la navigazione | — |
| Logo ROB RUN Wiki | Completata | `██████████` 100% | marchio originale integro e disegno vettoriale per WIKI, BFC e Doke · firma esatta e accesso alla home da tutte le larghezze · verifica visiva su desktop, tablet e smartphone | — |
| Restyling della wiki | Completata | `██████████` 100% | palette comune e identità delle categorie · schede, pulsanti, filtri, tabelle e comparatori coordinati · contrasto, navigazione da tastiera e movimento ridotto | — |
| Verifica dell’aggiornamento grafico | Completata | `██████████` 100% | Chromium sulle 24 voci e sulle schede, con screenshot · suite, controllo dei tipi e lint · build locale e documentazione | — |
| Settlement Title Uncommon | Completata | `██████████` 100% | ID grafico riscontrato nell’inventario del client · PNG autentico e riferimento centrale con provenienza · verifica Chromium di catalogo, schede, ricerca e Shipments con regressioni e build | — |

## Copertura e criticità

- 1/1 icone richieste corrette. Settlement Title Uncommon usa lo sprite di inventario 5049513860864210185. Epic e Legendary conservano i riferimenti precedenti.
- 32/47 Cargo apribili, 15 esclusi. Due utensili e una morsa in otto combinazioni. Conteggi per la build 4055. 3 mezzi di servizio esclusi dal trasporto, mantenuti nel catalogo.
- 7/7 fondi in Chromium, 711 punti. Conservati 157, aggiunti 510 insediamenti, 27 edifici e 17 POI del client. Verificata la scelta lato server fra le due mappe e i 16 gruppi di lotti. La vista consente un riscontro locale per cella, senza attribuire uno stato comune a tutti i server. Le schede omonime incerte sono separate. Accesso locale, redistribuzione da autorizzare. Shipments, 172 schede su un piano, 171 attive e una sospesa. Le ordinate dei 171 nodi attivi sono calcolate dai dati originali. Confermati l’ordine dei 172 ID, 8 assi e 29 attacchi. Cattura del proprietario, 172 centri e rarità, 58 raccordi orizzontali, Larry e otto assi riscontrati su cinque risoluzioni. Scarto massimo dopo normalizzazione 0,93 px. Filtro per le 171 ricerche attive del client. Lo stato di Smoke Grenade resta sospeso.
- 17/17 potenziamenti, 12/12 profili, 7 auto personalizzabili. 710.213 assegnazioni di slot inclusi i 5 profili fissi e gli ordini equivalenti. 473.472 configurazioni acquistabili con tutte le offerte dei componenti documentate. Police Radio Legendary confermata nelle sette schede per modello. Per Brake Rotor mancano offerte di acquisto. 41 marce, 33 indici di scheda su 11 auto. Trazione su 50 finiture di sette modelli verificata in quattro pannelli del client. Confrontati 126 scarti di sterzo per asse. 63 combinazioni di Turbo e Intercooler per somma, come documentato dal calcolatore della community. Riscontrate le basi laterali e a ruote bloccate per 11/11 vetture e la precisione completa per 56/56 incrementi di aderenza. 46/46 grafici con 92 punti intermedi e 138 segmenti. Superate 368/368 letture delle quattro soglie nei due confronti. Campioni non confermati e simulazione della protezione facoltativi. Le versioni delle fonti non sono tutte esplicitate.
- Le fonti differiscono sul tagliatore al plasma. La build 4055 non lo rende ottenibile. Lo stato di disponibilità va riesaminato alla prossima patch.
- 8/8 scambi del Motel collegati a 16 Items, 9 ricette individuate e una esclusa perché non offerta dal venditore. 34/34 Collection con 116 richieste e 16 quantità multiple. Notoriety pertinente a 542 schede. 46 effetti disponibili e quattro schede tecniche con parametri recuperati, disponibilità in partita da verificare. Per i tre moduli del reattore manca la probabilità numerica. Anteprime anche nelle 108 schede dei requisiti e nelle tre casse. Verificate 150 righe e 520 icone per risoluzione.
- 33 chiavi e carte con destinazione fissa. 28 punti di utilizzo nella scena city e 5 edifici. Altre 3 mappe per gli oggetti da scambiare o completare. Le coordinate della serratura e il POI dell’edificio sono distinti. Superate le 72 navigazioni delle mappe in Chromium a 1920 e 360 px.
- 463 testi distinti acquisiti e confrontati con Steam su 551 schede di 558. I 7 record tecnici riutilizzano la descrizione Warehouse, esclusa. 463/463 traduzioni inserite. Decoder e chiavi verificati a vista su desktop e smartphone.
- 270 riquadri quadrati su 125 schede. Confermate 28 etichette del client. Prova completa di scorrimento a 360 px superata. Controlli precedenti delle dimensioni in Chromium a 360, 390, 820, 1040, 1140, 1280 e 1920 px, senza fuoriuscite interne. Il testo lungo nella descrizione può occupare più altezza.
- Logo SVG locale di 58.389 byte con PNG originale integro. 24/24 sezioni e 4 schede campione controllate a dieci larghezze fra 320 e 2560 px. Schermate di home, scheda, mappa, confronti e Collection ispezionate in Chromium. Il selettore Notoriety è stato confrontato con la riga attiva dei prezzi su tutte le schede applicabili. Controlli precedenti del client ripetuti in sola lettura sulla build Steam 27322087.
- Verifiche finali del 18 dicembre. 64/64 test Node, 7/7 verifiche dei tipi, lint, 539 immagini decodificate, sei suite Chromium, cinque riscontri sul client Steam e build statica di 639 file. [Server locale](http://127.0.0.1:4173/), [guida tecnica](TERZO_GOAL.md), [limiti](MISSING_DATA.md), [fonti](data/revision-sources.json).

## Checklist di accettazione

### 1. Analisi Cargo

- [x] 1.1 inventario delle 47 schede
- [x] 1.2 elenco apribili con fonte
- [x] 1.3 bonus e limiti di installazione riscontrati

### 2. Tempi di apertura

- [x] 2.1 durate standard e conversioni
- [x] 2.2 formula di accumulo verificata
- [x] 2.3 tabella costi e risparmio

### 3. Configuratore Workbench

- [x] 3.1 scelte compatibili per ID e collegamenti
- [x] 3.2 tempo, riduzione e rese continue
- [x] 3.3 prova Chromium su apribili ed esclusi

### 4. Compatibilità Cargo

- [x] 4.1 regola unica e vecchi salvataggi
- [x] 4.2 assenza dei tre veicoli in tutti i flussi Cargo
- [x] 4.3 schede generali e confronto preservati

### 5. Albero Shipments

- [x] 5.1 riferimento originale per le posizioni
- [x] 5.2 172 nodi, rami e Larry
- [x] 5.3 confronto visivo e topologico

### 6. Navigazione Shipments

- [x] 6.1 albero completo e isolamento degli otto rami
- [x] 6.2 centratura, zoom e filtri
- [x] 6.3 piano, costi e persistenza in Chromium

### 7. Pulizia interfaccia

- [x] 7.1 controlli privi di marchi
- [x] 7.2 stima, calcolo e N/A distinti

### 8. Attribuzioni

- [x] 8.1 Fonti e crediti e registro interno
- [x] 8.2 link discreti e condizioni API

### 9. Grafici individuali

- [x] 9.1 grafico per ciascuna delle 46 schede
- [x] 9.2 curve e soglie reali documentate
- [x] 9.3 tabella, slider, tooltip e touch

### 10. Confronto MK

- [x] 10.1 varianti della famiglia e legenda
- [x] 10.2 coerenza con entrambi i confronti

### 11. Statistiche potenziamenti

- [x] 11.1 censimento dei 17 componenti
- [x] 11.2 effetti e compatibilità documentati
- [x] 11.3 schede e requisiti verificati

### 12. Livelli potenziamenti

- [x] 12.1 famiglie e livelli reali
- [x] 12.2 tabella varianti e selezione attiva

### 13. Configuratore potenziamenti

- [x] 13.1 ricerca veicolo e slot fisso
- [x] 13.2 confronto stock e livelli a parità di altri slot
- [x] 13.3 delta, costi, barre e trasferimento

### 14. Configuratore veicoli

- [x] 14.1 veicolo fisso e scelte compatibili
- [x] 14.2 stock, configurazione e costi
- [x] 14.3 preset, salvataggi e invio

### 15. Motore veicoli

- [x] 15.1 modello condiviso e compatibilità
- [x] 15.2 modificatori, accumulo e gestione ignoti
- [x] 15.3 test combinazioni e coerenza tra sezioni

### 16. Compare Vehicles

- [x] 16.1 sidebar e 2–4 configurazioni indipendenti
- [x] 16.2 selezione, duplicazione e ripristino
- [x] 16.3 prova Guard e Tensa Epic

### 17. Grafici veicoli

- [x] 17.1 barre e scostamenti per unità
- [x] 17.2 migliori e peggiori, costi e requisiti

### 18. Salvataggio e condivisione

- [x] 18.1 salvataggi nominati e automatici
- [x] 18.2 import ed export controllati
- [x] 18.3 URL ripristinabile senza memoria locale

### 19. Recupero cartografia

- [x] 19.1 inventario di texture, geometrie e permessi
- [x] 19.2 conversione locale ripetibile e fonti

### 20. World Map

- [x] 20.1 base cartografica reale
- [x] 20.2 allineamento e verifica visiva
- [x] 20.3 accesso ai distretti e agli insediamenti

### 21. Looty Bay

- [x] 21.1 cartografia reale e orientamento verificato
- [x] 21.2 edifici, bottino, Collection e schede

### 22. Sales Center

- [x] 22.1 cartografia reale e orientamento verificato
- [x] 22.2 punti, attività e accessi

### 23. Lenny’s Motel

- [x] 23.1 cartografia reale e orientamento verificato
- [x] 23.2 punti, attività e accessi

### 24. Settlement

- [x] 24.1 layout reali distinti e orientamento
- [x] 24.2 informazioni per insediamento e variabilità
- [x] 24.3 accesso da World e ritorno

### 25. Marker e coordinate

- [x] 25.1 trasformazioni e limiti verificati
- [x] 25.2 conservazione dei POI e delle 510 celle
- [x] 25.3 controlli di allineamento e scala

### 26. Navigazione mappe

- [x] 26.1 zoom, touch, spostamento e centratura
- [x] 26.2 schermo intero e cambio mappa
- [x] 26.3 filtri e ricerca anche per oggetti e set
- [x] 26.4 link, persistenza e URL
- [x] 26.5 misura dove la scala è nota

### 27. Responsive

- [x] 27.1 Full HD
- [x] 27.2 alta risoluzione
- [x] 27.3 tablet
- [x] 27.4 smartphone

### 28. Test e regressioni

- [x] 28.1 baseline Node e server
- [x] 28.2 test unitari dei modelli
- [x] 28.3 integrazioni Chromium
- [x] 28.4 regressioni precedenti

### 29. Documentazione

- [x] 29.1 struttura, archivio e checklist
- [x] 29.2 formule, asset e dati mancanti
- [x] 29.3 audit finale del server e dei risultati

### 30. Notoriety

- [x] 30.1 censimento viste e varianti
- [x] 30.2 regola condivisa e assenza di doppioni
- [x] 30.3 controllo completo in Chromium

### 31. Collections

- [x] 31.1 icone per ID e quantità
- [x] 31.2 collegamenti diretti e dettagli preservati
- [x] 31.3 34 set su desktop e mobile

### 32. Accelerazione e statistiche

- [x] 32.1 motore con regole e unità esplicite
- [x] 32.2 combinazioni per auto e livello
- [x] 32.3 concordanza tra le viste

### 33. Barter di Lenny’s Motel

- [x] 33.1 ricette verificate e varianti esatte
- [x] 33.2 relazioni automatiche in entrambe le direzioni
- [x] 33.3 icone quantità e collegamenti
- [x] 33.4 censimento pagine e esclusioni

### 34. Effetti dei moduli

- [x] 34.1 inventario e riscontri per famiglia
- [x] 34.2 descrizioni esplicite e fonti condivise
- [x] 34.3 controllo di tutte le schede

### 35. Verifiche delle integrazioni

- [x] 35.1 suite Node e Chromium
- [x] 35.2 controlli statici e build applicabili
- [x] 35.3 documentazione e registro dei dati mancanti

### 36. Collection collegate nelle schede

- [x] 36.1 anteprime complete e quantità per ogni set
- [x] 36.2 link indipendenti e oggetto corrente evidenziato
- [x] 36.3 verifica economica e responsive in Chromium

### 37. Dove usare le chiavi

- [x] 37.1 destinazioni verificate per ID e distinte dai luoghi di ritrovamento
- [x] 37.2 mini-mappe e link ai punti di Looty Bay
- [x] 37.3 verifica delle varianti e dei collegamenti in Chromium desktop e mobile

### 38. Descrizioni di gioco bilingui

- [x] 38.1 testi inglesi associati all’ID del client per ogni voce disponibile
- [x] 38.2 traduzioni italiane e distinzione visiva bianco e verde
- [x] 38.3 verifica automatica di copertura, contrasto e varianti in Chromium

### 39. Riquadri bilingui delle caratteristiche

- [x] 39.1 censimento delle etichette e dei valori di variante
- [x] 39.2 riquadri EN e IT con dati condivisi
- [x] 39.3 controlli di tutte le varianti e verifica responsive
- [x] 39.4 riquadri quadrati uniformi a destra della descrizione
- [x] 39.5 scorrimento orizzontale e leggibilità senza ritagli

### 40. Barra di navigazione e Notoriety

- [x] 40.1 ricerca e scorciatoie senza comandi economici nell’intestazione
- [x] 40.2 livelli e confronti di prezzo nelle viste pertinenti
- [x] 40.3 persistenza e ricalcolo verificati dopo la navigazione

### 41. Logo ROB RUN Wiki

- [x] 41.1 marchio originale integro e disegno vettoriale per WIKI, BFC e Doke
- [x] 41.2 firma esatta e accesso alla home da tutte le larghezze
- [x] 41.3 verifica visiva su desktop, tablet e smartphone

### 42. Restyling della wiki

- [x] 42.1 palette comune e identità delle categorie
- [x] 42.2 schede, pulsanti, filtri, tabelle e comparatori coordinati
- [x] 42.3 contrasto, navigazione da tastiera e movimento ridotto

### 43. Verifica dell’aggiornamento grafico

- [x] 43.1 Chromium sulle 24 voci e sulle schede, con screenshot
- [x] 43.2 suite, controllo dei tipi e lint
- [x] 43.3 build locale e documentazione

### 44. Settlement Title Uncommon

- [x] 44.1 ID grafico riscontrato nell’inventario del client
- [x] 44.2 PNG autentico e riferimento centrale con provenienza
- [x] 44.3 verifica Chromium di catalogo, schede, ricerca e Shipments con regressioni e build

## Registro delle fasi

### 2026-12-18 03:03:18 +01:00

Settlement Title Uncommon verificato in Chromium a 1920 e 390 px in catalogo, scheda, preferiti, albero completo, Documents, elenco, percorso dei prerequisiti e My Plan. Confermati lo stesso PNG da 194 × 210 px nella ricerca globale e i file distinti per Epic e Legendary. Ispezionate le schermate della scheda e del nodo. Superati test:all con 620 schede, 539 immagini decodificate, lint, 7 verifiche dei tipi e build. I 639 file della copia statica coincidono con gli originali. Nessun errore residuo rilevato per questa icona.

### 2026-12-18 02:59:21 +01:00

Esportato e ispezionato il PNG di inventario con il titolo verde e il sigillo dorato. La selezione per ID è riproducibile con scripts/export-icons.mjs e l’opzione --item settlement-title-uncommon. Verificati 550 riferimenti del client, 34 casse e sette segnaposto. Aggiornati il riferimento centrale, la provenienza e IMAGE_COVERAGE.md. Una correzione su una richiesta, con copertura invariata di 551/558.

### 2026-12-18 02:57:47 +01:00

Settlement Title Uncommon ha due sprite omonimi nella build Steam 27322087. Il file WebP da 36 × 39 px corrisponde alla grafica piccola. InventoryItemViewDescriptions assegna all’oggetto lo sprite 5049513860864210185, da 194 × 210 px. Verificati anche i diversi ID delle due varianti superiori. Il nodo 35 di Documents e il catalogo risolvono entrambi settlement-title-uncommon.

### 2026-12-18 02:40:20 +01:00

Completata la verifica locale dei 638 file della build, identici byte per byte ai rispettivi originali. La cattura shipment_tree.png resta nel progetto per i test e non entra nella build. Confrontati anche a vista i rami e Larry con la cattura. In Chromium sulla copia statica sono passati 136 controlli di pagina e 28 aperture di mappe a 1920 × 1080, 2560 × 1440, 820 × 1180 e 390 × 844. Per ciascuna risoluzione verificati 711 marker. Nessuna risorsa mancante, richiesta esterna o eccezione JavaScript. Documentazione e registro dei dati mancanti aggiornati. I 127 criteri riguardano il funzionamento locale. Restano da verificare i dati elencati in MISSING_DATA.md e i diritti di redistribuzione.

### 2026-12-18 02:36:35 +01:00

Superate la suite test:all e le verifiche della build Steam 27322087. Confermati i testi per 551 schede, 28 etichette, 34 casse delle Collection, 550 sprite automatici, 28 serrature, 537 celle, 13 centri, 171 posizioni attive di Shipments e 77 abbinamenti auto e componenti. Controllate 620 schede in Chromium, incluse 125 con 270 caratteristiche. Confermati 172 centri e 58 raccordi nella cattura del proprietario, scarto massimo dopo normalizzazione 0,93 px. Nessun errore nelle prove di regressione.

### 2026-12-18 02:34:48 +01:00

Ripresa sul progetto Git. Verificate le 46 schede e le 368 letture delle quattro soglie in entrambi i confronti. Ispezionate le schermate con tre varianti abilitate a 1376 e 390 px, valori simultanei a 85 m e minimo riportato da 120 m per KL-545 Mk1. Superate le cinque risoluzioni della prova di espansione con tutte le mappe, il garage e il confronto con la cattura Shipments. Aggiornate documentazione, fonti e limitazioni del calcolo. Server locale riavviato, HTTP 200. La verifica della build e la suite di regressione sono ancora in corso.

### 2026-12-17 14:40:04 +01:00

Implementato il modello per 46 ID con 138 segmenti. Verificati i valori prodotti da shot contro 223 distanze dei profili di riferimento su 45 varianti e contro le quattro soglie della Vulture 50 Mk2. Superati 7 controlli sul modello, compresi i dati incompleti e le cinque armature. Suite Node 64/64. Lint e controllo dei tipi superati. Avviati i confronti in Chromium.

### 2026-12-17 14:36:52 +01:00

Ricostruiti 92 punti interni su 46 varianti del gioco, tenendo separati gli ID. Confrontati 223 valori indipendenti su 45 profili, di cui 136 fra gli estremi. Coincidenza entro la precisione della fonte. Vulture 50 Mk2 verificata sui quattro punti di due riferimenti, perché assente dal secondo calcolatore. Escluso il vecchio profilo KL-545 Mk2 da 31 a 136 m. Nessuna tabella Wikily importata. Riaperti i test per passare dai punti isolati agli intervalli confermati.

### 2026-12-17 14:32:49 +01:00

Riscontrati il cumulo dei componenti e la distinzione tra basi laterali e a ruote bloccate. Completato 15.2 su fonti della community, con risultati calcolati e verifica dei valori ignoti. Ripristinate righe coerenti dopo aver aggiunto una quarta auto con sterzo. Superati lint, 7 verifiche del tipo, 63 test Node, tutte le prove Chromium fino a 620 schede, 538 immagini decodificate. Controllo visivo della Tensa a 1450 e 390 px con i due livelli di sterzo e percentuali per asse. Resta il riscontro di tutte le curve di gioco nella stessa versione.

### 2026-12-17 14:27:45 +01:00

Inserite nel modello le basi laterali per i 10 profili pneumatici degli 11 modelli. Verifiche Node 14/14 sul garage e 63/63 sull’intero progetto. Superate 63 combinazioni motore, 63 sterzo e freni, 126 confronti fra livelli e il caso sintetico con una sola base ignota. In corso i test Chromium estesi per gli incrementi e le differenze percentuali.

### 2026-12-17 14:26:14 +01:00

Terminata test:all senza errori, inclusi i controlli finali sulle 620 schede. Nuovo riscontro per 15.2. La [regola degli incrementi](https://robrun.city/calculators/vehicle-build) descrive il cumulo dei due componenti e distingue aderenza laterale e ruote bloccate. La vista statica del calcolatore resta su Royal E per ogni query. Per le altre vetture ho confrontato le schede individuali con le tabelle della build 4055. Coincidono 22 valori Stock su 11 modelli, 28 incrementi motore e 28 variazioni dello sterzo alla precisione pubblicata. Riaperti i controlli sul calcolo e sulla vista del garage.

### 2026-12-17 14:24:35 +01:00

Superata la prova del clic su entrambe le viste a 820 px dopo l’uscita da schermo intero. Superati i controlli a 1920, 2560, 820, 390 e 360 px, incluse le cinque verifiche della cattura Shipments. Superati 62 test Node, 7 verifiche dei tipi, lint, test delle integrazioni e della navigazione. Documentati origine e uso dei 30 nuovi punti di gioco. In corso il controllo delle 620 schede.

### 2026-12-17 14:20:57 +01:00

Verificati in Chromium i 46 grafici, i tooltip, il touch e 244 letture nelle due tabelle, incluse 60 sui nuovi punti datati. Ispezionate le schermate del grafico a 1366 px e del confronto a 390 px. Prima esecuzione interrotta al clic a 820 px dopo il ritorno da schermo intero. Il clic isolato funziona in entrambi i grafici. Aggiunto controllo del bersaglio a layout stabile e ridotta la ripetizione della data.

### 2026-12-17 14:18:00 +01:00

Superati 6/6 test del modello. Per ogni variante e per ciascuna delle cinque armature verificati i punti esposti, l’assenza di estensioni sulle distanze vicine, il totale dei colpi multipli e la precedenza sui campioni facoltativi. Inseriti 30/30 punti con 15 URL individuali. Restano da verificare le viste in Chromium.

### 2026-12-17 14:17:03 +01:00

Superati lint, 7 verifiche dei tipi, test:all con 61 test Node e regressioni Chromium dopo il controllo delle statistiche di serie dei veicoli. Documentate le fonti della build 4055. Riscontrati per 15 ID Mk1 valore iniziale, distanza a danno pieno, minimo e fine tabella nelle schede del 1° dicembre. Riaperti i controlli grafici e di coerenza per integrare 30 punti intermedi della seconda versione senza interpolarli.

### 2026-12-17 14:11:00 +01:00

Provate insieme Van, Royal J, Titan e Tensa al massimo livello. Mancavano indicatori di quantità per pezzi identici nel nuovo grafico. Ora il riepilogo raggruppa le ripetizioni per ID e incremento, mantenendo ciascun segmento e mostrando il conteggio. Ispezionate le schermate prima e dopo. Nessun overflow delle otto metriche a 360 px. Superati lint, 7/7 verifiche dei tipi e 61/61 test Node. Report immagini invariato.

### 2026-12-17 14:09:57 +01:00

`npm.cmd run test:expansion` superato sulle cinque risoluzioni. Controllate le quattro velocità precise, gli ID delle due icone, i segmenti equivalenti dell’esempio Epic, la Spark e il limite lineare dell’R8. Variazioni coerenti fra auto, tre componenti e confronto. Verificati quattro profili simultanei, schermate senza overflow e stato del pannello dopo una duplicazione. Le schede Royal J e Van confermano che più moduli dello stesso tipo di trasporto possono essere combinati. Le informazioni pubblicate non dimostrano ancora l’ordine di accumulo dei due moduli motore.

### 2026-12-17 14:08:34 +01:00

Implementato il grafico delle variazioni dallo Stock nelle viste condivise. Il confronto Guard / Tensa Epic mostra +6,12 km/h per la ECU e i due segmenti da +0,5 m/s². Il totale di 9,2 m/s² resta un risultato calcolato. Il grafico omette la percentuale quando manca la base e mostra N/A quando manca un contributo necessario. Superati 13/13 test del modello. Controllate le schermate del confronto su desktop e smartphone.

### 2026-12-17 14:06:09 +01:00

Superati 12/12 test di `tests/vehicles.test.mjs`, comprese le quattro velocità precise dei mezzi fissi e la separazione fra limite lineare e velocità orizzontale. In Chromium verificati nel confronto rapido 100,98 e 115,2 km/h per Guard e Wild Guard e N/A per entrambe le velocità potenziate. Controllati anche i cinque nuovi campi del Romanov. Statistiche rapide e tabelle usano lo stesso modello e il medesimo formato a cinque decimali al massimo.

### 2026-12-17 14:04:45 +01:00

Aggiornati i profili e il registro delle fonti. Riscontro per tutti gli 11 ID di auto su velocità di serie, chiave di guida, chiave della geometria, passo e carreggiata. Verificata la finitura di noleggio con passo 2,63639 m. Inseriti cinque parametri del Romanov R8 con rimandi a motore, fisica e guida. La massa è 780 kg, il limite lineare è 35 m/s. La velocità orizzontale non è determinata.

### 2026-12-17 14:03:54 +01:00

Alla ripresa il server non rispondeva e la precedente sessione non esisteva più. Ripristinato con `npm.cmd start` e verificata risposta HTTP 200. Riconciliati 11 profili con carDescriptions, carHandlingDescriptions, carWheelsBaseDescriptions e carPhysicsDescriptions della build 4055. Quattro auto usavano valori di velocità interi. La finitura fukurou_spark_6 richiede la geometria fukurou_spark_2. Riscontrati anche i parametri del Romanov R8, con ID distinti da quelli dell’R22. Riaperta la verifica delle differenze grafiche rispetto allo Stock perché le barre esistenti confrontano i soli valori finali.

### 2026-12-17 10:52:00 +01:00

Build locale verificata, 637 file. Il primo tentativo ha rilevato un collegamento dalla guida a un test escluso dall’output. Sostituiti i due link ai test con i percorsi nel progetto e ripetuta la build con esito positivo. Su 32 percorsi a 1920 × 1080, 2560 × 1440, 820 × 1180 e 390 × 844 sono passati 128 controlli della copia statica senza errori, fuoriuscite o richieste esterne. La cattura Shipments non viene distribuita. Restano aperti 9.2 e 15.2, descritti in [MISSING_DATA.md](MISSING_DATA.md).

### 2026-12-17 10:50:55 +01:00

`npm.cmd run test:all` superato con codice 0. Le prove precedenti restano valide su 620 schede, 34 Collection, 8 ricette, 36 mappe delle chiavi e 24 voci di navigazione. Confermato il ripristino dopo ricarica della scala e dei campioni. In una prova aggiuntiva, il primo script di controllo ha riusato pulsanti già sostituiti dal rendering e selezionato solo tre armature. Leggendo i comandi correnti sono state verificate tutte le 20 serie da 320 a 2560 px con pannelli aperti e senza errori. Lint e typecheck ripetuti dopo le modifiche alla documentazione.

### 2026-12-17 10:49:21 +01:00

Documentati scala estesa, precisione dei confronti e limiti delle fonti. Superati lint, 7/7 verifiche dei tipi, 58/58 test Node, 538 decodifiche e le prove revision ed expansion in Chromium. Il report immagini mantiene 551/558 associazioni. Superati anche `verify-world`, `verify-client`, `verify-descriptions`, `verify-sprites` e `verify-key-map` sul client installato. I controlli aggiuntivi della documentazione pubblica non confermano le soglie intermedie né l’accumulo effettivo in partita.

### 2026-12-17 10:46:43 +01:00

`npm.cmd run test:expansion` superato. Confermati i 46 grafici individuali e 184 controlli delle soglie nelle due viste, inclusi campioni, valori N/A, persistenza, cambio famiglia, scala standard ed estesa. La prima esecuzione ha segnalato due notifiche ResizeObserver durante il cambio di risoluzione. Ora il ridimensionamento osserva il righello e ridisegna il solo grafico al fotogramma successivo. Seconda esecuzione senza errori, con mouse e touch da 360 a 2560 px. La cattura di Shipments corrisponde in tutte le cinque risoluzioni.

### 2026-12-17 10:44:47 +01:00

Integrati comandi per entrambe le soglie di ciascuna variante, scala estesa e ritorno a 100 m, rombi per le stime e barre distinte nei confronti. In Chromium verificati il passaggio a 150 m, l’apertura della scala a 210 m e la distinzione tra dato noto e campione alla stessa distanza. Corrette le etichette piccole su smartphone dopo il primo controllo. Ispezionate le schermate aggiornate a 390 e 1280 px. Nessun valore nuovo nel database.

### 2026-12-17 10:41:56 +01:00

Superati 5/5 test mirati con `node --test tests/compare.test.mjs` e il controllo sintattico di `src/falloff.js`. La scala e la separazione fra intervalli e punti isolati sono condivise. Verificati estremi e provenienza per 46 varianti con e senza campioni e per cinque armature. Riaperti i controlli grafici e di regressione per l’integrazione nelle viste.

### 2026-12-17 10:41:10 +01:00

Ricontrollata la cattura `assets/shipments/shipment_tree.png` dal server locale a 1920 × 1080 con `verifyTreeCapture`. Confermati impronta, 172 posizioni e rarità, otto categorie, Larry e 58 raccordi con scarto massimo di 0,93 px. Confronto visivo della schermata con la vista completa superato. Nei confronti di gioco il limite fisso a 100 m esclude le 46 soglie finali già consultabili sulle schede.

### 2026-12-17 10:36:38 +01:00

Concluse lint, typecheck, test:all e build. Nessuna regressione su desktop, tablet e smartphone. Le [46 varianti della build 4055](https://robrunwikijp.com/en/data/tables/weaponDescriptions/) corrispondono per ID, valore di partenza e soglia iniziale. Il campo intervals indica tre elementi per ciascun ID senza esporne le coordinate. Confermati i 55 dati di [trasmissione](https://robrunwikijp.com/en/data/tables/carTransmissionDescriptions/) per 11 profili. La Longhorn Wild Guard condivide con la versione civile il riferimento pneumatici e ha una trasmissione distinta. Riscontrati 50 e 120 ms rispettivamente. Nessuna sostituzione di parametri incerti. I criteri 9.2 e 15.2 restano aperti.

### 2026-12-17 10:34:01 +01:00

Build locale con 637 file. I 32 percorsi verificati su ciascuna delle quattro risoluzioni 1920 × 1080, 2560 × 1440, 820 × 1180 e 390 × 844 hanno superato le prove senza fuoriuscite, errori di caricamento o richieste esterne. Verificata anche l’assenza del PNG di riferimento di Shipments nell’output. Ispezionati i riquadri bilingui della Tensa su desktop e della Van su smartphone e la tabella dello sterzo.

### 2026-12-17 10:32:54 +01:00

Nella prima verifica della build il browser richiedeva favicon.ico con risposta 404. Aggiunta un’icona SVG con lo stesso tracciato della W del marchio. Verificati 32 percorsi dal server di lavoro a 390 px senza errori o richieste esterne. Corretti tre collegamenti ai file dei test nella guida tecnica. La build controlla le destinazioni dei documenti e l’esclusione della cattura riservata.

### 2026-12-17 10:30:10 +01:00

Superate la suite test:all, la verifica sintattica, il collegamento dei moduli e i sette controlli dei tipi. In totale 56/56 test Node, 538 immagini decodificate, 620 schede, 125 con 270 caratteristiche, test Chromium su 24 sezioni. Il nuovo confronto dello sterzo ha superato anche il cambio di modello e il ripristino degli slot. Controllati a vista i riquadri della Tensa e della Van. Confermati i 172 centri sull’immagine fornita e i 58 tratti orizzontali. Restano aperti i dati primari per 9.2 e 15.2.

### 2026-12-17 10:26:17 +01:00

La prova test:integrations ha aperto in Chromium le 125 schede a 360 px, con 540 righe bilingui in 270 riquadri quadrati e scorrimento controllato fino all’ultima voce. Confermate mappe delle chiavi, Collection e Barter. Dieci test veicoli superati, inclusi 126 confronti dei bonus laterali. Il primo passaggio Chromium sul garage ha mostrato una differenza di $68.000. La prova aveva lasciato installato lo sterzo Epic passando alla scheda ECU. Ora verifica anche la persistenza e lo disinstalla prima del confronto a parità di componenti.

### 2026-12-17 10:24:14 +01:00

Confrontati i quattro pannelli del client con i token inglesi. Trazione verificata per le 50 finiture di 7 auto. Aggiunti 49 riquadri bilingui alle chiavi delle auto con trazione documentata, indici della scheda e capacità di serie. Sette test dei contenuti superati, 28 etichette confermate su Steam. La coppia di parentesi nella voce interna di accelerazione varia tra pannelli. La prova ora confronta direttamente la chiave localizzata.

### 2026-12-17 10:21:32 +01:00

Ripresa nella copia Git di sviluppo. Server su 127.0.0.1:4173 con risposta HTTP 200. Cattura di Shipments verificata tramite impronta. La prova Chromium test:revision ha superato otto rami, percorsi, prerequisiti condivisi, salvataggio, ripristino, importazione ed esportazione. Confermato il residuo di $75.000 dopo la ricarica e $50.000 dopo la rimozione dell’obiettivo.

### 2026-12-14 02:03:58 +01:00

Superate le 7 prove Shipments in Node e test:expansion in Chromium. Il confronto con la cattura fornita include i 172 bordi di rarità, gli otto assi, i 58 tratti orizzontali e Larry. Scarto massimo 0,93 px riportato ai 1497 × 805 della schermata. Il ramo isolato conserva gli interassi. Solo ricerche attive mantiene 171 voci e 142 dipendenze, il catalogo 172 voci. I 171 scostamenti verticali sono stati riconfermati nella build Steam 27322087.

### 2026-12-14 02:01:11 +01:00

Acquisita l’immagine fornita di 1497 × 805 px. Rilevati 172 bordi di rarità. Corrette 118 ascisse, compresa la traslazione di Production. L’ordine integrale conserva il posto della ricerca sospesa, con un collegamento che la aggira. Il filtro Solo ricerche attive usa i 171 scostamenti del client. Confronto visivo iniziale in Chromium e verifica del client superati. Due prove geometriche precedenti su sei da aggiornare per il raccordo e l’asse del vecchio tutorial.

### 2026-12-14 01:56:30 +01:00

Production verificato sul tutorial locale anche nel raccordo a y=405 px. Superati i controlli del client, 6/6 test del grafo e test:expansion su cinque risoluzioni per vista completa e ramo isolato. Ricevuta in assets/shipments/shipment_tree.png la cattura completa dei rami.

### 2026-12-14 01:46:37 +01:00

Shipments_3 della build 27322087 mostra il ramo Production. Misurati asse a 223 px, passo orizzontale 46 px e passo verticale 69 px. Corrette le ascisse relative delle due radici e dei banchi. Confrontati 4 riquadri e 4 profili parziali entro 2 px con verifica SHA-256 nel lettore del client. Restano ricostruite le colonne fuori campo. Passano i test del grafo e la vista del ramo in Chromium. Suite generale e build da ripetere sul progetto modificato.

### 2026-12-14 01:36:58 +01:00

Aggiornamento grafico verificato in tutti i 12 criteri delle aree 40–43. Build locale di 636 file confrontati byte per byte. Controllati 19 percorsi nella build e 9 sul server 4173 con logo, selettori, mappe, schede e link. Nessuna richiesta esterna. Ripetuto il controllo delle 620 schede con verifica della corrispondenza tra selettore e riga di vendita. Le fonti riesaminate per Shipments, varianti e pneumatici non consentono di chiudere 5.3, 9.2 e 15.2. Nessun aggiornamento arbitrario ai dati.

### 2026-12-14 01:34:11 +01:00

Superati test:all con 53 test Node e le suite Chromium per immagini, revisione, espansione, integrazioni, identità visiva e 620 schede. Lint su 60 script, 27 moduli e 8 CSS. Sette controlli nel test dei tipi e dei contenuti. Dopo l’aggiornamento delle fonti rieseguiti i test di espansione. Verificati 106 collegamenti nei 14 documenti e i file sul server locale. Copertura delle icone immutata a 551 su 558.

### 2026-12-14 01:29:05 +01:00

Chromium ha verificato le 24 sezioni e 4 schede a 320, 360, 390, 540, 741, 820, 1100, 1440, 1920 e 2560 px. Nessun overflow di pagina. Controllati tastiera, movimento ridotto, scorciatoie e campione di colori con contrasto minimo 5,39 su 1. Prima suite superata su 620 schede. Nel lettore locale LZ4 una lettura incoerente escludeva talvolta Buletti Soltempra. Dopo la correzione, 30 hash identici, 8 passaggi sulle 551 schede e tutti i 5 controlli in sola lettura sulla build installata 27322087.

### 2026-12-14 01:23:11 +01:00

Palette e accenti per categoria applicati a home, menu laterale, schede, tabelle, filtri e comparatori. Riesaminati in Chromium la home a 1380 px, Compare Vehicles a 1100 px, il catalogo a 375 px e Versatile Pouch a 390 px con la scelta del livello nella metrica e i riquadri bilingui affiancati.

### 2026-12-14 01:20:53 +01:00

Controllato il nuovo header su 1920, 820 e 360 px. Il logo al click torna alla panoramica. Screenshot di home, Versatile Pouch e Oggetti su tre formati. Profit di set-1 da $ 48.560 a $ 60.340 passando da livello 1 a 5. Tutti i cinque prezzi nel catalogo e selezione al livello 5 presenti dopo il ricaricamento.

### 2026-12-14 01:17:51 +01:00

Creato assets/rob-run-wiki.svg con il marchio ROB RUN incorporato byte per byte e le tre scritte disegnate a tracciati. Verificati MIME locale, integrità e resa Chromium a 700 e 185 px. Corrette le interferenze delle fiamme e dei fulmini con i nomi. Server della wiki attivo sulla porta 4173.

### 2026-12-14 01:12:22 +01:00

Ripresa del 14 dicembre dal checkpoint di 112 controlli superati. Riletti AGENTS.md, TODO.md e lo stato del progetto. Server su 4173 attivo. Screenshot iniziale della home, esame del marchio locale e delle dipendenze da livello e modalità di confronto. Aggiunti dodici criteri espliciti per il nuovo aggiornamento.

### 2026-12-13 21:02:05 +01:00

Build locale verificata, 634 file. Chromium ha controllato 17 percorsi senza richieste esterne, incluse le nuove anteprime, la mappa della Safe Key, il Decoder e la Versatile Pouch Legendary. Il server del progetto resta su http://127.0.0.1:4173/. Nessuna pubblicazione.

### 2026-12-13 21:01:25 +01:00

Confermate su Chromium tutte le schede e le 221 caratteristiche, 442 righe EN/IT. Verificate posizione a destra, misure dei quadrati, assenza di contenuti tagliati e scorrimento orizzontale fino all’ultimo riquadro a 360 px. Superati i test Node, tutte le suite Chromium, il lint nativo e i controlli dei tipi. Servizio locale verificato con 527 risorse, 96 collegamenti e 78 file.

### 2026-12-13 21:00:00 +01:00

Passaggio a una riga di quadrati di dimensione uniforme a destra della descrizione. Verificate 118 schede a sette larghezze. Controllo visivo di Versatile Pouch Legendary e Injector Epic. Attivi i test di navigazione per le singole schede con verifica dei rettangoli e della possibilità di scorrere fino all’ultimo dato.

### 2026-12-13 20:56:49 +01:00

Superati i 51 test Node e i controlli Chromium di 442 righe su smartphone prima della modifica di disposizione. Aggiunti i criteri sui riquadri quadrati affiancati. La verifica responsive deve essere ripetuta.

### 2026-12-13 20:53:05 +01:00

Implementati i pannelli con valori per variante, visibili subito sotto il testo originale. Verifiche 6/6 sui contenuti, inclusi i quattro livelli di Versatile Pouch. Aspetto verificato a 370 e 1140 px. Nessun campo N/A nei riquadri censiti.

### 2026-12-13 20:50:35 +01:00

Confrontate 22 etichette con la localizzazione del client e recuperati i tre valori di Effrazione per Decoder. Verificata la resistenza nulla dei quattro giubbotti precedenti a Bastion. Gli identificativi di localizzazione sono comparati sugli otto byte originali dopo un’anomalia di lettura intermittente. Confermate cinque letture consecutive identiche.

### 2026-12-13 20:46:59 +01:00

Superata la suite completa, con 50 test Node, 620 schede, testi e colori di tutte le descrizioni, schermate desktop, tablet e mobile. Superati lint e controllo dei tipi. Aggiunta l’area 39 per i riquadri di caratteristiche. Verificata la stringa belt_slot_count in BeltItemTypeViewDescription e le quattro varianti di Versatile Pouch.

### 2026-12-13 20:42:54 +01:00

Inserite tutte le traduzioni. Superato scripts/verify-descriptions.mjs per le 551 schede del catalogo. Confrontati i testi con il client e controllati i nomi delle varianti. Test dei contenuti 5/5, inclusi Decoder, stanze e parametri di Notoriety. Verifiche visive Desktop e mobile su Decoder e Safe Key.

### 2026-12-13 20:39:28 +01:00

Verificate le associazioni e i testi inglesi contro la build 27283535. Riconosciute le chiavi condivise, le grafie anomale del client e i tre suffissi numerici dei distintivi. Dati in data/descriptions.json. Completate le prime 305 traduzioni su 463.

### 2026-12-13 20:35:00 +01:00

Superata la suite di integrazione. Le 36 schede con luogo d’uso aprono il luogo corrispondente e consentono il ritorno alla variante iniziale. Verificati proiezione, dimensioni e collegamenti. Rilevati nove identificativi icona che non corrispondono alla chiave di inventario per il testo. Confermate le associazioni corrette tramite le tabelle di localizzazione.

### 2026-12-13 20:33:21 +01:00

Implementate le mappe di utilizzo. 5/5 test cartografici superati. Riscontro visivo in Chromium su Room Key del Cottage No. 5 e del Convenience Store a nord. La scena city identifica separatamente le tre chiavi dei cottage e le due stanze della stazione di servizio.

### 2026-12-13 20:28:58 +01:00

Superata la suite integrations.mjs. Verifiche delle anteprime su 111 schede per ciascuna larghezza di 1920, 820 e 360 px, incluse quantità, navigazione e valori economici. Cadenzate le visite per rispettare il limite di Chromium. Confermate le descrizioni inglesi delle 33 chiavi e carte con destinazione fissa. Aggiunto il requisito dei testi originali e delle traduzioni per gli oggetti.

### 2026-12-13 20:23:33 +01:00

Collection collegate usa ora le anteprime condivise. Verificata a vista la scheda Alcohol su desktop e telefono. Aggiunto il requisito delle mappe delle chiavi. Individuate 35 schede di tipo Container key o Warehouse key. La classificazione del catalogo distingue chiavi di accesso, veicoli e bottino.

### 2026-12-13 20:19:54 +01:00

Censite le schede che mostrano Collection collegate, 108 oggetti e 3 casse. Registrati tre nuovi criteri per la richiesta. In Shipments corretto lo spostamento del centro durante lo zoom. Dopo otto scatti in Chromium lo scarto passa da 49 e 57 px a 2 e 0 px. Riquadro ridimensionato da desktop a 390 px, albero di 348 px nei 352 disponibili. Provato lo zoom a due dita su touch emulato.

### 2026-12-13 20:13:19 +01:00

Passano lint, convalida dei tipi dei dati, test:all, verifica dei riferimenti originali del client, build e prova di 12 percorsi dalla copia statica. L’avviso sperimentale di Node riguarda VM Modules. In Chromium verificati desktop 1920 × 1080 e 2560 × 1440, tablet 820 × 1180 e telefoni 390 × 844 e 360 × 780. Sono state controllate 620 schede, comprese tutte le 50 con effetti e le 16 degli scambi. Il server su 127.0.0.1:4173 risponde e la mappa HD si carica. Nessuna pubblicazione. Restano aperti 5.3, 9.2 e 15.2. I due aggiornamenti successivi superano i 19 controlli aggiuntivi.

### 2026-12-13 20:10:44 +01:00

Confrontate 172 chiavi della build 4055. Una normalizzazione nota per Chemical Converter, nessuna divergenza nell’ordine. My Plan avverte del blocco dell’albero durante un raid. Le 46 varianti virtuali coincidono per ID e soglia iniziale, ma il campo intervals restituisce soltanto il numero di elementi. Lint, controlli dei tipi, 48/48 test Node, immagini e prima verifica Chromium superati.

### 2026-12-13 08:05:35 +01:00

Veicoli, verificati i 77 abbinamenti per modello nelle tabelle 4055 e le 12 definizioni del client. Aggiornati 17 incrementi, 22 basi a ruote bloccate e 55 parametri di serie. Su 9/9 test dei veicoli passano 63 combinazioni di sterzo e freni e 63 di Turbo e Intercooler. Verificata anche in Chromium la Tensa con Racing Rotor su tre viste. 15.2 rimane aperto per l’aderenza laterale e l’applicazione congiunta in partita.

### 2026-12-13 08:02:34 +01:00

Dalla build 4055 verificati per chiave otto Barter attivi su nove ricette, quattro record tecnici del banco Crypto e percentuali per coltivazione, congelamento, banco Cargo, stampa e contatori. Passano 4/4 test dei contenuti, inclusa la corrispondenza fra chiave e ingredienti, e Chromium sulle 50 schede dei moduli. Mancano disponibilità in partita del banco Crypto e probabilità dei moduli del reattore.

### 2026-12-13 07:53:12 +01:00

Shipments, aggiornati 29 raccordi di categoria e ordine di disegno delle connessioni condivise. Sei misure su Shipments_2 entro 1,5 px, griglia 60 × 90 verificata su tastiera e touch. Passano i cinque test del grafo, la lettura del client e Chromium su cinque risoluzioni. Riesaminato in Chromium anche il centro al 30%. Il tutorial ha un ordine dei rami differente, quindi 5.3 resta aperto.

### 2026-12-13 07:50:32 +01:00

Verificate nuovamente 8/8 offerte del Motel con le tabelle pubblicate e le tre immagini del tutorial. Registrata la differenza su Drill in SOURCES.md. Sugli strumenti completi e sulle due ID Card le varianti sono ora leggibili senza hover. Tre test sui dati e la suite di integrazione Chromium hanno superato le verifiche di icone, 7 indicazioni di variante nella mappa, collegamenti delle 16 schede e impaginazione a 360 e 1920 px.

### 2026-12-13 07:41:09 +01:00

Verificati 98 criteri su 101, di cui 79/82 nel terzo Goal e 19/19 nelle integrazioni. L’ultima suite ha confermato il riordino della Collection Table, le icone e i contatori a 1920, 820 e 360 px, incluso il contenimento delle schede mobili. Nessuna regressione sulle 620 schede. Lint su 55 script, 26 moduli collegati, 28 JSON, 7 CSS e 14 documenti. Tre test dedicati ai tipi dei dati e alle regole. Build statica temporanea verificata su dieci percorsi, incluse le viste Barter e Fan, con 233 richieste locali rilevate dopo il caricamento iniziale e zero esterne. Server locale 4173 mantenuto attivo. Nessuna pubblicazione.

### 2026-12-13 07:39:13 +01:00

Il primo build locale ha copiato e verificato 632 file. Il controllo visivo mobile ha mostrato che la tabella richiedeva uno scorrimento orizzontale per il profitto. Fino a 620 px ogni Collection viene ora impaginata su una scheda con tutti i valori leggibili e l’ordinamento disponibile. Corretta anche la larghezza della colonna pezzi su desktop. Ispezionati i risultati a 360 e 1220 px. Riaperti i controlli dell’ultima modifica.

### 2026-12-13 07:37:41 +01:00

Superata la suite integrale con 46/46 test Node, 538 file immagine decodificati e le prove Chromium su 24 voci, 620 schede, 170 righe delle ricompense e 5 risoluzioni. Controllate anche le assenze di sezioni fuori contesto su ogni scheda. Sul server 4173 sono identici al disco 76 file e 527 risorse, verificati 88 link locali e 14 documenti. Sette percorsi locali generano 241 richieste dopo il caricamento iniziale e zero richieste esterne. Aggiornata la documentazione tecnica e il registro delle tre verifiche residue.

### 2026-12-13 07:35:54 +01:00

Aggiunti controlli ripetibili per tipi dei dati, quantità, varianti, collegamento dei moduli JS e build statica. I tre controlli dati e il lint locale sono superati dopo aver distinto il link esterno dei crediti dagli asset locali. La suite estesa ha superato 46 prove Node e tutte le 24 voci della sidebar. Il progetto non include TypeScript o ESLint e l’accesso al registro npm è negato. Il controllo dei tipi riguarda dati e risultati a esecuzione.

### 2026-12-13 07:33:29 +01:00

[RobRun City](https://robrun.city/base) e il registro delle fonti della build 27322087 confermano che la mappa attiva è assegnata dal server. Ricerca dei gruppi dai lotti osservati verificata sulle 16 configurazioni e sui casi ambigui e incompatibili. Su Chromium mobile verificati il passaggio da Highlands 23 al layout B, la persistenza dopo ricarica, la separazione da Highlands 24, la riservatezza della nota nel link e la cancellazione. Il criterio 24.2 è soddisfatto mediante la distinzione tra layout di base e stato della singola partita. L’app non conosce lo stato in tempo reale dei server.

### 2026-12-13 07:31:29 +01:00

Superata la suite da 42 prove Node e i quattro percorsi Chromium. Verificate 620 schede, 542 con vendite influenzate dalla Notoriety. Confermata l’assenza del riepilogo duplicato. La suite mirata controlla ID, colori, link e contatori per tutte le Collection a 1920, 820 e 360 px, 50 schede di moduli e 16 schede collegate al Barter a 1920 e 360 px. Tensa Epic identica nelle cinque viste, 9,2 m/s².

### 2026-12-13 07:29:58 +01:00

Implementate le sezioni Effetti per ogni modulo e per tutti i componenti auto. Il controllo visivo della Fan mostra −12% e 52,8 minuti. Prima prova integrale, 42 test Node e regressioni dei comparatori superati. Il test crediti attendeva nove gruppi prima delle due nuove fonti. Ora verifica il numero e i titoli effettivi del registro e un minimo di undici gruppi.

### 2026-12-13 07:27:40 +01:00

Il motore ora somma i contributi assoluti alla base con precisione decimale. Otto prove veicoli superate, incluse tutte le 63 configurazioni Turbo e Intercooler e casi di valori mancanti, unità, percentuali e fattori. Per la Tensa Epic il risultato calcolato è 9,2 m/s². Censiti 17 componenti auto e altri 33 record, inclusi quattro ID tecnici senza effetti dimostrati. La guida della produzione specifica lo slot aggiuntivo della bilancia e descrive qualitativamente gli effetti del reattore.

### 2026-12-13 07:25:46 +01:00

Il censimento confronta le cinque fasce con le regole del motore vendite. Variano 487/499 Items, 47/47 Cargo e 8/12 profili veicolo. Eliminato l’uso dei link secondari come indizio di pertinenza. Il pannello opzionale riguarda gli elenchi economici privi di confronto per livello, inclusi i preferiti con valori pertinenti.

### 2026-12-13 07:23:42 +01:00

Inseriti otto Barter verificati su tre fonti, con nove materiali inclusi i contanti e sette premi distinti. Collegamenti automatici e scheda del Motel. La verifica degli ID e delle immagini copre tutti i 116 requisiti di 34 Collection e i 16 Items del Barter. Ispezionati l’elenco a 1210 px e la Action Camera Epic a 390 px.

### 2026-12-13 07:21:42 +01:00

Ampliate le verifiche per le due nuove richieste. Otto scambi attivi del Motel riscontrati in due repertori. Individuate le varianti piene, le due tessere e le due ricette alternative per Decoder Epic. La regola attuale esclude il cumulo di due modificatori motore e il pannello Notoriety raccoglie anche link secondari. I test precedenti per questi comportamenti vanno rivisti.

### 2026-12-13 03:10:18 +01:00

Suite integrale superata. 40/40 test Node, 538 immagini decodificate, 24 voci sidebar, vecchie e nuove interazioni verificate. Il test del Van conferma importo ignoto senza offerta e, soltanto su richiesta, $609.500 stimati o $659.500 con sblocco. Superati i controlli su 19 sezioni, 620 schede e 170 righe Collection. La [documentazione delle fonti](https://robrun.city/sources) per la build 27322087 conferma che il server sceglie il layout per ogni insediamento.

### 2026-12-13 03:08:47 +01:00

Documentati prezzi, noleggio, indicatori Stock, struttura e immagini delle categorie in TERZO_GOAL.md, SOURCES.md, ECONOMY.md e MISSING_DATA.md. La prima regressione Chromium del Van attendeva $609.500 includendo il listino di un pezzo privo di offerta. Ora il totale verificato rimane N/A e il calcolo storico è riproducibile con l’opzione esplicita di stima. Sei test Node sui veicoli superati. Aggiornata la prova del Van per entrambe le condizioni.

### 2026-12-13 03:06:32 +01:00

Schede, confronto rapido e configuratori condividono precisione della velocità e unità dei dati motore. Sei prove Node dei veicoli superate. Verifiche client ripetute su 58 finiture, 33 indici, 8 slot auto, 171 ordinate, 29 raccordi e le 8 immagini di categoria. Riscontro indipendente per 537 celle e 13 centri. Rigenerato IMAGE_COVERAGE.md, hash invariato e 551/558 voci illustrate.

### 2026-12-13 03:05:04 +01:00

Noleggio Spark a zero confermato come opzione per chi non possiede un’auto. Prezzo d’acquisto separato e assente. Corretto un errore di sintassi emerso al primo controllo. Cinque prove Node sui veicoli e sequenza Chromium di espansione superate, compreso il passaggio da un precedente piano della polizia alla Spark con investimento predefinito zero.

### 2026-12-13 03:00:54 +01:00

Confermati sette abbinamenti della Police Radio Legendary, incrociando $300.000, ID della variante, slot e scheda di ciascuna auto. Reintegrata nei preset pertinenti. I cinque test del motore e la suite Chromium di espansione sono passati. Confermati i riferimenti di 11 vetture per velocità, forza motrice, freni e numero di marce, oltre a 33 indici in CarViewDescriptions fra 58 finiture. Per Brake Rotor il preventivo mostra listino separato e totale parziale.

### 2026-12-13 02:56:45 +01:00

Albero aggiornato con il ritratto, i punti di raccordo e gli otto disegni di categoria del client. Lo schermo intero include un selettore dei rami. Cinque test di geometria e pianificazione e la suite di espansione superati alle cinque risoluzioni. Scoperto un riscontro per la Police Radio Legendary su tutti e sette i modelli acquistabili nelle schede di RobRun City dell’8 dicembre. Identificati dati di serie per 11 auto e 41 marce. Il Brake Rotor ha listino ma manca un’offerta.

### 2026-12-13 02:50:26 +01:00

Riletti i file del progetto e verificato il server. Il confronto con KeyboardMouseVendorTree della build 27283535 conferma le dimensioni originali, i passi 60 × 90, il centro di Larry, le 29 associazioni fra radice e categoria tramite ID, gli 8 assi e le 171 ordinate. Identificate per ID ed esportate le otto illustrazioni di categoria da FullSpriteAtlas 4K. In corso il nuovo controllo di integrazione e delle risorse. Le singole colonne X restano prive di una vista indipendente completa.

### 2026-12-13 02:44:47 +01:00

Superata la suite integrale npm.cmd run test:all con uscita 0. 37 prove Node, immagini, revisione, espansione e regressioni su 19 sezioni e 620 schede, comprese 170 righe delle Collection. Chromium su 1920×1080, 2560×1440, 820×1180, 390×844 e 360×780. Sul server in uso verificati navigazione di sette percorsi, World 8192, ripristino da tastiera, quattro riaperture mobile dei gruppi Settlement senza memoria locale e assenza di richieste esterne. Verificati 49 file JavaScript, 26 JSON, 14 documenti e 76 riferimenti interni, inclusi i collegamenti del checkpoint. 70 file della wiki e 519 risorse grafiche corrispondono byte per byte ai file locali via HTTP. Controlli del client Steam confermati. Gli otto gruppi di Fonti e crediti includono i layout A e B. Le cinque voci aperte non sono incluse nel numeratore.

### 2026-12-13 02:43:04 +01:00

La suite precedente è passata anche con il ripristino da tastiera. Ora entrambe le mappe Settlement distinguono i lotti inattivi. Nuovo selettore con scelta locale per insediamento e condivisione via link. Verificati in Node 15 gruppi da dieci lotti per A e il gruppo fisso da dieci per B. Conservate le 31 posizioni originarie per mappa. Le assegnazioni di server restano aperte al criterio 24.2.

### 2026-12-13 02:39:50 +01:00

Riprodotto un ripristino indesiderato della posizione al ricaricamento da un link puntuale. Quando si modifica la vista, la pagina passa alla mappa persistente. Nuovo controllo superato sul server 4173 con World in alta risoluzione, Highlands 23, tastiera e ricaricamento. Verificati sette percorsi e 88 richieste locali, zero esterne.

### 2026-12-13 02:37:31 +01:00

Isolata la Police Radio dai preset di ciascun modello. La simulazione manuale segnala compatibilità da confermare e costo incluso. Le quattro prove Node sui veicoli sono superate. Aggiunti i modificatori ai selettori. Migliorati persistenza da tastiera, origine dell’insediamento e indicatore della misura in mappa. Riaperta la verifica delle regressioni per controllare queste modifiche.

### 2026-12-13 02:35:05 +01:00

Suite integrale npm.cmd run test:all superata con codice di uscita 0. 35/35 test Node, 538 immagini decodificate, 24 voci di navigazione, otto categorie Shipments, salvataggi, grafici, mappe e configuratori a cinque risoluzioni. Regressione storica su 19 sezioni, 620 schede, 170 righe delle Collection, prezzi, venditori, ROI, timer e persistenza superata.

### 2026-12-13 02:33:31 +01:00

Completate e ispezionate guida tecnica, note economiche, fonti, istruzioni d’uso e registro delle lacune. Per ciascun dato aperto sono indicati schermata coinvolta, materiale consultato, limite e prova mancante. I due registri precedenti sono separati.

### 2026-12-13 02:32:08 +01:00

Verificati in Chromium i sette gruppi del registro, le condizioni, le attribuzioni, i 46 riferimenti univoci e il ripristino del pannello Highlands 23 dal link dopo un cambio di numero. Gli script di controllo del client confermano 537 celle, 13 centri, 171 serie di scostamenti, otto categorie e otto slot. Rapporto immagini rigenerato, hash invariato. Superati 35 test Node e le prove revision ed expansion. La suite storica attendeva sei documenti nella pagina Fonti e crediti. Aggiunto alla verifica il settimo documento TERZO_GOAL.md.

### 2026-12-13 02:25:13 +01:00

Risolte quattro corrispondenze con riscontri distinti per farmacie e negozi di elettronica. Corretta MiniMarket_03, aggiunti due Cottage dal client. 711 indicatori in Chromium compresa la ricerca globale. Controllate sette velocità di base e 21 incrementi con i dati interni prima di arrotondarli. Per Tensa Epic il valore calcolato è 89,82 km/h in cinque viste. Scelta della categoria Shipments con inquadratura iniziale di tutto il ramo, verificata a schermo. Nuovamente superate le prove ai cinque formati.

### 2026-12-13 02:21:36 +01:00

Chromium a 1920×1080, 2560×1440, 820×1180, 390×844 e 360×780 senza scorrimento orizzontale indesiderato nelle nuove viste. Ricontrollati i riferimenti per i due layout Settlement. La documentazione distingue il tracciato destinato agli insediamenti numerati dalla variante priva di assegnazione. Le due farmacie sono distinguibili dal bottino e i due negozi di elettronica dal numero di contenitori.

### 2026-12-12 18:13:25 +01:00

Verificate le 46 schede di gioco, varianti, punti estremi, tabelle, tooltip, input mouse e touch, coerenza di shot() con i due confronti. Nessun segmento tracciato su valori mancanti. I campioni di giocatori hanno stato esplicito, opzionale, condiviso. Suite storica browser superata per le 620 schede prima di questo ultimo inserimento. Il client distingue gli slot 4 e 5 per Turbo e Intercooler.

### 2026-12-12 18:09:38 +01:00

Shipments ora apre sul piano completo di Larry. Controllati i riferimenti del prefab KeyboardMouseVendorTree, gli 8 assi, i 171 scostamenti verticali, la mancanza di sovrapposizioni e la conservazione delle coordinate filtrando. Quattro prove Node e suite revision ed expansion superate con planner, trascinamento e percorsi. I 142 archi dei prerequisiti restano separati dalle 29 diramazioni iniziali attive. Il riferimento pubblico è testuale, le singole colonne attendono una cattura del gioco.

### 2026-12-12 18:01:35 +01:00

Passano 3 test del motore e la suite Chromium ampliata. Tutte le 29 pagine caricate, 3 modelli della polizia, Tensa con tre componenti Epic in 5 viste coerenti, confronto a 4, preventivi, salvataggi, JSON e URL indipendente dalla memoria. Componenti $226.500, totale $426.500. Il calcolo del cumulo della forza resta aperto. L’ipotesi additiva di una guida non costituisce conferma del gioco.

### 2026-12-12 14:33:02 +01:00

Esportati e controllati visivamente i 7 fondi del gioco in Chromium. scripts/verify-world.mjs conferma le 537 celle e i 13 centri sulla geometria originale con errore < 0,001. Passano entrambe le prove cartografiche Node e tests/expansion.mjs con selettore, filtri, ruota e gesti, tre punti di misura, ricerca Collection, schermo intero, ritorno da Settlement e link. La misura in linea retta usa unità locali o mondiali distinte. La variante di ogni cella rimane aperta.

### 2026-12-12 14:23:57 +01:00

Letti gli asset locali della build Steam 27283535, senza alterare il gioco. Ripetuta la conversione della regione e di Prison con margine esteso. Il lettore e l’esportatore conservano proiezione e colori dei livelli. Uso locale, diritti di redistribuzione ancora da ottenere. Individuate le istruzioni relative dei rami Shipments nel client.

### 2026-12-12 14:10:17 +01:00

Test Node superati per 256 combinazioni del banco, costi ignoti, moduli non ottenibili, ripetizioni ed esclusioni. Chromium ha controllato le 47 schede, le otto righe dei 32 banchi, le tre scelte, l’esclusione di vecchie configurazioni della polizia, i controlli senza marchi e le attribuzioni. Fonti di riscontro in data/workbench.json. La regola della build 4055 somma riduzioni di durata. Le rese continue includono il secondo slot solo con Bench Vise.

### 2026-12-12 14:02:43 +01:00

Esaminati 16 moduli delle viste e dei calcoli, 21 tabelle dati, stili, 11 strumenti e 8 file di test. Da riutilizzare ui.js, catalog.js, economy.js, compare-model.js, il grafo di shipments-model.js, il sistema di coordinate degli insediamenti e i lettori Unity locali. Archiviato il secondo checkpoint con verifica SHA-256.

