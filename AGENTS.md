# Lavorare su ROB RUN Wiki

GOAL.md conserva una copia integrale dell’allegato originale goal-objective.md. Preservare la specifica e le istruzioni successive del proprietario. Ripartire dai file del progetto e dalle verifiche correnti.

## Checkpoint permanente

Dopo ogni fase significativa di programmazione, aggiornare PROGRESS.md nella radice prima di passare alla fase successiva. Registrare data e ora in Europe/Rome, percentuale complessiva, percentuale e barra testuale di ogni funzionalità, elementi censiti e inseriti, risultati dei test, errori, criticità, dati da verificare e prossima operazione riproducibile. Indicare cosa è completato, in sviluppo o da implementare. Una verifica conta soltanto dopo aver ispezionato il risultato. Una modifica che invalida un controllo lo riapre. Aggiungere i nuovi criteri al denominatore quando cambia la specifica.

All’inizio di ogni sessione leggere PROGRESS.md e TODO.md, confrontarli con i file e continuare dal primo requisito aperto. Conservare il Goal e il lavoro già svolto.

## Dati e codice

- Mantenere gli ID esistenti, usati per i salvataggi locali. Un nome uguale può indicare oggetti o rarità differenti.
- Associare ogni dato a una fonte e a uno snapshot. Un valore di listino, un costo di ricerca e un prezzo di acquisto hanno significati distinti.
- Usare null per un valore ignoto. Uno zero rappresenta una quantità documentata o una scelta esplicita del giocatore.
- Mantenere i moltiplicatori in data/rules.json. Riutilizzare src/economy.js e src/production-model.js. Conservare i confronti economici su tutte le viste che espongono valori di vendita.
- Mantenere le descrizioni in italiano e i nomi del gioco in inglese. Aggiungere termini di interfaccia e tooltip al catalogo condiviso.
- Per un’immagine, verificare l’identità della variante e i diritti sulla risorsa. Preferire gli asset del gioco e conservare la provenienza. Rappresentare le lacune con il placeholder.
- Eseguire i test di README.md. Verificare anche la pagina interessata dal normale punto di ingresso. Aggiornare SOURCES.md, MISSING_DATA.md, ECONOMY.md e CHANGELOG.md quando cambiano i fatti descritti.

## Revisione del 12 dicembre

Consultare anche [REVISIONE.md](REVISIONE.md). Conservare separatamente il primo Goal e PROGRESS_ORIGINALE.md. Per le immagini verificare data/image-sources.json e gli ID delle varianti. Collegare i nuovi riferimenti con objectLink o link di src/ui.js. Evitare caricamenti da domini esterni nelle viste ordinarie. Usare i modelli condivisi di Shipments e dei confronti di gioco. Aggiornare IMAGE_COVERAGE.md con npm.cmd run images:report e verificare la suite npm.cmd run test:all. La gestione del rinnovo della quota è esterna al progetto.

