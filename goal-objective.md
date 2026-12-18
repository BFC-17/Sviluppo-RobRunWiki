# ROB RUN WIKI — FEATURE IMPROVEMENTS & UX REFACTORING

## 0. OBIETTIVO GENERALE

Dobbiamo implementare una serie di miglioramenti funzionali, grafici
e architetturali all'interno della Wiki di Rob Run.

L'obiettivo è rendere l'applicazione:

- Multilingua.
- Più intuitiva e accessibile.
- Graficamente più curata.
- Accurata rispetto alle meccaniche attuali del gioco.
- Personalizzabile dall'utente.
- Capace di mantenere le configurazioni tra sessioni differenti.
- Facilmente manutenibile ed estendibile in futuro.

Agisci come Senior Software Engineer, Frontend Developer e UX/UI Designer.

Prima di iniziare, analizza l'intero progetto, la sua architettura,
le dipendenze, la gestione dello stato, le sorgenti dati e i componenti
già disponibili.

Rispetta lo stack tecnologico esistente e mantieni la coerenza grafica
con il resto dell'applicazione.

Evita riscritture complete quando sono sufficienti interventi mirati.
Riutilizza i componenti esistenti dove possibile.

Non introdurre dati inventati, placeholder o meccaniche di gioco
non verificate.

---

## 1. GESTIONE GIT — OBBLIGATORIO

Prima di effettuare qualsiasi modifica:

1. Verifica lo stato corrente del repository.
2. Verifica la presenza di modifiche locali non salvate.
3. Recupera gli aggiornamenti del repository remoto.
4. Parti dal branch main aggiornato.
5. Crea un nuovo branch denominato:

   sviluppo-doke

Comandi indicativi:

git status
git fetch origin
git switch main
git pull --ff-only origin main
git switch -c sviluppo-doke

Se il branch sviluppo-doke esiste già, verifica il suo stato e
riutilizzalo senza sovrascrivere il lavoro precedente.

Se sono presenti modifiche locali che impediscono il cambio branch,
preservale e segnalami il problema.

REGOLE TASSATIVE:

- Non effettuare commit.
- Non effettuare push.
- Non creare Pull Request.
- Non effettuare merge verso main.
- Non effettuare deploy.
- Non utilizzare reset --hard.
- Non eliminare modifiche preesistenti.
- Non effettuare modifiche direttamente su main.

Tutte le implementazioni devono rimanere localmente sul branch
sviluppo-doke fino a mia esplicita autorizzazione.

---

# PHASE 1 — INTERNAZIONALIZZAZIONE (i18n)

## 1.1 Sistema di traduzione tramite YAML

Implementare un sistema centralizzato di internazionalizzazione
basato su file YAML.

Lingue inizialmente supportate:

| Lingua   | Codice interno | Label UI | Bandiera |
|----------|----------------|----------|----------|
| Italiano | it             | ITA      | 🇮🇹       |
| Inglese  | en             | ENG      | 🇬🇧       |
| Russo    | ru             | RU       | 🇷🇺       |

Struttura indicativa, da adattare all'architettura esistente:

src/
  locales/
    it.yaml
    en.yaml
    ru.yaml
  i18n/
    index
    configuration

Esempio di struttura YAML:

common:
  search: "Cerca"
  reset: "Reimposta"
  save: "Salva"
  cancel: "Annulla"
  favorites: "Preferiti"

navigation:
  home: "Home"
  items: "Oggetti"
  production: "Produzione"
  shipments: "Spedizioni"

timer:
  title: "Timer"
  start: "Avvia"
  pause: "Pausa"
  configure: "Configura produzione"

Utilizzare una libreria i18n compatibile con lo stack esistente,
preferendo eventuali dipendenze già presenti.

## 1.2 Mappatura completa dei testi

Sostituire tutti i testi statici presenti nell'interfaccia con
chiavi di traduzione.

Includere:

- Navbar.
- Sidebar.
- Footer.
- Homepage.
- Titoli e sottotitoli.
- Descrizioni.
- Tabelle e intestazioni.
- Filtri.
- Pulsanti.
- Tooltip.
- Modali.
- Placeholder.
- Messaggi di errore.
- Messaggi di conferma.
- Notifiche.
- Timer.
- Grafici e relative legende.
- Calcolatori.
- Preferiti.
- Impostazioni.
- Stati vuoti.
- Testi dinamici.
- Attributi di accessibilità.
- Metadati delle pagine, ove applicabile.

Gestire correttamente:

- Parametri dinamici.
- Plurali.
- Formattazione numerica.
- Date e durate.
- Caratteri cirillici.
- Traduzioni mancanti.
- Testi di lunghezza differente.

Mantenere gli identificativi tecnici degli oggetti indipendenti
dalla lingua selezionata.

Per i nomi degli oggetti utilizzare, quando disponibili, le
denominazioni ufficiali del gioco.

## 1.3 Selettore della lingua

Aggiungere nella navbar, immediatamente accanto al timer,
un selettore della lingua.

Esempio grafico:

[ Timer ]  [ 🇮🇹 ITA ▼ ]

Al click mostrare un dropdown:

🇮🇹 ITA — Italiano
🇬🇧 ENG — English
🇷🇺 RU  — Русский

Requisiti:

- Cambio lingua immediato.
- Nessun refresh completo della pagina.
- Persistenza della lingua selezionata.
- Supporto desktop e mobile.
- Navigazione da tastiera.
- Rilevamento della lingua del browser al primo accesso.
- Fallback inglese per le lingue non supportate.
- Fallback inglese per le traduzioni mancanti.
- Utilizzare icone SVG delle bandiere se le emoji non garantiscono
  una visualizzazione uniforme sui diversi sistemi operativi.

## 1.4 Rimozione del sistema bilingue attuale

Eliminare dall'interfaccia tutte le rappresentazioni duplicate
dei contenuti del tipo:

EN: English description
IT: Descrizione italiana

Mostrare esclusivamente il contenuto relativo alla lingua selezionata.

Migrare i dati esistenti senza perdere le traduzioni già disponibili.

## 1.5 Validazione

Implementare un controllo automatico che verifichi:

- Validità sintattica dei file YAML.
- Presenza delle stesse chiavi in tutte le lingue.
- Assenza di chiavi duplicate.
- Coerenza dei parametri dinamici.
- Assenza di traduzioni vuote.
- Assenza di chiavi tecniche visualizzate nell'interfaccia.

---

# PHASE 2 — DATA QUALITY & GAME DATA

## 2.1 Revisione generale dei dati

Effettuare un audit completo dei dati presenti nella Wiki.

Verificare, tramite ricerca sulle fonti disponibili, quali statistiche
e meccaniche siano effettivamente presenti nella versione attuale
di Rob Run.

Dare priorità a:

1. Dati di gioco legittimamente disponibili nel progetto.
2. Documentazione ufficiale.
3. Patch notes ufficiali.
4. Comunicazioni degli sviluppatori.
5. Informazioni verificabili tramite fonti attendibili.

Per ogni dato distinguere tra:

- Confermato.
- Non verificato.
- Non disponibile.
- Non ancora implementato.
- Obsoleto.

Non inventare informazioni per completare campi mancanti.

Se non è possibile verificare un dato, segnalarlo nel report finale.

## 2.2 Rimozione delle statistiche inesistenti

Attualmente sono presenti alcune statistiche che potrebbero non
essere ancora implementate all'interno del gioco.

Esempio:

- Peso (Weight).

Verificare questa informazione e applicare lo stesso controllo
a tutte le altre statistiche presenti nella Wiki.

Per le caratteristiche non ancora implementate:

- Nascondere le relative colonne.
- Nascondere i campi nelle pagine di dettaglio.
- Rimuoverle dai filtri.
- Rimuoverle dagli ordinamenti.
- Rimuoverle dai confronti.
- Rimuoverle dai calcolatori.
- Rimuovere eventuali riferimenti grafici.

Preservare la predisposizione tecnica per una futura riattivazione.

Preferire configurazioni centralizzate o feature flag, ad esempio:

features:
  itemWeight: false

Commentare opportunamente il codice e documentare il motivo
della disattivazione.

Evitare di lasciare grandi blocchi di codice morto commentato.

## 2.3 Completamento dei grafici

Analizzare tutti i grafici presenti nell'applicazione.

Prestare particolare attenzione ai grafici:

"Danno in funzione della distanza"
"Damage over Distance"

Verificare:

- Completezza dei dataset di gioco.
- Presenza di tutti i punti disponibili.
- Corretta associazione dei dati agli oggetti.
- Coerenza delle unità di misura.
- Correttezza degli assi.
- Leggibilità delle etichette.
- Tooltip.
- Legende.
- Responsività.
- Traduzioni.
- Visualizzazione su mobile.

Completare i grafici utilizzando esclusivamente statistiche virtuali
confermate di Rob Run.

Non introdurre interpolazioni o valori arbitrari presentandoli
come dati ufficiali.

Se alcuni valori non sono disponibili, rappresentare correttamente
la mancanza di informazioni.

Evitare grafici vuoti o incompleti senza spiegazioni.

## 2.4 Nuova sezione — Dove trovarlo

Aggiungere nella pagina di dettaglio di ogni oggetto una nuova
sezione dedicata alla reperibilità dell'oggetto.

Titoli:

IT: Dove trovarlo
EN: Where to find
RU: Где найти

Quando disponibili, mostrare:

- Zone della mappa.
- Punti di interesse.
- Contenitori.
- NPC o commercianti.
- Ricompense.
- Produzione o crafting.
- Eventuali condizioni di disponibilità.
- Probabilità di comparsa, esclusivamente se verificate.

Implementare collegamenti interni alle relative pagine della Wiki
e alla mappa interattiva, se già disponibile.

Utilizzare badge, icone e card coerenti con il design esistente.

Se il dato non è disponibile, nascondere la sezione.

Non mostrare informazioni inventate o una lista di valori N/A.

## 2.5 Revisione della sezione CARGO

Tutti gli elementi della categoria CARGO occupano attualmente
un singolo slot cargo, secondo il requisito fornito.

La colonna "Ingombro" mostra attualmente N/A.

Decisione UX:

Rimuovere la colonna dalla tabella CARGO, poiché presenta lo stesso
valore per tutti gli elementi.

Aggiungere una breve informazione contestuale sopra la tabella:

"Ogni elemento Cargo occupa 1 slot Cargo."

Nelle pagine di dettaglio mantenere, se utile:

N. Slot Cargo: 1

Gestire comunque il numero di slot come proprietà del modello dati,
per consentire eventuali modifiche future.

Non applicare questa modifica alle altre categorie di oggetti.

---

# PHASE 3 — PRODUCTION TIMER & PLANTS MANAGEMENT

Questa è una delle funzionalità principali dell'aggiornamento.

L'obiettivo è trasformare il timer attuale in uno strumento capace
di calcolare automaticamente le tempistiche virtuali di produzione
in base alla configurazione effettiva del giocatore.

## 3.1 Analisi delle meccaniche

Analizzare le meccaniche di produzione presenti nel gioco e nel
progetto attuale.

Identificare:

- Tipologie di tavoli.
- Tipologie di laboratori.
- Componenti disponibili.
- Miglioramenti disponibili.
- Livelli dei miglioramenti.
- Tempi base.
- Bonus e malus.
- Quantità prodotte per ciclo.
- Numero di postazioni.
- Eventuali limiti.
- Compatibilità tra componenti.
- Regole di accumulo dei bonus.

Utilizzare esclusivamente le meccaniche virtuali documentate
di Rob Run.

Non assumere formule matematiche non verificate.

## 3.2 Gestione delle postazioni in /plants

Riprogettare la pagina /plants introducendo una gestione grafica
delle postazioni di produzione.

Consentire all'utente di:

- Aggiungere una postazione.
- Aggiungere più postazioni contemporaneamente.
- Modificare una postazione.
- Rinominare una postazione.
- Eliminare una postazione.
- Duplicare una postazione.
- Clonare la configurazione della postazione precedente.
- Applicare una configurazione a tutte le postazioni.
- Applicare una configurazione alle postazioni selezionate.
- Ripristinare una singola postazione.
- Ripristinare tutte le postazioni.

Ogni postazione deve essere indipendente dalle altre.

Esempio:

Tavolo 1 — Configurazione completa
Tavolo 2 — Copia del Tavolo 1
Tavolo 3 — Configurazione personalizzata
Tavolo 4 — Nessun miglioramento

L'utente deve poter modificare il Tavolo 2 senza modificare
automaticamente il Tavolo 1.

Effettuare una copia indipendente delle configurazioni,
evitando riferimenti condivisi tra gli oggetti.

## 3.3 Interfaccia grafica delle postazioni

Preferire una visualizzazione a card con una griglia responsive.

Ogni card deve mostrare:

- Immagine della postazione, se disponibile.
- Nome personalizzabile.
- Tipologia.
- Stato.
- Componenti installati.
- Slot disponibili.
- Miglioramenti attivi.
- Tempo calcolato.
- Quantità prevista.
- Eventuale avanzamento.
- Pulsanti delle azioni principali.

Quando possibile, realizzare una rappresentazione grafica della
postazione con slot interattivi ed immagini dei componenti.

L'utente deve poter selezionare uno slot e scegliere i componenti
compatibili tramite un selettore visuale.

Prevedere:

- Slot vuoti chiaramente riconoscibili.
- Tooltip informativi.
- Evidenziazione dei bonus attivi.
- Aggiornamento immediato dei tempi.
- Anteprima delle variazioni dopo una modifica.
- Possibilità di lasciare una postazione senza miglioramenti.

Aggiungere nella parte superiore della pagina un riepilogo generale:

- Numero totale delle postazioni.
- Postazioni attive.
- Postazioni inattive.
- Produzione complessiva prevista.
- Prossimo completamento.
- Tempo di completamento complessivo.

Mostrare solo le metriche calcolabili con dati confermati.

## 3.4 Gestione rapida delle configurazioni

Implementare azioni rapide:

- Aggiungi tavolo.
- Duplica.
- Copia dal precedente.
- Applica a tutti.
- Applica ai selezionati.
- Rimuovi miglioramenti.
- Avvia timer.
- Avvia tutti.

Esempio di utilizzo:

L'utente possiede quattro tavoli di coltivazione.

1. Configura il primo tavolo.
2. Seleziona "Applica a tutti".
3. Tutti e quattro ricevono la medesima configurazione.
4. Modifica individualmente il quarto tavolo.
5. Rimuove i miglioramenti dal terzo.
6. Il sistema ricalcola automaticamente le tempistiche individuali
   e complessive.
7. L'utente avvia i timer.

Richiedere conferma prima di sovrascrivere configurazioni
personalizzate già esistenti.

La clonazione deve copiare la configurazione della postazione,
senza duplicare identificativi, timer attivi o avanzamento.

## 3.5 Nuovo motore di calcolo

Centralizzare la logica di calcolo all'interno di un servizio
o modulo dedicato, indipendente dall'interfaccia grafica.

Il motore deve supportare:

- Tempi base.
- Componenti installati.
- Miglioramenti.
- Quantità richieste.
- Quantità per ciclo.
- Numero di cicli.
- Postazioni parallele.
- Postazioni con configurazioni differenti.
- Eventuali limiti di risorse.
- Tempi residui delle postazioni già attive.

Il calcolo deve essere deterministico e facilmente testabile.

Gestire correttamente le produzioni parallele.

Non sommare automaticamente i tempi di postazioni che lavorano
contemporaneamente.

Distinguere chiaramente:

- Tempo per ciclo.
- Tempo residuo.
- Prossimo completamento.
- Completamento dell'intero piano.
- Quantità totale prevista.

Inserire, se utile, una sezione espandibile:

"Come viene calcolato?"

Mostrare il dettaglio del calcolo utilizzando le formule
effettivamente verificate.

## 3.6 Integrazione con il timer globale

Modificare il timer presente nella navbar.

Quando l'utente seleziona una tipologia di produzione, ad esempio
Coltivazione, mostrare due azioni affiancate:

[ Avvia timer ] [ Configura tavoli ]

Il pulsante "Configura tavoli" deve portare alla pagina /plants.

Per le altre tipologie di produzione utilizzare la pagina
di configurazione pertinente, ad esempio /production.

Se esistono configurazioni precedentemente salvate, il timer
deve poterle recuperare automaticamente.

Consentire all'utente di scegliere tra:

- Timer rapido.
- Timer basato sulle postazioni configurate.
- Selezione di una singola postazione.
- Selezione di più postazioni.
- Avvio di tutte le postazioni.

Mantenere le funzionalità esistenti del timer che risultano utili.

## 3.7 Persistenza e affidabilità dei timer

I timer devono continuare a funzionare correttamente dopo:

- Refresh della pagina.
- Cambio pagina.
- Chiusura della scheda.
- Chiusura del browser.
- Riapertura del sito.
- Sospensione del dispositivo.

Utilizzare timestamp assoluti per calcolare il tempo residuo.

Non affidarsi esclusivamente a setInterval o a decrementi
progressivi di un contatore.

Gestire:

- Avvio.
- Pausa.
- Ripresa.
- Annullamento.
- Completamento.
- Timer multipli.
- Timer scaduti durante l'assenza dell'utente.

Una modifica alla configurazione di una postazione non deve
alterare silenziosamente un timer già avviato.

Evitare notifiche duplicate al ripristino dello stato.

---

# PHASE 4 — REDESIGN /production

Effettuare una revisione funzionale e grafica della pagina
/production.

La pagina deve risultare intuitiva anche per un utente che
utilizza la Wiki per la prima volta.

## 4.1 Flusso di utilizzo

Organizzare la pagina secondo un percorso logico:

1. Selezione della produzione.
2. Selezione della quantità desiderata.
3. Configurazione delle postazioni.
4. Selezione dei componenti e dei miglioramenti.
5. Calcolo automatico.
6. Riepilogo.
7. Avvio dei timer.

## 4.2 Miglioramenti grafici

Implementare, quando compatibile con il progetto:

- Card visuali.
- Immagini degli oggetti.
- Selettori intuitivi.
- Pulsanti per incrementare e decrementare le quantità.
- Filtri e ricerca.
- Badge informativi.
- Tooltip.
- Barre di avanzamento.
- Riepilogo aggiornato in tempo reale.
- Stati vuoti con indicazioni chiare.
- Sezioni avanzate espandibili.
- Layout responsive.

Il riepilogo deve evidenziare:

- Materiali necessari.
- Materiali disponibili, se configurati.
- Materiali mancanti.
- Quantità prodotta.
- Numero di cicli.
- Postazioni utilizzate.
- Tempo stimato.
- Ora prevista di completamento.

Riutilizzare lo stesso motore di calcolo e gli stessi componenti
condivisi con /plants e il timer globale.

Evitare duplicazioni della business logic.

---

# PHASE 5 — SHIPMENTS BUG FIX

## 5.1 Correzione del reset di My Plan

Problema attuale:

Quando viene azzerato "My Plan", alcuni elementi rimangono
visualizzati nel percorso e nella mappa.

Il reset deve eliminare completamente lo stato relativo al piano
corrente.

Verificare e resettare:

- Elementi aggiunti a My Plan.
- Quantità selezionate.
- Percorso calcolato.
- Tappe generate.
- Marker associati al piano.
- Linee e polilinee della mappa.
- Evidenziazioni.
- Oggetti selezionati.
- Riepiloghi.
- Totali.
- Risultati dei calcoli.
- Eventuali dati derivati.
- Stato persistito nel browser relativo al piano.

Non eliminare marker permanenti, punti di interesse o altri
elementi della mappa indipendenti da My Plan.

Centralizzare il reset in un'unica azione, ad esempio:

resetShipmentPlan()

Assicurarsi che eventuali richieste asincrone ancora in corso
non possano ripristinare il percorso dopo il reset.

Il reset deve essere immediato e non deve richiedere un refresh.

## 5.2 Test di accettazione

1. Creare un piano.
2. Aggiungere più elementi.
3. Generare un percorso.
4. Visualizzare il percorso sulla mappa.
5. Azzerare My Plan.
6. Verificare che il piano sia vuoto.
7. Verificare che il percorso sia stato eliminato.
8. Verificare che i marker del piano siano stati rimossi.
9. Ricaricare la pagina.
10. Verificare che il piano rimanga vuoto.

---

# PHASE 6 — SISTEMA PREFERITI

## 6.1 Aggiunta ai preferiti

Aggiungere nella parte superiore di ogni pagina pertinente,
preferibilmente accanto al titolo, un'icona a forma di stella.

Stato non selezionato: ☆
Stato selezionato: ★

Consentire di aggiungere ai preferiti:

- Pagine della Wiki.
- Oggetti.
- Categorie.
- Pagine di dettaglio.
- Calcolatori.
- Strumenti.
- Sezioni di produzione.
- Shipments.
- Mappe.

## 6.2 Pagina dedicata

Creare una pagina:

/favorites

Accessibile dalla navigazione principale.

La pagina deve consentire:

- Visualizzazione dei preferiti.
- Accesso rapido alle pagine salvate.
- Rimozione di un preferito.
- Ricerca.
- Filtraggio per categoria.
- Eliminazione di tutti i preferiti con conferma.

Mostrare, dove disponibili:

- Immagine.
- Titolo.
- Categoria.
- Breve descrizione.
- Collegamento diretto.

Salvare identificativi stabili e riferimenti alle pagine.

Non salvare esclusivamente il titolo tradotto, per consentire
il corretto funzionamento dopo il cambio lingua.

Impedire duplicati.

---

# PHASE 7 — PERSISTENZA DATI UTENTE

## 7.1 Storage locale

Implementare un sistema centralizzato per la persistenza dei dati
nel browser.

Utilizzare preferibilmente localStorage per le informazioni
strutturate di dimensioni contenute.

Valutare IndexedDB esclusivamente se la quantità di dati
lo rende necessario.

Evitare l'utilizzo di cookie per grandi configurazioni applicative.

Non introdurre autenticazione o backend obbligatori.

## 7.2 Informazioni da salvare

Salvare automaticamente:

- Lingua selezionata.
- Preferiti.
- Configurazioni di /plants.
- Tavoli e laboratori.
- Componenti installati.
- Miglioramenti selezionati.
- Configurazioni di /production.
- Quantità inserite nei calcolatori, dove utile.
- Piano Shipments.
- Timer attivi.
- Timer in pausa.
- Preferenze dell'interfaccia.
- Filtri e ordinamenti utili.

Salvare gli input necessari e ricalcolare i dati derivati
quando opportuno, evitando risultati obsoleti.

## 7.3 Architettura dello storage

Utilizzare un namespace dedicato.

Esempio:

robrun:settings
robrun:favorites
robrun:plants
robrun:production
robrun:shipments
robrun:timers

Implementare:

- Versionamento dello schema dati.
- Migrazioni per le versioni future.
- Validazione dei dati caricati.
- Gestione dei dati corrotti.
- Gestione dello storage non disponibile.
- Gestione dei limiti di spazio.
- Valori di default sicuri.
- Salvataggio automatico.
- Sincronizzazione tra schede, dove opportuno.

Evitare che lo stato iniziale vuoto sovrascriva i dati salvati
durante il caricamento dell'applicazione.

Non salvare informazioni personali o sensibili.

## 7.4 Impostazioni e reset

Aggiungere una sezione nelle impostazioni dedicata a:

"Dati e preferenze"

Consentire all'utente di eseguire:

- Reset delle piantagioni.
- Reset della produzione.
- Reset degli Shipments.
- Reset dei timer.
- Reset dei preferiti.
- Reset delle preferenze.
- Reset dei dati di gioco.
- Reset completo dell'applicazione.

Prevedere un'azione principale:

"Nuovo server"

Questa funzione deve eliminare:

- Piantagioni.
- Tavoli.
- Laboratori.
- Configurazioni di produzione.
- Shipments.
- Timer.
- Progressi e dati relativi alla sessione di gioco.

Mantenere:

- Lingua.
- Preferiti.
- Preferenze grafiche.

Aggiungere separatamente:

"Ripristina tutto"

Questa funzione deve riportare l'applicazione allo stato
del primo accesso.

Mostrare sempre una modale di conferma prima di eliminare dati.

Specificare esattamente quali informazioni verranno rimosse.

Non utilizzare localStorage.clear() indiscriminatamente.

Eliminare esclusivamente le chiavi appartenenti all'applicazione.

Assicurarsi che eventuali salvataggi automatici pendenti non
ripristinino i dati appena eliminati.

---

# PHASE 8 — FONTI E CREDITI

Revisionare la sezione "Fonti e Crediti" e tutti i riferimenti
presenti nell'applicazione.

Rimuovere dall'interfaccia pubblica i riferimenti facoltativi a:

- MetaForge.
- Altre Wiki.
- Portali esterni analoghi.

Controllare anche:

- Footer.
- Homepage.
- Pagine di dettaglio.
- Tooltip.
- Modali.
- File di traduzione.
- Metadati.
- Descrizioni.
- Collegamenti esterni.

Mantenere, se confermato dalla provenienza degli asset,
un testo simile al seguente:

"Le immagini presenti in questa Wiki provengono dal client Steam
di Rob Run. Tutti i marchi, le immagini e i contenuti di gioco
appartengono ai rispettivi proprietari."

Tradurre il testo in tutte le lingue supportate.

Non dichiarare una provenienza non verificata.

Preservare eventuali attribuzioni obbligatorie previste dalle
licenze degli asset o delle dipendenze.

Segnalare nel report finale eventuali riferimenti che non possono
essere rimossi per obblighi di attribuzione.

Non eliminare la documentazione tecnica interna relativa alla
provenienza e alla verifica dei dati.

---

# PHASE 9 — UX/UI GENERALE

Durante tutte le implementazioni rispettare i seguenti principi:

- Mantenere l'identità grafica attuale.
- Mantenere il tema esistente.
- Utilizzare una palette coerente.
- Uniformare spaziature e dimensioni.
- Uniformare pulsanti e icone.
- Utilizzare componenti riutilizzabili.
- Evitare interfacce eccessivamente dense.
- Ridurre il numero di click necessari.
- Rendere riconoscibili le azioni principali.
- Evidenziare le azioni distruttive.
- Utilizzare animazioni leggere e funzionali.
- Garantire una buona leggibilità.
- Garantire accessibilità da tastiera.
- Gestire correttamente focus e contrasto.
- Assicurare compatibilità desktop, tablet e mobile.

Evitare:

- Tabelle inutilmente larghe.
- Campi N/A quando possono essere omessi.
- Informazioni duplicate.
- Pulsanti senza feedback.
- Scroll orizzontale indesiderato.
- Modali non necessarie.
- Layout che si rompono con le traduzioni russe.
- Refresh completi per aggiornare lo stato.

Per le pagine /plants e /production privilegiare un'esperienza
visuale e interattiva, utilizzando le immagini del gioco già
disponibili nel progetto.

---

# PHASE 10 — TESTING & QUALITY ASSURANCE

Al termine di ogni fase eseguire i controlli disponibili
all'interno del progetto.

## 10.1 Controlli tecnici

- Build di produzione.
- Type checking, se applicabile.
- Lint.
- Test unitari.
- Test di integrazione.
- Test end-to-end, se disponibili.
- Verifica degli errori in console.
- Verifica delle dipendenze.
- Verifica delle regressioni.

Aggiungere test automatici per le nuove logiche critiche,
utilizzando gli strumenti già presenti nel progetto.

## 10.2 Test funzionali obbligatori

INTERNAZIONALIZZAZIONE

- Cambio ITA → ENG → RU.
- Persistenza lingua dopo refresh.
- Assenza di testi bilingue duplicati.
- Assenza di chiavi YAML visualizzate.
- Corretta visualizzazione dei caratteri cirillici.

PRODUZIONE

- Creazione di quattro tavoli.
- Clonazione del tavolo precedente.
- Applicazione della configurazione a tutti.
- Modifica indipendente di un tavolo.
- Tavolo senza miglioramenti.
- Calcolo di postazioni differenti.
- Avvio di timer multipli.
- Ripristino dei timer dopo refresh.
- Gestione di timer già scaduti.

SHIPMENTS

- Creazione del piano.
- Generazione percorso.
- Reset completo.
- Pulizia della mappa.
- Persistenza del reset dopo refresh.

PREFERITI

- Aggiunta.
- Rimozione.
- Prevenzione duplicati.
- Persistenza.
- Cambio lingua.
- Apertura della pagina corretta.

STORAGE

- Ripristino delle configurazioni.
- Gestione dati corrotti.
- Reset selettivo.
- Nuovo server.
- Reset completo.
- Verifica che dati estranei all'app non vengano cancellati.

## 10.3 Verifica grafica

Se sono disponibili strumenti browser o Playwright,
avviare l'applicazione e verificare visivamente le pagine modificate.

Viewport indicativi:

- Desktop: 1920x1080.
- Laptop: 1366x768.
- Tablet: 768x1024.
- Mobile: 390x844.
- Mobile compatto: 360x800.

Verificare in tutte e tre le lingue:

- Navbar.
- Selettore lingua.
- Timer.
- /plants.
- /production.
- /shipments.
- /favorites.
- Pagine di dettaglio.
- Impostazioni.

Produrre screenshot delle principali modifiche grafiche,
se gli strumenti lo consentono.

Correggere autonomamente gli eventuali problemi riscontrati.

---

# PHASE 11 — REPORT FINALE

Al termine delle implementazioni fornire un report strutturato
contenente:

1. Branch utilizzato.
2. Analisi dell'architettura iniziale.
3. Funzionalità implementate.
4. Componenti creati.
5. Componenti modificati.
6. File aggiunti e modificati.
7. Dipendenze eventualmente aggiunte e motivazioni.
8. Statistiche di gioco verificate.
9. Statistiche disabilitate.
10. Dati mancanti o non verificabili.
11. Formule di calcolo implementate e relativa provenienza.
12. Struttura dello storage locale.
13. Risultati dei test.
14. Risultati della build.
15. Screenshot, se disponibili.
16. Eventuali problemi residui.
17. Suggerimenti per sviluppi futuri.
18. Output sintetico di git status e git diff --stat.

Distinguere chiaramente le funzionalità:

- COMPLETATA
- PARZIALMENTE COMPLETATA
- BLOCCATA
- DA VERIFICARE

Non dichiarare completata una funzionalità che non è stata
effettivamente implementata o verificata.

---

# MODALITÀ DI ESECUZIONE

Procedere nel seguente ordine:

1. Analisi del repository e creazione branch.
2. Internazionalizzazione YAML.
3. Revisione dei dati di gioco.
4. Implementazione dello storage centralizzato.
5. Correzione Shipments.
6. Implementazione preferiti.
7. Motore di calcolo produzione.
8. Redesign /plants.
9. Redesign /production.
10. Integrazione timer globale.
11. Impostazioni e reset.
12. Revisione Fonti e Crediti.
13. Test completi e verifiche grafiche.
14. Report finale.

Prima di iniziare l'implementazione, prepara una breve analisi
tecnica e un piano di lavoro basato sul repository reale.

Procedi successivamente in autonomia con tutte le fasi,
senza attendere la mia conferma tra una fase e l'altra.

Se una funzionalità è bloccata dalla mancanza di dati verificabili,
completa tutte le altre attività indipendenti.

Non limitarti a suggerire modifiche o produrre pseudocodice.
Implementa concretamente le funzionalità nel repository.

Non interrompere il lavoro dopo la sola analisi iniziale.

RICORDA SEMPRE:

- Lavorare esclusivamente sul branch sviluppo-doke.
- Non effettuare commit.
- Non effettuare push.
- Non effettuare merge verso main.
- Non effettuare deploy.

Attendere la mia revisione finale e la mia autorizzazione
esplicita prima di qualsiasi operazione di pubblicazione.