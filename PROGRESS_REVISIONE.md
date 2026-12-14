# ROB RUN Wiki · Revisione avanzata

Ultimo aggiornamento **2026-12-12 13:17:39 +01:00 (Europe/Rome)**

**Completamento complessivo 100%** `██████████` · 63 verifiche soddisfatte su 63. Ogni criterio verificato vale un punto. Le percentuali misurano il nuovo Goal.

[Goal originale](GOAL.md) · [Avanzamento originale](PROGRESS_ORIGINALE.md) · 109/109 superate, 100%.

**Prossimo passo** — Alla prossima patch eseguire npm.cmd run images:audit, ricontrollare i sette segnaposto con scripts/verify-sprites.mjs e ripetere npm.cmd run test:all. Le informazioni ancora indisponibili sono elencate in MISSING_DATA.md.

| Macroarea | Stato | Avanzamento | Verifiche superate | Requisiti aperti |
|---|---|---|---|---|
| Immagini manuali | Completata | `██████████` 100% | inventario delle risorse scollegate · identità del modello Buletti e variante Cargo · associazione e decodifica locale · controllo delle schede in Chromium | — |
| Recupero immagini da MetaForge | Completata | `██████████` 100% | lettura API, attribuzione e condizioni · verifica delle associazioni esistenti, duplicati e varianti · confronto integrale degli ID con il catalogo MetaForge · recupero di tutte le icone autorizzate disponibili · script riutilizzabile e registro fonti · copertura e assenza di richieste esterne verificate | — |
| Sidebar | Completata | `██████████` 100% | SVG per tutte le voci · evidenza attiva, gruppi e persistenza · navigazione via tastiera e menu mobile | — |
| Sistema grafico delle rarità | Completata | `██████████` 100% | palette condivisa per le rarità censite · gradienti, proporzioni e tre dimensioni · ispezione nel browser | — |
| Colorazione dei nomi | Completata | `██████████` 100% | stile e testo della variante per ID · controllo contrasto · verifica omonimi e Harvest Bag | — |
| Componente globale oggetti | Completata | `██████████` 100% | renderer condiviso con destinazione per ID · integrazione in ricerca, schede, tabelle e preferiti · ricette, mappa, veicoli e ricompense · prova dei collegamenti in Chromium | — |
| Laboratorio e coltivazione | Completata | `██████████` 100% | confronto qualitativo con icone · input e prodotti collegati per ID · verifica cicli, costi, timer e ricavi | — |
| Collection e luoghi | Completata | `██████████` 100% | componenti nei requisiti e nei premi · bottino e rimandi inversi · test delle 34 Collection, inventario e profitto | — |
| Comparatore armi | Completata | `██████████` 100% | selezione di 2–4 elementi con ricerca e filtri · confronto automatico delle varianti MK · statistiche di gioco con fonti, barre e differenze · grafico interattivo per distanza e gestione dei dati assenti · prova funzionale Chromium | — |
| Comparatore armature | Completata | `██████████` 100% | selezione multipla, varianti e card · modello virtuale condiviso con controllo delle fonti · distanza sincronizzata, tabella e serie per distanza · gestione della protezione residua e dei dati assenti · prova funzionale Chromium | — |
| Shipments | Completata | `██████████` 100% | riscontro dei conteggi, costi e categorie · grafo per ID verificato senza cicli e orfani · albero e lista con immagini, requisiti e schede · ricerca, filtri, stati e percorso · zoom, centratura e trascinamento · verifica di tutte le categorie in Chromium | — |
| Shipments Planner | Completata | `██████████` 100% | chiusura transitiva ordinata e senza duplicati · totali, categorie e requisiti · obiettivi, avanzamento, sblocchi e costo residuo · persistenza e reset · import ed export con validazione · prove su prerequisiti condivisi e nel browser | — |
| Ottimizzazione responsive | Completata | `██████████` 100% | prova Full HD · prova tablet · prova smartphone · controllo visivo e accessibilità | — |
| Test e regressioni | Completata | `██████████` 100% | baseline Node e inventario iniziale · test unitari sui modelli nuovi · regressione estesa delle 620 schede · test integrati della revisione | — |
| Documentazione finale | Completata | `██████████` 100% | checklist distinta dal Goal originale · report IMAGE_COVERAGE.md con dettagli per ID · aggiornamento istruzioni, fonti e limiti · controllo finale dei file e del server locale | — |

## Copertura e criticità

- 620 schede, 558 entità con icona autonoma. 432 associazioni locali iniziali, di cui 411 conformi allo sprite di inventario. 21 riallineate e 119 aggiunte, totale 551/558. Le sette voci tecniche non hanno un’icona attendibile. [Rapporto e dettaglio](IMAGE_COVERAGE.md). Copertura locale 98,75%. 550 sprite riconciliati con il client e una statua assegnata manualmente.
- 172 nodi per $36.182.000, 171 indicati come disponibili per $36.132.000. Tutte le schede e le icone sono raggiungibili. Smoke Grenade risulta sospesa nello snapshot di riferimento.
- 481/482 corrispondenze con le 13 pagine di MetaForge. Electronic Fuse Exotic è assente nella versione economica locale. [Guida e vincoli di riuso](REVISIONE.md). Nessun download diretto da MetaForge, rete della shell bloccata (EACCES). 100 file PNG estratti dal client Steam e 4 file forniti collegati. Diritti di pubblicazione da verificare.
- 34/34 Collection conservate. Le curve oltre le soglie documentate e la risposta delle armature sul server restano da verificare. I risultati non supportati sono N/A.
- Verifica finale superata · 26 test Node, 538 file immagine decodificati da Chromium, 23 voci di navigazione, 620 schede, 170 righe Collection e quattro risoluzioni. [Wiki locale](http://127.0.0.1:4173/) · nessuna pubblicazione.
- I controlli di accettazione misurano il software e la verifica delle fonti accessibili. La copertura delle immagini e le lacune dei dati sono misurate separatamente.

## Checklist di accettazione

### 1. Immagini manuali

- [x] 1.1 inventario delle risorse scollegate
- [x] 1.2 identità del modello Buletti e variante Cargo
- [x] 1.3 associazione e decodifica locale
- [x] 1.4 controllo delle schede in Chromium

### 2. Recupero immagini da MetaForge

- [x] 2.1 lettura API, attribuzione e condizioni
- [x] 2.2 verifica delle associazioni esistenti, duplicati e varianti
- [x] 2.3 confronto integrale degli ID con il catalogo MetaForge
- [x] 2.4 recupero di tutte le icone autorizzate disponibili
- [x] 2.5 script riutilizzabile e registro fonti
- [x] 2.6 copertura e assenza di richieste esterne verificate

### 3. Sidebar

- [x] 3.1 SVG per tutte le voci
- [x] 3.2 evidenza attiva, gruppi e persistenza
- [x] 3.3 navigazione via tastiera e menu mobile

### 4. Sistema grafico delle rarità

- [x] 4.1 palette condivisa per le rarità censite
- [x] 4.2 gradienti, proporzioni e tre dimensioni
- [x] 4.3 ispezione nel browser

### 5. Colorazione dei nomi

- [x] 5.1 stile e testo della variante per ID
- [x] 5.2 controllo contrasto
- [x] 5.3 verifica omonimi e Harvest Bag

### 6. Componente globale oggetti

- [x] 6.1 renderer condiviso con destinazione per ID
- [x] 6.2 integrazione in ricerca, schede, tabelle e preferiti
- [x] 6.3 ricette, mappa, veicoli e ricompense
- [x] 6.4 prova dei collegamenti in Chromium

### 7. Laboratorio e coltivazione

- [x] 7.1 confronto qualitativo con icone
- [x] 7.2 input e prodotti collegati per ID
- [x] 7.3 verifica cicli, costi, timer e ricavi

### 8. Collection e luoghi

- [x] 8.1 componenti nei requisiti e nei premi
- [x] 8.2 bottino e rimandi inversi
- [x] 8.3 test delle 34 Collection, inventario e profitto

### 9. Comparatore armi

- [x] 9.1 selezione di 2–4 elementi con ricerca e filtri
- [x] 9.2 confronto automatico delle varianti MK
- [x] 9.3 statistiche di gioco con fonti, barre e differenze
- [x] 9.4 grafico interattivo per distanza e gestione dei dati assenti
- [x] 9.5 prova funzionale Chromium

### 10. Comparatore armature

- [x] 10.1 selezione multipla, varianti e card
- [x] 10.2 modello virtuale condiviso con controllo delle fonti
- [x] 10.3 distanza sincronizzata, tabella e serie per distanza
- [x] 10.4 gestione della protezione residua e dei dati assenti
- [x] 10.5 prova funzionale Chromium

### 11. Shipments

- [x] 11.1 riscontro dei conteggi, costi e categorie
- [x] 11.2 grafo per ID verificato senza cicli e orfani
- [x] 11.3 albero e lista con immagini, requisiti e schede
- [x] 11.4 ricerca, filtri, stati e percorso
- [x] 11.5 zoom, centratura e trascinamento
- [x] 11.6 verifica di tutte le categorie in Chromium

### 12. Shipments Planner

- [x] 12.1 chiusura transitiva ordinata e senza duplicati
- [x] 12.2 totali, categorie e requisiti
- [x] 12.3 obiettivi, avanzamento, sblocchi e costo residuo
- [x] 12.4 persistenza e reset
- [x] 12.5 import ed export con validazione
- [x] 12.6 prove su prerequisiti condivisi e nel browser

### 13. Ottimizzazione responsive

- [x] 13.1 prova Full HD
- [x] 13.2 prova tablet
- [x] 13.3 prova smartphone
- [x] 13.4 controllo visivo e accessibilità

### 14. Test e regressioni

- [x] 14.1 baseline Node e inventario iniziale
- [x] 14.2 test unitari sui modelli nuovi
- [x] 14.3 regressione estesa delle 620 schede
- [x] 14.4 test integrati della revisione

### 15. Documentazione finale

- [x] 15.1 checklist distinta dal Goal originale
- [x] 15.2 report IMAGE_COVERAGE.md con dettagli per ID
- [x] 15.3 aggiornamento istruzioni, fonti e limiti
- [x] 15.4 controllo finale dei file e del server locale

## Registro delle fasi

### 2026-12-12 13:17:39 +01:00

Completate le verifiche di accettazione della revisione. npm.cmd run test:all è terminato con codice 0. Ultima regressione su 19 sezioni storiche, 620 schede con fonte, 170 righe di Collection, timer, inventario, mappe, profitti e persistenza. Le 23 voci della navigazione aggiornata sono coperte dalla prova aggiuntiva. Nessun errore nelle 538 immagini decodificate. Tutte le 509 immagini in uso e i 52 file dell’applicazione e della documentazione corrispondono ai contenuti distribuiti sul server locale. Controllati anche 29 collegamenti locali nei documenti.

### 2026-12-12 13:17:21 +01:00

Risolta la selezione del freezer quando reattore e qualità differiscono. Verificati in Chromium il caso Epic/Legendary e i cinque moduli. Nuovo confronto riga per riga su tutti i 172 Shipments. Identità e requisiti corrispondono agli indici MetaForge. Costi, categoria di oggetto, rarità, disponibilità e nome del genitore corrispondono anche al secondo elenco. Nessun errore di sintassi nei 35 moduli, nessun errore JSON nelle 21 tabelle. Serviti 52 file e 509 risorse grafiche, tutti identici ai file locali.

### 2026-12-12 13:13:53 +01:00

Aggiornate le istruzioni della revisione, le fonti, la cronologia, il registro delle lacune e il calcolo dei costi di My Plan. La prova completa npm.cmd run test:all è passata, incluse le 620 schede. Riscontro indipendente per i sette segnaposto su ROB RUN City. Lo script sul client controlla che i sette riferimenti non cambino silenziosamente fra versioni. Confermati i premi di tutti i set, 550 sprite e 7 segnaposto.

### 2026-12-12 13:10:13 +01:00

Lo strumento sync-images.mjs ha individuato i sette record tecnici. I test su dati simulati verificano identità, consenso, riuso, cache, attesa, HTTP 429 e file non validi. Aggiunto il dettaglio per 50 tipi nel rapporto. Il controllo dei file storici inizialmente escludeva la categoria Helicopter keys. Corretto il validatore, Chromium decodifica 538/538 file, compresi 29 storici. 26/26 test Node superati. Riconfermati layout, Gear, filtri, import ed export e differenze delle armature.

### 2026-12-12 13:04:14 +01:00

Regressione delle 620 schede e delle 170 righe delle Collection superata. Verificati 34/34 premi del client, aggiunta la provenienza del secondo slot. Disambiguati 56 oggetti omonimi anche nella ricerca. Selezione per ID in produzione e passaggio diretto dalle schede ai comparatori provati in Chromium su quattro risoluzioni. 23 test Node superati.

### 2026-12-12 09:59:13 +01:00

Superati i test della revisione in Chromium a 1920×1080, 820×1180, 390×844 e 360×780, inclusi menu mobile, tastiera, comparatori e piano. Verificati 550 sprite tramite il client. Risolti 16 omonimi usando edifici e distretti. La verifica di regressione completa è in corso.

### 2026-12-12 09:54:04 +01:00

Riconciliati 172/172 riferimenti grafici pubblici di MetaForge con le chiavi del client, il Settlement e il Jail Time. Verificati in Chromium i rami, i 172 link, lo zoom, il trascinamento, le scorte di piano, i filtri, l’import e l’export JSON. Controllate le 23 voci di navigazione e le cinque rarità. Contrasto minimo 6,57 su 1. Superati i test del modello di gioco per le 46 varianti e le cinque armature. La soglia di una variante arriva a 100 m. Corretto il test che la escludeva.

### 2026-12-12 09:45:13 +01:00

Tre nuovi test Node superati sul grafo, sui costi, sui requisiti e sulla serializzazione. Le 172 destinazioni includono sette collegamenti corretti alle varianti da riempire. Il piano con Code Tablet e Cargo Sheet Epic usa una sola Action Camera. Il costo totale è $80.000, residuo $75.000 dopo la ricerca condivisa.

### 2026-12-12 09:43:21 +01:00

Integrato il componente per ID, il collegamento al modello e alla chiave di inventario, il nuovo menu SVG e le icone delle catene produttive. Eseguiti 18 test Node e la suite Chromium su 19 sezioni, 620 schede e 170 righe delle Collection. Ispezionata Basic 1. Generato IMAGE_COVERAGE.md con il dettaglio delle 21 correzioni.

### 2026-12-12 09:35:46 +01:00

Risolte le corrispondenze tramite i riferimenti dello sprite nel client, le chiavi localizzate e i confronti per variante. Buletti Soltempra è un modello con due schede. Associati anche il canguro dorato e i due Cargo Sheet Legendary. Lo script check-images.mjs ha superato la verifica dei duplicati e decodificato 509 file con Chromium. Gli sprite tecnici rimandano a icone estranee e restano esclusi.

### 2026-12-12 09:28:30 +01:00

Analizzati moduli, viste, dati, strumenti e prove. La baseline supera 18 test Node. Salvato il checkpoint del primo Goal in PROGRESS_ORIGINALE.md. MetaForge e il catalogo locale concordano sul totale lordo. Da controllare la voce sospesa segnalata nella seconda fonte.

