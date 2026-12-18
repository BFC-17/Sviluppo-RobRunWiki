# GOAL — ROB RUN Wiki: Christmas Update & Game Data Synchronization

L'obiettivo è implementare integralmente nella ROB RUN Wiki tutti i nuovi contenuti, le modifiche, i bilanciamenti e le meccaniche introdotte dall'aggiornamento natalizio di ROB RUN, utilizzando come fonte primaria i file della versione più recente del gioco installata sul PC.

Prima dell'avvio di questo goal avrò provveduto a scaricare e installare l'ultima versione disponibile di ROB RUN.

Non limitarti alle informazioni esplicitamente riportate nelle patch notes: analizza approfonditamente i file aggiornati del gioco, confrontali con i dati attualmente presenti nella wiki e individua eventuali ulteriori aggiunte, modifiche, rimozioni, correzioni o bilanciamenti non descritti dettagliatamente nelle note ufficiali.

## 1. Gestione Git e protezione del progetto

Lavora esclusivamente nella repository locale:

`D:\Sviluppo\rob-run-wikiGIT`

Branch autorizzato:

`features/BFC`

Prima di iniziare verifica il branch corrente, lo stato della working tree e le modifiche eventualmente già presenti.

- Non cambiare branch.
- Non creare nuovi branch.
- Non effettuare commit, push, merge, pull request o deploy.
- Non utilizzare reset --hard o altri comandi distruttivi.
- Non eliminare o sovrascrivere modifiche preesistenti non correlate a questo goal.
- Non modificare direttamente i file di installazione del gioco.
- Preserva tutte le funzionalità, le modifiche grafiche, le traduzioni e le implementazioni già presenti nella wiki.
- Utilizza l'architettura, i componenti, i sistemi di traduzione e le convenzioni già adottate nel progetto.

Al termine attendi la mia autorizzazione prima di pubblicare qualsiasi modifica.

## 2. Analisi preliminare e sincronizzazione dei dati

Individua la directory di installazione aggiornata di ROB RUN, utilizzando anche i percorsi e i metodi di estrazione già utilizzati durante i precedenti goal.

Verifica che i file analizzati appartengano effettivamente alla versione aggiornata del gioco.

Effettua un confronto sistematico tra:

- Database attuale della wiki.
- File della nuova versione del gioco.
- Dati precedentemente estratti e verificati.
- Patch notes ufficiali riportate alla fine di questo prompt.

Individua tutti i nuovi contenuti e tutte le variazioni relative a:

- Oggetti.
- Loot.
- Cargo.
- Consumabili.
- Contenitori apribili.
- Rarità.
- Prezzi di acquisto e vendita.
- Probabilità di ottenimento.
- Veicoli.
- Skin.
- Moduli.
- Luoghi.
- Eventi.
- Barter.
- Collection.
- Shipments.
- Produzione.
- Meccaniche di gioco.
- Tempi e valori numerici.
- Descrizioni.
- Immagini, icone e asset grafici.

Non considerare automaticamente invariati i dati precedenti.

Aggiorna anche il sistema di audit e provenienza dei dati già presente nella wiki, distinguendo le informazioni confermate dalla nuova versione del gioco da quelle provenienti da fonti secondarie o non ancora verificabili.

Non inventare informazioni, probabilità, valori, statistiche o meccaniche mancanti.

## 3. Aggiornamento natalizio: cargo e decorazioni

Individua tutti i nuovi cargo natalizi che assumono l'aspetto di pacchi regalo.

Per ogni nuovo cargo verifica e implementa, dove applicabile:

- Nome ufficiale.
- Identificativo interno.
- Immagine originale.
- Rarità.
- Descrizione.
- Valore economico.
- Modalità di ottenimento.
- Luoghi ed eventi associati.
- Dimensioni e spazio occupato.
- Modalità e tempi di apertura.
- Eventuali requisiti o strumenti necessari.
- Contenuto ottenibile.
- Compatibilità con veicoli e sistemi di trasporto.
- Eventuali modificatori di notorietà.
- Correlazioni con le altre funzionalità della wiki.

Integra i nuovi cargo nelle categorie, nei filtri, nelle ricerche, nelle tabelle e nelle pagine pertinenti.

Documenta inoltre le decorazioni natalizie presenti nelle diverse location, qualora siano identificabili nei file del gioco.

Distingui chiaramente i contenuti stagionali da quelli permanenti, senza presumere una data di rimozione non confermata.

## 4. Nuovo Holiday Skin Pack

Individua il nuovo pacchetto di skin natalizie e tutti i contenuti che ne fanno parte.

Verifica:

- Nome ufficiale del pacchetto.
- Skin incluse.
- Immagini e anteprime.
- Oggetti, personaggi o veicoli compatibili.
- Prezzo.
- Modalità di ottenimento.
- Eventuale disponibilità temporanea.
- Eventuali requisiti.

Integra queste informazioni nelle sezioni pertinenti della wiki.

Se non esiste una struttura adeguata per documentare le skin, implementala utilizzando lo stile e l'architettura già presenti, evitando di introdurre sezioni inutilmente ridondanti.

## 5. Nuovi Gift Boxes apribili e relativo loot

Individua tutti i nuovi pacchi regalo ottenibili come loot e apribili direttamente nell'inventario.

Non confondere questi oggetti con i cargo natalizi, a meno che i file del gioco confermino che si tratta dello stesso sistema.

Per ogni Gift Box implementa una pagina completa contenente, quando verificabile:

- Nome.
- Immagine.
- Rarità.
- Descrizione.
- Valore.
- Modalità di ottenimento.
- Luoghi di spawn.
- Requisiti di apertura.
- Tempo di apertura.
- Elenco completo degli oggetti ottenibili.
- Quantità minime e massime ottenibili.
- Probabilità di ottenimento dei singoli oggetti.
- Eventuali gruppi di ricompense e relative probabilità.
- Eventuale valore economico atteso.

Visualizza gli oggetti ottenibili attraverso le rispettive icone, con i gradienti di rarità già utilizzati nella wiki e collegamenti alle relative pagine.

Nelle pagine dei singoli oggetti aggiungi anche la relazione inversa: indica da quali Gift Boxes o altri contenitori possono essere ottenuti.

Se le probabilità sono verificabili, valuta l'implementazione di un calcolo del valore economico medio atteso dall'apertura.

Non assumere che tutti gli oggetti abbiano la stessa probabilità di ottenimento se questa informazione non è confermata.

## 6. Nuovi oggetti loot di rarità superiore

Individua tutti i nuovi oggetti introdotti dall'aggiornamento, compresi quelli di rarità superiore e quelli apribili direttamente nell'inventario.

Per ogni oggetto crea o aggiorna una pagina completa, utilizzando la struttura già esistente nella wiki.

Verifica tutte le proprietà disponibili, comprese:

- Rarità.
- Prezzo.
- Peso.
- Dimensioni.
- Descrizione.
- Funzione.
- Utilizzo.
- Immagine.
- Modalità di ottenimento.
- Contenuti ottenibili tramite apertura.
- Eventuali ricette.
- Utilizzo nelle Collection.
- Utilizzo nei Barter.
- Utilizzo negli Shipments.
- Utilizzo nei sistemi di produzione.
- Modificatori economici applicabili.

Verifica se siano stati introdotti nuovi livelli di rarità. Qualora esistano, implementa i relativi colori e gradienti coerentemente con lo stile grafico della wiki e con le informazioni del gioco.

Aggiorna anche tutte le relazioni inverse e le pagine degli oggetti già esistenti interessati dalle nuove aggiunte.

## 7. Valuable Cargo City Event

Aggiorna la documentazione relativa all'evento cittadino Valuable Cargo.

La patch introduce la possibilità di ottenere cargo estremamente preziosi al posto dei cargo ordinari.

Individua:

- Tutti i nuovi cargo ottenibili durante l'evento.
- Differenze rispetto ai cargo precedenti.
- Rarità.
- Valori economici.
- Contenuti.
- Probabilità di ottenimento, se disponibili.
- Condizioni di spawn.
- Eventuali requisiti.
- Modalità di trasporto e apertura.

Aggiorna la pagina dell'evento, le pagine dei cargo e tutte le sezioni correlate.

Se le informazioni disponibili lo consentono, implementa una tabella comparativa tra cargo ordinari e cargo estremamente preziosi.

## 8. Veicoli decorativi nella città

Analizza l'introduzione sperimentale di veicoli decorativi posizionati casualmente nella città.

Individua eventuali nuovi modelli, asset e informazioni sulle modalità di spawn.

Documenta questa meccanica nelle sezioni appropriate.

Distingui chiaramente i veicoli puramente decorativi da quelli acquistabili, guidabili o utilizzabili dai giocatori.

Non inserire automaticamente i veicoli decorativi nelle tabelle di comparazione, nei sistemi di potenziamento o nelle compatibilità dei cargo.

## 9. Modifica dei posti della vettura standard della polizia

Individua esattamente quale veicolo corrisponde alla standard police car citata nelle patch notes.

Il numero di posti è stato ridotto da quattro a due.

Aggiorna:

- Pagina del veicolo.
- Database dei veicoli.
- Tabelle comparative.
- Filtri.
- Eventuali calcolatori.
- Descrizioni.
- Traduzioni.
- Tutti gli altri riferimenti al numero di posti.

Verifica nei file del gioco se siano stati modificati anche altri parametri dei veicoli.

Mantieni le precedenti esclusioni dei veicoli della polizia dalle compatibilità cargo, salvo modifiche effettivamente confermate dal gioco.

## 10. Modifiche alla velocità di movimento

La patch modifica la velocità di movimento dei personaggi che trasportano determinati consumabili, inclusi medicinali, piastre per armatura e granate.

Individua tutti gli oggetti interessati, senza limitarti agli esempi riportati nelle patch notes.

Verifica:

- Valori precedenti.
- Nuovi valori.
- Modificatori percentuali o assoluti.
- Condizioni di applicazione.
- Eventuale cumulabilità dei modificatori.
- Influenza della quantità trasportata.
- Eventuali interazioni con peso, equipaggiamento e altri effetti.

Aggiorna le pagine degli oggetti interessati e le sezioni relative al movimento del personaggio.

Se i dati sono sufficienti, implementa una tabella comparativa o un calcolatore interattivo che permetta di comprendere l'impatto dei consumabili sulla velocità di movimento.

Non presumere che tutti gli oggetti appartenenti alla stessa categoria abbiano lo stesso modificatore.

## 11. Nuovo sistema di pagamento

Documenta la nuova possibilità di scegliere la priorità del metodo di pagamento durante gli acquisti presso i trader e lo sblocco delle Connections.

Le modalità introdotte comprendono:

- Priorità al denaro contante.
- Priorità al conto bancario.
- Pagamenti misti.

Analizza il funzionamento effettivo del sistema, verificando eventuali limitazioni, requisiti, commissioni o eccezioni.

Aggiorna le pagine relative a:

- Trader.
- Connections.
- Acquisti.
- Economia.
- Sistema bancario.
- Guide e calcolatori eventualmente interessati.

Non modificare arbitrariamente i prezzi degli oggetti se la patch riguarda esclusivamente il metodo di pagamento.

## 12. Damage Zones, filo spinato e nuovi moduli

Analizza la nuova meccanica delle zone che provocano danni ai giocatori, come il filo spinato installato sulle recinzioni.

Individua tutte le nuove Damage Zones presenti nei file del gioco.

Per il filo spinato e gli eventuali nuovi moduli verifica:

- Nome.
- Immagine.
- Descrizione.
- Rarità.
- Prezzo.
- Modalità di ottenimento.
- Requisiti di installazione.
- Recinzioni compatibili.
- Danni inflitti.
- Frequenza di applicazione dei danni.
- Condizioni di attivazione.
- Eventuali immunità o limitazioni.
- Eventuali costi di costruzione o manutenzione.

Aggiorna la pagina dell'Abandoned Checkpoint indicando la presenza del filo spinato sulle recinzioni.

Documenta inoltre la possibilità di installare il filo spinato nella propria base attraverso l'apposito modulo.

Integra tutti i nuovi moduli nelle relative categorie e nelle pagine delle strutture compatibili.

## 13. Eviction Right e Decoders

La patch reintroduce la possibilità di ottenere l'Eviction Right tramite Barter, aumentando il numero di Decoders necessari.

Inoltre, il processo di Eviction richiede ora più tempo.

Individua i valori esatti nei file aggiornati del gioco.

Aggiorna:

- Pagina dell'Eviction Right.
- Pagine dei Decoders.
- Barter presso Lenny's Motel, se confermato.
- Quantità richieste.
- Eventuali altri ingredienti.
- Valore economico degli oggetti richiesti.
- Eventuale convenienza economica del Barter.
- Tempo necessario per completare l'Eviction.
- Guide e meccaniche correlate.
- Eventuali timer e calcolatori.

Ripristina tutte le relazioni bidirezionali tra gli oggetti coinvolti nel Barter.

Utilizza le icone degli oggetti, i gradienti di rarità e i collegamenti alle rispettive pagine, secondo le convenzioni già presenti nella wiki.

## 14. Nuove regole di resa alle autorità durante un Raid Block

Aggiorna integralmente la documentazione relativa alla resa alle autorità federali, al Raid Block e alle conseguenze sulla base del giocatore.

La nuova meccanica prevede che:

- Durante un Raid Block attivo venga visualizzato un avviso specifico quando il giocatore decide di consegnarsi alle autorità.
- Se il giocatore si consegna prima della scadenza del Raid Block, il contenuto della sua base possa essere rilasciato come loot.
- Il valore di tale contenuto non contribuisca al calcolo del tempo di detenzione.

Verifica nei file del gioco le condizioni esatte, le eventuali eccezioni, i tempi e le modalità di applicazione.

Aggiorna tutte le guide, le descrizioni, le pagine delle meccaniche di gioco e gli eventuali calcolatori del tempo di detenzione.

Distingui chiaramente le regole applicabili durante un Raid Block da quelle applicabili in condizioni normali.

Non trasformare una conseguenza eventuale in una conseguenza garantita se il gioco non lo conferma.

## 15. Restrizioni alla distruzione degli oggetti durante un Raid Block

Documenta la nuova restrizione che impedisce la distruzione degli oggetti di valore presenti nell'inventario durante un Raid Block attivo.

Verifica:

- Quali oggetti sono interessati.
- Come viene determinato se un oggetto è considerato di valore.
- Eventuali soglie economiche.
- Eventuali rarità coinvolte.
- Eccezioni.
- Condizioni di applicazione.
- Durata della restrizione.

Aggiorna le guide relative all'inventario, al Raid Block e alle pagine degli oggetti interessati, quando appropriato.

Non presumere che la restrizione si applichi a tutti gli oggetti dell'inventario.

## 16. Modifiche non dettagliate nelle patch notes

Le patch notes citano anche:

- Miglioramenti alle finestre dell'interfaccia utente.
- Miglioramenti tecnici.
- Modifiche minori.
- Correzioni di bug.

Effettua un confronto approfondito dei dati della nuova versione con quelli precedentemente estratti.

Cerca eventuali variazioni non esplicitamente descritte, comprese:

- Prezzi modificati.
- Statistiche modificate.
- Nuovi oggetti.
- Oggetti rimossi.
- Modifiche alle rarità.
- Nuove ricette.
- Modifiche alle ricette esistenti.
- Nuovi Barter.
- Modifiche ai Barter.
- Nuove Collection.
- Modifiche alle Collection.
- Nuovi Shipments.
- Modifiche agli Shipments.
- Tempi di produzione.
- Tempi di crescita.
- Moduli e potenziamenti.
- Modificatori dei veicoli.
- Meccaniche economiche.
- Descrizioni.
- Asset grafici.

Implementa tutte le variazioni confermate che risultano pertinenti alla wiki.

Non tentare di riprodurre nella wiki le modifiche dell'interfaccia del gioco se non comportano un cambiamento rilevante delle informazioni o delle funzionalità documentate.

## 17. Immagini e asset grafici

Importa le immagini originali dei nuovi contenuti dai file aggiornati del gioco, utilizzando i metodi di estrazione già disponibili nel progetto e gli asset accessibili legittimamente.

Mantieni:

- Struttura delle directory esistenti.
- Convenzioni di denominazione.
- Formati già utilizzati.
- Qualità delle immagini.
- Trasparenza, quando disponibile.
- Gradienti di rarità.
- Coerenza grafica delle card.
- Compatibilità con la ricerca e i filtri.
- Ottimizzazione delle dimensioni dei file.

Verifica che tutte le nuove immagini vengano caricate correttamente.

Non sostituire immagini esistenti con immagini generiche o meno accurate.

Qualora un'immagine originale non sia reperibile, registra la mancanza nel report finale senza inventare un asset presentandolo come originale del gioco.

## 18. Traduzioni IT, EN e RU

Tutti i nuovi contenuti e tutte le modifiche devono essere disponibili nelle tre lingue già supportate dalla wiki:

- Italiano.
- Inglese.
- Russo.

Utilizza il sistema di internazionalizzazione YAML già implementato.

Aggiorna tutte le chiavi necessarie, comprese:

- Nomi.
- Descrizioni.
- Titoli.
- Etichette.
- Tabelle.
- Filtri.
- Tooltip.
- Messaggi informativi.
- Avvisi.
- Calcolatori.
- Guide.
- Nuove meccaniche.

Mantieni i nomi ufficiali del gioco dove appropriato.

Verifica che non esistano chiavi mancanti, testi non tradotti, fallback involontari o riferimenti obsoleti.

## 19. Aggiornamento delle funzionalità interattive

Verifica l'impatto dell'aggiornamento su tutte le funzionalità già implementate nella wiki, comprese:

- Compare Vehicles.
- Calcolatori dei potenziamenti.
- Tabelle economiche.
- Calcolo dei profitti.
- Notoriety.
- Collection.
- Barter.
- Shipments.
- Cargo Workbench.
- Plants.
- Production.
- Timer.
- Configurazioni dei moduli.
- Preferiti.
- Ricerca globale.
- Filtri.
- Impostazioni.
- Persistenza dei dati locali.

Aggiorna le funzionalità effettivamente interessate dai nuovi dati.

Preserva le configurazioni salvate dagli utenti e il comportamento dei timer già avviati, secondo le logiche di persistenza esistenti.

Non introdurre regressioni nelle funzionalità sviluppate durante i precedenti goal.

## 20. Sezione dedicata all'aggiornamento

Implementa una pagina dedicata al Christmas Update, oppure integra l'aggiornamento in un eventuale sistema di Patch Notes o Changelog già presente nella wiki.

La pagina deve includere:

- Panoramica dell'aggiornamento.
- Nuovi oggetti.
- Nuovi cargo.
- Gift Boxes.
- Nuove skin.
- Nuovi moduli.
- Modifiche ai veicoli.
- Bilanciamenti.
- Nuove meccaniche.
- Modifiche economiche.
- Modifiche relative al Raid Block.
- Collegamenti diretti alle pagine dei contenuti interessati.

Utilizza le icone degli oggetti e i gradienti di rarità già presenti nella wiki.

Distingui le informazioni ufficialmente riportate nelle patch notes dalle ulteriori modifiche individuate e confermate tramite l'analisi dei file di gioco.

Mantieni questa sezione coerente con lo stile grafico generale della ROB RUN Wiki, senza modificare arbitrariamente il tema globale del sito.

## 21. Gestione persistente del goal

Prima di iniziare l'implementazione crea una checklist dettagliata e persistente di tutti i requisiti.

Conserva una copia integrale e immutabile di questo obiettivo in un file dedicato, ad esempio:

`christmas-update-objective.md`

Non sovrascrivere eventuali file obiettivo relativi ai goal precedenti.

Aggiorna `PROGRESS.md` durante tutte le fasi del lavoro, preservando lo storico delle implementazioni precedenti.

Registra:

- Attività completate.
- Attività in corso.
- Attività ancora da completare.
- File modificati.
- Dati verificati.
- Nuovi contenuti individuati.
- Problemi riscontrati.
- Test effettuati.
- Risultati dei test.
- Informazioni non verificabili.
- Prossimo passaggio da eseguire.

La documentazione deve permettere di riprendere correttamente il lavoro anche dopo interruzioni, esaurimento dei crediti o riavvii della sessione Codex.

In caso di ripresa automatica, rileggi lo stato effettivo della repository, la checklist, PROGRESS.md e il file obiettivo prima di continuare.

Non ripetere attività già completate e verificate, salvo necessità di controllo o correzione.

## 22. Test e controllo qualità

Prima di considerare completato il goal, esegui tutti i test pertinenti già disponibili nel progetto e aggiungi nuovi test per le funzionalità introdotte.

Verifica almeno:

- Correttezza dei dati.
- Integrità del database.
- Assenza di identificativi duplicati.
- Integrità delle relazioni tra oggetti.
- Correttezza dei prezzi.
- Correttezza dei calcoli.
- Funzionamento delle ricerche.
- Funzionamento dei filtri.
- Funzionamento dei calcolatori.
- Funzionamento delle tabelle.
- Funzionamento dei timer.
- Collegamenti interni.
- Caricamento delle immagini.
- Traduzioni IT, EN e RU.
- Persistenza delle configurazioni.
- Compatibilità desktop e mobile.
- Assenza di errori nella console del browser.
- Assenza di regressioni.

Esegui anche controlli grafici tramite browser, utilizzando gli strumenti di QA visiva già presenti o disponibili nel progetto.

Verifica le nuove pagine in tutte e tre le lingue, prestando attenzione a testi troppo lunghi, sovrapposizioni, elementi tagliati, immagini mancanti, problemi di responsive design e incoerenze grafiche.

Correggi i problemi riscontrati prima di concludere.

## 23. Condizioni di completamento

Non considerare completato il goal soltanto perché sono stati aggiunti i nuovi oggetti o perché il sito compila correttamente.

Il goal può essere considerato completato esclusivamente dopo aver:

1. Analizzato i file aggiornati del gioco.
2. Confrontato i dati con la versione precedente della wiki.
3. Analizzato ogni singolo punto delle patch notes.
4. Implementato tutti i nuovi contenuti verificabili.
5. Aggiornato tutti i contenuti esistenti interessati.
6. Aggiornato le funzionalità interattive correlate.
7. Importato gli asset disponibili.
8. Completato le traduzioni.
9. Eseguito i test funzionali.
10. Eseguito i controlli grafici.
11. Corretto i problemi riscontrati.
12. Riletto integralmente questo obiettivo.
13. Verificato ogni requisito della checklist.
14. Documentato eventuali informazioni non verificabili.
15. Preparato il report finale.

Le informazioni non verificabili devono essere esplicitamente documentate e non inventate per soddisfare artificialmente un requisito.

Procedi autonomamente attraverso tutte le fasi senza richiedere conferme intermedie non necessarie.

Fermati e richiedi chiarimenti soltanto in presenza di impedimenti effettivi, operazioni distruttive, informazioni indispensabili non reperibili o decisioni che richiedono necessariamente la mia autorizzazione.

## 24. Report finale

Al termine restituisci un report completo contenente:

- Versione del gioco analizzata, se identificabile.
- Numero di nuovi oggetti aggiunti.
- Numero di nuovi cargo aggiunti.
- Numero di nuovi contenitori apribili.
- Numero di nuove skin.
- Numero di nuovi moduli.
- Numero di immagini importate.
- Numero di oggetti esistenti aggiornati.
- Elenco delle nuove meccaniche documentate.
- Elenco dei bilanciamenti individuati.
- Elenco delle modifiche non riportate esplicitamente nelle patch notes.
- Funzionalità interattive aggiornate.
- Nuove pagine create.
- Pagine esistenti modificate.
- Risultati dei test.
- Risultati della QA visiva.
- Eventuali informazioni mancanti o non verificabili.
- Stato finale della checklist.
- Stato finale di Git.

Includi una tabella di verifica che riporti ogni singolo punto delle patch notes ufficiali, indicando lo stato di implementazione, le sezioni della wiki interessate e le fonti utilizzate per confermare i dati.

Non effettuare commit, push, merge, pull request o deploy.

## 25. PATCH NOTES UFFICIALI — FONTE ORIGINALE INTEGRALE

Right now, our team's top priority is ROB RUN's stability and improvement. However, to set a festive mood, we've decided to release a small Christmas update.

- Locations now feature Christmas decorations as well as new types of cargo that look like gift boxes.
- Added a new holiday-themed skin pack.
- New openable gift boxes can now drop as loot. Inside, you can find both common and highly valuable items.
- Added several new loot items (including those that can be opened in your inventory) of higher rarity.
- During the Valuable Cargo city event, there is now a chance to obtain extremely valuable cargo instead of regular cargo.
- Added random placements of decorative vehicles to the city on a trial basis.
- The number of player seats in the standard police car has been reduced from four to two.
- Adjusted the movement speed of characters carrying certain consumables, including medicine, armor plates, and grenades.
- Now, when making purchases from a trader or unlocking connections, you can choose how to pay first — with cash or from your bank account. Mixed payment options are also available.
- Added damage zones to the game, such as barbed wire on fences. At the abandoned checkpoint, the barbed wire has already been installed on the fence, but to place it at your base, you need the appropriate fence module.
- The Eviction Right can now be bartered again, but you will need more decoders to get it. The eviction process itself now takes longer.
- Changed the rules regarding surrendering to the feds. Now, when you turn yourself in while your base has an active raid block, a separate warning message will appear. If you surrender before your raid block expires, the contents of your base may be dropped as loot, and their value will not count toward your jail time.
- Added a restriction to prevent the destruction of valuable inventory items during an active raid block.
- Made some of the UI windows more user-friendly.
- Implemented a number of technical improvements.
- Made other various minor changes and fixes.

Inizia dall'analisi preliminare della repository e dei file aggiornati del gioco, quindi procedi autonomamente fino al completamento integrale dell'obiettivo.