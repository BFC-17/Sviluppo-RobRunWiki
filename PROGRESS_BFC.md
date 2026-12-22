# ROB RUN Wiki · Feature Improvements & UX Refactoring

Ultimo aggiornamento **2026-12-18 19:17:14 +01:00 (Europe/Rome)**

**Completamento complessivo 98%** `█████████░` 98% · 51 verifiche soddisfatte su 52. Ogni gruppo verificato in [checklist](BFC-CHECKLIST.md) vale un punto. [Registro precedente](PROGRESS_TERZO.md)

| Area | Stato | Avanzamento | Verificate | Aperte |
|---|---|---|---|---|
| Analisi (1–76, 1136–fine) | Completata | `██████████` 100% | A1 · A2 · A3 | — |
| Localizzazione (77–227) | Completata | `██████████` 100% | I1 · I2 · I3 · I4 · I5 · I6 · I7 | — |
| Dati (228–383, 384–416) | In sviluppo | `████████░░` 83% | D2 · D3 · D4 · D5 · D6 | D1 |
| Storage (793–860) | Completata | `██████████` 100% | S1 · S2 · S3 | — |
| Shipments (682–736) | Completata | `██████████` 100% | H1 · H2 | — |
| Preferiti (737–792) | Completata | `██████████` 100% | F1 · F2 · F3 | — |
| Motore (495–566) | Completata | `██████████` 100% | M1 · M2 | — |
| Plants (417–526) | Completata | `██████████` 100% | P1 · P2 · P3 · P4 | — |
| Production (627–681) | Completata | `██████████` 100% | R1 · R2 · R3 | — |
| Timer (567–626) | Completata | `██████████` 100% | T1 · T2 · T3 | — |
| Impostazioni (861–917) | Completata | `██████████` 100% | X1 · X2 · X3 | — |
| Crediti (918–962) | Completata | `██████████` 100% | C1 · C2 | — |
| UX e QA (963–1099) | Completata | `██████████` 100% | Q1 · Q2 · Q3 · Q4 · Q5 · Q6 · Q7 · Q8 · Q9 | — |
| Consegna (1100–fine) | Completata | `██████████` 100% | Z1 · Z2 | — |

## Diario BFC

### 2026-12-18 19:17:14 +01:00 (Europe/Rome) · 51/52

D1 parziale, verifica sul server bloccata. Corretto il riferimento ai prerequisiti in SOURCES.md, data/shipment-layout.json e BFC-REPORT.md. Esaminati i nomi di 3.929 oggetti del bundle scriptableobjects. Le posizioni relative del grafo e il calcolatore della community non provano costi e archi del server. Verificati nuovamente scripts/verify-client.mjs, audit --check e 79/79 test. Nessun valore di gioco cambiato.

Prossima operazione — Alla disponibilità di una fonte primaria del server con versione, confrontare ID, genitore, prezzo di ricerca, livello e Jail Time in data/shipments.json e ripetere il controllo del CSV e la suite.

### 2026-12-18 19:16:12 +01:00 (Europe/Rome) · 51/52

D1 · Verificata la categoria delle 29 radici di Shipments su Steam 27322087 con corrispondenza univoca degli identificativi nei pannelli. Aggiornati scripts/verify-client.mjs, scripts/audit-stats.mjs, tests/audit.test.mjs, CSV, impronta, BFC-DATA e report. Audit sul client e test 2/2 superati. Su 10.003 righe risultano 2.804 conferme, 7.120 senza conferma, 76 assenti, due sospese e una obsoleta. Gli identificativi dei discendenti non provano la categoria. Nessun cambiamento alle viste.

Prossima operazione — Confrontare con dati primari del server le categorie residue, i prerequisiti e i costi per ID. Rieseguire node scripts/audit-stats.mjs --check.

### 2026-12-18 19:14:06 +01:00 (Europe/Rome) · 51/52

Riletta integralmente la specifica immutata e confrontati i 52 gruppi con il report. Esaminati i risultati di test:all, 79/79 unitari e tutte le suite Chromium superate. Verificate 180/180 schermate di test:visual nelle tre lingue su cinque dimensioni, comprese 15 combinazioni grafiche del freezer. Conservati e confrontati byte per byte 15 JPEG in qa-bfc. Lint, typecheck con 7 prove sui dati e build di 659 file superati. Resta D1 parziale con 2.775 conferme su 10.003 righe. Sospensione simulata, prova fisica assente. Modifica esterna a .unsnooze/update-check.json lasciata intatta.

Prossima operazione — Alla disponibilità di nuovi riscontri del server confrontare qa-bfc/statistiche.csv con lo snapshot, ripetere node scripts/audit-stats.mjs --check e npm.cmd run test:all. Attendere la revisione del proprietario prima di pubblicare.

### 2026-12-18 19:10:04 +01:00 (Europe/Rome) · 44/52

Alla ripresa controllati branch, modifiche concorrenti, specifica originale e impronta. Corretto in tests/bfc.mjs il doppio escape della separazione tra parole nel controllo di larghezza delle etichette dei moduli. Test mirati 11/11 superati, audit --check invariato con 10.003 righe. Riavviate le verifiche invalidate dal cambio di codice, con output visuale isolato. Ispezionate le 60 immagini italiane.

Prossima operazione — Ispezionare le 120 viste inglesi e russe, controllare la suite e allineare la consegna al worktree finale.

### 2026-12-18 19:07:10 +01:00 (Europe/Rome) · 44/52

Il confronto visivo delle nuove schermate it-360-freezer e it-1366-freezer ha rivelato parole divise in fondo ai moduli. Aumentata la larghezza minima in studio.css, resa esplicita l’anteprima del prossimo ciclo in stations.js e nei tre YAML. Aggiunto controllo della larghezza del testo in tests/bfc.mjs. Verifiche BFC e tre prove di catalogo superate. Ripetuto il confronto completo con il client, esito invariato.

Prossima operazione — Attendere le prove in corso sulle viste precedenti e ripetere quelle modificate. Allineare il registro statistico e le fonti.

### 2026-12-18 19:05:32 +01:00 (Europe/Rome) · 44/52

Aggiornati data/rules.json e recipes.json con i millisecondi per risultato, production-model, storage, activities, stations, production, studio.css e i tre YAML. Superate 6 prove del motore, incluse tutte le nove coppie reattore/freezer. Chromium con tests/bfc.mjs verifica 44 min 56 s più due lotti da 60 min, scelta indipendente dopo reload e invariabilità dei timer e del lotto precedente. La nuova matrice include il freezer. La modifica esterna a .unsnooze/update-check.json resta intatta.

Prossima operazione — Ispezionare la matrice delle 180 viste, aggiornare i documenti di audit e rieseguire la suite.

### 2026-12-18 08:14:03 +01:00 (Europe/Rome) · 35/52

Riaperti i calcoli e le verifiche collegate. La tabella cargoProductionWorkbenchDescriptions per la build 4055 riporta 337.000 ms per ciascuno degli 8 risultati Legendary. La durata arrotondata della guida usata finora accorcia il ciclo di due secondi. Confermate le capacità del freezer in cargoChargeWorkbenches e le cinque riduzioni in cargoChargeWorkbenchSpeedupUpgrades. La suite sull’audit precedente è ancora in corso, le modifiche successive richiederanno una nuova esecuzione.

Prossima operazione — Usare i tempi dei singoli risultati, permettere un freezer indipendente e mostrare le durate delle fasi. Verificare anche la conservazione dei timer già avviati.

### 2026-12-18 08:12:15 +01:00 (Europe/Rome) · 48/52

Estesi scripts/audit-stats.mjs e i verificatori delle descrizioni. Aggiunti qa-bfc/riscontri-client.json e tests/audit.test.mjs. Verificata build Steam 27322087 dal manifesto, confrontati sei script e riesportati in memoria i 10 distretti. CSV ora di 10.003 righe. Le 2.775 conferme comprendono 2.726 riscontri del client, 47 indicazioni Cargo e due annunci ufficiali. Prima prova interrotta da una stanza non specificata, registrata null. Il nuovo test ha individuato la classificazione errata di Peso, ora non verificato. Due prove superate inclusa l’invalidazione su dato alterato. images:report 551/558 invariato.

Prossima operazione — Verificare test:all e aggiornare fonti, report e limiti. Nessuna modifica applicativa in questa fase.

### 2026-12-18 08:09:03 +01:00 (Europe/Rome) · 48/52

Ripresa sul branch features/BFC. Riletti specifica, TODO, checklist e registro. Il manifesto Steam locale riporta 27322087. Il CSV riferiva alcuni controlli alla precedente build 27283535 e ometteva mappe, profili e altre fonti secondarie. Sulla build installata superati verify-world (537 celle e 13 centri), verify-key-map (28 serrature), verify-client, verify-descriptions, verify-ru e verify-sprites. Ricontrollati gli annunci Steam del 10 e 11 dicembre e la build pubblica. Riaperte le verifiche di audit e consegna.

Prossima operazione — Ampliare scripts/audit-stats.mjs e verificare che una variazione dei dati invalidi i riscontri salvati. Ripetere le suite e aggiornare il report.

### 2026-12-18 08:04:57 +01:00 (Europe/Rome) · 51/52

Rilettura integrale di goal-objective.md e riscontro individuale dei 52 gruppi nelle 19 sezioni di [BFC-REPORT.md](BFC-REPORT.md). Aggiunti inventario dei percorsi locali, git status, git diff --stat e dodici esempi visivi elencati. Lint con 80 script, 39 moduli e 19 documenti, typecheck 7/7, test del checkpoint e build di 659 file superati. Nessun errore di whitespace. Unico criterio parziale D1, dati del server non confermati. Limiti di verifica linguistica, standby e redistribuzione esplicitati. Ramo features/BFC invariato. Nessuna pubblicazione.

Prossima operazione — Alla disponibilità di un riferimento autorizzato del server confrontare per ID qa-bfc/statistiche.csv con lo stesso snapshot. Eseguire node scripts/audit-stats.mjs e npm.cmd run test:all dopo ogni aggiornamento. Attendere la revisione del proprietario prima di pubblicare.

### 2026-12-18 08:01:12 +01:00 (Europe/Rome) · 49/52

Sulla versione finale del codice test:all superata con 76/76 prove Node e tutte le suite Chromium. Lint, typecheck 7/7 e build verificati con 658 file prima del report. git diff --check pulito. Confermate 400 sezioni di reperibilità per 620 schede via ingresso normale senza errori. Tre cataloghi, prove di fallback e controllo delle stringhe dinamiche, con nomi ufficiali e unità preservati. Eseguiti nuovamente verify-client, verify-descriptions e verify-ru con successo. Riletta integralmente la specifica, SHA256 invariato. D1 resta parziale per assenza di dati autoritativi del server e per i campi ignoti, elencati in BFC-DATA.md e qa-bfc/statistiche.csv.

Prossima operazione — Confrontare il registro delle verifiche con ogni punto e scrivere BFC-REPORT.md, poi rieseguire lint, typecheck, controllo progressi, build e stato Git.

### 2026-12-18 07:56:05 +01:00 (Europe/Rome) · 46/52

Superata test:all con 74 prove Node e tutte le suite browser. Ispezionate le 165 catture da test:visual e, dopo la correzione della griglia Preferiti in favorites.js e theme.css, le 15 relative sostituzioni. Verifiche aggiunte su intero catalogo e fallback 3/3 e timer scaduto durante la chiusura del browser superate separatamente. La sospensione è simulata con pagina congelata e salto dell’orologio. audit-stats esporta 5.371 riscontri per 620 schede e regole, con 802 conferme limitate allo snapshot. Nessuna dipendenza npm.

Prossima operazione — Controllare operazioni pendenti, ripetere verifiche client, test:all, lint e build finali. Documentare limiti, fonti e prove.

### 2026-12-18 07:52:18 +01:00 (Europe/Rome) · 42/52

Matrice preliminare ampliata a 165 viste, superati controlli automatici. Dopo l’ispezione corretti trigger di mappa, venditori, stati dei timer e azioni affiancate. Il nuovo riepilogo di timer-model e production conserva per lotto la quantità effettiva, i cicli, le scorte di partenza e la fine prevista. Verificato con test:bfc e refresh, 16 unità in 3 cicli su 2 impianti. Aggiornati i controlli in tests/bfc.mjs. Verificata anche la guida community alle adiacenze della build 4055. In corso test:all e nuova matrice.

Prossima operazione — Esportare l’audit per ID, aggiornare i documenti tecnici e ispezionare schermate e log della suite.

### 2026-12-18 07:47:10 +01:00 (Europe/Rome) · 39/52

Ritoccati stations, production, timers, storage, comparatori e filtri Shipments. Test Node mirati 10/10. Chromium supera revision, integrations, identity, browser con 620 schede, BFC e sessions con due finestre, chiusura e riapertura dello stesso profilo e sospensione CDP. Il primo controllo browser si fermava sulla traduzione del venditore, aggiornati il riferimento e le azioni economiche mantenendo i valori tecnici originali. Matrice ampliata a 165 viste in corso. Riscontrata confusione fra anteprima e quantità già avviate in produzione.

Prossima operazione — Mostrare i risultati del lotto avviato con tempi assoluti separati dall’anteprima. Ripetere la matrice.

### 2026-12-18 07:42:54 +01:00 (Europe/Rome) · 33/52

Aggiornati i tre YAML, adattatore DOM, menu, schede, mappe, attributi, tabelle ed effetti dei moduli. Controllate 6.891 stringhe distinte in russo e 6.903 in inglese dalle viste e da 620 schede. Corretti nomi, ricerca, Notoriety e unità. Lint, typecheck 7/7, build 658 file, revision ed expansion superati. integrations ha rilevato un confronto del testo italiano con una chiave inglese, ora usa la traduzione attesa. Ripetizione avviata.

Prossima operazione — Controllare istantanee delle rese, visualizzazione di anteprime e stati in sospensione e salvataggi multi-scheda.

### 2026-12-18 07:37:46 +01:00 (Europe/Rome) · 33/52

Prima matrice tests/bfc.mjs, 120 schermate su 5 formati e 3 lingue, controlli automatici superati. Prime ispezioni mostrano troncamento ricerca mobile, persistenza etichetta russa e porzioni di nomi ufficiali tradotte. Controlli mirati da ripetere.

Prossima operazione — Correggere header e traduzione dei nomi e rieseguire la matrice.

### 2026-12-18 03:56:39 +01:00 (Europe/Rome) · 33/52

Rimossi collegamenti facoltativi da index, app, records, ui, collections, maps e repacking. Conservati registri e test delle fonti interne. Verifiche testuali in src/index e browser sui crediti russi. images:report indica 551 immagini, 7 lacune tecniche, zero acquisizioni API. Uso solo locale. Controlli completi avviati.

Prossima operazione — Automatizzare flussi BFC, catturare 3 lingue × 5 viewport e correggere UI.

### 2026-12-18 03:55:48 +01:00 (Europe/Rome) · 31/52

Nuova sezione settings.js e logica resetData. Conferme native localizzate. Chromium conferma reset timer con tavolo e preferiti intatti. Nuovo server ha preservato ru, vista compatta e page:plants. Ripristina tutto lascia solo la chiave estranea foreign. Nessun errore. Registri immagini indicano zero file acquisiti tramite API esterna.

Prossima operazione — Rimuovere i collegamenti pubblici facoltativi mantenendo i riscontri tecnici e gli avvisi di proprietà.

### 2026-12-18 03:54:11 +01:00 (Europe/Rome) · 28/52

Spostati timer in timers.js, avvio di cicli condiviso da Plants, Production e pagina timer in navbar. Tre tavoli, avvio di due, uno in pausa dopo reload, ripresa e avanzamento orologio simulato, due Completato. Prima lettura a 600 ms prematura, ripetizione a caricamento concluso senza errori. Cinque prove Node superate incluse scadenza, snapshot e duplicati. Nessun meccanismo che ripeta notifiche alla riapertura. Sospensione fisica ancora non verificata.

Prossima operazione — Aggiungere route settings e reset per dominio, quindi prove di isolamento.

### 2026-12-18 03:52:08 +01:00 (Europe/Rome) · 25/52

Nuovo production.js, controlli condivisi in stations.js e studio.css. Due laboratori Epic e Uncommon, 15 concentrati richiesti, 16 prodotti, 3 cicli e 106 minuti invece di 166. Scorta 2 indica un mancante e impedisce avvio, scorta 3 crea timer indipendenti di 6360000 e 3600000 ms. Nessun errore Chromium. Superati lint e build Plants. Da provare scadenze, impostazioni, tastiera e viste.

Prossima operazione — Aggiungere al timer globale selezione multipla, pausa e ripresa, prove di sospensione.

### 2026-12-18 03:50:29 +01:00 (Europe/Rome) · 22/52

Aggiunti stations.js, timer-model.js, studio.css e integrazione Plants. Prova browser con 4 tavoli, copia precedente, applica tutti, rimozione e modifica indipendente. Durate 52:53, 52:53, 60:05 e 38:29, quattro timer e quattro moduli ancora presenti dopo reload. Superato expansion dopo correzione del link mappa, inclusi 46 grafici, 368 verifiche, tooltip e touch. Restano da verificare altre azioni e resa visiva.

Prossima operazione — Aggiungere selezione prodotto, richiesta e riepilogo materiali in /production collegati allo stesso motore.

### 2026-12-18 03:47:50 +01:00 (Europe/Rome) · 19/52

Esteso production-model.js con calcolo per cicli interi, residui, disponibilità e saturazione delle postazioni. Verificati 10 test economici e di produzione, inclusi 4 tavoli, laboratorio, materiali e indisponibilità in pausa. Nessuna probabilità attribuita ai miglioramenti qualitativi. Regressione expansion su link mappa dopo rimozione storage dalla stessa scheda, aggiunta rilettura prima di applicare link condivisi. Ripetere expansion.

Prossima operazione — Inserire il gestore visuale di Plants sopra il calcolatore economico condiviso.

### 2026-12-18 03:46:37 +01:00 (Europe/Rome) · 17/52

Nuovo favorites.js, app, records, catalog, visuals, stili e test. Verificate da Chromium sei stelle tra oggetto, categoria, mappa, Shipments e pagine di produzione, apertura elenco, refresh in russo, descrizione e rimozione (6→5). ID oggetto invariato, page: per percorsi. Superata suite dati completa, nuova regressione in corso.

Prossima operazione — Prove deterministiche del motore parallelo a partire da productionScenario, incluse quantità, tempi residui e materiali.

### 2026-12-18 03:45:17 +01:00 (Europe/Rome) · 14/52

Reset unico in shipments.js con profilo separato, pulizia di filtri, focus, URL e grafo, token di invalidazione per letture/file e cambio vista. Non esiste un percorso geografico My Plan né quantità libere nel modello di ricerca, le tappe sono i prerequisiti e i marker i nodi SVG/HTML. tests/revision.mjs passato, anche con File.text sospeso e reload, zero tracce di piano e 172 nodi permanenti. Lint, typecheck, unità e build dello storage passati.

Prossima operazione — Introdurre favorites con alias preferiti, filtro per categoria e stella sulle pagine.

### 2026-12-18 03:44:17 +01:00 (Europe/Rome) · 11/52

Aggiunti src/storage.js e tests/storage.test.mjs. Stato v2 a chiave unica e import v1 dopo lettura, backup conservato se la scrittura fallisce. App, ui e prova expansion aggiornate. Tre prove Node superate su migrazione, dati corrotti, quota, schema futuro, accesso negato e conflitto tra schede. Chromium conferma filtro KL-545 e ordinamento dopo reload. Resta da collegare la gestione delle postazioni.

Prossima operazione — Centralizzare il reset Shipments e invalidare importazioni tardive, poi provare il grafo in Chromium.

### 2026-12-18 03:42:29 +01:00 (Europe/Rome) · 9/52

src/features.js, availability.js, catalog, records, explore, comparisons, falloff, data/rules.json e BFC-DATA.md. 36 campi censiti, verifiche client riuscite, 14 test confronto e contenuti riusciti. Chromium conferma 47 slot unitari, Ingombro solo fuori da Cargo, 400 schede con riscontri, negozi e Grow Table. Nessun dato del server dedotto. La build i18n è passata, test:all si era fermato a 270 righe monolingua rispetto alle precedenti 540 bilingui, corretto il criterio in integrations e rilanciato.

Prossima operazione — Migrare lo stato v1 senza modificare gli ID e centralizzare i salvataggi.

### 2026-12-18 03:40:15 +01:00 (Europe/Rome) · 5/52

src/i18n.js e language-menu.js, src/locales, app, index, stili e viste. YAML 1.2 a mappe di stringhe, Intl e chiavi messaggio, nessuna dipendenza. 463 descrizioni per 551 ID e 28 etichette verificate con scripts/verify-descriptions.mjs e scripts/verify-ru.mjs, 13 etichette aggiuntive. Lint, typecheck 7/7, test locali e identity su 5 formati superati. Verificato passaggio IT→EN→RU e refresh sulla scheda KL-545 Mk1 con grafico, nessun errore. Da completare controllo lessicale viste dinamiche e nuove pagine. Prima esecuzione Chrome ordinaria senza risposta, ripetizione con profilo README superata. test:all in corso.

Prossima operazione — Audit statistiche e dati di ottenimento con script client e fonti dello snapshot.

### 2026-12-18 03:27:31 +01:00 (Europe/Rome) · 2/52

Verificati branch e status iniziale (solo goal-objective.md non tracciato), hash, 28 moduli JS nativi, 29 archivi JSON, server e build statici Node 26, Chrome CDP. Nessuna dipendenza npm. Router hash in app.js, stato v1 in ui.js, grafico Shipments SVG indipendente da maps.js, production-model.js gestisce un ciclo. Conservato PROGRESS_TERZO.md. Piano in BFC-CHECKLIST.md. Nessun test funzionale ancora.

Prossima operazione — Validare le chiavi russe del client e introdurre cataloghi YAML in src/locales.

