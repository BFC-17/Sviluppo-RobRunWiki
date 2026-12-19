# Pianificazione dei raid · 19 dicembre 2026

Branch locale `features/BFC`. Snapshot Steam 27506826. Le modifiche restano nella working tree. Nessuna nuova dipendenza o servizio esterno.

## Calcolatore e provenienza

La voce degli strumenti `#/raid` usa menu, ricerca, icone, preferiti, catalogo e persistenza v2 della wiki. I quattro selettori permettono anche di simulare un percorso parziale. `forms.raid` conserva plot, fusibili, bonus, ordinamento e filtro. Le preferenze di trasporto restano separate per ID di accesso. I controlli consentono di sostituire i fusibili, svuotare un pannello, rimuovere una struttura o azzerare il calcolatore con conferma.

Difesa per pannello = base + somma delle quantità per la potenza dei rispettivi fusibili + eventuale bonus Bunker di 3. Gli effetti provengono da `data/module-effects.json`. I quattro Electronic Fuse valgono 1, 3, 5 e 20. I Decoder valgono 1, 3 e 5. Il riepilogo somma i requisiti. Ogni pannello deve essere coperto individualmente. Le eccedenze restano sul singolo pannello. I suggerimenti e le descrizioni del client documentano il funzionamento dei pannelli. I valori strutturali provengono dal confronto con [Wikily](https://wikily.gg/rob-run/base-defense), [Companion](https://robruncompanion.com/raid-calculator/) e [Base Building](https://robrunmap.wiki/systems/base-building/). La verifica definitiva delle regole server richiede prove in partita.

| ID struttura | Difesa | Slot | Stato |
|---|---:|---:|---|
| trailer-uncommon | 5 | 9 | Attiva |
| small-house-epic | 15 | 27 | Attiva |
| mansion-legendary | 30 | 42 | Disabilitata |
| car-garage-uncommon | 4 | 6 | Attiva |
| large-car-garage-epic | 6 | 12 | Attiva |
| warehouse-epic | 10 | 15 | Attiva |
| grow-room-epic | 5 | 9 | Attiva |
| chemical-laboratory-epic | 3 | 6 | Attiva |
| workshop-epic | 5 | 9 | Attiva |
| car-lift-uncommon | — | — | Pannello non documentato |
| helipad-legendary | — | — | Pannello non documentato |
| crypto-farm-1-epic | 5 | 9 | Disabilitata |
| farm-fence-common | — | — | Pannello non documentato |
| mesh-fence-uncommon | 2 | 3 | Attiva |
| metal-fence-epic | 5 | 6 | Attiva |
| concrete-fence-legendary | 10 | 9 | Attiva |

Mansion e Crypto Farm sono escluse dal calcolo in attesa di conferma della disponibilità in partita, in linea con [ROB RUN Database](https://robrundb.com/coming-soon). Per le strutture senza pannello documentato il contributo al calcolo è nullo. Non si presume che siano prive di ogni protezione.

La programmazione dinamica conserva le alternative migliori per potenza e insieme di rarità. Elimina i percorsi in cui si può togliere un Decoder, combina i risultati dei pannelli e raggruppa le quantità identiche. Le priorità sono quantità, eccedenza e ricavo sacrificato al Fence secondo la Notoriety. Per i criteri economici vedere [Economia](ECONOMY.md).

## Guide per accesso

Tutte le 19 schede di Room Key, Keycard e ID Card hanno la guida. Il Drill aggiunge il caveau principale. Restano fuori chiavi per singole casseforti, cassette, depositi personali e Yacht Key senza accesso a una stanza documentato. Un punto interrogativo indica un valore non confermato. I collegamenti rimandano alle osservazioni della community. Le cifre di carico servono per pianificare e possono variare sul server.

| ID | Area e fonte | PC × punti | Casseforti | Cargo |
|---|---|---:|---:|---:|
| room-key-epic | [Equipment Store West](https://pro-robrun.ru/en/guides/loot-equipment-store-west/) | 1 × 1 | 2 | 2–4 |
| room-key-epic-2 | [Gun Shop West](https://pro-robrun.ru/en/guides/loot-weapon-store-west/) | 1 × 1 | 2 | 2–4 |
| room-key-epic-3 | [Equipment Store East](https://pro-robrun.ru/en/guides/loot-equipment-store-east/) | 1 × 1 | 2 | 2–4 |
| room-key-epic-4 | [Cottage 05](https://pro-robrun.ru/en/guides/loot-cottage-west/) | 1 × 2 | 1 | ? |
| room-key-epic-5 | [Convenience Store Downtown](https://pro-robrun.ru/en/guides/loot-minimarket-1/) | 1 × 1 | 1 | 1 |
| room-key-epic-6 | [Reef Hotel](https://pro-robrun.ru/en/guides/loot-reef-hotel/) | 1 × 1 | 2 | 4 |
| room-key-epic-7 | [Pharmacy Downtown](https://pro-robrun.ru/en/guides/loot-pharmacy-1/) | 1 × 1 | 1 | 2 |
| room-key-epic-8 | [Pharmacy Sunny Beach](https://pro-robrun.ru/en/guides/loot-pharmacy-2/) | 1 × 1 | 1 | 2 |
| room-key-epic-9 | [Gun Shop East](https://pro-robrun.ru/en/guides/loot-weapon-store-east/) | 1 × 1 | 2 | 2–4 |
| room-key-epic-10 | [Gas Station sinistra](https://pro-robrun.ru/en/guides/loot-gas-station/) | 1 × 1 | 1 | 4 |
| room-key-epic-11 | [Convenience Store Sunny Beach](https://pro-robrun.ru/en/guides/loot-minimarket-3/) | 1 × 1 | 1 | 1 |
| room-key-legendary | [Strip Club VIP](https://pro-robrun.ru/en/guides/loot-strip-club/) | 1 × 2 | 2 | ? |
| room-key-legendary-2 | [Gas Station destra](https://pro-robrun.ru/en/guides/loot-gas-station/) | 1 × 1 | 2 | 7 |
| keycard-legendary | [Gallery](https://pro-robrun.ru/en/guides/steal-big-egg/) | 1 × 2 | 2 | ? |
| keycard-legendary-2 | [Police Station, primo accesso](https://pro-robrun.ru/en/guides/raid-police-station/) | ? | 3 edificio | ? |
| keycard-legendary-3 | [Cottage 03](https://pro-robrun.ru/en/guides/loot-cottage-north/) | 1 × 1 | 2 | ≈ 8 |
| keycard-legendary-4 | [Grand Hotel](https://pro-robrun.ru/en/guides/steal-buletti-soltempra/) | 1 × 2 | 2 | 8 |
| id-card-exotic | [Police Station, armeria](https://pro-robrun.ru/en/guides/raid-police-station/) | 1 × 2 | 3 edificio | 3 |
| id-card-exotic-2 | [Bank, deposito oro](https://pro-robrun.ru/en/guides/rob-luti-bay-bank/) | ? | 0 | ? |
| drill-legendary | [Bank, caveau principale](https://pro-robrun.ru/en/guides/rob-luti-bay-bank/) | ? | 3 | ≈ 5 |

- Nella scena city sono stati riscontrati 17 computer in 16 edifici, punti contanti in sei edifici e otto posizioni Cargo. I tipi di interazione sono confrontati con [ROB RUN Status](https://robrunstatus.com/guides/keys). La guida distingue utilizzi e strumenti, la [capacità USB](https://pro-robrun.ru/en/guides/usb-hacking-tool/) di cinque punti e la capacità del Code Tablet di quattro. È previsto un Mini Drill per cassaforte grande.
- Nei quattro negozi di armi e attrezzatura le guide riportano due casse garantite in totale, Uncommon o Epic, più fino a due Cargo casuali. Le probabilità delle singole varianti restano ignote. I [Growing Bushes](https://robrun.pro/en/guides/ref-bushes) sono possibili a Cottage 03 e Grand Hotel.
- Le indicazioni di [Timesaver](https://timesaver.gg/blog/rob-run-police-station) e [Pro ROB RUN](https://pro-robrun.ru/en/guides/raid-police-station/) divergono sulle casseforti della polizia. Il conteggio vale per l’edificio. Alla [banca](https://pro-robrun.ru/en/guides/rob-luti-bay-bank/) la guida esterna riporta dieci borse e una cassaforte trasportabile. Per pianificare si parte dalle cinque posizioni nel client. Le posizioni fisiche non garantiscono uno spawn. Rimangono da campionare probabilità, quantità per variante e contenuto dinamico delle stanze.

## Trasporto

Per ogni ID si usa la dimensione Cargo del catalogo, con la regola generale di uno slot. Nelle stanze variabili si propone il massimo segnalato. Il giocatore può cambiare quantità e squadra. Un carico ignoto resta vuoto fino all’inserimento manuale.

Il modello del garage genera configurazioni compatibili di Cargo Rack ed esclude i veicoli della polizia. Si enumerano gruppi fino a un veicolo per giocatore con posti sufficienti. I viaggi sono il rapporto tra slot richiesti e capacità complessiva arrotondato per eccesso. Si confrontano i gruppi col minor numero di viaggi, ordinabili per veicoli, portacarichi, spazio sprecato e investimento. La vista propone fino a dieci alternative, con una configurazione per gruppo di modelli.

## File

- Nuovi dati e interfaccia in `data/raid.json`, `src/raid-model.js`, `src/raid.js` e `assets/raid.css`.
- Integrazione in `index.html`, `src/app.js`, `src/catalog.js`, `src/favorites.js`, `src/storage.js`, `src/visuals.js` e `src/locales/{it,en,ru}.yaml`.
- Controlli in `package.json`, `scripts/verify-key-map.mjs`, `scripts/verify-raid.mjs`, `tests/raid.test.mjs`, `tests/raid-browser.mjs`, `tests/identity.mjs`, `tests/revision.mjs` e `tests/sessions.mjs`.
- Documentazione in README, SOURCES, MISSING_DATA, ECONOMY, CHANGELOG, PROGRESS e RAID-REPORT. Catture in `qa-raid/`.

## Verifiche e stato finale

| Ambito | Esito |
|---|---|
| Calcolatore e combinazioni | COMPLETATA · 16 record controllati, 14 attivi, casi misti e vuoti, test sintetico fino a 1.692 punti e confronto con enumerazione indipendente per soglie 1–50 |
| Guide e collegamenti | COMPLETATA · 19 chiavi e un Drill, accesso rapido, immagini decodificate e destinazioni controllate per ID |
| Distribuzioni server | DA VERIFICARE · per le quantità sconosciute vedere la tabella e MISSING_DATA |
| Trasporto | COMPLETATA · Solo, Duo e Trio, posti, capacità, Garage, compatibilità, prezzi confrontati anche per enumerazione indipendente, viaggi multipli |
| Persistenza e preferiti | COMPLETATA · cambio lingua, refresh, preferiti, cancellazione e riavvio di Chromium con Small House e 27 Epic Fuse, 96 punti |
| Lingue e interfaccia | COMPLETATA · 20 guide × 3 lingue × 3 larghezze (360, 820, 1440), controllo console, link, immagini e overflow. Ispezione di screenshot rappresentativi. Sei esempi conservati in qa-raid |
| Regressioni | COMPLETATA · test:all superato con 90 test unitari, immagini e suite Chromium. Dopo l’estensione dei controlli, test:raid ripetuto e 92/92 test unitari superati. test:visual superato su otto viste esistenti, tre lingue e cinque dimensioni |
| Build locale e controlli | COMPLETATA · 713 file, lint superato, typecheck del progetto 8/8, images:report rigenerato, git diff --check pulito |

Per ripetere i controlli eseguire npm.cmd run test:all, npm.cmd run test:visual, npm.cmd run lint, npm.cmd run typecheck e npm.cmd run build. Il confronto con la scena richiede il client locale come descritto nel README. Non sono state eseguite prove su un server di gioco.
