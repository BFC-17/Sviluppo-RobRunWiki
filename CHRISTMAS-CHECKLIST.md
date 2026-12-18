# Christmas Update · requisiti per sezione

[Specifica immutata](christmas-update-objective.md) · [Registro](PROGRESS.md) · x verificato, ~ in corso, spazio aperto. Ogni riga numerata comprende le condizioni contestuali della sezione.

## 1. Gestione Git e protezione del progetto
- [x] 1.1 Lavora esclusivamente nella repository locale:
- [x] 1.2 `D:\Sviluppo\rob-run-wikiGIT`
- [x] 1.3 Branch autorizzato:
- [x] 1.4 `features/BFC`
- [x] 1.5 Prima di iniziare verifica il branch corrente, lo stato della working tree e le modifiche eventualmente già presenti.
- [ ] 1.6 Non cambiare branch.
- [ ] 1.7 Non creare nuovi branch.
- [ ] 1.8 Non effettuare commit, push, merge, pull request o deploy.
- [ ] 1.9 Non utilizzare reset --hard o altri comandi distruttivi.
- [ ] 1.10 Non eliminare o sovrascrivere modifiche preesistenti non correlate a questo goal.
- [ ] 1.11 Non modificare direttamente i file di installazione del gioco.
- [ ] 1.12 Preserva tutte le funzionalità, le modifiche grafiche, le traduzioni e le implementazioni già presenti nella wiki.
- [ ] 1.13 Utilizza l'architettura, i componenti, i sistemi di traduzione e le convenzioni già adottate nel progetto.
- [ ] 1.14 Al termine attendi la mia autorizzazione prima di pubblicare qualsiasi modifica.

## 2. Analisi preliminare e sincronizzazione dei dati
- [x] 2.1 Individua la directory di installazione aggiornata di ROB RUN, utilizzando anche i percorsi e i metodi di estrazione già utilizzati durante i precedenti goal.
- [ ] 2.2 Verifica che i file analizzati appartengano effettivamente alla versione aggiornata del gioco.
- [ ] 2.3 Effettua un confronto sistematico tra:
- [ ] 2.4 Database attuale della wiki.
- [ ] 2.5 File della nuova versione del gioco.
- [ ] 2.6 Dati precedentemente estratti e verificati.
- [ ] 2.7 Patch notes ufficiali riportate alla fine di questo prompt.
- [ ] 2.8 Individua tutti i nuovi contenuti e tutte le variazioni relative a:
- [ ] 2.9 Oggetti.
- [ ] 2.10 Loot.
- [ ] 2.11 Cargo.
- [ ] 2.12 Consumabili.
- [ ] 2.13 Contenitori apribili.
- [ ] 2.14 Rarità.
- [ ] 2.15 Prezzi di acquisto e vendita.
- [ ] 2.16 Probabilità di ottenimento.
- [ ] 2.17 Veicoli.
- [ ] 2.18 Skin.
- [ ] 2.19 Moduli.
- [ ] 2.20 Luoghi.
- [ ] 2.21 Eventi.
- [ ] 2.22 Barter.
- [ ] 2.23 Collection.
- [ ] 2.24 Shipments.
- [ ] 2.25 Produzione.
- [ ] 2.26 Meccaniche di gioco.
- [ ] 2.27 Tempi e valori numerici.
- [ ] 2.28 Descrizioni.
- [ ] 2.29 Immagini, icone e asset grafici.
- [ ] 2.30 Non considerare automaticamente invariati i dati precedenti.
- [ ] 2.31 Aggiorna anche il sistema di audit e provenienza dei dati già presente nella wiki, distinguendo le informazioni confermate dalla nuova versione del gioco da quelle provenienti da fonti secondarie o non ancora verificabili.
- [ ] 2.32 Non inventare informazioni, probabilità, valori, statistiche o meccaniche mancanti.

## 3. Aggiornamento natalizio: cargo e decorazioni
- [ ] 3.1 Individua tutti i nuovi cargo natalizi che assumono l'aspetto di pacchi regalo.
- [ ] 3.2 Per ogni nuovo cargo verifica e implementa, dove applicabile:
- [ ] 3.3 Nome ufficiale.
- [ ] 3.4 Identificativo interno.
- [ ] 3.5 Immagine originale.
- [ ] 3.6 Rarità.
- [ ] 3.7 Descrizione.
- [ ] 3.8 Valore economico.
- [ ] 3.9 Modalità di ottenimento.
- [ ] 3.10 Luoghi ed eventi associati.
- [ ] 3.11 Dimensioni e spazio occupato.
- [ ] 3.12 Modalità e tempi di apertura.
- [ ] 3.13 Eventuali requisiti o strumenti necessari.
- [ ] 3.14 Contenuto ottenibile.
- [ ] 3.15 Compatibilità con veicoli e sistemi di trasporto.
- [ ] 3.16 Eventuali modificatori di notorietà.
- [ ] 3.17 Correlazioni con le altre funzionalità della wiki.
- [ ] 3.18 Integra i nuovi cargo nelle categorie, nei filtri, nelle ricerche, nelle tabelle e nelle pagine pertinenti.
- [ ] 3.19 Documenta inoltre le decorazioni natalizie presenti nelle diverse location, qualora siano identificabili nei file del gioco.
- [ ] 3.20 Distingui chiaramente i contenuti stagionali da quelli permanenti, senza presumere una data di rimozione non confermata.

## 4. Nuovo Holiday Skin Pack
- [ ] 4.1 Individua il nuovo pacchetto di skin natalizie e tutti i contenuti che ne fanno parte.
- [ ] 4.2 Verifica:
- [ ] 4.3 Nome ufficiale del pacchetto.
- [ ] 4.4 Skin incluse.
- [ ] 4.5 Immagini e anteprime.
- [ ] 4.6 Oggetti, personaggi o veicoli compatibili.
- [ ] 4.7 Prezzo.
- [ ] 4.8 Modalità di ottenimento.
- [ ] 4.9 Eventuale disponibilità temporanea.
- [ ] 4.10 Eventuali requisiti.
- [ ] 4.11 Integra queste informazioni nelle sezioni pertinenti della wiki.
- [ ] 4.12 Se non esiste una struttura adeguata per documentare le skin, implementala utilizzando lo stile e l'architettura già presenti, evitando di introdurre sezioni inutilmente ridondanti.

## 5. Nuovi Gift Boxes apribili e relativo loot
- [ ] 5.1 Individua tutti i nuovi pacchi regalo ottenibili come loot e apribili direttamente nell'inventario.
- [ ] 5.2 Non confondere questi oggetti con i cargo natalizi, a meno che i file del gioco confermino che si tratta dello stesso sistema.
- [ ] 5.3 Per ogni Gift Box implementa una pagina completa contenente, quando verificabile:
- [ ] 5.4 Nome.
- [ ] 5.5 Immagine.
- [ ] 5.6 Rarità.
- [ ] 5.7 Descrizione.
- [ ] 5.8 Valore.
- [ ] 5.9 Modalità di ottenimento.
- [ ] 5.10 Luoghi di spawn.
- [ ] 5.11 Requisiti di apertura.
- [ ] 5.12 Tempo di apertura.
- [ ] 5.13 Elenco completo degli oggetti ottenibili.
- [ ] 5.14 Quantità minime e massime ottenibili.
- [ ] 5.15 Probabilità di ottenimento dei singoli oggetti.
- [ ] 5.16 Eventuali gruppi di ricompense e relative probabilità.
- [ ] 5.17 Eventuale valore economico atteso.
- [ ] 5.18 Visualizza gli oggetti ottenibili attraverso le rispettive icone, con i gradienti di rarità già utilizzati nella wiki e collegamenti alle relative pagine.
- [ ] 5.19 Nelle pagine dei singoli oggetti aggiungi anche la relazione inversa: indica da quali Gift Boxes o altri contenitori possono essere ottenuti.
- [ ] 5.20 Se le probabilità sono verificabili, valuta l'implementazione di un calcolo del valore economico medio atteso dall'apertura.
- [ ] 5.21 Non assumere che tutti gli oggetti abbiano la stessa probabilità di ottenimento se questa informazione non è confermata.

## 6. Nuovi oggetti loot di rarità superiore
- [ ] 6.1 Individua tutti i nuovi oggetti introdotti dall'aggiornamento, compresi quelli di rarità superiore e quelli apribili direttamente nell'inventario.
- [ ] 6.2 Per ogni oggetto crea o aggiorna una pagina completa, utilizzando la struttura già esistente nella wiki.
- [ ] 6.3 Verifica tutte le proprietà disponibili, comprese:
- [ ] 6.4 Rarità.
- [ ] 6.5 Prezzo.
- [ ] 6.6 Peso.
- [ ] 6.7 Dimensioni.
- [ ] 6.8 Descrizione.
- [ ] 6.9 Funzione.
- [ ] 6.10 Utilizzo.
- [ ] 6.11 Immagine.
- [ ] 6.12 Modalità di ottenimento.
- [ ] 6.13 Contenuti ottenibili tramite apertura.
- [ ] 6.14 Eventuali ricette.
- [ ] 6.15 Utilizzo nelle Collection.
- [ ] 6.16 Utilizzo nei Barter.
- [ ] 6.17 Utilizzo negli Shipments.
- [ ] 6.18 Utilizzo nei sistemi di produzione.
- [ ] 6.19 Modificatori economici applicabili.
- [ ] 6.20 Verifica se siano stati introdotti nuovi livelli di rarità. Qualora esistano, implementa i relativi colori e gradienti coerentemente con lo stile grafico della wiki e con le informazioni del gioco.
- [ ] 6.21 Aggiorna anche tutte le relazioni inverse e le pagine degli oggetti già esistenti interessati dalle nuove aggiunte.

## 7. Valuable Cargo City Event
- [ ] 7.1 Aggiorna la documentazione relativa all'evento cittadino Valuable Cargo.
- [ ] 7.2 La patch introduce la possibilità di ottenere cargo estremamente preziosi al posto dei cargo ordinari.
- [ ] 7.3 Individua:
- [ ] 7.4 Tutti i nuovi cargo ottenibili durante l'evento.
- [ ] 7.5 Differenze rispetto ai cargo precedenti.
- [ ] 7.6 Rarità.
- [ ] 7.7 Valori economici.
- [ ] 7.8 Contenuti.
- [ ] 7.9 Probabilità di ottenimento, se disponibili.
- [ ] 7.10 Condizioni di spawn.
- [ ] 7.11 Eventuali requisiti.
- [ ] 7.12 Modalità di trasporto e apertura.
- [ ] 7.13 Aggiorna la pagina dell'evento, le pagine dei cargo e tutte le sezioni correlate.
- [ ] 7.14 Se le informazioni disponibili lo consentono, implementa una tabella comparativa tra cargo ordinari e cargo estremamente preziosi.

## 8. Veicoli decorativi nella città
- [ ] 8.1 Analizza l'introduzione sperimentale di veicoli decorativi posizionati casualmente nella città.
- [ ] 8.2 Individua eventuali nuovi modelli, asset e informazioni sulle modalità di spawn.
- [ ] 8.3 Documenta questa meccanica nelle sezioni appropriate.
- [ ] 8.4 Distingui chiaramente i veicoli puramente decorativi da quelli acquistabili, guidabili o utilizzabili dai giocatori.
- [ ] 8.5 Non inserire automaticamente i veicoli decorativi nelle tabelle di comparazione, nei sistemi di potenziamento o nelle compatibilità dei cargo.

## 9. Modifica dei posti della vettura standard della polizia
- [ ] 9.1 Individua esattamente quale veicolo corrisponde alla standard police car citata nelle patch notes.
- [ ] 9.2 Il numero di posti è stato ridotto da quattro a due.
- [ ] 9.3 Aggiorna:
- [ ] 9.4 Pagina del veicolo.
- [ ] 9.5 Database dei veicoli.
- [ ] 9.6 Tabelle comparative.
- [ ] 9.7 Filtri.
- [ ] 9.8 Eventuali calcolatori.
- [ ] 9.9 Descrizioni.
- [ ] 9.10 Traduzioni.
- [ ] 9.11 Tutti gli altri riferimenti al numero di posti.
- [ ] 9.12 Verifica nei file del gioco se siano stati modificati anche altri parametri dei veicoli.
- [ ] 9.13 Mantieni le precedenti esclusioni dei veicoli della polizia dalle compatibilità cargo, salvo modifiche effettivamente confermate dal gioco.

## 10. Modifiche alla velocità di movimento
- [ ] 10.1 La patch modifica la velocità di movimento dei personaggi che trasportano determinati consumabili, inclusi medicinali, piastre per armatura e granate.
- [ ] 10.2 Individua tutti gli oggetti interessati, senza limitarti agli esempi riportati nelle patch notes.
- [ ] 10.3 Verifica:
- [ ] 10.4 Valori precedenti.
- [ ] 10.5 Nuovi valori.
- [ ] 10.6 Modificatori percentuali o assoluti.
- [ ] 10.7 Condizioni di applicazione.
- [ ] 10.8 Eventuale cumulabilità dei modificatori.
- [ ] 10.9 Influenza della quantità trasportata.
- [ ] 10.10 Eventuali interazioni con peso, equipaggiamento e altri effetti.
- [ ] 10.11 Aggiorna le pagine degli oggetti interessati e le sezioni relative al movimento del personaggio.
- [ ] 10.12 Se i dati sono sufficienti, implementa una tabella comparativa o un calcolatore interattivo che permetta di comprendere l'impatto dei consumabili sulla velocità di movimento.
- [ ] 10.13 Non presumere che tutti gli oggetti appartenenti alla stessa categoria abbiano lo stesso modificatore.

## 11. Nuovo sistema di pagamento
- [ ] 11.1 Documenta la nuova possibilità di scegliere la priorità del metodo di pagamento durante gli acquisti presso i trader e lo sblocco delle Connections.
- [ ] 11.2 Le modalità introdotte comprendono:
- [ ] 11.3 Priorità al denaro contante.
- [ ] 11.4 Priorità al conto bancario.
- [ ] 11.5 Pagamenti misti.
- [ ] 11.6 Analizza il funzionamento effettivo del sistema, verificando eventuali limitazioni, requisiti, commissioni o eccezioni.
- [ ] 11.7 Aggiorna le pagine relative a:
- [ ] 11.8 Trader.
- [ ] 11.9 Connections.
- [ ] 11.10 Acquisti.
- [ ] 11.11 Economia.
- [ ] 11.12 Sistema bancario.
- [ ] 11.13 Guide e calcolatori eventualmente interessati.
- [ ] 11.14 Non modificare arbitrariamente i prezzi degli oggetti se la patch riguarda esclusivamente il metodo di pagamento.

## 12. Damage Zones, filo spinato e nuovi moduli
- [ ] 12.1 Analizza la nuova meccanica delle zone che provocano danni ai giocatori, come il filo spinato installato sulle recinzioni.
- [ ] 12.2 Individua tutte le nuove Damage Zones presenti nei file del gioco.
- [ ] 12.3 Per il filo spinato e gli eventuali nuovi moduli verifica:
- [ ] 12.4 Nome.
- [ ] 12.5 Immagine.
- [ ] 12.6 Descrizione.
- [ ] 12.7 Rarità.
- [ ] 12.8 Prezzo.
- [ ] 12.9 Modalità di ottenimento.
- [ ] 12.10 Requisiti di installazione.
- [ ] 12.11 Recinzioni compatibili.
- [ ] 12.12 Danni inflitti.
- [ ] 12.13 Frequenza di applicazione dei danni.
- [ ] 12.14 Condizioni di attivazione.
- [ ] 12.15 Eventuali immunità o limitazioni.
- [ ] 12.16 Eventuali costi di costruzione o manutenzione.
- [ ] 12.17 Aggiorna la pagina dell'Abandoned Checkpoint indicando la presenza del filo spinato sulle recinzioni.
- [ ] 12.18 Documenta inoltre la possibilità di installare il filo spinato nella propria base attraverso l'apposito modulo.
- [ ] 12.19 Integra tutti i nuovi moduli nelle relative categorie e nelle pagine delle strutture compatibili.

## 13. Eviction Right e Decoders
- [ ] 13.1 La patch reintroduce la possibilità di ottenere l'Eviction Right tramite Barter, aumentando il numero di Decoders necessari.
- [ ] 13.2 Inoltre, il processo di Eviction richiede ora più tempo.
- [ ] 13.3 Individua i valori esatti nei file aggiornati del gioco.
- [ ] 13.4 Aggiorna:
- [ ] 13.5 Pagina dell'Eviction Right.
- [ ] 13.6 Pagine dei Decoders.
- [ ] 13.7 Barter presso Lenny's Motel, se confermato.
- [ ] 13.8 Quantità richieste.
- [ ] 13.9 Eventuali altri ingredienti.
- [ ] 13.10 Valore economico degli oggetti richiesti.
- [ ] 13.11 Eventuale convenienza economica del Barter.
- [ ] 13.12 Tempo necessario per completare l'Eviction.
- [ ] 13.13 Guide e meccaniche correlate.
- [ ] 13.14 Eventuali timer e calcolatori.
- [ ] 13.15 Ripristina tutte le relazioni bidirezionali tra gli oggetti coinvolti nel Barter.
- [ ] 13.16 Utilizza le icone degli oggetti, i gradienti di rarità e i collegamenti alle rispettive pagine, secondo le convenzioni già presenti nella wiki.

## 14. Nuove regole di resa alle autorità durante un Raid Block
- [ ] 14.1 Aggiorna integralmente la documentazione relativa alla resa alle autorità federali, al Raid Block e alle conseguenze sulla base del giocatore.
- [ ] 14.2 La nuova meccanica prevede che:
- [ ] 14.3 Durante un Raid Block attivo venga visualizzato un avviso specifico quando il giocatore decide di consegnarsi alle autorità.
- [ ] 14.4 Se il giocatore si consegna prima della scadenza del Raid Block, il contenuto della sua base possa essere rilasciato come loot.
- [ ] 14.5 Il valore di tale contenuto non contribuisca al calcolo del tempo di detenzione.
- [ ] 14.6 Verifica nei file del gioco le condizioni esatte, le eventuali eccezioni, i tempi e le modalità di applicazione.
- [ ] 14.7 Aggiorna tutte le guide, le descrizioni, le pagine delle meccaniche di gioco e gli eventuali calcolatori del tempo di detenzione.
- [ ] 14.8 Distingui chiaramente le regole applicabili durante un Raid Block da quelle applicabili in condizioni normali.
- [ ] 14.9 Non trasformare una conseguenza eventuale in una conseguenza garantita se il gioco non lo conferma.

## 15. Restrizioni alla distruzione degli oggetti durante un Raid Block
- [ ] 15.1 Documenta la nuova restrizione che impedisce la distruzione degli oggetti di valore presenti nell'inventario durante un Raid Block attivo.
- [ ] 15.2 Verifica:
- [ ] 15.3 Quali oggetti sono interessati.
- [ ] 15.4 Come viene determinato se un oggetto è considerato di valore.
- [ ] 15.5 Eventuali soglie economiche.
- [ ] 15.6 Eventuali rarità coinvolte.
- [ ] 15.7 Eccezioni.
- [ ] 15.8 Condizioni di applicazione.
- [ ] 15.9 Durata della restrizione.
- [ ] 15.10 Aggiorna le guide relative all'inventario, al Raid Block e alle pagine degli oggetti interessati, quando appropriato.
- [ ] 15.11 Non presumere che la restrizione si applichi a tutti gli oggetti dell'inventario.

## 16. Modifiche non dettagliate nelle patch notes
- [ ] 16.1 Le patch notes citano anche:
- [ ] 16.2 Miglioramenti alle finestre dell'interfaccia utente.
- [ ] 16.3 Miglioramenti tecnici.
- [ ] 16.4 Modifiche minori.
- [ ] 16.5 Correzioni di bug.
- [ ] 16.6 Effettua un confronto approfondito dei dati della nuova versione con quelli precedentemente estratti.
- [ ] 16.7 Cerca eventuali variazioni non esplicitamente descritte, comprese:
- [ ] 16.8 Prezzi modificati.
- [ ] 16.9 Statistiche modificate.
- [ ] 16.10 Nuovi oggetti.
- [ ] 16.11 Oggetti rimossi.
- [ ] 16.12 Modifiche alle rarità.
- [ ] 16.13 Nuove ricette.
- [ ] 16.14 Modifiche alle ricette esistenti.
- [ ] 16.15 Nuovi Barter.
- [ ] 16.16 Modifiche ai Barter.
- [ ] 16.17 Nuove Collection.
- [ ] 16.18 Modifiche alle Collection.
- [ ] 16.19 Nuovi Shipments.
- [ ] 16.20 Modifiche agli Shipments.
- [ ] 16.21 Tempi di produzione.
- [ ] 16.22 Tempi di crescita.
- [ ] 16.23 Moduli e potenziamenti.
- [ ] 16.24 Modificatori dei veicoli.
- [ ] 16.25 Meccaniche economiche.
- [ ] 16.26 Descrizioni.
- [ ] 16.27 Asset grafici.
- [ ] 16.28 Implementa tutte le variazioni confermate che risultano pertinenti alla wiki.
- [ ] 16.29 Non tentare di riprodurre nella wiki le modifiche dell'interfaccia del gioco se non comportano un cambiamento rilevante delle informazioni o delle funzionalità documentate.

## 17. Immagini e asset grafici
- [ ] 17.1 Importa le immagini originali dei nuovi contenuti dai file aggiornati del gioco, utilizzando i metodi di estrazione già disponibili nel progetto e gli asset accessibili legittimamente.
- [ ] 17.2 Mantieni:
- [ ] 17.3 Struttura delle directory esistenti.
- [ ] 17.4 Convenzioni di denominazione.
- [ ] 17.5 Formati già utilizzati.
- [ ] 17.6 Qualità delle immagini.
- [ ] 17.7 Trasparenza, quando disponibile.
- [ ] 17.8 Gradienti di rarità.
- [ ] 17.9 Coerenza grafica delle card.
- [ ] 17.10 Compatibilità con la ricerca e i filtri.
- [ ] 17.11 Ottimizzazione delle dimensioni dei file.
- [ ] 17.12 Verifica che tutte le nuove immagini vengano caricate correttamente.
- [ ] 17.13 Non sostituire immagini esistenti con immagini generiche o meno accurate.
- [ ] 17.14 Qualora un'immagine originale non sia reperibile, registra la mancanza nel report finale senza inventare un asset presentandolo come originale del gioco.

## 18. Traduzioni IT, EN e RU
- [ ] 18.1 Tutti i nuovi contenuti e tutte le modifiche devono essere disponibili nelle tre lingue già supportate dalla wiki:
- [ ] 18.2 Italiano.
- [ ] 18.3 Inglese.
- [ ] 18.4 Russo.
- [ ] 18.5 Utilizza il sistema di internazionalizzazione YAML già implementato.
- [ ] 18.6 Aggiorna tutte le chiavi necessarie, comprese:
- [ ] 18.7 Nomi.
- [ ] 18.8 Descrizioni.
- [ ] 18.9 Titoli.
- [ ] 18.10 Etichette.
- [ ] 18.11 Tabelle.
- [ ] 18.12 Filtri.
- [ ] 18.13 Tooltip.
- [ ] 18.14 Messaggi informativi.
- [ ] 18.15 Avvisi.
- [ ] 18.16 Calcolatori.
- [ ] 18.17 Guide.
- [ ] 18.18 Nuove meccaniche.
- [ ] 18.19 Mantieni i nomi ufficiali del gioco dove appropriato.
- [ ] 18.20 Verifica che non esistano chiavi mancanti, testi non tradotti, fallback involontari o riferimenti obsoleti.

## 19. Aggiornamento delle funzionalità interattive
- [ ] 19.1 Verifica l'impatto dell'aggiornamento su tutte le funzionalità già implementate nella wiki, comprese:
- [ ] 19.2 Compare Vehicles.
- [ ] 19.3 Calcolatori dei potenziamenti.
- [ ] 19.4 Tabelle economiche.
- [ ] 19.5 Calcolo dei profitti.
- [ ] 19.6 Notoriety.
- [ ] 19.7 Collection.
- [ ] 19.8 Barter.
- [ ] 19.9 Shipments.
- [ ] 19.10 Cargo Workbench.
- [ ] 19.11 Plants.
- [ ] 19.12 Production.
- [ ] 19.13 Timer.
- [ ] 19.14 Configurazioni dei moduli.
- [ ] 19.15 Preferiti.
- [ ] 19.16 Ricerca globale.
- [ ] 19.17 Filtri.
- [ ] 19.18 Impostazioni.
- [ ] 19.19 Persistenza dei dati locali.
- [ ] 19.20 Aggiorna le funzionalità effettivamente interessate dai nuovi dati.
- [ ] 19.21 Preserva le configurazioni salvate dagli utenti e il comportamento dei timer già avviati, secondo le logiche di persistenza esistenti.
- [ ] 19.22 Non introdurre regressioni nelle funzionalità sviluppate durante i precedenti goal.

## 20. Sezione dedicata all'aggiornamento
- [ ] 20.1 Implementa una pagina dedicata al Christmas Update, oppure integra l'aggiornamento in un eventuale sistema di Patch Notes o Changelog già presente nella wiki.
- [ ] 20.2 La pagina deve includere:
- [ ] 20.3 Panoramica dell'aggiornamento.
- [ ] 20.4 Nuovi oggetti.
- [ ] 20.5 Nuovi cargo.
- [ ] 20.6 Gift Boxes.
- [ ] 20.7 Nuove skin.
- [ ] 20.8 Nuovi moduli.
- [ ] 20.9 Modifiche ai veicoli.
- [ ] 20.10 Bilanciamenti.
- [ ] 20.11 Nuove meccaniche.
- [ ] 20.12 Modifiche economiche.
- [ ] 20.13 Modifiche relative al Raid Block.
- [ ] 20.14 Collegamenti diretti alle pagine dei contenuti interessati.
- [ ] 20.15 Utilizza le icone degli oggetti e i gradienti di rarità già presenti nella wiki.
- [ ] 20.16 Distingui le informazioni ufficialmente riportate nelle patch notes dalle ulteriori modifiche individuate e confermate tramite l'analisi dei file di gioco.
- [ ] 20.17 Mantieni questa sezione coerente con lo stile grafico generale della ROB RUN Wiki, senza modificare arbitrariamente il tema globale del sito.

## 21. Gestione persistente del goal
- [x] 21.1 Prima di iniziare l'implementazione crea una checklist dettagliata e persistente di tutti i requisiti.
- [x] 21.2 Conserva una copia integrale e immutabile di questo obiettivo in un file dedicato, ad esempio:
- [x] 21.3 `christmas-update-objective.md`
- [x] 21.4 Non sovrascrivere eventuali file obiettivo relativi ai goal precedenti.
- [ ] 21.5 Aggiorna `PROGRESS.md` durante tutte le fasi del lavoro, preservando lo storico delle implementazioni precedenti.
- [ ] 21.6 Registra:
- [ ] 21.7 Attività completate.
- [ ] 21.8 Attività in corso.
- [ ] 21.9 Attività ancora da completare.
- [ ] 21.10 File modificati.
- [ ] 21.11 Dati verificati.
- [ ] 21.12 Nuovi contenuti individuati.
- [ ] 21.13 Problemi riscontrati.
- [ ] 21.14 Test effettuati.
- [ ] 21.15 Risultati dei test.
- [ ] 21.16 Informazioni non verificabili.
- [ ] 21.17 Prossimo passaggio da eseguire.
- [ ] 21.18 La documentazione deve permettere di riprendere correttamente il lavoro anche dopo interruzioni, esaurimento dei crediti o riavvii della sessione Codex.
- [ ] 21.19 In caso di ripresa automatica, rileggi lo stato effettivo della repository, la checklist, PROGRESS.md e il file obiettivo prima di continuare.
- [ ] 21.20 Non ripetere attività già completate e verificate, salvo necessità di controllo o correzione.

## 22. Test e controllo qualità
- [ ] 22.1 Prima di considerare completato il goal, esegui tutti i test pertinenti già disponibili nel progetto e aggiungi nuovi test per le funzionalità introdotte.
- [ ] 22.2 Verifica almeno:
- [ ] 22.3 Correttezza dei dati.
- [ ] 22.4 Integrità del database.
- [ ] 22.5 Assenza di identificativi duplicati.
- [ ] 22.6 Integrità delle relazioni tra oggetti.
- [ ] 22.7 Correttezza dei prezzi.
- [ ] 22.8 Correttezza dei calcoli.
- [ ] 22.9 Funzionamento delle ricerche.
- [ ] 22.10 Funzionamento dei filtri.
- [ ] 22.11 Funzionamento dei calcolatori.
- [ ] 22.12 Funzionamento delle tabelle.
- [ ] 22.13 Funzionamento dei timer.
- [ ] 22.14 Collegamenti interni.
- [ ] 22.15 Caricamento delle immagini.
- [ ] 22.16 Traduzioni IT, EN e RU.
- [ ] 22.17 Persistenza delle configurazioni.
- [ ] 22.18 Compatibilità desktop e mobile.
- [ ] 22.19 Assenza di errori nella console del browser.
- [ ] 22.20 Assenza di regressioni.
- [ ] 22.21 Esegui anche controlli grafici tramite browser, utilizzando gli strumenti di QA visiva già presenti o disponibili nel progetto.
- [ ] 22.22 Verifica le nuove pagine in tutte e tre le lingue, prestando attenzione a testi troppo lunghi, sovrapposizioni, elementi tagliati, immagini mancanti, problemi di responsive design e incoerenze grafiche.
- [ ] 22.23 Correggi i problemi riscontrati prima di concludere.

## 23. Condizioni di completamento
- [ ] 23.1 Non considerare completato il goal soltanto perché sono stati aggiunti i nuovi oggetti o perché il sito compila correttamente.
- [ ] 23.2 Il goal può essere considerato completato esclusivamente dopo aver:
- [ ] 23.3 Analizzato i file aggiornati del gioco.
- [ ] 23.4 Confrontato i dati con la versione precedente della wiki.
- [ ] 23.5 Analizzato ogni singolo punto delle patch notes.
- [ ] 23.6 Implementato tutti i nuovi contenuti verificabili.
- [ ] 23.7 Aggiornato tutti i contenuti esistenti interessati.
- [ ] 23.8 Aggiornato le funzionalità interattive correlate.
- [ ] 23.9 Importato gli asset disponibili.
- [ ] 23.10 Completato le traduzioni.
- [ ] 23.11 Eseguito i test funzionali.
- [ ] 23.12 Eseguito i controlli grafici.
- [ ] 23.13 Corretto i problemi riscontrati.
- [ ] 23.14 Riletto integralmente questo obiettivo.
- [ ] 23.15 Verificato ogni requisito della checklist.
- [ ] 23.16 Documentato eventuali informazioni non verificabili.
- [ ] 23.17 Preparato il report finale.
- [ ] 23.18 Le informazioni non verificabili devono essere esplicitamente documentate e non inventate per soddisfare artificialmente un requisito.
- [ ] 23.19 Procedi autonomamente attraverso tutte le fasi senza richiedere conferme intermedie non necessarie.
- [ ] 23.20 Fermati e richiedi chiarimenti soltanto in presenza di impedimenti effettivi, operazioni distruttive, informazioni indispensabili non reperibili o decisioni che richiedono necessariamente la mia autorizzazione.

## 24. Report finale
- [ ] 24.1 Al termine restituisci un report completo contenente:
- [ ] 24.2 Versione del gioco analizzata, se identificabile.
- [ ] 24.3 Numero di nuovi oggetti aggiunti.
- [ ] 24.4 Numero di nuovi cargo aggiunti.
- [ ] 24.5 Numero di nuovi contenitori apribili.
- [ ] 24.6 Numero di nuove skin.
- [ ] 24.7 Numero di nuovi moduli.
- [ ] 24.8 Numero di immagini importate.
- [ ] 24.9 Numero di oggetti esistenti aggiornati.
- [ ] 24.10 Elenco delle nuove meccaniche documentate.
- [ ] 24.11 Elenco dei bilanciamenti individuati.
- [ ] 24.12 Elenco delle modifiche non riportate esplicitamente nelle patch notes.
- [ ] 24.13 Funzionalità interattive aggiornate.
- [ ] 24.14 Nuove pagine create.
- [ ] 24.15 Pagine esistenti modificate.
- [ ] 24.16 Risultati dei test.
- [ ] 24.17 Risultati della QA visiva.
- [ ] 24.18 Eventuali informazioni mancanti o non verificabili.
- [ ] 24.19 Stato finale della checklist.
- [ ] 24.20 Stato finale di Git.
- [ ] 24.21 Includi una tabella di verifica che riporti ogni singolo punto delle patch notes ufficiali, indicando lo stato di implementazione, le sezioni della wiki interessate e le fonti utilizzate per confermare i dati.
- [ ] 24.22 Non effettuare commit, push, merge, pull request o deploy.

## 25. PATCH NOTES UFFICIALI — FONTE ORIGINALE INTEGRALE
- [ ] 25.1 Right now, our team's top priority is ROB RUN's stability and improvement. However, to set a festive mood, we've decided to release a small Christmas update.
- [ ] 25.2 Locations now feature Christmas decorations as well as new types of cargo that look like gift boxes.
- [ ] 25.3 Added a new holiday-themed skin pack.
- [ ] 25.4 New openable gift boxes can now drop as loot. Inside, you can find both common and highly valuable items.
- [ ] 25.5 Added several new loot items (including those that can be opened in your inventory) of higher rarity.
- [ ] 25.6 During the Valuable Cargo city event, there is now a chance to obtain extremely valuable cargo instead of regular cargo.
- [ ] 25.7 Added random placements of decorative vehicles to the city on a trial basis.
- [ ] 25.8 The number of player seats in the standard police car has been reduced from four to two.
- [ ] 25.9 Adjusted the movement speed of characters carrying certain consumables, including medicine, armor plates, and grenades.
- [ ] 25.10 Now, when making purchases from a trader or unlocking connections, you can choose how to pay first — with cash or from your bank account. Mixed payment options are also available.
- [ ] 25.11 Added damage zones to the game, such as barbed wire on fences. At the abandoned checkpoint, the barbed wire has already been installed on the fence, but to place it at your base, you need the appropriate fence module.
- [ ] 25.12 The Eviction Right can now be bartered again, but you will need more decoders to get it. The eviction process itself now takes longer.
- [ ] 25.13 Changed the rules regarding surrendering to the feds. Now, when you turn yourself in while your base has an active raid block, a separate warning message will appear. If you surrender before your raid block expires, the contents of your base may be dropped as loot, and their value will not count toward your jail time.
- [ ] 25.14 Added a restriction to prevent the destruction of valuable inventory items during an active raid block.
- [ ] 25.15 Made some of the UI windows more user-friendly.
- [ ] 25.16 Implemented a number of technical improvements.
- [ ] 25.17 Made other various minor changes and fixes.
- [ ] 25.18 Inizia dall'analisi preliminare della repository e dei file aggiornati del gioco, quindi procedi autonomamente fino al completamento integrale dell'obiettivo.
