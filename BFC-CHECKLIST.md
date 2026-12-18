# BFC · Piano e checklist persistente

Riferimento integrale per righe in goal-objective.md (SHA256 98564FBC9F0259286FD647A4759AEDC8BA811FFE18D83B5ADEA9B5F5ED99B0F3). Ogni voce comprende tutte le condizioni ed esempi delle righe indicate. [x] completata, [~] parziale, [!] bloccata, [ ] da verificare o implementare. Registro di prove, file e ripresa in [PROGRESS.md](PROGRESS.md). Rileggere specifica, TODO, registro e git status a ogni ripresa. Eseguire i controlli dopo ogni fase e riaprire le prove invalidate.

## Analisi (1–76, 1136–fine)
- [x] A1 Solo features/BFC già aggiornato, status iniziale, conservazione file, sostituzione integrale direttive su main e sviluppo-doke
- [x] A2 Architettura, dipendenze, dati, stato, componenti, piano, lettura completa e checklist
- [x] A3 Fino alla revisione solo locale, nessun cambio branch, commit, push, PR, merge, deploy, reset hard o perdita dati

## Localizzazione (77–227)
- [x] I1 Libreria centralizzata YAML IT EN RU, fallback inglese e parametri, plurali, date, durate, numeri
- [x] I2 Navbar timer e SVG ITA ENG RU, menu tastiera desktop/mobile, browser, cambio immediato e persistenza
- [x] I3 Descrizioni e caratteristiche monolingua, ID e nomi ufficiali, conservazione traduzioni
- [x] I4 Navigazione, home, footer, titoli, metadati, accessibilità, pulsanti, placeholder, tooltip
- [x] I5 Dati, filtri, tabelle, calcolatori, grafici, legende e stati dinamici in tutte le viste
- [x] I6 Timer, preferiti, impostazioni, conferme, errori, modali, notifiche, stati vuoti
- [x] I7 Validatore sintassi, parità, duplicati, parametri, vuoti e chiavi tecniche

## Dati (228–383, 384–416)
- [~] D1 Inventario e fonti per snapshot, riscontro client, patch, sviluppatore, community, classificazione 5 stati
- [x] D2 Weight e altre statistiche, flag e rimozione da viste filtri calcoli ordinamenti confronti e grafica
- [x] D3 Grafici, punti per variante, assi unità tooltip legende responsività, traduzioni e incognite senza interpolazioni arbitrarie
- [x] D4 Dove trovarlo condizionale, zone POI contenitori NPC ricompense ricette vincoli probabilità e link mappa
- [x] D5 Solo Cargo senza Ingombro, nota uno slot sopra tabella, proprietà del modello
- [x] D6 Tavoli, laboratori, componenti, livelli, tempi rese limiti compatibilità bonus malus e cumulo verificati

## Storage (793–860)
- [x] S1 Locale con namespace e schema, migrazione, caricamento sicuro, privacy e assenza backend
- [x] S2 Validazione, corruzione, indisponibilità e quota, default e sincronizzazione schede
- [x] S3 Autosave input lingua preferiti tavoli laboratori moduli produzione calcolatori Shipments timer filtri ordinamenti preferenze, ricalcolo derivati

## Shipments (682–736)
- [x] H1 Azione unica immediata, obiettivi quantità selezioni tappe percorsi marker linee evidenziazioni riepiloghi totali derivati persistiti
- [x] H2 Protezione asincrona e conservazione POI indipendenti

## Preferiti (737–792)
- [x] F1 Stella con feedback su pagine categorie schede calcolatori strumenti produzione Shipments e mappe
- [x] F2 Navigazione /favorites immagini titolo categoria descrizione link ricerca filtri rimozione singola e totale confermata
- [x] F3 ID e riferimenti stabili, persistenza e deduplica

## Motore (495–566)
- [x] M1 Servizio deterministico condiviso, tempi componenti bonus quantità per ciclo e richiesta, cicli e risorse
- [x] M2 Parallelismo eterogeneo, residui, prossimo e ultimo completamento, totale e dettaglio calcolo

## Plants (417–526)
- [x] P1 Aggiunta singola/multipla, modifica nome e configurazione, elimina, reset singolo e globale
- [x] P2 Duplica indipendente senza ID timer avanzamento, copia precedente, applica tutti o selezione e conferma sovrascrittura
- [x] P3 Griglia card immagini stato tempo quantità avanzamento, slot visuali vuoti/compatibili, tooltip bonus anteprima immediata e rimozione moduli
- [x] P4 Riepilogo totale attive inattive resa prossima e ultima fine, avvio singolo e tutti

## Production (627–681)
- [x] R1 Flusso produzione quantità postazioni componenti calcolo riepilogo avvio, condivisione componenti e motore
- [x] R2 Card immagini selettori incrementi ricerca filtri badge tooltip avanzamento stati vuoti e sezioni avanzate
- [x] R3 Riepilogo live materiali necessari disponibili mancanti resa cicli postazioni durata e ora fine

## Timer (567–626)
- [x] T1 Navbar rapido/configurato, recupero configurazioni, azioni affiancate Avvia e Configura, singolo multiplo tutti
- [x] T2 Timestamp assoluti, pausa ripresa annulla scadenza, snapshot indipendenti e niente notifiche duplicate
- [x] T3 Cambio pagina refresh chiusura riapertura browser e sospensione

## Impostazioni (861–917)
- [x] X1 Dati e preferenze, reset distinti plants produzione spedizioni timer preferiti e preferenze
- [x] X2 Nuovo server cancella sessione e preserva lingua preferiti grafica, ripristina tutto come primo accesso
- [x] X3 Conferme esplicite, solo chiavi Wiki, annulla salvataggi pendenti

## Crediti (918–962)
- [x] C1 Rimuovere portali facoltativi da tutte le superfici pubbliche, traduzioni link e metadati
- [x] C2 Provenienza verificata e tradotta, licenze attribuzioni e registri tecnici conservati

## UX e QA (963–1099)
- [x] Q1 Tema palette spaziature controlli riuso gerarchia e feedback, azioni distruttive e animazioni
- [x] Q2 Leggibilità tastiera focus contrasto responsive, niente overflow duplicati N/A inutili o refresh
- [x] Q3 Lint typecheck unità integrazione E2E console dipendenze regressione immagini build
- [x] Q4 ITA ENG RU refresh niente duplicati o chiavi e cirillico
- [x] Q5 Quattro tavoli, clonazione applicazione modifica indipendente senza moduli calcoli e timer multipli ripristinati e scaduti
- [x] Q6 Shipments sequenza 5.2 completa con più elementi, mappa e refresh
- [x] Q7 Preferiti aggiungi rimuovi deduplica persistenza lingua link
- [x] Q8 Storage ripristino corruzione selettivi nuovo server completo dati estranei
- [x] Q9 Screenshot e verifica visiva navbar lingua timer plants production shipments favorites schede impostazioni IT EN RU a 1920×1080 1366×768 768×1024 390×844 360×800

## Consegna (1100–fine)
- [x] Z1 Rilettura integrale e confronto requisito per requisito, limiti e classificazione
- [x] Z2 Report punti 1–19 del prompt compresi dipendenze fonti formule prove screenshot problemi sviluppi git status e diff stat
