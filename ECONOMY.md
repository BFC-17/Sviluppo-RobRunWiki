# Economia di gioco

## Revisione del 20 dicembre 2026

Il piano Cargo della sala VIP dello Strip Club usa fino a 6 slot. Il calcolo dei veicoli accetta anche zero e usa il carico modificato dal giocatore.

Le tabelle espongono valuta virtuale. Il selettore conserva il livello 1–5 in LocalStorage. La fonte centrale dei moltiplicatori e delle soglie è data/rules.json.

## Vendita individuale

Il prezzo base di vendita è l’importo al Fence al livello 1. Il listino dell’oggetto serve da riferimento. Il costo di ricerca sblocca un’offerta e il costo di acquisto appartiene al venditore scelto. Per un oggetto recuperato dal giocatore la spesa effettiva è ignota fino alla scelta di un metodo di acquisizione. La scelta Loot gratuito assegna costo zero.

- Sell Price unitario = Base Sell Price × moltiplicatore del venditore, arrotondato all’unità.
- Ricavo Fence = Sell Price unitario × quantità. Il confronto con Black Pirate Bottle riproduce 306, 337, 367, 413 e 459 nei cinque livelli.
- Ricavo Smuggler = arrotondamento del prodotto fra quantità, valore base e moltiplicatore. La regola per l’intero lotto è riferita alla configurazione documentata dell’8 dicembre.
- Ricavo aggiuntivo = ricavo al livello selezionato meno ricavo di base. La colonna Δ precedente confronta due livelli contigui per la stessa quantità.
- Net Profit = ricavo totale meno costi di acquisizione e operativi. ROI = 100 × Net Profit / costo. Il margine sul ricavo usa il ricavo come denominatore.

L’assenza di un costo consente di calcolare il ricavo e lascia Net Profit a N/A. Un costo nullo noto consente di calcolare Net Profit. Un denominatore zero produce N/A. I contanti mantengono il valore nominale quando il valore è conosciuto. Lo snapshot presenta prezzi standard e omette bonus server, distretto e clan privi di conferma pertinente.

## Collection

Per ogni requisito calcolare il prezzo unitario al Fence per la quantità richiesta, poi sommare i valori. La cassa della Collection viene valutata allo Smuggler con la propria scala. Profit = Collection Reward − valore di vendita separata − spese extra esplicite. Profit % = 100 × Profit / valore di vendita separata. Il costo storico dei pezzi è irrilevante per questa decisione.

Le scorte sono comuni a tutte le ricette. Per il completamento e il valore posseduto, ogni quantità è limitata al requisito del set. La ricerca inversa evidenzia requisiti condivisi. Il supporto alle alternative seleziona l’opzione col prezzo unitario minore per ciascuna posizione compatibile. Le 34 ricette importate specificano oggetti fissi. Le varianti alternative vengono provate con dati sintetici esclusivamente nei test.

Per il costo di installazione della Collection Table la dashboard somma ricerca e acquisto dei documenti fino allo slot necessario. Alloggio, trasporto e costi già sostenuti possono essere rappresentati con un investimento personale.

## Banco di apertura e configurazioni dei veicoli

Il modello del [Cargo Workbench](src/workbench-model.js) calcola il tempo in secondi come durata iniziale × (1 − riduzione complessiva). Locksmith Tools e Cargo Saw riducono la durata del 20% ciascuno. La morsa aggiunge un secondo posto in parallelo. La portata continua oraria è 3600 × posti / secondi. Il costo dei moduli è un investimento separato dai costi per viaggio. [Guida della build 4055](https://robrunwikijp.com/en/production/).

Il [motore dei veicoli](src/vehicle-model.js) somma il prezzo base e il costo dei pezzi selezionati. Un dato mancante rende il totale parziale. Le ricerche sono distinte dagli acquisti. La colonna del confronto che include la ricerca dell’auto usa il costo cumulativo del suo percorso. Le ricerche dei pezzi si pianificano in My Plan. La variazione percentuale di una statistica divide il delta per il valore assoluto della base, se diverso da zero. [Formule, confronti e limiti](TERZO_GOAL.md).

## Cargo e produzione

Per Contraband Cargo il calcolatore permette di scegliere il prezzo del motel o del venditore distrettuale. La scelta «Costo personale» conserva il costo salvato dal giocatore. La mappa riporta il bonus alla vendita di contrabbando per tier. Il calcolatore Cargo usa la vendita allo Smuggler’s Van della città. [Venditori e prezzi](https://robrunwikijp.com/en/production/) · [Distretti](https://robrunwikijp.com/en/map/).

La scheda Contraband Workbench calcola il rendimento di un lotto pieno. Ogni input produce un Premium Cargo. La variante Rarity Cargo è uno scenario facoltativo perché l’effetto locale di Black Market richiede conferma. I due Label Printer riducono la durata base di 30 minuti del 15% e del 25%. Si può montare un solo Tool Box, che aggiunge uno o due slot al posto iniziale. Il capitale investito include banco e moduli selezionati. Il calcolo orario assume cicli consecutivi e la dashboard usa la stessa configurazione salvata. [Moduli del banco](https://robrunwikijp.com/en/production/) · [Stato dei bonus](https://robrunwikijp.com/en/guides/settlement-benefits/).

Tutte le tabelle di lotto usano quantità, costi e durata dello scenario salvato. Per i viaggi il capitale iniziale comprende mezzo e componenti installati. Il calcolatore può includere lo sblocco cumulativo del veicolo. L’importo comprende già le spedizioni dei mezzi precedenti. I prezzi di acquisto di questi ultimi, le strutture e la ricerca dei componenti sono esclusi. Per tener conto delle spese effettive si può inserire il capitale personale. Il capitale influisce sul tempo di rientro. Le spese operative entrano nel Net Profit di ciascun lotto. [Guida ai costi dei veicoli](https://robrunwikijp.com/en/guides/cars/).

Per un lotto di Q Cargo e capacità C, i viaggi sono ceil(Q/C). Ogni viaggio comporta la spesa operativa indicata, incluso l’ultimo viaggio parziale. Il profitto medio per viaggio divide il profitto del lotto per il numero di viaggi. Per un obiettivo si ripete un carico di min(Q,C) unità. Capacità nulla, tempi mancanti o guadagno insufficiente lasciano N/A nei risultati interessati.

Per un ciclo, il ricavo usa quantità prodotta e venditore del prodotto. I costi dichiarati riguardano il ciclo intero. Guadagno orario = 60 × Net Profit / minuti del ciclo. Rientro in ore = investimento / guadagno orario positivo. Il ROI del capitale investito nella dashboard confronta un ciclo con l’investimento iniziale. Il ROI operativo confronta il profitto con le spese del ciclo.

La coltivazione include 60 minuti base e 5 secondi per raccolta, in sequenza per i cespugli selezionati. I moduli verificati riducono la durata base. Nel laboratorio la stima segue un lotto da un canister, con reattore e freezer di capacità corrispondente. Qualità e resa di polvere sono ipotesi esplicite del giocatore. Tempi di attesa, attività in parallelo e oscillazioni del server possono cambiare il rendimento reale.

Il bonus di Laboratory si applica ai residenti delle celle adiacenti. Vicino a Reservoir ogni raccolta ha il 50% di possibilità di aggiungere uno o due sacchi. Il calcolatore permette di simulare lo stesso esito su tutti i cespugli. La distribuzione tra uno e due sacchi è sconosciuta. [Bonus degli insediamenti](https://robrunwikijp.com/en/guides/settlement-benefits/).

Le formule sono provate in tests/economy.test.mjs. Le soglie e le due scale derivano dai dati della build 4055. [Notoriety](https://robrunwikijp.com/en/mechanics/notoriety/) · [Compenso della cassa](https://robrun.city/items/unique-collection-crate) · [Produzione](https://robrunwikijp.com/en/production/).

## Costi di ricerca e My Plan

Il modello in src/shipments-model.js somma una sola volta il costo diretto di ogni ID nell'unione degli obiettivi e dei loro prerequisiti. L'ordine visita il prerequisito prima del figlio. Il residuo esclude gli ID già sbloccati. Gli sblocchi estranei al piano restano memorizzati e non entrano nella percentuale. L'avanzamento è il rapporto fra ricerche completate e ricerche richieste, con valore iniziale 0% a piano vuoto. I requisiti del piano sono i massimi di Settlement e Jail Time lungo tutti i percorsi selezionati.

Esempio verificato in tests/shipments.test.mjs. Code Tablet Epic e Cargo Sheet Epic condividono Action Camera Uncommon. La ricerca costa in totale $ 80.000. Con il prerequisito già sbloccato restano $ 75.000. Il prezzo di acquisto dopo la ricerca e i moltiplicatori di rivendita non entrano in questi totali. Le sette varianti da riempire usano l'ID del relativo strumento. Anche la scheda del prodotto completato rimanda allo stesso nodo.

## Garage e investimenti Cargo

Il motore dei veicoli usa l’offerta di acquisto per i 16 componenti con venditore verificato. Il listino di $11.500 di [Brake Rotor](https://robrun.city/items/brake-rotor) resta un riferimento. In sua presenza il risultato evidenzia il subtotale delle offerte conosciute e lascia indisponibile il totale di acquisto. Il costo della ricerca rimane distinto. Nel Cargo Calculator la scelta esplicita «Stima con il listino» sostituisce le sole offerte assenti con il listino noto per simulare investimento e rientro. Il risultato è contrassegnato come stima anche nella dashboard. Cambiando veicolo o specificando un importo si disattiva la stima.

Per la [Spark](https://robrunwiki.com/en/how-to/free-car/) l’investimento predefinito del calcolatore Cargo è zero in caso di noleggio gratuito senza auto di proprietà. Il prezzo di acquisto rimane N/A. Cambiando veicolo si ripristinano l’investimento e la capacità del nuovo mezzo. Un valore inserito manualmente vale per il veicolo in uso.

## Pannelli per livello e Barter

Il pannello facoltativo viene proposto negli elenchi di vendita pertinenti quando almeno due livelli danno un valore unitario diverso. Una tabella economica per livelli già presente impedisce la duplicazione. I ricavi e il profitto delle Collection continuano a usare tutte le quantità richieste anche quando il contatore visibile viene omesso per l’unità singola.

I contanti consegnati al Motel sono importi nominali dello scambio, indipendenti dalla Notoriety. Non vengono conteggiati come profitto. Le due offerte per Decoder Epic sono alternative e non si sommano.

## Pianificazione BFC

Le durate sono calcolate in millisecondi per fase e sommate per ciclo. Le [tabelle di produzione della build 4055](https://robrunwikijp.com/en/production/) e le [adiacenze](https://robrunwikijp.com/en/guides/settlement-benefits/) documentano le grandezze usate da data/rules.json. data/recipes.json contiene le compatibilità. data/module-effects.json riporta lo slot aggiuntivo della bilancia.

- Crescita in minuti = 60 × (1 − somma delle riduzioni installate) + 5 × cespugli / 60. Fan, Water Pump e UV Lamp riducono la crescita del 12%, 14% e 24%. Il limite è sei cespugli. La raccolta sequenziale e il medesimo esito extra applicato a tutti sono ipotesi di pianificazione. La resa impostata è di 2–4 sacchi per cespuglio più l’eventuale extra indicato.
- Un canister alimenta un ciclo. I [tempi unitari del reattore](https://robrunwikijp.com/en/data/tables/cargoProductionWorkbenchDescriptions/) sono rispettivamente 900.000, 530.000 e 337.000 ms. Moltiplicati per 4, 6 e 8 risultati danno 60 min, 53 min e 44 min 56 s. Il freezer segue il livello del reattore salvo scelta esplicita. Le [capacità documentate](https://robrunwikijp.com/en/data/tables/cargoChargeWorkbenches/) sono 4, 6 e 8. Il pianificatore attende tutti i risultati del reattore, poi usa un numero di lotti pari al rapporto tra risultati e capacità arrotondato per eccesso. Ciascun lotto richiede 60 × (1 − riduzioni del freezer − bonus territoriale) minuti. Questa sequenza rappresenta uno scenario senza sovrapposizione delle fasi. I due moduli valgono 11,7% e 13%. Il bonus Laboratory del 20% riduce anche la durata del reattore e del tavolo finale. Per la polvere si aggiungono 10 secondi per gruppo di cristalli lavorato dal Lab Table, in gruppi da uno oppure due con la bilancia. La resa rimane ignota finché il giocatore non indica una stima. I moduli qualitativi non alterano la durata.
- Per una richiesta esplicita, il pianificatore cerca il minimo istante T in cui i cicli terminati coprono la quantità. Per ogni postazione si contano i cicli interi in max(0, T − attesa) e si moltiplicano per la resa. L’ordine delle card risolve le parità. Una postazione in pausa è esclusa, una già impegnata aggiunge il proprio residuo alla previsione. I cicli di una postazione sono consecutivi. Le altre lavorano in parallelo. La durata del piano è il massimo delle durate individuali. L’avvio non accoda lavori alle postazioni impegnate.
- Mancanti = max(0, necessari − disponibili). Le disponibilità non inserite rimangono ignote. Una scorta dichiarata insufficiente blocca l’avvio del piano. I timer di un singolo ciclo restano strumenti manuali. Le scorte non vengono sottratte automaticamente. I ricavi e il ROI del calcolatore economico si riferiscono al ciclo configurato separatamente.

## Christmas Update

Per acquisti e Connections la scelta fra contanti, conto e pagamento misto non introduce una variazione documentata del listino. Le stime per il banco Cargo richiedono un tempo di base. Se manca, il modello restituisce null. Per i contenitori senza distribuzione del bottino manca il valore atteso. Per Eviction Right il [riscontro del 18 dicembre](https://robrun.info/en/updates/patch-2026-12-18/) indica 50 Decoder Epic e 5 Legendary. Il confronto usa il ricavo al Fence per quantità e livello. Al livello 1 si rinuncia a 50 × $ 5.000 + 5 × $ 40.000 = $ 450.000. Rivendere il titolo vale $ 4.000, con una differenza di −$ 446.000. I beni eventualmente acquisiti con lo sfratto sono esclusi.

Il 18 dicembre 2026 si aggiungono Barbed Wire ed Electrified Barbed Wire. La ricerca costa rispettivamente 60.000 e 180.000, per un totale di 240.000. Le offerte del Black Market di 40.000 e 80.000 sono acquisti separati. Fonte secondaria in SOURCES.md.

I tre New Year’s Gift valgono 40.000 (dorato) e 25.000 (verde o blu) a Notoriety 1. Valuable Cargo Exotic vale 400.000 e il sequestro 100.000. Il confronto usa i cinque moltiplicatori Smuggler di rules.json, lasciando separato il sequestro. I 30 minuti di apertura sono la durata prima degli attrezzi. I valori di inventario dei regali sono di listino. I ricavi al Fence sono documentati per ID, senza dedurli automaticamente dal listino. Le casse Uncommon valgono 6.250 al sequestro, quella Epic 10.000. Per Grenade Launcher Shell il listino aggiornato è 500.000 e il ricavo a Notoriety 1 è 200.000.


## Pianificazione dei raid

Il costo opportunità dei Decoder somma la rivendita al Fence calcolata per ciascun pezzo alla Notoriety attuale. Serve a confrontare il ricavo sacrificato. I prezzi di acquisto dei Decoder restano da accertare. Per i veicoli si usa l’investimento del garage, comprensivo dei Cargo Rack installati. La ricerca è esclusa. Le configurazioni prive di un prezzo completo non ricevono il primato economico. Il numero di viaggi non moltiplica il costo di acquisto.

## Listini del 20 dicembre 2026

I listini di [Barbed Wire](https://robrun.kulink.app/wiki/items/barbed_wire_1/) e [Electrified Barbed Wire](https://robrunguide.app/en-US/items/barbed_wire_electric_1) sono 40.000 e 80.000. Coincidono con le offerte registrate ma rimangono campi distinti. Le basi di vendita restano 16.000 e 32.000. I prezzi dei cosmetici in B-Coins non entrano nei calcoli in dollari.
