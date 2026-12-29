# ROB RUN Wiki · Atlante di Looty Bay

Wiki in italiano, inglese e russo con strumenti decisionali per il gioco Windows di Kefir, app Steam 4262460. Il catalogo economico usa la versione 0.7.0, build 4055 del 27 novembre 2026. Gli aggiornamenti successivi e le fonti per versione sono registrati in SOURCES.md.

## Avvio

Richiede Node.js 22 o successivo. Dalla directory del progetto eseguire il comando seguente.

```powershell
npm.cmd start
```

Aprire **http://127.0.0.1:4173/**. Su altri sistemi è disponibile `npm start`. Il server ascolta sull’indirizzo locale. La variabile PORT permette di scegliere un’altra porta. Usare lo stesso indirizzo e la stessa porta per ritrovare i dati personali del browser.

## Privacy e pagine statiche

Consultare [audit privacy](PRIVACY-AUDIT.md) e [Cloudflare Pages](PUBLICATION.md). Il server locale genera le informative in memoria all’avvio. Dopo modifiche ai cataloghi YAML o al generatore, riavviare npm.cmd start per vedere le nuove pagine. Con il server locale aprire /it/privacy/, /en/cookies/ o /ru/terms/. Il comando npm.cmd run test:privacy prova pagine, storage, rete e scelte con un profilo temporaneo. Le informative 1.0 sono state approvate dai gestori il 22 dicembre 2026. Per ripetere il test sui file statici usare npm.cmd run test:privacy -- seguito dal percorso della directory stampata da npm.cmd run build:public. Il test replica gli header su loopback, controlla il contenuto della distribuzione e verifica anche la navigazione privata. Il dominio pubblico è https://robrunwiki.pages.dev. Per conservare il testo dei filtri tra visite, aprire Impostazioni privacy e abilitare la preferenza funzionale. La verifica HTML di Search Console non aggiunge script. AdSense resta inattivo.

### Pagine indicizzabili

La build Pages genera le pagine canoniche e la sitemap a partire dai cataloghi. Aprire ad esempio `/it/vehicles/` o `/ru/scheda/kl-545-mk1-uncommon/`. I collegamenti già condivisi con `#/` restano validi. `npm.cmd run test:seo` controlla HTML senza script, accesso diretto, refresh, preferiti, lingua e navigazione sui due formati di URL. La procedura per verificare la proprietà e inviare la sitemap è in [PUBLICATION.md](PUBLICATION.md).

### Lettore di schermo virtuale facoltativo

La prova locale usa il bundle browser originale di @guidepup/virtual-screen-reader 0.33.0 (MIT), senza dipendenze nell’app. In PowerShell, con il browser di test disponibile, eseguire dalla radice del progetto.

```powershell
$reader = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ('rr-reader-' + [guid]::NewGuid()))
npm.cmd pack @guidepup/virtual-screen-reader@0.33.0 --ignore-scripts --pack-destination $reader.FullName
tar -xf (Join-Path $reader.FullName 'guidepup-virtual-screen-reader-0.33.0.tgz') -C $reader.FullName package/lib/esm/index.browser.js
npm.cmd run test:reader -- (Join-Path $reader.FullName 'package/lib/esm/index.browser.js')
```

Il test accetta soltanto l’impronta del bundle verificato e lo valuta in un contesto separato di Chromium su loopback. Non richiede modifiche alla CSP. È separato da test:all per mantenere la suite ordinaria eseguibile offline senza pacchetti aggiuntivi.

## Timer e notifiche

Il pulsante Riavvia ripete la durata e la quantità del ciclo salvato, anche se la configurazione del tavolo è cambiata. Serve conferma per azzerare un ciclo attivo o in pausa. A scadenza basta un clic. Se un altro ciclo occupa il tavolo occorre terminarlo o annullarlo prima. I vecchi timer privi di durata conservano le altre azioni.

Gli avvisi sono facoltativi. Scegli un suono e il volume, poi usa Prova suono. Lascia aperta la wiki e consenti l’audio nel browser. Più scadenze nello stesso istante producono un unico segnale.

## Anteprima AdSense e pubblicazione

Su localhost compare un esempio responsive per pagina. La home lo ospita dopo la copertina, i cataloghi sopra i filtri e gli strumenti dopo i risultati. Impostazioni, preferiti e crediti sono privi di banner. Per nascondere gli esempi usare `?adPreview=0`. Gli attributi `data-adsense-position` identificano home, catalog ed end.

Per integrare le [unità responsive di AdSense](https://support.google.com/adsense/answer/9183362) serviranno ID editore e unità, configurazione del consenso e revisione delle direttive CSP sia nella pagina sia sul server. L'anteprima locale non attiva la pubblicità.

`npm.cmd run build:public` prepara una cartella temporanea con la sola applicazione e il file `_headers`. Per gli hosting che non interpretano questo file, riportare le intestazioni di `scripts/public-files.mjs` nella configurazione HTTP e verificarle sul dominio. La protezione [frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors) richiede l’intestazione HTTP. La build locale completa include anche documentazione di progetto e serve alle verifiche interne.

## Funzioni BFC

Scegliere ITA, ENG o RU dal menu accanto al timer. Al primo accesso la lingua è quella del browser se supportata, altrimenti inglese. La stella salva la scheda o la pagina in [Preferiti](http://127.0.0.1:4173/#/favorites). Il percorso precedente #/preferiti resta valido.

- In [Coltivazione](http://127.0.0.1:4173/#/plants) inserire il numero di tavoli e premere Aggiungi. Gli slot mostrano anche il tempo previsto dopo la selezione. Gestisci configurazione permette di copiare le impostazioni. I timer già avviati mantengono le proprie durate.
- In [Produzione](http://127.0.0.1:4173/#/production) scegliere prodotto, quantità, scorte e laboratori. Senza selezione partecipano tutti. La quantità vuota richiede un ciclo per postazione. Si può modificare la previsione senza alterare il piano in esecuzione. Le scorte sono dichiarate dal giocatore e vanno aggiornate dopo il consumo.
- [Timer](http://127.0.0.1:4173/#/timers) gestisce durata manuale e cicli delle postazioni salvate. [Impostazioni](http://127.0.0.1:4173/#/settings) consente azzeramenti selettivi. Nuovo server conserva lingua, preferiti e grafica. Ripristina tutto rimuove le sole chiavi dell’app.
- Lo stato risiede in localStorage, chiave rob-run-atlante.v2. La vecchia v1 viene eliminata soltanto dopo una migrazione riuscita. Una finestra con modifiche obsolete rilegge lo stato salvato. Il browser può bloccare la persistenza o esaurire lo spazio. In quel caso compare un avviso e le modifiche della sessione possono andare perse alla chiusura.

## Durante una sessione

Il logo riporta alla panoramica. Premere `/` per cercare. Timer e Preferiti si aprono dalle scorciatoie in alto o dal menu laterale.

1. Scegliere la Notoriety nei filtri del catalogo, nel riquadro di vendita di una scheda o accanto ai calcolatori. Il livello viene salvato per tutta la wiki. Tutti i livelli affianca i cinque prezzi nel catalogo e apre i confronti contestuali.
2. Cercare un oggetto con il tasto `/`. La scheda mostra le offerte note, la provenienza, gli utilizzi e le Collection collegate.
3. Nella Collection Table spuntare «In scorta» oppure inserire la quantità esatta. La disponibilità è condivisa fra i set e resta salvata dopo la chiusura del browser. Aprire «Dove trovarlo» per consultare i punti di bottino e le fonti.
4. Nel Calcolatore Cargo scegliere carico e veicolo. I costi unitari e i minuti si salvano per ciascun Cargo. Le installazioni del garage aggiornano la capacità iniziale. Il capitale può includere lo sblocco cumulativo del veicolo oppure una spesa personale.
5. Inserire i costi per ciclo in Coltivazione o Laboratorio. La Panoramica economica permette di ordinare i risultati per investimento, guadagno orario e tempo di rientro.
6. Avviare i timer di produzione o un timer manuale. Le scadenze assolute consentono di recuperare il tempo rimanente dopo il reload.
7. Sulla [World Map](http://127.0.0.1:4173/#/mappa/world) selezionare un distretto. Scegliere il numero di un insediamento o filtrare quelli adiacenti a un edificio speciale usando la sua lettera.
8. In [Spedizioni](http://127.0.0.1:4173/#/shipments) impostare il profilo e aggiungere i nodi a Il mio piano. Il pulsante Esporta conserva il piano anche fuori dal browser. Usare lo schermo intero per esplorare i rami e Tutte le spedizioni per tornare alla vista d’insieme. Scegliere **Stato → Solo ricerche attive** per visualizzare la disposizione delle 171 ricerche abilitate.
9. Aprire [Confronta armi](http://127.0.0.1:4173/#/confronta-armi) o [Confronta armature](http://127.0.0.1:4173/#/confronta-armature) per selezionare le varianti di gioco. Scegliere **Danno pieno** o **Danno minimo** nella scheda della variante per andare alla relativa distanza. **Scala estesa** include le soglie oltre i 100 m. **Curve documentate** mostra i tre intervalli della variante. **Solo estremi** lascia vuoti gli intervalli interni e **Campioni ogni 25 m · stima** mostra misure facoltative come rombi. La scelta vale nelle schede e in entrambi i confronti.
10. Aprire [Expensive Safe](http://127.0.0.1:4173/#/scheda/cargo-expensive-safe-exotic) e selezionare i moduli nella sezione Apertura. La tabella mostra il tempo del singolo carico e il configuratore stima la produzione continua.
11. In [Compare Vehicles](http://127.0.0.1:4173/#/confronta-veicoli) scegliere da due a quattro configurazioni. È possibile trasferirle dalle schede di auto e potenziamenti, salvarle con un nome, esportarle o copiare il link. Con un componente numerico installato, **Variazioni dallo Stock** confronta gli incrementi rispetto alla base di ogni veicolo. Le barre separano i contributi dei componenti e la legenda rimanda alle rispettive schede. Aprire il dettaglio del cambio per confrontare le marce. Nelle [chiavi della Tensa](http://127.0.0.1:4173/#/scheda/fukurou-tensa-uncommon) scorrere i riquadri verso destra per consultare trazione, indici e capacità. La tabella distingue l’aderenza in curva per asse da quella a ruote bloccate. Quando la prima colonna coincide con il valore di serie della stessa auto, Δ A / Stock riassume entrambe le variazioni. Un costo parziale segnala un pezzo senza offerta documentata. Per aprire un collegamento locale occorre un’istanza della wiki allo stesso indirizzo.
12. In [Mappa e luoghi](http://127.0.0.1:4173/#/mappa/world/district-9-23) provare il cambio di area, la ricerca di un oggetto o di una Collection, la misura e la condivisione della vista. Le distanze sono espresse nelle unità dell’area. In Settlement scegliere il gruppo dei lotti per confrontarlo con la propria sessione. La scelta viene conservata separatamente per insediamento.

13. In [Collection](http://127.0.0.1:4173/#/collections) selezionare un’icona per aprire il relativo oggetto. Per il tracker e le ricompense aprire il nome del set.
14. Al [Motel](http://127.0.0.1:4173/#/mappa/lair/hub-hubbar) espandere Barter per sfogliare tutti gli scambi. Nella scheda [Action Camera Epic completa](http://127.0.0.1:4173/#/scheda/action-camera-epic) sono visibili le due alternative. La scheda [Fan](http://127.0.0.1:4173/#/scheda/fan-uncommon) mostra l’effetto e gli altri moduli di crescita.
15. Sulla World Map aprire un Settlement numerato e scegliere una delle mappe. In «Riconosci il layout» indicare i numeri dei lotti osservati, aprire un gruppo e salvarlo per la propria partita.

La [guida del terzo aggiornamento](TERZO_GOAL.md) raccoglie formule, mappe, limiti dei dati e controlli sul client. La [guida della revisione](REVISIONE.md) descrive i controlli, le fonti e la manutenzione delle immagini. Consultare anche il [rapporto di copertura](IMAGE_COVERAGE.md).

## Struttura

| Percorso | Contenuto |
|---|---|
| data/ | Tabelle JSON aggiornabili, ID stabili, fonti, modificatori e ricette |
| GOAL.md | Copia integrale dell’obiettivo originale, utilizzabile insieme al checkpoint anche fuori dal thread |
| src/locales, src/i18n.js | Dizionari YAML, formati locali e selezione della lingua |
| src/storage.js, src/settings.js | Schema, migrazione, integrità e cancellazioni mirate |
| src/stations.js, src/production.js, assets/studio.css | Postazioni e piani |
| src/timer-model.js, src/timers.js | Istantanee e gestione delle scadenze |
| src/catalog.js | Caricamento, relazioni, categorie, dizionario italiano e tooltip |
| src/economy.js | Motore puro di vendita, Collection, Cargo, ROI e cicli |
| src/production-model.js | Modello dei cicli di coltivazione e produzione virtuale |
| src/ui.js, src/visuals.js, assets/interface.css | Componenti degli oggetti, rarità e navigazione SVG |
| assets/rob-run-wiki.svg, assets/theme.css | Marchio con firma by BFC & Doke e colori delle categorie |
| src/shipments-model.js, src/shipments.js | Grafo, vista a elenco, filtri e piano |
| src/compare-model.js, src/comparisons.js | Calcoli e grafici delle varianti virtuali di ROB RUN |
| src/map-model.js, src/maps.js, assets/maps/ | Cartografia locale e ricerca per punto, oggetto o Collection |
| src/vehicle-model.js, src/garage.js | Slot, calcoli, configuratori e Compare Vehicles |
| src/workbench-model.js, src/workbench.js | Tempi e capacità del Cargo Workbench |
| src/falloff.js | Grafici delle singole varianti del videogioco |
| src/ | Viste e controlli del browser, ricerca e persistenza |
| assets/ | Stile, illustrazione ufficiale Steam e icone originali |
| scripts/ | Server locale, strumenti per il client Steam e per Chromium |
| tests/ | Verifiche delle formule, integrità dei dati e navigazione reale |

Il frontend usa moduli JavaScript nativi e JSON. La wiki funziona come sito statico senza installare pacchetti. Per una nuova frase aggiungere la stessa chiave in tutti e tre i file YAML. La libreria interna accetta mappe piatte di stringhe su una riga, valori tra virgolette doppie e parametri tra graffe. Per contenuti dinamici usare t, count e i formati Intl. Gli ID di gioco sono indipendenti dalla lingua. Il server deve servire anche i file .yaml.

## Verifica

```powershell
npm.cmd run audit:security
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:all
npm.cmd run build
npm.cmd run build:public
npm.cmd run test:visual
node scripts/audit-stats.mjs --check
```

La wiki usa JavaScript nativo. Il lint locale usa il parser di Node, verifica il collegamento dei moduli tramite VM Modules e controlla i riferimenti e i fogli di stile. Node può segnalare l’API sperimentale usata da questa verifica. Il controllo dei tipi valida a esecuzione i dati JSON e le uscite dei modelli, senza compilatore TypeScript. La build crea una copia statica locale in una directory temporanea, verificando i file byte per byte. I diritti di redistribuzione delle immagini restano da controllare.

La prova `npm.cmd run test:visual` produce 180 catture nella sottocartella rob-run-bfc-qa del percorso temporaneo di sistema. La cartella qa-bfc del progetto conserva quindici esempi, l’impronta delle verifiche del client e il CSV dell’audit, esclusi dalla copia statica. La prova `npm.cmd run test:identity` è inclusa in `test:all` e controlla la barra, il logo e i prezzi a cinque risoluzioni. La prova funzionale usa un profilo temporaneo di Chrome e un server locale su porta dinamica. CHROME_PATH permette di indicare l’eseguibile. Nel sandbox Windows di sviluppo la prova è stata eseguita con RR_TEST_SINGLE_PROCESS=1 per il profilo temporaneo limitato a localhost.

I progressi verificati, gli interventi aperti e il metodo di calcolo delle percentuali sono in [PROGRESS.md](PROGRESS.md). [ECONOMY.md](ECONOMY.md) contiene le convenzioni di calcolo. [SOURCES.md](SOURCES.md) e [MISSING_DATA.md](MISSING_DATA.md) documentano fonti e limiti. Per la manutenzione consultare [AGENTS.md](AGENTS.md) e [TODO.md](TODO.md).


## Note sulla patch

Il menu espandibile raccoglie le versioni per data. La voce Christmas Update conserva la rotta #/christmas e i collegamenti alle sottosezioni. Per aggiungere una voce seguire [la procedura](TODO.md).

## Christmas Update

Eseguire `npm.cmd run test:christmas` per controllare la pagina dedicata e le schede in italiano, inglese e russo con Chromium. Gli screenshot di prova si trovano nella cartella temporanea rob-run-christmas-qa. Le conferme del client precedente sono archiviate in qa-bfc/steam-27322087.json. Il controllo dei nuovi nomi, testi, azioni e sprite richiede la build Steam 27506826. Usare `node scripts/audit-stats.mjs --check` per controllare il registro locale.

Per riprodurre il confronto in `qa-christmas/comparison.json` eseguire `node scripts/christmas-diff.mjs` dalla radice con lo storico Git locale disponibile. Il comando legge il riferimento 49a710d e genera soltanto il confronto. Vedere il [report natalizio](CHRISTMAS-REPORT.md).


## Raid Calculator

Aprire `#/raid` dagli strumenti oppure una scheda di accesso e scegliere la guida al raid. Il [report](RAID-REPORT.md) elenca copertura, fonti e limiti. Eseguire `npm.cmd run test:raid` per il controllo in Chromium delle tre lingue. Le catture finiscono nella cartella temporanea `rob-run-raid-qa`. Con il client installato usare `node scripts/verify-raid.mjs "<percorso a StandaloneWindows64>"` per confrontare la scena city.


## Icone dei luoghi

Con la build Steam indicata in data/map-icons.json, eseguire `node scripts/export-icons.mjs "<percorso a StandaloneWindows64>" --map`. A ogni cambio di build verificare i riferimenti prima di rigenerare i PNG. `node tests/map-icons.mjs` controlla marker e Collection collegate in Chromium ed è incluso in test:doke.

Per la configurazione HTTPS, gli header e i limiti relativi alle licenze consultare [Preparazione alla pubblicazione](PUBLICATION.md).
