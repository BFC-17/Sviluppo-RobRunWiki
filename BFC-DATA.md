# Audit BFC · 18 dicembre 2026

Catalogo di riferimento 4055 e verifica su client Steam 27322087. Conteggio di valori presenti per campo e numero di record che lo espongono. La presenza non prova la versione del server. Fonti e date per ID in catalog.js, rules.json, weapon-details.json, comparison.json e SOURCES.md.

| Gruppo | Campo | Presenti | Censiti | Riscontro |
|---|---|---:|---:|---|
| items | Danno | 46 | 46 | Snapshot community, server non verificato |
| items | Cadenza (RPM) | 46 | 46 | Snapshot community, server non verificato |
| items | DPS | 46 | 46 | Snapshot community, server non verificato |
| items | Caricatore | 46 | 46 | Snapshot community, server non verificato |
| items | Ricarica (s) | 46 | 46 | Snapshot community, server non verificato |
| items | Portata (m) | 46 | 46 | Snapshot community, server non verificato |
| items | Tempo di mira (s) | 46 | 46 | Snapshot community, server non verificato |
| items | Estrazione (s) | 46 | 46 | Snapshot community, server non verificato |
| items | Moltiplicatore testa | 46 | 46 | Snapshot community, server non verificato |
| items | Dispersione mirata min | 46 | 46 | Snapshot community, server non verificato |
| items | Dispersione mirata max | 46 | 46 | Snapshot community, server non verificato |
| items | Raggio di gioco (m) | 4 | 4 | Snapshot community, server non verificato |
| items | Attesa di gioco (s) | 4 | 4 | Snapshot community, server non verificato |
| items | Segmenti | 5 | 5 | Snapshot community, server non verificato |
| items | Protezione (punti) | 5 | 5 | Snapshot community, server non verificato |
| items | Blocco (%) | 5 | 5 | Snapshot community, server non verificato |
| items | Effetto | 7 | 7 | Snapshot community, server non verificato |
| items | Uso (s) | 7 | 7 | Snapshot community, server non verificato |
| items | Ricarica uso (s) | 5 | 7 | Snapshot community, server non verificato |
| items | Uso in movimento | 7 | 7 | Snapshot community, server non verificato |
| items | Righe aggiunte | 3 | 3 | Snapshot community, server non verificato |
| items | Celle totali | 3 | 3 | Snapshot community, server non verificato |
| items | Tasche | 4 | 4 | Snapshot community, server non verificato |
| vehicles | Posti | 12 | 12 | Snapshot community, server non verificato |
| vehicles | Velocità (km/h) | 11 | 12 | Snapshot community, server non verificato |
| vehicles | Velocità potenziata (km/h) | 7 | 12 | Snapshot community, server non verificato |
| vehicles | Accelerazione (indice) | 11 | 12 | Snapshot community, server non verificato |
| vehicles | Celle bagagliaio | 12 | 12 | Snapshot community, server non verificato |
| vehicles | Retromarcia (km/h) | 11 | 11 | Snapshot community, server non verificato |
| vehicles | Forza frenante (indice) | 11 | 11 | Snapshot community, server non verificato |
| vehicles | Marce | 11 | 11 | Snapshot community, server non verificato |
| vehicles | Salita (m/s) | 1 | 1 | Snapshot community, server non verificato |
| vehicles | Discesa (m/s) | 1 | 1 | Snapshot community, server non verificato |
| vehicles | Quota massima (m) | 1 | 1 | Snapshot community, server non verificato |
| vehicles | Inizio perdita di portanza (m) | 1 | 1 | Snapshot community, server non verificato |

## Limiti del riscontro

- Confermato nel client locale con verify-client.mjs e verify-descriptions.mjs — 33 indici di 11 auto, famiglie di 77 componenti, griglia delle ricerche, 551 identità con descrizioni e 28 etichette.
- Non verificato sul server corrente — i prezzi, i valori numerici dello snapshot community e le 92 soglie interne per 46 ID. Le curve riportano anche i dati estremi, i valori calcolati e le stime facoltative dei giocatori separatamente.
- Non disponibile — i campi null, le probabilità di qualità e di bottino, la resa di polvere e le regole del server sull’armatura. Nessuna conversione a zero.
- Non implementato o sospeso nella versione di riferimento — Plasma Cargo Cutter non ottenibile, Smoke Grenade non pianificabile. Peso non attestato, disabilitato senza dichiararlo assente da ogni build. Anche gli indicatori privi di valori restano fuori dai confronti.
- Obsoleto — il livello 4 iniziale in Mixed è precedente alla modifica del 10 dicembre. Per la prossima patch ripetere il confronto per ID, versione e condizioni del server.

Per Cargo la regola di uno slot deriva dall’indicazione del proprietario del 18 dicembre. Il valore per record prevale sul default. Le destinazioni delle chiavi restano distinte dal luogo di ottenimento. I riferimenti dei venditori sono collegati solo dove il catalogo offre una corrispondenza.

## Registro per ID

Il registro `qa-bfc/statistiche.csv` comprende 10.003 righe relative a 620 schede, mappe, regole e profili. Ogni riga mantiene ID, campo, valore JSON, stato, snapshot e riferimento. Una serie o una ricetta può contenere più valori. Un'evidenza sulla presentazione di un oggetto non dimostra i suoi prezzi o effetti.

| Stato | Righe | Interpretazione |
|---|---:|---|
| Confermato | 2.804 | 2.755 riscontri sul client Steam 27322087, 47 valori Cargo indicati dal proprietario e 2 regole pubblicate dagli sviluppatori |
| Non verificato | 7.120 | Dati secondari, scenari o valori senza riscontro primario, compreso Weight |
| Non disponibile | 76 | Dato nullo, assente o non pertinente |
| Non ancora implementato o sospeso | 2 | Una ricerca sospesa e un modulo non ottenibile |
| Obsoleto | 1 | Indicazione storica sul livello iniziale |

### Riscontri sul client

| Controllo | Righe confermate |
|---|---:|
| Nomi di gioco e associazioni descrittive | 551 + 551 |
| Sprite e diciture di inventario | 550 + 28 |
| Presenza e scostamenti nel grafo Shipments | 171 + 171 |
| Indici delle auto, trazione, identificativi degli slot e famiglie dei componenti | 33 + 7 + 8 + 77 |
| Coordinate di 537 celle, 13 centri, 28 serrature e numero di insediamenti per distretto | 537 + 13 + 28 + 1 |

La statua selezionata manualmente resta distinta dalle 550 associazioni sprite. Nel grafo la verifica riguarda la presenza, gli scostamenti e le 29 categorie iniziali. Il confronto associa ogni identificativo di ramo delle radici a un solo pannello di KeyboardMouseVendorTree. Nei nodi successivi il campo può essere vuoto o indicare un altro ramo, quindi non dimostra la categoria. Costi e prerequisiti del server sono registrati separatamente. La voce sospesa è inclusa nell'impronta di 2.756 righe assieme ai 2.755 riscontri positivi. Il manifesto Steam identifica la build installata. I dati storici conservano i riferimenti di acquisizione.

### Ripetizione

- `node scripts/audit-stats.mjs --check` confronta il CSV e l'impronta delle righe riscontrate su Steam con gli archivi correnti, senza scrivere. Fa parte delle prove automatiche.
- `node scripts/audit-stats.mjs` rigenera il CSV dai dati locali se l'impronta è valida.
- `node scripts/audit-stats.mjs "D:\SteamLibrary\steamapps\common\Rob Run\ROB RUN_Data\StreamingAssets\aa\StandaloneWindows64"` legge il numero di build dal manifesto, esegue i sei verificatori e confronta i distretti riesportati in memoria. Sostituire il percorso per installazioni diverse. Solo dopo l'esito positivo aggiorna `qa-bfc/riscontri-client.json` e il CSV. L'impronta rileva modifiche ai valori verificati, senza garantire il contenuto di una futura patch.

Le fonti dei riscontri editoriali e i limiti relativi al server sono in [SOURCES.md](SOURCES.md) e [MISSING_DATA.md](MISSING_DATA.md).
