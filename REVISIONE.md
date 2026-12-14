# Revisione della wiki · 12 dicembre 2026

Il [checkpoint](PROGRESS.md) misura i criteri di accettazione del progetto. La [copertura](IMAGE_COVERAGE.md) conta esclusivamente le entità con immagine autonoma. Il [Goal precedente](GOAL.md) e il suo [registro](PROGRESS_ORIGINALE.md) restano separati.

## Navigazione e dati

- Le 23 voci di navigazione e le categorie delle ricerche usano disegni SVG originali di `src/visuals.js`. I pulsanti dei gruppi espongono lo stato di apertura e la pagina attiva è indicata anche per chi usa una tastiera.
- `src/ui.js` risolve nome, icona, rarità e destinazione dello stesso ID. `assets/interface.css` contiene le variabili e i gradienti comuni. Il catalogo ha cinque rarità. I tre livelli di Harvest Bag presenti sono Uncommon, Epic e Legendary.
- `data/item-variants.json` distingue 56 voci con nome e rarità identici. Le destinazioni delle chiavi derivano dalla descrizione in inglese del client. Queste destinazioni indicano l'utilizzo della chiave. I punti di ritrovamento restano quelli documentati nel catalogo.
- I confronti delle ricette e dei prodotti risolvono l'ID della qualità selezionata. Il freezer segue la capacità del reattore scelto anche quando il prodotto ha una qualità diversa. Le Collection mostrano la grafica della cassa dello slot, conservando il riferimento economico del premio e le quantità condivise. Gli slot 1 e 2 hanno lo stesso valore ma una grafica diversa.

## Shipments

[Apri l'albero locale](http://127.0.0.1:4173/#/shipments). Il filtro per nome o ID cerca in tutti i rami. Un clic su una categoria apre il ramo e azzera i filtri. In modalità albero i prerequisiti fuori filtro restano visibili in trasparenza. La freccia nel nodo evidenzia il percorso, il nome apre la scheda. Adatta ridimensiona il grafo e Centra porta in vista la selezione. Su telefono è disponibile la vista a elenco.

| Ramo | Nodi | Costo lordo | Acquistabili |
|---|---:|---:|---:|
| Documents | 9 | $ 4.580.000 | 9 |
| Vehicles | 24 | $ 7.980.000 | 24 |
| Construction | 17 | $ 1.785.000 | 17 |
| Furnishings | 29 | $ 1.862.000 | 29 |
| Weapons | 42 | $ 15.855.000 | 42 |
| Production | 19 | $ 2.180.000 | 19 |
| Gear | 21 | $ 1.415.000 | 20 |
| Gadgets | 11 | $ 525.000 | 11 |
| **Totale** | **172** | **$ 36.182.000** | **171** |

I conteggi derivano da `data/shipments.json`. Il totale lordo coincide con [MetaForge](https://metaforge.app/rob-run/shipments). Il piano considera $ 36.132.000 acquistabili secondo [ROB RUN WIKI](https://robrunwikijp.com/en/shipments/). Smoke Grenade resta consultabile, con stato sospeso e costo di $ 50.000 escluso dal piano.

My Plan salva obiettivi, ricerche già completate, Settlement e Jail Time in localStorage. La selezione di un obiettivo include gli antenati, anche se condivisi. Segna fatto aggiunge gli sblocchi precedenti. Revocare un prerequisito revoca anche i discendenti. Azzera richiede conferma e mantiene il profilo. Esporta scarica un JSON in formato `rob-run/shipments/1`. Importa verifica gli ID e i requisiti prima di sostituire il piano. File oltre 100.000 byte e ID sospesi vengono rifiutati.

## Confronti nel videogioco

[Confronta armi](http://127.0.0.1:4173/#/confronta-armi) permette quattro selezioni su 46 modelli di gioco. Il menu MK carica la famiglia. La tabella usa la prima colonna come riferimento per le differenze assolute e percentuali. Le barre confrontano i valori della stessa statistica. Un denominatore nullo produce N/A.

[Confronta armature](http://127.0.0.1:4173/#/confronta-armature) incrocia fino a quattro modelli e cinque armature. Campo, cursore da 1 a 100 m, punti rapidi e grafico condividono la distanza. Le linee terminano all'ultimo dato determinabile. N/A indica un risultato ignoto. La simulazione della community è facoltativa e identificata come stima. I limiti dei dati del gioco sono descritti in [MISSING_DATA.md](MISSING_DATA.md).

## Manutenzione delle immagini

1. Eseguire `npm.cmd run images:audit` per l'elenco offline. Controllare anche `npm.cmd run test:images` per la decodifica, i duplicati, i file storici e le dimensioni. La validazione richiede la corrispondenza tra i cataloghi e `data/image-sources.json`.
2. Per riprodurre le verifiche dal client Steam del proprietario, indicare la directory dei bundle della stessa versione. Verificare sempre le autorizzazioni prima di estrarre risorse. L'esportatore rigenera le icone marcate steam-4k e `data/art.json`, conservando gli originali manuali.

```powershell
$client = 'D:\SteamLibrary\steamapps\common\Rob Run\ROB RUN_Data\StreamingAssets\aa\StandaloneWindows64'
node scripts/verify-sprites.mjs $client
node scripts/export-icons.mjs $client
```

3. Per nuove risorse di MetaForge, verificare prima [condizioni](https://metaforge.app/terms), [documentazione API](https://metaforge.app/api-access) e diritti sui singoli file. La tabella pubblica accessibile durante la revisione esponeva gli endpoint di un altro titolo. Nessun endpoint di ROB RUN è dato per scontato. Lo script accetta un export autorizzato normalizzato in un array JSON locale. La chiave interna deve essere già verificata e registrata. Le sette voci tecniche attuali non soddisfano questo requisito. Il campo placeholder conserva il riferimento escluso del client. Lo script verify-sprites.mjs segnala eventuali cambiamenti alla verifica successiva.

| Campo dell'export | Controllo |
|---|---|
| id, key | ID della wiki e ID sorgente riscontrato nella scheda della stessa variante |
| name, type, rarity | Valori identici al record locale, inclusa la sigla MK. Per una rarità assente usare null |
| category, variant | items, cargo o vehicles e descrittore di item-variants.json, oppure null per il descrittore assente |
| endpoint | URL HTTPS documentato di provenienza sotto metaforge.app/api/rob-run/ |
| url | URL WebP effettivamente restituito dal servizio sotto static.metaforge.app/rob-run/items/ con la stessa chiave |
| localReuse, conditions | true esclusivamente con permesso di riuso locale accertato e testo delle condizioni applicabili |

```powershell
node scripts/sync-images.mjs --manifest=export-autorizzato.json
node scripts/sync-images.mjs --manifest=export-autorizzato.json --apply
npm.cmd run images:report
npm.cmd run test:all
```

La prima chiamata verifica i candidati senza rete. Solo `--apply` richiede i WebP autorizzati, con isolamento standard di Chromium. La procedura evita le voci già collegate, assegna un User-Agent al progetto, riusa la cache, attende 3,15 secondi fra richieste e interrompe la coda su HTTP 429 indicando Retry-After. Usare una sola istanza e rispettare il limite condiviso per IP. Non vengono accettati redirect, file sopra 8 MiB, immagini indecodificabili o duplicati fra sprite diversi. I byte originali sono conservati con SHA-256, URL, data e condizioni. Un cambio nel formato richiede una nuova verifica del contratto. Nessuna chiamata API avviene dal sito.

## Verifiche ripetibili

`npm.cmd run test:all` esegue test Node, decodifica, prove interattive della revisione e regressione della wiki esistente. `tests/revision.mjs` controlla anche quattro dimensioni del viewport, contrasto, tastiera e richieste delle risorse. Il test di regressione visita 620 schede e controlla 170 righe delle Collection. I test su rete simulata in `tests/images.test.mjs` coprono il comportamento del client senza contattare MetaForge. Gli asset restano riservati all'uso locale in attesa delle autorizzazioni per la pubblicazione.
