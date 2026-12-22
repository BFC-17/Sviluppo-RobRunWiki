# Attività e manutenzione

PROGRESS.md registra le prove effettuate e lo stato di ciascuna funzionalità. Ripartire dai criteri ancora aperti. Il [registro delle lacune](MISSING_DATA.md) identifica, per ciascuno, fonti già consultate e prova mancante. Per i comandi ripetibili consultare [TERZO_GOAL.md](TERZO_GOAL.md).

- Alla prossima patch ripetere `npm.cmd run test:expansion` e la verifica del client per Shipments. La cattura del 14 dicembre contiene anche la voce sospesa. Controllare le soglie intermedie delle varianti virtuali per ID e versione. Per i 46 ID controllare i 92 punti interni e ripetere le 368 letture nei due confronti. I riferimenti per variante sono in `curveReview.byId`.
- Alla prossima patch ricontrollare il cumulo di Turbo e Intercooler e i coefficienti per asse. Le basi laterali e a ruote bloccate sono state riscontrate su tutti gli 11 modelli. Cercare un’offerta effettiva per Brake Rotor alla prossima patch. Controllare a ogni patch le ricette della Suspicious Door e la disponibilità dei moduli tecnici. Le reti stradali dipendono dal server.

## Manutenzione

- Alla prossima patch, confrontare prezzi, tempi, ricette e regole di Notoriety con la nuova build. Registrare differenze e data.
- Acquisire dati primari per campi ancora N/A, con attenzione a costi reali, condizioni dei venditori e contenuto dei Cargo.
- Verificare i sette ID tecnici elencati in IMAGE_COVERAGE.md quando saranno disponibili chiavi e immagini autentiche. Controllare Electronic Fuse Exotic alla prossima revisione dei prezzi.
- Verificare le condizioni di riuso per ogni asset prima di qualsiasi pubblicazione. La procedura per un export autorizzato è in REVISIONE.md.
- Aggiornare data/comparison.json solo con curve documentate della stessa build e regole del server confermate. Verificare la disponibilità di Smoke Grenade alla prossima patch e confrontare il grafo degli sblocchi.
- Integrare nuove coordinate con area, sistema di riferimento e provenienza. Documentare separatamente il rischio degli eventi di gioco.
- Per estendere il catalogo con alternative di Collection, usare alternatives soltanto dopo una prova che gli oggetti sono intercambiabili nello stesso slot.
- Per ogni build Steam ripetere l’audit con il percorso locale del client indicato in BFC-DATA.md. Verificare anche la durata unitaria del reattore e le nove combinazioni con i freezer.
- Per ogni patch confrontare i tre cataloghi YAML con il client, eseguire le prove in README e controllare il linguaggio delle nuove frasi dinamiche. Consultare [checklist BFC](BFC-CHECKLIST.md) e [audit per campo](BFC-DATA.md).


## Dopo il Christmas Update

Ripartire dal [registro per criterio](MISSING_DATA.md#verifiche-residue-per-criterio). Alla prossima build confrontare il registro delle statistiche prima di rinnovare le conferme. Conservare separatamente dati di presentazione del client, osservazioni in partita e listini della community.

## Nuove patch

Aggiungere in src/patches.js una voce con ID stabile, titolo localizzato e data ISO verificata. Collegare la vista in src/app.js e aggiornare le tre lingue, le fonti e le prove di navigazione. Conservare tutte le rotte e le sottosezioni precedenti. Il menu ordina automaticamente dalla data più recente. Prima della distribuzione seguire [la guida](PUBLICATION.md).
