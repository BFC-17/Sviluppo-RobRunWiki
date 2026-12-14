# GOAL — Rob Run Wiki & Interactive Game Database

Agisci come un Senior Full Stack Developer, UI/UX Designer, Game Data Analyst e ricercatore specializzato in videogiochi.

Il tuo obiettivo è progettare, sviluppare e popolare una Wiki completa, professionale, interattiva e costantemente aggiornabile dedicata al videogioco per PC **Rob Run**.

La Wiki dovrà diventare il principale punto di riferimento per i giocatori, integrando un database completo degli elementi di gioco, guide, strumenti interattivi, comparatori e un avanzato sistema di analisi economica.

## 1. Ricerca e raccolta delle informazioni

Ricerca tutte le informazioni disponibili attraverso:

- Siti ufficiali.
- Community Discord pubblicamente accessibili.
- Steam e relative discussioni.
- Reddit.
- YouTube e gameplay.
- Guide della community.
- Patch notes e changelog.
- Screenshot e contenuti effettivi del gioco.
- Eventuali Wiki esistenti.

Verifica l'identità esatta del videogioco prima di iniziare la raccolta dei dati.

Incrocia le informazioni provenienti da più fonti per verificarne l'attendibilità.

Non inventare statistiche, prezzi, percentuali, livelli di Notoriety, oggetti o meccaniche di gioco.

## 2. Categorie principali

### Items — Oggetti e materiali

Crea un database completo contenente:

- Nome originale.
- Immagine autentica.
- Categoria e sottocategoria.
- Descrizione.
- Rarità.
- Prezzo di acquisto.
- Prezzo base di vendita.
- Prezzo di vendita per ogni livello di Notoriety applicabile.
- Peso e dimensioni nell'inventario.
- Modalità di ottenimento.
- Luoghi di spawn.
- Possibili utilizzi.
- Tavoli compatibili.
- Collection compatibili.
- Quantità richieste nelle diverse Collection.
- Eventuali Cargo associati.
- Fonte delle informazioni.

Ogni scheda dovrà permettere al giocatore di capire se convenga vendere immediatamente l'oggetto oppure conservarlo per una Collection o un'altra attività.

### Locations — Luoghi e mappa

- Tutte le località visitabili.
- Punti di interesse.
- Negozi e commercianti.
- Zone di loot.
- Luoghi di spawn degli oggetti.
- Zone ad alto rischio.
- Luoghi di produzione e vendita.
- Mappa interattiva con filtri, qualora siano disponibili dati geografici attendibili.

### Tables — Tavoli e postazioni

- Elenco completo dei tavoli.
- Immagini.
- Prezzi di acquisto.
- Funzionamento.
- Materiali richiesti.
- Oggetti compatibili.
- Prodotti ottenibili.
- Capacità produttiva.
- Tempi di lavorazione.
- Potenziamenti.
- Costi operativi.
- Redditività delle lavorazioni virtuali.

### Vehicles — Veicoli

- Elenco completo dei veicoli.
- Immagini.
- Prezzo.
- Velocità massima.
- Accelerazione.
- Resistenza.
- Maneggevolezza.
- Capacità di carico.
- Numero di posti.
- Modalità di ottenimento.
- Vantaggi e svantaggi.
- Comparatore interattivo.

### Vehicle Upgrades — Potenziamenti

- Tutti i potenziamenti disponibili.
- Immagini.
- Prezzi.
- Livelli di potenziamento.
- Compatibilità.
- Incrementi effettivi delle prestazioni.
- Differenze tra configurazione originale e potenziata.
- Costo complessivo delle configurazioni.
- Rapporto tra costo e incremento delle prestazioni.

### Weapons — Armi

- Armi da fuoco.
- Armi da mischia.
- Munizioni.
- Accessori.
- Immagini.
- Danno.
- Cadenza di fuoco.
- Precisione.
- Rinculo.
- Capacità del caricatore.
- Tempo di ricarica.
- Prezzo.
- Modalità di ottenimento.
- Comparatore delle statistiche.

### Armor — Armature

- Elmetti.
- Giubbotti antiproiettile.
- Armature.
- Altre protezioni.
- Immagini.
- Livello di protezione.
- Durabilità.
- Prezzo.
- Eventuali penalità al movimento.
- Comparatore interattivo.

### Equipment — Dotazioni

- Zaini.
- Strumenti.
- Consumabili.
- Equipaggiamenti tattici.
- Oggetti curativi.
- Accessori.
- Immagini.
- Capacità di trasporto.
- Effetti e modalità di utilizzo.

### Plants & Farming — Piante e coltivazione

Per ogni tipologia di pianta indica:

- Immagini.
- Prezzo dei semi.
- Requisiti di coltivazione.
- Fasi di crescita.
- Durata di ciascuna fase.
- Tempo complessivo di crescita.
- Quantità ottenibile per raccolto.
- Valore base del raccolto.
- Modificatori della velocità di crescita.
- Prezzi di vendita per livello di Notoriety.
- Costi di produzione.
- Profitto netto per ciclo.
- Profitto netto per ora di gioco.

Implementa timer persistenti e calcolatori interattivi per stimare produzione, tempi e profitti.

### Meth Production — Produzione virtuale

Documenta esclusivamente le meccaniche virtuali implementate all'interno di Rob Run, senza utilizzare informazioni sulla produzione reale.

Includi:

- Postazioni virtuali necessarie.
- Oggetti virtuali richiesti.
- Costi in valuta di gioco.
- Fasi della lavorazione previste dal gioco.
- Tempistiche di sviluppo e produzione.
- Quantità prodotte.
- Eventuali livelli qualitativi.
- Valore base di vendita.
- Valore di vendita per livello di Notoriety.
- Profitto netto per ciclo.
- Profitto netto per ora di gioco.
- Eventuali potenziamenti e modificatori.

Implementa timer e calcolatori dedicati alle meccaniche virtuali.

## 3. Collection Table — Database e analisi economica

Realizza una sezione particolarmente approfondita dedicata alle Collection e al funzionamento della Collection Table.

Per ogni Collection indica:

- Nome.
- Immagine.
- Descrizione.
- Lista completa degli oggetti utilizzabili.
- Immagine di ogni oggetto.
- Quantità richieste.
- Rarità.
- Luoghi e modalità di ottenimento.
- Eventuali oggetti alternativi compatibili.
- Prezzo unitario di vendita di ciascun oggetto.
- Valore totale di ciascun tipo di oggetto.
- Valore complessivo degli oggetti richiesti.
- Ricompensa finale della Collection.
- Profit.
- Profit Percentage.
- Eventuali requisiti aggiuntivi.

### 3.1 Collection Profit

Introduci un indicatore denominato **Profit**, che rappresenti il vantaggio economico derivante dal completamento della Collection rispetto alla vendita separata degli oggetti utilizzati.

Formula:

`Total Item Value = SUM(Item Sell Price × Required Quantity)`

`Collection Profit = Collection Reward − Total Item Value`

`Profit Percentage = (Collection Profit / Total Item Value) × 100`

Includi eventuali commissioni o costi aggiuntivi previsti dal gioco.

Il valore Profit deve rappresentare il vantaggio economico rispetto alla vendita individuale, indipendentemente dal fatto che gli oggetti siano stati acquistati oppure ottenuti gratuitamente tramite loot.

Esempio puramente dimostrativo:

- Item A: $5.000 × 2 = $10.000.
- Item B: $12.000 × 1 = $12.000.
- Item C: $2.000 × 3 = $6.000.
- Total Item Value: $28.000.
- Collection Reward: $45.000.
- Collection Profit: +$17.000.
- Profit Percentage: +60,71%.

Non utilizzare questi valori come statistiche reali del gioco.

### 3.2 Integrazione con la Notoriety

Il profitto delle Collection deve essere calcolato anche in relazione ai livelli di Notoriety.

Se la Notoriety modifica il valore di vendita individuale degli oggetti, aggiorna automaticamente il costo opportunità del completamento della Collection.

Verifica separatamente se la Notoriety modifica anche la ricompensa della Collection.

Non applicare automaticamente lo stesso moltiplicatore agli oggetti e alle Collection senza aver verificato le effettive meccaniche di gioco.

Per ogni Collection genera una tabella con:

- Notoriety Level.
- Item Sell Multiplier.
- Total Item Sell Value.
- Collection Reward.
- Collection Profit.
- Profit Percentage.
- Recommended Action.

L'ultima colonna dovrà indicare dinamicamente:

- Complete Collection.
- Sell Items Individually.
- Same Value.

Una Collection potrebbe risultare conveniente a un determinato livello di Notoriety e sconveniente a un livello superiore. Il sistema deve essere in grado di evidenziare automaticamente questa differenza.

### 3.3 Collection Tracker

Implementa un sistema interattivo che consenta al giocatore di:

- Contrassegnare gli oggetti posseduti.
- Inserire le quantità possedute.
- Visualizzare la percentuale di completamento.
- Identificare gli oggetti mancanti.
- Visualizzare il valore degli oggetti già posseduti.
- Visualizzare il valore degli oggetti mancanti.
- Salvare localmente i progressi.
- Visualizzare la ricompensa finale.
- Calcolare il profitto della Collection.
- Selezionare eventuali oggetti alternativi, quando consentito.
- Identificare la combinazione di oggetti compatibili economicamente più conveniente.
- Individuare gli oggetti condivisi tra più Collection.

Implementa inoltre una ricerca inversa: selezionando un oggetto, il giocatore deve poter visualizzare tutte le Collection in cui può essere utilizzato.

### 3.4 Collection Ranking

Crea una tabella generale di tutte le Collection, ordinabile e filtrabile per:

- Nome.
- Numero di oggetti richiesti.
- Valore degli oggetti.
- Ricompensa finale.
- Profit.
- Profit Percentage.
- Difficoltà di completamento, se determinabile.
- Percentuale di completamento personale.
- Livello di Notoriety selezionato.

Utilizza indicatori cromatici:

- Verde: vantaggio economico positivo.
- Rosso: vantaggio economico negativo.
- Grigio: valore neutro.
- Giallo: informazioni incomplete o non verificate.

## 4. Notoriety System — Sistema economico centralizzato

Realizza una sezione dedicata esclusivamente alla Notoriety e ai suoi effetti sull'economia del gioco.

Ricerca e documenta:

- Tutti i livelli di Notoriety.
- Nomi originali dei livelli.
- Requisiti per raggiungerli.
- Soglie di progressione.
- Percentuali di vendita associate.
- Moltiplicatori.
- Eventuali penalità.
- Attività influenzate.
- Oggetti influenzati.
- Cargo influenzati.
- Collection eventualmente influenzate.
- Eventuali limiti o eccezioni.

Crea un sistema centralizzato per gestire tutti i moltiplicatori economici.

Non inserire manualmente le percentuali all'interno delle singole pagine: tutti i componenti devono recuperarle dalla medesima fonte dati.

### 4.1 Global Notoriety Selector

Inserisci nella barra di navigazione principale un selettore globale del livello di Notoriety.

Quando il giocatore modifica questo valore, aggiorna automaticamente tutte le informazioni economiche della Wiki:

- Prezzi di vendita degli oggetti.
- Prezzi di vendita dei Cargo.
- Ricompense delle Collection, se applicabile.
- Profitti delle Collection.
- Valori dei raccolti.
- Redditività delle lavorazioni virtuali.
- Guadagni orari.
- Classifiche delle attività economiche.

Salva il livello selezionato in LocalStorage, mantenendolo anche dopo la chiusura del browser.

Consenti al giocatore di scegliere tra:

- Visualizzazione relativa alla propria Notoriety.
- Visualizzazione comparativa di tutti i livelli.

## 5. Tabelle di vendita e profitto per Notoriety

In tutte le pagine, schede, tabelle e sezioni che mostrano oggetti vendibili individualmente oppure Cargo, implementa obbligatoriamente una tabella comparativa dei valori economici per tutti i livelli di Notoriety.

Non limitare questa funzionalità alla pagina generale della Notoriety.

Ogni tabella deve includere, ove applicabile:

| Notoriety Level | Sell Modifier | Base Sell Price | Final Sell Price | Additional Revenue | Acquisition Cost | Net Profit |
|---|---|---|---|---|---|---|

Definizioni:

- **Notoriety Level:** livello di Notoriety.
- **Sell Modifier:** modificatore percentuale del prezzo.
- **Base Sell Price:** prezzo base di vendita.
- **Final Sell Price:** prezzo effettivo di vendita.
- **Additional Revenue:** differenza rispetto al prezzo base.
- **Acquisition Cost:** costo di acquisizione o produzione.
- **Net Profit:** prezzo finale sottratti i costi sostenuti.

Formule, da adattare alle effettive meccaniche del gioco:

`Final Sell Price = Base Sell Price × Notoriety Multiplier`

`Additional Revenue = Final Sell Price − Base Sell Price`

`Net Profit = Final Sell Price − Total Cost`

`Profit Percentage = (Net Profit / Total Cost) × 100`

Non calcolare percentuali di rendimento quando il denominatore è zero. Utilizza un valore N/A quando necessario.

Gestisci correttamente eventuali regole di arrotondamento, commissioni, percentuali negative, modificatori specifici per venditore e altri fattori verificati.

### 5.1 Funzionalità delle tabelle

Tutte le tabelle economiche devono consentire:

- Ordinamento delle colonne.
- Comparazione tra livelli di Notoriety.
- Evidenziazione del livello attualmente selezionato.
- Inserimento della quantità di oggetti.
- Inserimento facoltativo del costo di acquisizione.
- Calcolo automatico del ricavo totale.
- Calcolo automatico del profitto netto.
- Visualizzazione dell'incremento rispetto alla Notoriety base.
- Visualizzazione dell'incremento rispetto al livello precedente.

Non confondere il ricavo lordo con il profitto netto.

Se i costi non sono disponibili, mostra il ricavo e contrassegna il profitto netto come non determinabile, salvo inserimento manuale.

## 6. Cargo — Database e redditività

Realizza una categoria dedicata a tutti i Cargo presenti nel gioco.

Per ogni Cargo indica:

- Nome.
- Immagine.
- Tipologia.
- Oggetti eventualmente contenuti.
- Quantità.
- Modalità di acquisizione.
- Costo di acquisizione.
- Luoghi di acquisto e vendita.
- Capacità di carico richiesta.
- Veicoli compatibili.
- Requisiti.
- Valore base di vendita.
- Valore di vendita per ogni livello di Notoriety.
- Guadagno lordo.
- Profitto netto.
- Profit Percentage.
- Tempo medio necessario per completare l'attività, se verificabile.
- Profitto per ora di gioco.

Integra una tabella completa dei prezzi e dei profitti per ogni livello di Notoriety.

### 6.1 Cargo Calculator

Implementa un calcolatore interattivo con:

- Selezione del Cargo.
- Selezione della quantità.
- Selezione del veicolo.
- Capacità di carico disponibile.
- Livello di Notoriety.
- Costo di acquisizione.
- Eventuali costi operativi.
- Ricavo finale.
- Profitto netto.
- Profitto per viaggio.
- Profitto orario.
- Numero di viaggi necessari per raggiungere un obiettivo economico.

Permetti il confronto tra Cargo diversi per identificare quello più redditizio in base al veicolo e al livello di Notoriety del giocatore.

## 7. Economy Dashboard — Analisi economica

Crea una dashboard generale dedicata all'economia di Rob Run.

Integra:

- Classifica delle Collection più redditizie.
- Classifica dei Cargo più redditizi.
- Classifica degli oggetti con maggiore valore di vendita.
- Classifica delle coltivazioni per profitto orario.
- Classifica delle lavorazioni virtuali per profitto orario.
- Confronto tra attività economiche.
- Investimento iniziale richiesto.
- Tempo di recupero dell'investimento.
- Return on Investment.
- Guadagno netto orario.
- Influenza della Notoriety sulla redditività.

Tutte le classifiche devono aggiornarsi automaticamente in base al livello di Notoriety selezionato.

Distingui sempre tra dati verificati, stime e informazioni mancanti.

## 8. Immagini e risorse grafiche

Ogni elemento catalogato dovrà essere accompagnato, ove possibile, da un'immagine autentica corrispondente al suo aspetto nel videogioco.

Privilegia screenshot, risorse ufficiali e immagini il cui utilizzo sia consentito.

Le immagini dovranno essere:

- Nitide e riconoscibili.
- Coerenti con l'aspetto originale.
- Ottimizzate per il caricamento web.
- Organizzate per categoria.
- Accompagnate dall'indicazione della fonte.

Non utilizzare immagini generate artificialmente per rappresentare oggetti effettivamente presenti nel gioco.

In assenza di immagini autentiche, utilizza placeholder chiaramente identificabili.

## 9. Design e interfaccia grafica

Realizza un'interfaccia moderna, ispirata alle Wiki di Escape from Tarkov, Rust e ai database videoludici professionali.

Caratteristiche:

- Dark mode predefinita.
- Identità grafica coerente con Rob Run.
- Menu laterale di navigazione.
- Homepage con accesso rapido alle categorie.
- Barra di ricerca globale con suggerimenti automatici.
- Global Notoriety Selector.
- Schede degli oggetti con immagini e statistiche.
- Tabelle ordinabili.
- Filtri avanzati.
- Breadcrumb.
- Layout responsive.
- Collegamenti tra elementi correlati.
- Indicatori cromatici per rarità, qualità e profitto.
- Grafici per confrontare redditività e statistiche.
- Animazioni leggere e funzionali.
- Tooltip esplicativi per statistiche e formule.

Evita un'interfaccia generica da template.

Le tabelle economiche devono essere facilmente leggibili anche durante una sessione di gioco.

## 10. Strumenti interattivi

Implementa, quando i dati disponibili lo consentono:

- Weapon Comparator.
- Vehicle Comparator.
- Armor Comparator.
- Collection Tracker.
- Collection Profit Calculator.
- Notoriety Profit Calculator.
- Cargo Calculator.
- Farming Calculator.
- Calcolatore dei profitti delle lavorazioni virtuali.
- Production Timers.
- Farming Timers.
- Database degli oggetti.
- Mappa interattiva.
- Sistema di preferiti.
- Cronologia degli aggiornamenti.
- Economy Dashboard.

I timer devono mantenere il proprio stato dopo l'aggiornamento della pagina.

I dati personali, i preferiti, la Notoriety selezionata e i progressi delle Collection devono essere persistenti.

## 11. Architettura tecnica

Se il repository è vuoto, utilizza preferibilmente:

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Shadcn/UI.
- Lucide Icons.
- SQLite o dati strutturati facilmente aggiornabili.
- LocalStorage per i progressi personali.

Se esiste già un progetto, analizzane l'architettura e preserva le funzionalità esistenti.

Separa completamente i dati dall'interfaccia grafica.

Prevedi entità dedicate a:

- Items.
- Locations.
- Tables.
- Vehicles.
- Vehicle Upgrades.
- Weapons.
- Armor.
- Equipment.
- Plants.
- Production.
- Collections.
- Collection Requirements.
- Cargo.
- Notoriety Levels.
- Economic Modifiers.
- Vendors.
- Sources.
- Game Versions.

Assegna identificativi univoci e crea relazioni tra le entità.

Ogni record deve contenere, ove applicabile:

- ID.
- Nome.
- Categoria.
- Descrizione.
- Immagine.
- Statistiche.
- Prezzi.
- Relazioni.
- Fonti.
- Versione del gioco.
- Data dell'ultima verifica.
- Stato di attendibilità.

### 11.1 Centralized Economy Engine

Implementa un motore economico centralizzato e riutilizzabile per tutti i calcoli.

Il motore deve gestire:

- Prezzi base.
- Moltiplicatori della Notoriety.
- Prezzi specifici dei venditori.
- Quantità.
- Costi di acquisizione.
- Costi operativi.
- Ricavi.
- Profitti.
- Margini.
- ROI.
- Costo opportunità.
- Ricompense delle Collection.
- Redditività dei Cargo.
- Arrotondamenti.

Evita la duplicazione delle formule nei singoli componenti.

Una modifica alla percentuale di vendita di un livello di Notoriety deve aggiornare automaticamente tutte le sezioni della Wiki.

Scrivi test unitari dedicati alle formule economiche, verificando anche valori nulli, costi assenti, profitti negativi, quantità multiple e modificatori differenti.

## 12. Lingua e localizzazione

Utilizza l'italiano come lingua principale delle descrizioni e dell'interfaccia, mantenendo i nomi originali inglesi degli elementi di gioco.

Mantieni in inglese le principali denominazioni economiche, come:

- Profit.
- Net Profit.
- Sell Price.
- Base Value.
- Collection Reward.
- Notoriety.
- ROI.

Fornisci tooltip in italiano per chiarirne il significato.

Predisponi l'architettura per una futura versione completamente in inglese.

## 13. Attendibilità delle informazioni

Classifica le informazioni secondo quattro stati:

- Verified.
- Community Reported.
- Unverified.
- Outdated.

Indica sempre, quando disponibile, la fonte e la versione del gioco.

Non presentare dati dimostrativi come informazioni effettive.

Se mancano informazioni necessarie per un calcolo, visualizza N/A anziché inventare valori.

Qualora una fonte non sia accessibile, documenta il limite e prosegui con le altre attività.

## 14. Modalità operativa

Lavora autonomamente e in maniera iterativa:

1. Analizza il videogioco e le fonti disponibili.
2. Verifica l'identità del gioco e dei canali ufficiali.
3. Definisci l'architettura.
4. Crea il database.
5. Sviluppa l'interfaccia.
6. Raccogli e organizza le informazioni.
7. Integra immagini e risorse grafiche.
8. Popola progressivamente le categorie.
9. Implementa il Centralized Economy Engine.
10. Implementa il sistema globale della Notoriety.
11. Implementa Collection Tracker e Cargo Calculator.
12. Implementa gli altri strumenti interattivi.
13. Verifica le formule economiche.
14. Esegui test funzionali e di navigazione.
15. Correggi bug e ottimizza le prestazioni.
16. Documenta le informazioni mancanti.

Mantieni aggiornati:

- `README.md` — Documentazione generale.
- `AGENTS.md` — Istruzioni operative per gli agenti AI.
- `TODO.md` — Attività da completare.
- `PROGRESS.md` — Stato di avanzamento.
- `SOURCES.md` — Fonti utilizzate.
- `MISSING_DATA.md` — Informazioni mancanti.
- `CHANGELOG.md` — Cronologia delle modifiche.
- `ECONOMY.md` — Formule economiche, moltiplicatori e regole di calcolo.

Non interrompere lo sviluppo a causa della mancanza di singole informazioni.

Completa tutte le attività possibili e registra le lacune.

## 15. Obiettivo finale e criteri di completamento

Il risultato finale deve essere una Wiki realmente navigabile, funzionante, documentata, visivamente curata e ricca di informazioni verificate.

La Wiki non deve essere soltanto un'enciclopedia, ma anche uno strumento decisionale che consenta al giocatore di individuare le attività più redditizie.

Il giocatore deve poter determinare rapidamente:

- Quanto vale un oggetto.
- Dove ottenerlo.
- In quali Collection è utilizzabile.
- Se convenga venderlo o conservarlo.
- Quale Collection garantisca il maggiore profitto.
- Quale Cargo sia più redditizio.
- Come la Notoriety influenzi i prezzi.
- Quanto possa guadagnare per ora di gioco.
- Quali investimenti virtuali risultino più convenienti.

Non limitarti a produrre un piano, una demo grafica o una homepage statica.

Implementa concretamente il progetto, crea i file, scrivi il codice, raccogli i dati ed esegui i test.

Considera completato l'obiettivo soltanto quando tutte le categorie sono state implementate, gli strumenti interattivi funzionano, i calcoli economici sono coerenti e le eventuali informazioni mancanti sono state chiaramente documentate.

Privilegia accuratezza, completezza, usabilità, qualità del codice e manutenibilità rispetto alla velocità di esecuzione.