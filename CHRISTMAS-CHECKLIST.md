# Christmas Update · requisiti per sezione

[Specifica immutata](christmas-update-objective.md) · [Registro](PROGRESS.md) · x verificato, ? dato non verificabile o riscontro parziale, spazio aperto. Vedere [limiti per ID](MISSING_DATA.md#verifiche-residue-per-criterio). Ogni riga numerata comprende le condizioni contestuali della sezione.

## 0. Premessa e fonti primarie
- [x] 0.1 L'obiettivo è implementare integralmente nella ROB RUN Wiki tutti i nuovi contenuti, le modifiche, i bilanciamenti e le meccaniche introdotte dall'aggiornamento natalizio di ROB RUN, utilizzando come fonte primaria i file della versione più recente del gioco installata sul PC.
- [x] 0.2 Prima dell'avvio di questo goal avrò provveduto a scaricare e installare l'ultima versione disponibile di ROB RUN.
- [x] 0.3 Non limitarti alle informazioni esplicitamente riportate nelle patch notes: analizza approfonditamente i file aggiornati del gioco, confrontali con i dati attualmente presenti nella wiki e individua eventuali ulteriori aggiunte, modifiche, rimozioni, correzioni o bilanciamenti non descritti dettagliatamente nelle note ufficiali.

## 1. Gestione Git e protezione del progetto
- [x] 1.1 Lavora esclusivamente nella repository locale:
- [x] 1.2 `D:\Sviluppo\rob-run-wikiGIT`
- [x] 1.3 Branch autorizzato:
- [x] 1.4 `features/BFC`
- [x] 1.5 Prima di iniziare verifica il branch corrente, lo stato della working tree e le modifiche eventualmente già presenti.
- [x] 1.6 Non cambiare branch.
- [x] 1.7 Non creare nuovi branch.
- [x] 1.8 Non effettuare commit, push, merge, pull request o deploy.
- [x] 1.9 Non utilizzare reset --hard o altri comandi distruttivi.
- [x] 1.10 Non eliminare o sovrascrivere modifiche preesistenti non correlate a questo goal.
- [x] 1.11 Non modificare direttamente i file di installazione del gioco.
- [x] 1.12 Preserva tutte le funzionalità, le modifiche grafiche, le traduzioni e le implementazioni già presenti nella wiki.
- [x] 1.13 Utilizza l'architettura, i componenti, i sistemi di traduzione e le convenzioni già adottate nel progetto.
- [x] 1.14 Al termine attendi la mia autorizzazione prima di pubblicare qualsiasi modifica.

## 2. Analisi preliminare e sincronizzazione dei dati
- [x] 2.1 Individua la directory di installazione aggiornata di ROB RUN, utilizzando anche i percorsi e i metodi di estrazione già utilizzati durante i precedenti goal.
- [x] 2.2 Verifica che i file analizzati appartengano effettivamente alla versione aggiornata del gioco.
- [x] 2.3 Effettua un confronto sistematico tra:
- [x] 2.4 Database attuale della wiki.
- [x] 2.5 File della nuova versione del gioco.
- [x] 2.6 Dati precedentemente estratti e verificati.
- [x] 2.7 Patch notes ufficiali riportate alla fine di questo prompt.
- [x] 2.8 Individua tutti i nuovi contenuti e tutte le variazioni relative a:
- [x] 2.9 Oggetti.
- [x] 2.10 Loot.
- [x] 2.11 Cargo.
- [x] 2.12 Consumabili.
- [x] 2.13 Contenitori apribili.
- [x] 2.14 Rarità.
- [x] 2.15 Prezzi di acquisto e vendita.
- [?] 2.16 Probabilità di ottenimento.
- [x] 2.17 Veicoli.
- [x] 2.18 Skin.
- [x] 2.19 Moduli.
- [x] 2.20 Luoghi.
- [x] 2.21 Eventi.
- [x] 2.22 Barter.
- [x] 2.23 Collection.
- [x] 2.24 Shipments.
- [x] 2.25 Produzione.
- [x] 2.26 Meccaniche di gioco.
- [x] 2.27 Tempi e valori numerici.
- [x] 2.28 Descrizioni.
- [x] 2.29 Immagini, icone e asset grafici.
- [x] 2.30 Non considerare automaticamente invariati i dati precedenti.
- [x] 2.31 Aggiorna anche il sistema di audit e provenienza dei dati già presente nella wiki, distinguendo le informazioni confermate dalla nuova versione del gioco da quelle provenienti da fonti secondarie o non ancora verificabili.
- [x] 2.32 Non inventare informazioni, probabilità, valori, statistiche o meccaniche mancanti.

## 3. Aggiornamento natalizio: cargo e decorazioni
- [x] 3.1 Individua tutti i nuovi cargo natalizi che assumono l'aspetto di pacchi regalo.
- [x] 3.2 Per ogni nuovo cargo verifica e implementa, dove applicabile:
- [x] 3.3 Nome ufficiale.
- [x] 3.4 Identificativo interno.
- [x] 3.5 Immagine originale.
- [x] 3.6 Rarità.
- [x] 3.7 Descrizione.
- [x] 3.8 Valore economico.
- [?] 3.9 Modalità di ottenimento.
- [?] 3.10 Luoghi ed eventi associati.
- [x] 3.11 Dimensioni e spazio occupato.
- [x] 3.12 Modalità e tempi di apertura.
- [x] 3.13 Eventuali requisiti o strumenti necessari.
- [?] 3.14 Contenuto ottenibile.
- [x] 3.15 Compatibilità con veicoli e sistemi di trasporto.
- [x] 3.16 Eventuali modificatori di notorietà.
- [x] 3.17 Correlazioni con le altre funzionalità della wiki.
- [x] 3.18 Integra i nuovi cargo nelle categorie, nei filtri, nelle ricerche, nelle tabelle e nelle pagine pertinenti.
- [x] 3.19 Documenta inoltre le decorazioni natalizie presenti nelle diverse location, qualora siano identificabili nei file del gioco.
- [x] 3.20 Distingui chiaramente i contenuti stagionali da quelli permanenti, senza presumere una data di rimozione non confermata.

## 4. Nuovo Holiday Skin Pack
- [x] 4.1 Individua il nuovo pacchetto di skin natalizie e tutti i contenuti che ne fanno parte.
- [x] 4.2 Verifica:
- [x] 4.3 Nome ufficiale del pacchetto.
- [x] 4.4 Skin incluse.
- [x] 4.5 Immagini e anteprime.
- [?] 4.6 Oggetti, personaggi o veicoli compatibili.
- [x] 4.7 Prezzo.
- [x] 4.8 Modalità di ottenimento.
- [?] 4.9 Eventuale disponibilità temporanea.
- [?] 4.10 Eventuali requisiti.
- [x] 4.11 Integra queste informazioni nelle sezioni pertinenti della wiki.
- [x] 4.12 Se non esiste una struttura adeguata per documentare le skin, implementala utilizzando lo stile e l'architettura già presenti, evitando di introdurre sezioni inutilmente ridondanti.

## 5. Nuovi Gift Boxes apribili e relativo loot
- [x] 5.1 Individua tutti i nuovi pacchi regalo ottenibili come loot e apribili direttamente nell'inventario.
- [x] 5.2 Non confondere questi oggetti con i cargo natalizi, a meno che i file del gioco confermino che si tratta dello stesso sistema.
- [x] 5.3 Per ogni Gift Box implementa una pagina completa contenente, quando verificabile:
- [x] 5.4 Nome.
- [x] 5.5 Immagine.
- [x] 5.6 Rarità.
- [x] 5.7 Descrizione.
- [x] 5.8 Valore.
- [x] 5.9 Modalità di ottenimento.
- [?] 5.10 Luoghi di spawn.
- [x] 5.11 Requisiti di apertura.
- [?] 5.12 Tempo di apertura.
- [?] 5.13 Elenco completo degli oggetti ottenibili.
- [?] 5.14 Quantità minime e massime ottenibili.
- [?] 5.15 Probabilità di ottenimento dei singoli oggetti.
- [?] 5.16 Eventuali gruppi di ricompense e relative probabilità.
- [?] 5.17 Eventuale valore economico atteso.
- [?] 5.18 Visualizza gli oggetti ottenibili attraverso le rispettive icone, con i gradienti di rarità già utilizzati nella wiki e collegamenti alle relative pagine.
- [?] 5.19 Nelle pagine dei singoli oggetti aggiungi anche la relazione inversa: indica da quali Gift Boxes o altri contenitori possono essere ottenuti.
- [x] 5.20 Se le probabilità sono verificabili, valuta l'implementazione di un calcolo del valore economico medio atteso dall'apertura.
- [x] 5.21 Non assumere che tutti gli oggetti abbiano la stessa probabilità di ottenimento se questa informazione non è confermata.

## 6. Nuovi oggetti loot di rarità superiore
- [x] 6.1 Individua tutti i nuovi oggetti introdotti dall'aggiornamento, compresi quelli di rarità superiore e quelli apribili direttamente nell'inventario.
- [x] 6.2 Per ogni oggetto crea o aggiorna una pagina completa, utilizzando la struttura già esistente nella wiki.
- [x] 6.3 Verifica tutte le proprietà disponibili, comprese:
- [x] 6.4 Rarità.
- [x] 6.5 Prezzo.
- [?] 6.6 Peso.
- [x] 6.7 Dimensioni.
- [x] 6.8 Descrizione.
- [x] 6.9 Funzione.
- [x] 6.10 Utilizzo.
- [x] 6.11 Immagine.
- [x] 6.12 Modalità di ottenimento.
- [?] 6.13 Contenuti ottenibili tramite apertura.
- [x] 6.14 Eventuali ricette.
- [x] 6.15 Utilizzo nelle Collection.
- [x] 6.16 Utilizzo nei Barter.
- [x] 6.17 Utilizzo negli Shipments.
- [x] 6.18 Utilizzo nei sistemi di produzione.
- [x] 6.19 Modificatori economici applicabili.
- [x] 6.20 Verifica se siano stati introdotti nuovi livelli di rarità. Qualora esistano, implementa i relativi colori e gradienti coerentemente con lo stile grafico della wiki e con le informazioni del gioco.
- [x] 6.21 Aggiorna anche tutte le relazioni inverse e le pagine degli oggetti già esistenti interessati dalle nuove aggiunte.

## 7. Valuable Cargo City Event
- [x] 7.1 Aggiorna la documentazione relativa all'evento cittadino Valuable Cargo.
- [x] 7.2 La patch introduce la possibilità di ottenere cargo estremamente preziosi al posto dei cargo ordinari.
- [x] 7.3 Individua:
- [x] 7.4 Tutti i nuovi cargo ottenibili durante l'evento.
- [x] 7.5 Differenze rispetto ai cargo precedenti.
- [x] 7.6 Rarità.
- [x] 7.7 Valori economici.
- [?] 7.8 Contenuti.
- [?] 7.9 Probabilità di ottenimento, se disponibili.
- [?] 7.10 Condizioni di spawn.
- [?] 7.11 Eventuali requisiti.
- [x] 7.12 Modalità di trasporto e apertura.
- [x] 7.13 Aggiorna la pagina dell'evento, le pagine dei cargo e tutte le sezioni correlate.
- [x] 7.14 Se le informazioni disponibili lo consentono, implementa una tabella comparativa tra cargo ordinari e cargo estremamente preziosi.

## 8. Veicoli decorativi nella città
- [x] 8.1 Analizza l'introduzione sperimentale di veicoli decorativi posizionati casualmente nella città.
- [?] 8.2 Individua eventuali nuovi modelli, asset e informazioni sulle modalità di spawn.
- [x] 8.3 Documenta questa meccanica nelle sezioni appropriate.
- [x] 8.4 Distingui chiaramente i veicoli puramente decorativi da quelli acquistabili, guidabili o utilizzabili dai giocatori.
- [x] 8.5 Non inserire automaticamente i veicoli decorativi nelle tabelle di comparazione, nei sistemi di potenziamento o nelle compatibilità dei cargo.

## 9. Modifica dei posti della vettura standard della polizia
- [x] 9.1 Individua esattamente quale veicolo corrisponde alla standard police car citata nelle patch notes.
- [x] 9.2 Il numero di posti è stato ridotto da quattro a due.
- [x] 9.3 Aggiorna:
- [x] 9.4 Pagina del veicolo.
- [x] 9.5 Database dei veicoli.
- [x] 9.6 Tabelle comparative.
- [x] 9.7 Filtri.
- [x] 9.8 Eventuali calcolatori.
- [x] 9.9 Descrizioni.
- [x] 9.10 Traduzioni.
- [x] 9.11 Tutti gli altri riferimenti al numero di posti.
- [x] 9.12 Verifica nei file del gioco se siano stati modificati anche altri parametri dei veicoli.
- [x] 9.13 Mantieni le precedenti esclusioni dei veicoli della polizia dalle compatibilità cargo, salvo modifiche effettivamente confermate dal gioco.

## 10. Modifiche alla velocità di movimento
- [x] 10.1 La patch modifica la velocità di movimento dei personaggi che trasportano determinati consumabili, inclusi medicinali, piastre per armatura e granate.
- [?] 10.2 Individua tutti gli oggetti interessati, senza limitarti agli esempi riportati nelle patch notes.
- [x] 10.3 Verifica:
- [x] 10.4 Valori precedenti.
- [x] 10.5 Nuovi valori.
- [x] 10.6 Modificatori percentuali o assoluti.
- [x] 10.7 Condizioni di applicazione.
- [?] 10.8 Eventuale cumulabilità dei modificatori.
- [?] 10.9 Influenza della quantità trasportata.
- [?] 10.10 Eventuali interazioni con peso, equipaggiamento e altri effetti.
- [x] 10.11 Aggiorna le pagine degli oggetti interessati e le sezioni relative al movimento del personaggio.
- [x] 10.12 Se i dati sono sufficienti, implementa una tabella comparativa o un calcolatore interattivo che permetta di comprendere l'impatto dei consumabili sulla velocità di movimento.
- [x] 10.13 Non presumere che tutti gli oggetti appartenenti alla stessa categoria abbiano lo stesso modificatore.

## 11. Nuovo sistema di pagamento
- [x] 11.1 Documenta la nuova possibilità di scegliere la priorità del metodo di pagamento durante gli acquisti presso i trader e lo sblocco delle Connections.
- [x] 11.2 Le modalità introdotte comprendono:
- [x] 11.3 Priorità al denaro contante.
- [x] 11.4 Priorità al conto bancario.
- [x] 11.5 Pagamenti misti.
- [?] 11.6 Analizza il funzionamento effettivo del sistema, verificando eventuali limitazioni, requisiti, commissioni o eccezioni.
- [x] 11.7 Aggiorna le pagine relative a:
- [x] 11.8 Trader.
- [x] 11.9 Connections.
- [x] 11.10 Acquisti.
- [x] 11.11 Economia.
- [x] 11.12 Sistema bancario.
- [x] 11.13 Guide e calcolatori eventualmente interessati.
- [x] 11.14 Non modificare arbitrariamente i prezzi degli oggetti se la patch riguarda esclusivamente il metodo di pagamento.

## 12. Damage Zones, filo spinato e nuovi moduli
- [x] 12.1 Analizza la nuova meccanica delle zone che provocano danni ai giocatori, come il filo spinato installato sulle recinzioni.
- [?] 12.2 Individua tutte le nuove Damage Zones presenti nei file del gioco.
- [x] 12.3 Per il filo spinato e gli eventuali nuovi moduli verifica:
- [x] 12.4 Nome.
- [x] 12.5 Immagine.
- [x] 12.6 Descrizione.
- [x] 12.7 Rarità.
- [x] 12.8 Prezzo.
- [x] 12.9 Modalità di ottenimento.
- [x] 12.10 Requisiti di installazione.
- [x] 12.11 Recinzioni compatibili.
- [x] 12.12 Danni inflitti.
- [x] 12.13 Frequenza di applicazione dei danni.
- [x] 12.14 Condizioni di attivazione.
- [?] 12.15 Eventuali immunità o limitazioni.
- [?] 12.16 Eventuali costi di costruzione o manutenzione.
- [x] 12.17 Aggiorna la pagina dell'Abandoned Checkpoint indicando la presenza del filo spinato sulle recinzioni.
- [x] 12.18 Documenta inoltre la possibilità di installare il filo spinato nella propria base attraverso l'apposito modulo.
- [x] 12.19 Integra tutti i nuovi moduli nelle relative categorie e nelle pagine delle strutture compatibili.

## 13. Eviction Right e Decoders
- [x] 13.1 La patch reintroduce la possibilità di ottenere l'Eviction Right tramite Barter, aumentando il numero di Decoders necessari.
- [x] 13.2 Inoltre, il processo di Eviction richiede ora più tempo.
- [?] 13.3 Individua i valori esatti nei file aggiornati del gioco.
- [x] 13.4 Aggiorna:
- [x] 13.5 Pagina dell'Eviction Right.
- [x] 13.6 Pagine dei Decoders.
- [x] 13.7 Barter presso Lenny's Motel, se confermato.
- [x] 13.8 Quantità richieste.
- [x] 13.9 Eventuali altri ingredienti.
- [x] 13.10 Valore economico degli oggetti richiesti.
- [x] 13.11 Eventuale convenienza economica del Barter.
- [x] 13.12 Tempo necessario per completare l'Eviction.
- [x] 13.13 Guide e meccaniche correlate.
- [x] 13.14 Eventuali timer e calcolatori.
- [x] 13.15 Ripristina tutte le relazioni bidirezionali tra gli oggetti coinvolti nel Barter.
- [x] 13.16 Utilizza le icone degli oggetti, i gradienti di rarità e i collegamenti alle rispettive pagine, secondo le convenzioni già presenti nella wiki.

## 14. Nuove regole di resa alle autorità durante un Raid Block
- [x] 14.1 Aggiorna integralmente la documentazione relativa alla resa alle autorità federali, al Raid Block e alle conseguenze sulla base del giocatore.
- [x] 14.2 La nuova meccanica prevede che:
- [x] 14.3 Durante un Raid Block attivo venga visualizzato un avviso specifico quando il giocatore decide di consegnarsi alle autorità.
- [x] 14.4 Se il giocatore si consegna prima della scadenza del Raid Block, il contenuto della sua base possa essere rilasciato come loot.
- [x] 14.5 Il valore di tale contenuto non contribuisca al calcolo del tempo di detenzione.
- [?] 14.6 Verifica nei file del gioco le condizioni esatte, le eventuali eccezioni, i tempi e le modalità di applicazione.
- [x] 14.7 Aggiorna tutte le guide, le descrizioni, le pagine delle meccaniche di gioco e gli eventuali calcolatori del tempo di detenzione.
- [x] 14.8 Distingui chiaramente le regole applicabili durante un Raid Block da quelle applicabili in condizioni normali.
- [x] 14.9 Non trasformare una conseguenza eventuale in una conseguenza garantita se il gioco non lo conferma.

## 15. Restrizioni alla distruzione degli oggetti durante un Raid Block
- [x] 15.1 Documenta la nuova restrizione che impedisce la distruzione degli oggetti di valore presenti nell'inventario durante un Raid Block attivo.
- [x] 15.2 Verifica:
- [x] 15.3 Quali oggetti sono interessati.
- [?] 15.4 Come viene determinato se un oggetto è considerato di valore.
- [?] 15.5 Eventuali soglie economiche.
- [x] 15.6 Eventuali rarità coinvolte.
- [?] 15.7 Eccezioni.
- [x] 15.8 Condizioni di applicazione.
- [x] 15.9 Durata della restrizione.
- [x] 15.10 Aggiorna le guide relative all'inventario, al Raid Block e alle pagine degli oggetti interessati, quando appropriato.
- [x] 15.11 Non presumere che la restrizione si applichi a tutti gli oggetti dell'inventario.

## 16. Modifiche non dettagliate nelle patch notes
- [x] 16.1 Le patch notes citano anche:
- [x] 16.2 Miglioramenti alle finestre dell'interfaccia utente.
- [x] 16.3 Miglioramenti tecnici.
- [x] 16.4 Modifiche minori.
- [x] 16.5 Correzioni di bug.
- [x] 16.6 Effettua un confronto approfondito dei dati della nuova versione con quelli precedentemente estratti.
- [x] 16.7 Cerca eventuali variazioni non esplicitamente descritte, comprese:
- [x] 16.8 Prezzi modificati.
- [x] 16.9 Statistiche modificate.
- [x] 16.10 Nuovi oggetti.
- [x] 16.11 Oggetti rimossi.
- [x] 16.12 Modifiche alle rarità.
- [x] 16.13 Nuove ricette.
- [x] 16.14 Modifiche alle ricette esistenti.
- [x] 16.15 Nuovi Barter.
- [x] 16.16 Modifiche ai Barter.
- [x] 16.17 Nuove Collection.
- [x] 16.18 Modifiche alle Collection.
- [x] 16.19 Nuovi Shipments.
- [x] 16.20 Modifiche agli Shipments.
- [x] 16.21 Tempi di produzione.
- [x] 16.22 Tempi di crescita.
- [x] 16.23 Moduli e potenziamenti.
- [x] 16.24 Modificatori dei veicoli.
- [x] 16.25 Meccaniche economiche.
- [x] 16.26 Descrizioni.
- [x] 16.27 Asset grafici.
- [x] 16.28 Implementa tutte le variazioni confermate che risultano pertinenti alla wiki.
- [x] 16.29 Non tentare di riprodurre nella wiki le modifiche dell'interfaccia del gioco se non comportano un cambiamento rilevante delle informazioni o delle funzionalità documentate.

## 17. Immagini e asset grafici
- [x] 17.1 Importa le immagini originali dei nuovi contenuti dai file aggiornati del gioco, utilizzando i metodi di estrazione già disponibili nel progetto e gli asset accessibili legittimamente.
- [x] 17.2 Mantieni:
- [x] 17.3 Struttura delle directory esistenti.
- [x] 17.4 Convenzioni di denominazione.
- [x] 17.5 Formati già utilizzati.
- [x] 17.6 Qualità delle immagini.
- [x] 17.7 Trasparenza, quando disponibile.
- [x] 17.8 Gradienti di rarità.
- [x] 17.9 Coerenza grafica delle card.
- [x] 17.10 Compatibilità con la ricerca e i filtri.
- [x] 17.11 Ottimizzazione delle dimensioni dei file.
- [x] 17.12 Verifica che tutte le nuove immagini vengano caricate correttamente.
- [x] 17.13 Non sostituire immagini esistenti con immagini generiche o meno accurate.
- [x] 17.14 Qualora un'immagine originale non sia reperibile, registra la mancanza nel report finale senza inventare un asset presentandolo come originale del gioco.

## 18. Traduzioni IT, EN e RU
- [x] 18.1 Tutti i nuovi contenuti e tutte le modifiche devono essere disponibili nelle tre lingue già supportate dalla wiki:
- [x] 18.2 Italiano.
- [x] 18.3 Inglese.
- [x] 18.4 Russo.
- [x] 18.5 Utilizza il sistema di internazionalizzazione YAML già implementato.
- [x] 18.6 Aggiorna tutte le chiavi necessarie, comprese:
- [x] 18.7 Nomi.
- [x] 18.8 Descrizioni.
- [x] 18.9 Titoli.
- [x] 18.10 Etichette.
- [x] 18.11 Tabelle.
- [x] 18.12 Filtri.
- [x] 18.13 Tooltip.
- [x] 18.14 Messaggi informativi.
- [x] 18.15 Avvisi.
- [x] 18.16 Calcolatori.
- [x] 18.17 Guide.
- [x] 18.18 Nuove meccaniche.
- [x] 18.19 Mantieni i nomi ufficiali del gioco dove appropriato.
- [x] 18.20 Verifica che non esistano chiavi mancanti, testi non tradotti, fallback involontari o riferimenti obsoleti.

## 19. Aggiornamento delle funzionalità interattive
- [x] 19.1 Verifica l'impatto dell'aggiornamento su tutte le funzionalità già implementate nella wiki, comprese:
- [x] 19.2 Compare Vehicles.
- [x] 19.3 Calcolatori dei potenziamenti.
- [x] 19.4 Tabelle economiche.
- [x] 19.5 Calcolo dei profitti.
- [x] 19.6 Notoriety.
- [x] 19.7 Collection.
- [x] 19.8 Barter.
- [x] 19.9 Shipments.
- [x] 19.10 Cargo Workbench.
- [x] 19.11 Plants.
- [x] 19.12 Production.
- [x] 19.13 Timer.
- [x] 19.14 Configurazioni dei moduli.
- [x] 19.15 Preferiti.
- [x] 19.16 Ricerca globale.
- [x] 19.17 Filtri.
- [x] 19.18 Impostazioni.
- [x] 19.19 Persistenza dei dati locali.
- [x] 19.20 Aggiorna le funzionalità effettivamente interessate dai nuovi dati.
- [x] 19.21 Preserva le configurazioni salvate dagli utenti e il comportamento dei timer già avviati, secondo le logiche di persistenza esistenti.
- [x] 19.22 Non introdurre regressioni nelle funzionalità sviluppate durante i precedenti goal.

## 20. Sezione dedicata all'aggiornamento
- [x] 20.1 Implementa una pagina dedicata al Christmas Update, oppure integra l'aggiornamento in un eventuale sistema di Patch Notes o Changelog già presente nella wiki.
- [x] 20.2 La pagina deve includere:
- [x] 20.3 Panoramica dell'aggiornamento.
- [x] 20.4 Nuovi oggetti.
- [x] 20.5 Nuovi cargo.
- [x] 20.6 Gift Boxes.
- [x] 20.7 Nuove skin.
- [x] 20.8 Nuovi moduli.
- [x] 20.9 Modifiche ai veicoli.
- [x] 20.10 Bilanciamenti.
- [x] 20.11 Nuove meccaniche.
- [x] 20.12 Modifiche economiche.
- [x] 20.13 Modifiche relative al Raid Block.
- [x] 20.14 Collegamenti diretti alle pagine dei contenuti interessati.
- [x] 20.15 Utilizza le icone degli oggetti e i gradienti di rarità già presenti nella wiki.
- [x] 20.16 Distingui le informazioni ufficialmente riportate nelle patch notes dalle ulteriori modifiche individuate e confermate tramite l'analisi dei file di gioco.
- [x] 20.17 Mantieni questa sezione coerente con lo stile grafico generale della ROB RUN Wiki, senza modificare arbitrariamente il tema globale del sito.

## 21. Gestione persistente del goal
- [x] 21.1 Prima di iniziare l'implementazione crea una checklist dettagliata e persistente di tutti i requisiti.
- [x] 21.2 Conserva una copia integrale e immutabile di questo obiettivo in un file dedicato, ad esempio:
- [x] 21.3 `christmas-update-objective.md`
- [x] 21.4 Non sovrascrivere eventuali file obiettivo relativi ai goal precedenti.
- [x] 21.5 Aggiorna `PROGRESS.md` durante tutte le fasi del lavoro, preservando lo storico delle implementazioni precedenti.
- [x] 21.6 Registra:
- [x] 21.7 Attività completate.
- [x] 21.8 Attività in corso.
- [x] 21.9 Attività ancora da completare.
- [x] 21.10 File modificati.
- [x] 21.11 Dati verificati.
- [x] 21.12 Nuovi contenuti individuati.
- [x] 21.13 Problemi riscontrati.
- [x] 21.14 Test effettuati.
- [x] 21.15 Risultati dei test.
- [x] 21.16 Informazioni non verificabili.
- [x] 21.17 Prossimo passaggio da eseguire.
- [x] 21.18 La documentazione deve permettere di riprendere correttamente il lavoro anche dopo interruzioni, esaurimento dei crediti o riavvii della sessione Codex.
- [x] 21.19 In caso di ripresa automatica, rileggi lo stato effettivo della repository, la checklist, PROGRESS.md e il file obiettivo prima di continuare.
- [x] 21.20 Non ripetere attività già completate e verificate, salvo necessità di controllo o correzione.

## 22. Test e controllo qualità
- [x] 22.1 Prima di considerare completato il goal, esegui tutti i test pertinenti già disponibili nel progetto e aggiungi nuovi test per le funzionalità introdotte.
- [x] 22.2 Verifica almeno:
- [x] 22.3 Correttezza dei dati.
- [x] 22.4 Integrità del database.
- [x] 22.5 Assenza di identificativi duplicati.
- [x] 22.6 Integrità delle relazioni tra oggetti.
- [x] 22.7 Correttezza dei prezzi.
- [x] 22.8 Correttezza dei calcoli.
- [x] 22.9 Funzionamento delle ricerche.
- [x] 22.10 Funzionamento dei filtri.
- [x] 22.11 Funzionamento dei calcolatori.
- [x] 22.12 Funzionamento delle tabelle.
- [x] 22.13 Funzionamento dei timer.
- [x] 22.14 Collegamenti interni.
- [x] 22.15 Caricamento delle immagini.
- [x] 22.16 Traduzioni IT, EN e RU.
- [x] 22.17 Persistenza delle configurazioni.
- [x] 22.18 Compatibilità desktop e mobile.
- [x] 22.19 Assenza di errori nella console del browser.
- [x] 22.20 Assenza di regressioni.
- [x] 22.21 Esegui anche controlli grafici tramite browser, utilizzando gli strumenti di QA visiva già presenti o disponibili nel progetto.
- [x] 22.22 Verifica le nuove pagine in tutte e tre le lingue, prestando attenzione a testi troppo lunghi, sovrapposizioni, elementi tagliati, immagini mancanti, problemi di responsive design e incoerenze grafiche.
- [x] 22.23 Correggi i problemi riscontrati prima di concludere.

## 23. Condizioni di completamento
- [x] 23.1 Non considerare completato il goal soltanto perché sono stati aggiunti i nuovi oggetti o perché il sito compila correttamente.
- [x] 23.2 Il goal può essere considerato completato esclusivamente dopo aver:
- [x] 23.3 Analizzato i file aggiornati del gioco.
- [x] 23.4 Confrontato i dati con la versione precedente della wiki.
- [x] 23.5 Analizzato ogni singolo punto delle patch notes.
- [x] 23.6 Implementato tutti i nuovi contenuti verificabili.
- [x] 23.7 Aggiornato tutti i contenuti esistenti interessati.
- [x] 23.8 Aggiornato le funzionalità interattive correlate.
- [x] 23.9 Importato gli asset disponibili.
- [x] 23.10 Completato le traduzioni.
- [x] 23.11 Eseguito i test funzionali.
- [x] 23.12 Eseguito i controlli grafici.
- [x] 23.13 Corretto i problemi riscontrati.
- [x] 23.14 Riletto integralmente questo obiettivo.
- [x] 23.15 Verificato ogni requisito della checklist.
- [x] 23.16 Documentato eventuali informazioni non verificabili.
- [x] 23.17 Preparato il report finale.
- [x] 23.18 Le informazioni non verificabili devono essere esplicitamente documentate e non inventate per soddisfare artificialmente un requisito.
- [x] 23.19 Procedi autonomamente attraverso tutte le fasi senza richiedere conferme intermedie non necessarie.
- [x] 23.20 Fermati e richiedi chiarimenti soltanto in presenza di impedimenti effettivi, operazioni distruttive, informazioni indispensabili non reperibili o decisioni che richiedono necessariamente la mia autorizzazione.

## 24. Report finale
- [x] 24.1 Al termine restituisci un report completo contenente:
- [x] 24.2 Versione del gioco analizzata, se identificabile.
- [x] 24.3 Numero di nuovi oggetti aggiunti.
- [x] 24.4 Numero di nuovi cargo aggiunti.
- [x] 24.5 Numero di nuovi contenitori apribili.
- [x] 24.6 Numero di nuove skin.
- [x] 24.7 Numero di nuovi moduli.
- [x] 24.8 Numero di immagini importate.
- [x] 24.9 Numero di oggetti esistenti aggiornati.
- [x] 24.10 Elenco delle nuove meccaniche documentate.
- [x] 24.11 Elenco dei bilanciamenti individuati.
- [x] 24.12 Elenco delle modifiche non riportate esplicitamente nelle patch notes.
- [x] 24.13 Funzionalità interattive aggiornate.
- [x] 24.14 Nuove pagine create.
- [x] 24.15 Pagine esistenti modificate.
- [x] 24.16 Risultati dei test.
- [x] 24.17 Risultati della QA visiva.
- [x] 24.18 Eventuali informazioni mancanti o non verificabili.
- [x] 24.19 Stato finale della checklist.
- [x] 24.20 Stato finale di Git.
- [x] 24.21 Includi una tabella di verifica che riporti ogni singolo punto delle patch notes ufficiali, indicando lo stato di implementazione, le sezioni della wiki interessate e le fonti utilizzate per confermare i dati.
- [x] 24.22 Non effettuare commit, push, merge, pull request o deploy.

## 25. PATCH NOTES UFFICIALI — FONTE ORIGINALE INTEGRALE
- [x] 25.1 Right now, our team's top priority is ROB RUN's stability and improvement. However, to set a festive mood, we've decided to release a small Christmas update.
- [x] 25.2 Locations now feature Christmas decorations as well as new types of cargo that look like gift boxes.
- [x] 25.3 Added a new holiday-themed skin pack.
- [x] 25.4 New openable gift boxes can now drop as loot. Inside, you can find both common and highly valuable items.
- [x] 25.5 Added several new loot items (including those that can be opened in your inventory) of higher rarity.
- [x] 25.6 During the Valuable Cargo city event, there is now a chance to obtain extremely valuable cargo instead of regular cargo.
- [x] 25.7 Added random placements of decorative vehicles to the city on a trial basis.
- [x] 25.8 The number of player seats in the standard police car has been reduced from four to two.
- [x] 25.9 Adjusted the movement speed of characters carrying certain consumables, including medicine, armor plates, and grenades.
- [x] 25.10 Now, when making purchases from a trader or unlocking connections, you can choose how to pay first — with cash or from your bank account. Mixed payment options are also available.
- [x] 25.11 Added damage zones to the game, such as barbed wire on fences. At the abandoned checkpoint, the barbed wire has already been installed on the fence, but to place it at your base, you need the appropriate fence module.
- [x] 25.12 The Eviction Right can now be bartered again, but you will need more decoders to get it. The eviction process itself now takes longer.
- [x] 25.13 Changed the rules regarding surrendering to the feds. Now, when you turn yourself in while your base has an active raid block, a separate warning message will appear. If you surrender before your raid block expires, the contents of your base may be dropped as loot, and their value will not count toward your jail time.
- [x] 25.14 Added a restriction to prevent the destruction of valuable inventory items during an active raid block.
- [x] 25.15 Made some of the UI windows more user-friendly.
- [x] 25.16 Implemented a number of technical improvements.
- [x] 25.17 Made other various minor changes and fixes.
- [x] 25.18 Inizia dall'analisi preliminare della repository e dei file aggiornati del gioco, quindi procedi autonomamente fino al completamento integrale dell'obiettivo.

## 26. Aggiornamento Shipments richiesto dal proprietario
- [x] 26.1 Posizioni e archi dei due moduli nel ramo Construction come nella cattura 0.7.4.4084.
- [x] 26.2 Barbed Wire Uncommon ed Electrified Barbed Wire Epic.
- [x] 26.3 Sfondi di rarità per tutti i nuovi oggetti e Cargo documentati.
- [x] 26.4 Verifica del piano, dei filtri e della compatibilità con il resto del grafo.

## 27. Relazioni richieste dal proprietario
- [x] 27.1 La scheda Decoder Epic mostra l’impiego nello scambio per Eviction Right.
- [x] 27.2 La scheda Eviction Right mostra lo scambio completo con quantità, icone, rarità e collegamenti.
