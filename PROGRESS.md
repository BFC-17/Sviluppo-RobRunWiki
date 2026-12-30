# Collegamenti social · 2026-12-30 22:17:53 CET · 100%

Interfaccia 100% ██████████ · Pagine pubbliche 100% ██████████ · Verifiche 100% ██████████

Aggiunti tre collegamenti statici nell’ordine TikTok, Instagram e YouTube. I pulsanti circolari precedono timer e lingua. Il footer e la sezione Contatti usano pulsanti ovali con nome e icona. Le pagine legali delle tre lingue hanno la stessa lista di link. I pulsanti non caricano risorse esterne prima del clic.

Superati 104 test unitari, lint e build Pages. Verificati in Chromium ordine, dimensioni, assenza di sovrapposizioni e Contatti a 1.440, 390 e 320 px. Superati anche i controlli dell’intestazione a cinque risoluzioni. Prossima operazione — Pubblicare il ramo quando richiesto e verificare i link sul dominio pubblico.

# Audit sitemap e Search Console · 2026-12-30 03:15:11 CET · 100%

Audit di produzione 100% ██████████ · Build e regressioni 100% ██████████ · Diagnostica Search Console documentata

Verificati 2.007 URL canonici tutti HTTP 200, 8.028 riferimenti hreflang, schema Sitemap per il nucleo XML e corrispondenza tra build e produzione. Sitemap XML e robots.txt rispondono con 200 diretto a entrambi gli user-agent. Introdotta soltanto una copia diagnostica sitemap.txt generata dalla stessa lista. Passati 103 test unitari, build Pages da 2.735 file, lint, audit, SEO browser, suite principali e cinque POST RUM reali con 204. Riprodotti i limiti già noti di incognito, gesto a due dita e sessioni tra finestre in Chromium Cloud. Prossima operazione — Confrontare l’ultimo recupero in Search Console con gli eventi Cloudflare se il rapporto continua a mostrare l’errore. Nessun deploy o merge.

# Mappe mobile · 2026-12-29 20:35:58 CET · 100%

Carico immagini 100% ██████████ · Ripieghi 100% ██████████ · Verifiche locali 100% ██████████

La versione compatta della città usa 2.048 × 2.048 pixel e 134.438 byte. Il profilo touch o stretto mantiene la mappa mondiale da 2.048 pixel anche con lo zoom elevato e usa una traslazione bidimensionale. Lo sfondo cittadino riprova con il PNG originale se il WebP fallisce. Un marker guasto viene sostituito dal simbolo di categoria e il punto resta selezionabile.

Verificati 101 test unitari, sfondi e marker su URL storici e canonici in Chromium a 390 px con scala 3. Simulati errori di rete su sfondo e icona. Verificata anche la build Pages. La produzione ha servito correttamente sfondo e marker in Chromium emulato prima della modifica. Il problema segnalato non è stato riprodotto su un dispositivo fisico. WebKit locale non è disponibile per mancanza di librerie di sistema. Prossima operazione — Dopo il deploy, ripetere sul dispositivo interessato l’apertura della città e lo zoom sulla mappa mondiale.

# SEO e Google Search Console · 2026-12-29 19:58:56 CET · 100%

Metadati 100% ██████████ · Percorsi 100% ██████████ · Compatibilità 100% ██████████ · Collaudo locale 100% ██████████

Build statica con 2.007 URL canonici indicizzabili e tre lingue. Google Search Console può leggere il tag nell'HTML della home. Le pagine richieste direttamente hanno contenuto già presente, canonical, hreflang e metadati social. Pagine utilitarie e schede tecniche non verificate escluse dalla sitemap. Il dominio ufficiale rimane robrunwiki.pages.dev. Superati 101 test unitari, typecheck, lint, audit, build Pages da 2.733 file, controllo dei link, 404, verifica senza JavaScript, prove responsive e 180 catture. Confermati i flussi delle 638 schede, i preferiti, il cambio lingua, il refresh e i calcolatori. Restano le tre limitazioni già riprodotte in Chromium cloud: incognito disattivato, zoom a due dita e comunicazione tra finestre. Sul catalogo veicoli a 390 px, misura locale LCP 76 ms, CLS 0 e primo ritardo di input 1,3 ms. Gli indicatori sul traffico reale e la verifica della proprietà restano disponibili dopo il deployment. Prossima operazione — Pubblicare la build dal branch autorizzato, quindi verificare proprietà e sitemap come descritto in PUBLICATION.md. main invariato.


# Cloudflare Web Analytics · 2026-12-29 19:28:48 CET · 85%

CSP 100% ██████████ · Privacy 90% █████████░ · Verifica SPA 100% ██████████ · Produzione 50% █████░░░░░

Meta tag e _headers consentono https://cloudflareinsights.com in connect-src. Lo script rimane iniettato da Pages. Tutte le 18 pagine legali ereditano l'intestazione. Il beacon effettivo, eseguito in Chromium con risposte simulate, invia richieste anche quando cambia l'hash. Il percorso nel payload rimane /. I controlli privacy riguardano il salvataggio dei filtri. La produzione ha risposto con 200 per lo script e per la preflight CORS, e serve ancora la CSP precedente. Passati 99 test unitari, lint, build pubblica da 711 file e prova con lettore virtuale nelle tre lingue. La prova privacy in Chromium si ferma all’incognito disabilitato dalla policy gestita. Il test locale con il beacon ufficiale ha prodotto un POST iniziale e sei POST durante tre cambi di hash, con risposta 204 simulata e nessun errore CSP o CORS. Il rifiuto della persistenza dei filtri ha lasciato attivi gli invii automatici. Prossima operazione — Verificare il POST reale sul dominio pubblico dopo la promozione della correzione in produzione. Modifiche locali su features/BFC. Il controllo successivo del dominio pubblico ha confermato una sola iniezione e la vecchia direttiva in entrambe le CSP. Nel controllo negativo in Chromium, ripristinare la direttiva di produzione nel test ha bloccato tutti i POST con una violazione connect-src.

# Beacon Pages e icone · 2026-12-29 19:00:12 CET · 100%

CSP e informative 100% ██████████ · Icone 100% ██████████ · Verifiche locali 100% ██████████

Aggiornati il meta CSP e le intestazioni di Pages per il solo beacon automatico di Cloudflare. Confermato robrunwiki.pages.dev nelle informazioni di pubblicazione. Aggiornate le informative nelle tre lingue. Sostituiti 199 WebP per 204 schede con risoluzione nativa superiore e provenienza registrata. Rimangono 7 file a bassa risoluzione e 7 segnaposto. Superati 99 test unitari, lint, audit sicurezza e statistiche, build pubblica, decodifica di 584 file, revisione, integrazioni e navigazione desktop e mobile su 638 schede. Chromium accetta il beacon e l’invio simulato alla stessa origine sulla home e sulla pagina Privacy, mantenendo bloccati gli altri script esterni. La suite completa si ferma alla nota limitazione dell’incognito. Prossima operazione — Verificare la ricezione del traffico Analytics dopo il deploy su Pages.

# Patch Steam, Analytics e immagini · 2026-12-29 18:53:47 CET · 90%

Patch 100% ██████████ · Analytics 80% ████████░░ · Immagini 90% █████████░ · Verifiche 90% █████████░

Concluse le verifiche disponibili nel cloud su features/BFC. Il menu presenta nove comunicati e 88 voci in ciascuna delle tre lingue. Tutti i riferimenti Steam rispondono con 200. Le schede pertinenti espongono note ufficiali datate. Cloudflare Pages inietta un solo beacon sul dominio robrunwiki.pages.dev e la CSP lo blocca. Le rotte con frammento non producono percorso distinto nel beacon. Restano esterni la dashboard, l'approvazione delle informative per un'eventuale attivazione e le relative prove in preview.

Esaminati 549 file in uso, 212 candidati MetaForge e 12 coppie a confronto visivo. Ricompresse 40 immagini PNG con pixel RGBA e metadati preservati, 797.589 byte risparmiati. Zero sostituzioni di asset. Restano 206 file a bassa risoluzione e 7 segnaposto elencati in IMAGE_COVERAGE.md.

Superati 99 test unitari, typecheck, lint, audit, statistiche, build locale e pubblica, suite Doke, immagini, revisione, integrazioni, identità, browser, Christmas e Raid, oltre a 180 catture visuali e prova con lettore virtuale. L'audit browser su 638 schede non ha rilevato errori JavaScript. Le verifiche privacy in incognito, zoom della mappa a due dita e sessioni tra finestre riproducono gli esiti dell'onboarding sulla stessa versione dei file. Il test BFC funzionale passa prima della prova tra finestre.

Prossima operazione — Verificare le impostazioni Analytics in dashboard come descritto in PUBLICATION.md. Verificare i permessi per le immagini MetaForge o acquisire gli originali autorizzati. Per riprodurre le verifiche di navigazione e patch eseguire npm run test:revision e npm run test:christmas con CHROME_PATH configurato, poi npm run build:public. Nessun deploy.

# Patch Steam, Analytics e immagini · 2026-12-29 18:47:36 CET · 50%

Patch 85% ████████░░ · Analytics 60% ██████░░░░ · Immagini 35% ███░░░░░░░ · Verifiche 20% ██░░░░░░░░

Nove comunicati con modifiche pubblicate, incluso il Christmas Update già presente, confrontati con Steam e disponibili nel menu. Collegamenti alle schede e agli strumenti interessati. Lint e build Pages passati. Il dominio documentato pubblica già un beacon automatico che la CSP blocca. Il dominio indicato nel goal restituisce 403 dal proxy. In corso il confronto degli asset con MetaForge e il collaudo desktop e mobile.

# Testi pubblici · 2026-12-23 23:01:01 Europe/Rome · 100%

Testi e dialogo 100% ██████████ · Verifiche 100% ██████████

18 pagine in tre lingue, collegamenti esterni, categorie disponibili e banner. Nessuna modifica ai dati. Superati test:all con 99 test unitari, lint, 8 controlli modello, audit, lettore virtuale, build locale e due build pubbliche identiche. Verificati 18 HTML in Chromium anche sulla porta 4174. La vecchia istanza 4173 conserva i testi in memoria e il riavvio è stato bloccato. Prossima operazione — Usare la porta 4174 o riavviare il server 4173. Nessun deploy.

# Testi pubblici · 2026-12-23 22:51:49 Europe/Rome · 75%

Testi e dialogo 100% ██████████ · Verifiche 50% █████░░░░░

18 pagine in tre lingue, collegamenti esterni, categorie disponibili e banner. Nessuna modifica ai dati. Cinque prove mirate superate prima della rifinitura linguistica. Prossima operazione — Verificare build:public, test:privacy e test:all.

# Privacy · 2026-12-23 02:35:15 Europe/Rome · 100%

Audit 100% ██████████ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 100% ██████████ · Test 100% ██████████ · Documenti 100% ██████████

Conclusa la revisione locale delle informative 1.0 e del banner su features/BFC. Controllati 18 documenti, nove combinazioni lingua e larghezza in ciascun ambiente, riavvio normale, sessioni private, reset, rete, tastiera e lettore virtuale. test:all terminato con codice 0 inclusi 99 test e regressioni browser. test:visual completato con 180 catture. Superati lint, 8 controlli modello, audit sicurezza, statistiche e build. Due build pubbliche identiche con 710 file e _headers. Dettagli in PRIVACY-AUDIT.md. Nessun errore bloccante nel perimetro locale. Restano esterni la verifica del dominio disattivato, i diritti sugli asset e sette immagini pregresse da identificare.

Prossima operazione — Per riprodurre usare npm.cmd run build:public e npm.cmd run test:privacy -- con la directory generata. Nessun deploy. Ripetere i controlli sul dominio solo dopo riattivazione autorizzata.

# Privacy · 2026-12-23 02:29:28 Europe/Rome · 96%

Audit 100% ██████████ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 100% ██████████ · Test 90% █████████░ · Documenti 90% █████████░

Verificati 18 HTML in tre lingue su tre larghezze in locale e sulla build pubblica da 710 file con _headers. Confermate due sessioni private per ambiente, cancellazione e successivo primo accesso, parità comandi, revoca e salvataggi separati. Nessun errore CSP o cookie osservato. Superati 99 test, 8 controlli modello, lint, lettore virtuale, audit e build. Restano sette immagini pregresse da identificare. Dominio disattivato.

Prossima operazione — Controllare esito finale di test:all e test:visual e aggiornare PRIVACY-AUDIT.md.

# Privacy · 2026-12-22 22:35:37 Europe/Rome · 90%

Audit 95% █████████░ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 95% █████████░ · Test 60% ██████░░░░ · Documenti 90% █████████░

Superata prova locale di 18 pagine × 3 larghezze e nove combinazioni del banner, inclusi controllo dello stile e due sessioni private. Cinque prove unitarie mirate superate. Aggiunto tests/pages-preview.mjs. Aggiornata documentazione sull’approvazione dei testi e sui limiti legali separati.

Prossima operazione — Eseguire build e prove su artefatto, verificare regressioni e aggiornare registro finale.

# Privacy · 2026-12-22 22:33:18 Europe/Rome · 60%

Audit 85% ████████░░ · Scelte 80% ████████░░ · Pagine 95% █████████░ · Integrazione 85% ████████░░ · Test 10% █░░░░░░░░░ · Documenti 5% ░░░░░░░░░░

Versione 1.0, aggiornamento del 22 dicembre. Contenuti approvati dai gestori. Banner prima del contenuto con scelta locale esplicita, nessun servizio esterno. Le 18 pagine generate superano il test su contatti e assenza di bozze. Verifica visiva e incognito riaperte.

Prossima operazione — Provare banner e sessioni nei tre formati e nelle tre lingue sul server e nell’output Pages.

# Privacy · 2026-12-22 22:19:09 Europe/Rome · 100%

Audit 100% ██████████ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 100% ██████████ · Test 100% ██████████ · Documenti 100% ██████████

Conclusa la preparazione locale per revisione. Prova test:reader riproducibile in README, esito e limiti in PRIVACY-AUDIT.md. 18 HTML percorsi nelle tre lingue e stato immediato verificato nell’albero nativo. Ripetuti 98/98 unitari, lint e audit. 711 file inclusi gli header identici byte per byte alla build testata. Nessun lettore virtuale incluso nella distribuzione. Dominio disattivato, nessun invio al remoto.

Prossima operazione — Ottenere revisione dei gestori e permessi sugli asset prima di autorizzare la pubblicazione. Verificare configurazioni effettive e tecnologie assistive reali alla riattivazione.

# Privacy · 2026-12-22 22:18:14 Europe/Rome · 99%

Audit 100% ██████████ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 100% ██████████ · Test 100% ██████████ · Documenti 95% █████████░

Aggiunto ed eseguito il test opzionale con Guidepup Virtual Screen Reader 0.33.0 isolato in Chromium. Verificati titoli e contatti di 18 pagine, nomi delle tre chiavi, descrizione, pulsanti e stato salvato del dialogo IT/EN/RU. Per lo stato dinamico controllato direttamente l’albero Chromium. Nessuna installazione nel progetto o modifica al sito.

Prossima operazione — Documentare la riproduzione, verificare lint, audit ed esclusione dello strumento dalla distribuzione.

# Privacy · 2026-12-22 22:15:38 Europe/Rome · 100%

Audit 100% ██████████ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 100% ██████████ · Test 100% ██████████ · Documenti 100% ██████████

Preparazione locale alla revisione completata. test:all e test:visual superati, 638 schede, 17 schede natalizie in 12 combinazioni e 20 guide in 9 combinazioni. Suite unitaria rieseguita dopo l’ultima aggiunta, 98/98. Verifica delle tecnologie assistive limitata all’albero di accessibilità, senza lettore vocale fisico. Dominio disattivato per conferma del proprietario, audit live rinviato. Approvazione legale e diritti aperti in PRIVACY-AUDIT.md. Nessun servizio Google, commit, push o deploy.

Prossima operazione — Revisione dei gestori prima di qualsiasi pubblicazione. Al momento della riattivazione autorizzata ripetere i controlli Cloudflare indicati in PRIVACY-AUDIT.md.

# Privacy · 2026-12-22 22:11:19 Europe/Rome · 98%

Audit 100% ██████████ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 100% ██████████ · Test 90% █████████░ · Documenti 100% ██████████

Il dominio è disattivato. Verifica online esclusa fino a riattivazione autorizzata. Ispezionati i risultati di 98 test unitari e 8 controlli del modello. Controlli di accessibilità in Chromium su nome e descrizione della casella funzionale superati. Controllo privacy passato anche nell’output pubblico isolato di 710 file e _headers. Confermato che la revoca preserva garage, timer e preferiti anche con la chiave v1. Lint e audit di sicurezza superati. Restano in esecuzione test:all e test:visual.

Prossima operazione — Controllare l’esito finale delle suite in esecuzione e il diff di features/BFC.

# Privacy · 2026-12-22 22:07:38 Europe/Rome · 88%

Audit 95% █████████░ · Scelte 95% █████████░ · Pagine 95% █████████░ · Integrazione 95% █████████░ · Test 60% ██████░░░░ · Documenti 90% █████████░

Dominio disattivato per conferma del proprietario. Risposta DNS NXDOMAIN anche da resolver pubblico. Verifica online rinviata alla riattivazione. Aggiunta preferenza funzionale per i termini di ricerca, disattivata di default. Sette test mirati superati. Riaperti browser, regressioni e build.

Prossima operazione — Verificare il consenso locale nelle tre lingue e la rimozione selettiva dopo refresh, aggiornare i documenti.

# Privacy · 2026-12-22 22:04:56 Europe/Rome · 98%

Audit 90% █████████░ · Scelte 100% ██████████ · Pagine 100% ██████████ · Integrazione 100% ██████████ · Test 95% █████████░ · Documenti 100% ██████████

Lavoro locale per revisione. Superati test:all, test:privacy separato e sulla build isolata, test:visual, 97 unitari, 8 typecheck, lint, audit:security e controlli immagini. 638 schede, 20 guide × 9 configurazioni. Build 743 file interna, 710 pubblici più _headers. Aggiunto PRIVACY-AUDIT.md. Confermato errore DNS anche al secondo controllo esterno. NVDA assente. Diritti, dati del titolare, basi, conservazione, Cloudflare e approvazione ancora aperti. Nessun commit, push o deploy.

Prossima operazione — Confermare il dominio Pages e ripetere l’audit sul sito raggiungibile. Completare le verifiche di PRIVACY-AUDIT.md prima di rimuovere bozza e noindex.

# Privacy · 2026-12-22 21:49:41 Europe/Rome · 79%

Audit 90% █████████░ · Scelte 100% ██████████ · Pagine 95% █████████░ · Integrazione 95% █████████░ · Test 65% ██████░░░░ · Documenti 30% ███░░░░░░░

97 test unitari attesi dopo l’estensione. Le verifiche privacy in Chromium sono passate dopo aver corretto il confronto dei percorsi nel test. 18 HTML × 2 dimensioni, 124 percorsi locali, nessuna richiesta esterna o cookie, test di chiusura, revoca e servizi simulati. Verificato focus e albero accessibilità. Nessun lettore vocale reale. Intestazioni mobili corrette e ricontrollate.

Prossima operazione — Documentare inventario e procedura, eseguire le build e concludere suite grafiche e di regressione.

# Privacy · 2026-12-22 21:46:30 Europe/Rome · 66%

Audit 85% ████████░░ · Scelte 90% █████████░ · Pagine 90% █████████░ · Integrazione 90% █████████░ · Test 20% ██░░░░░░░░ · Documenti 20% ██░░░░░░░░

Generate 18 pagine statiche, tre tabelle per lingua, contatto autorizzato per quattro scopi. Verifiche iniziali 8/8 del modello e 3/3 privacy. Diritti di riproduzione non documentati. Nessun ads.txt reale. Suite generale avviata.

Prossima operazione — Provare con Chromium consenso simulato, rete, storage, tastiera, accessibilità e documenti diretti.

# Privacy · 2026-12-22 21:42:11 Europe/Rome · 40%

Audit 85% ████████░░ · Scelte 80% ████████░░ · Pagine 10% █░░░░░░░░░ · Integrazione 50% █████░░░░░ · Test 0% ░░░░░░░░░░ · Documenti 15% █░░░░░░░░░

Gestione separata delle scelte con categorie disattivate, avviso nel footer e impostazioni. Aggiunto contatto autorizzato RobRunWiki. Nessun servizio terzo collegato. Test ancora aperti.

Prossima operazione — Generare le sei pagine per lingua con percorsi reali e verificare la build.

# Privacy · 2026-12-22 21:40:38 Europe/Rome · 15%

Audit 80% ████████░░ · Scelte 0% ░░░░░░░░░░ · Pagine 0% ░░░░░░░░░░ · Integrazione 0% ░░░░░░░░░░ · Test 0% ░░░░░░░░░░ · Documenti 10% █░░░░░░░░░

Allineamento diretto su 5589731, albero invariato. Due chiavi locali, due scambi JSON manuali, nessun tag Google. Chrome e curl non risolvono robrunwiki.pages.dev. Dashboard, diritti e dati del titolare da confermare.

Prossima operazione — Separare le scelte dai salvataggi e predisporre i controlli locali.

# Integrazione di features/Doke in features/BFC · 2026-12-21 11:43:04 Europe/Rome · 90%

Merge 100% ██████████ · Verifiche 100% ██████████ · Documentazione 100% ██████████ · Push 60% ██████░░░░

Integrati tre commit fino a 2100d18 in fast-forward, 26 file aggiornati senza conflitti. Superati 94 test unitari su features/BFC. Il remoto features/Doke contiene già 2100d18. La nota precedente sul push di Doke è superata. Unsnooze escluso.

Prossima operazione — pubblicare il riepilogo su origin/features/BFC e confrontare il riferimento remoto con HEAD.

# Merge features/BFC · 2026-12-21 11:33:58 Europe/Rome · 95%

Merge 100% ██████████ · Verifiche 100% ██████████ · Push 0% ░░░░░░░░░░

Integrato 5c5c40f in features/Doke. Corretto il controllo del testo dei moduli Crypto. Superate tutte le suite di test:all, ripetute da test:integrations dopo la correzione, inclusi 94 test unitari, 638 schede, 180 combinazioni delle guide raid, build pubblica (689 file) e audit:security. Connessione GitHub in uscita non disponibile. Prossima operazione — git push origin features/Doke.

# Revisione wiki · 2026-12-20 15:54:18 Europe/Rome · 95%

Copyright 100% ██████████ · Guide raid 100% ██████████ · Altre voci 75% ███████░░░ · Banner dimostrativi 100% ██████████ · Verifiche e documentazione 100% ██████████

Test browser completato su 638 schede. Superati i controlli grafici, le suite applicative, lint, test dei tipi e le due build. Ricontrollati i timer dopo aver reso indipendente il markup dell’anno. La versione locale risponde sulla porta 4173. I dettagli stagionali e di gioco che richiedono dati server o prove controllate sono elencati in MISSING_DATA.md.

Prossima operazione — Alla prossima pubblicazione dei dati del gioco confrontare i campi residui con lo snapshot e ripetere i test.

# Revisione wiki · 2026-12-20 15:51:36 Europe/Rome · 93%

Copyright 100% ██████████ · Guide raid 100% ██████████ · Altre voci 75% ███████░░░ · Banner dimostrativi 100% ██████████ · Verifiche e documentazione 90% █████████░

Aggiornati quattro abbinamenti dei Cottage. Controllati 24 punti con Collection, 28 schede dei luoghi e 20 guide in tre lingue a tre larghezze. Verificati copyright, cambio anno, tre formati del banner, inclusione su home/catalogo/strumenti ed esclusione dalle impostazioni. Build pubblica e locale, lint, test tipi, immagini e test visivi superati. Il test browser ha rilevato il titolo degli aggiornamenti prima del titolo principale dei documenti. Ripristinata la gerarchia e riavviati i test interessati. Per le voci stagionali restano prive di dati le interazioni con armatura, condizioni e combinazioni per variante.

Prossima operazione — Concludere il controllo browser, BFC, Natale e raid dopo la correzione dei documenti.

# Revisione wiki · 2026-12-20 12:23:05 Europe/Rome · 46%

Copyright 95% █████████░ · Guide raid 90% █████████░ · Altre voci 10% █░░░░░░░░░ · Banner dimostrativi 10% █░░░░░░░░░ · Verifiche e documentazione 25% ██░░░░░░░░

Ricalcolati gli accessi di sette guide in cinque edifici con le planimetrie. Confermati 17 terminali, 32 casseforti, 12 pile di contanti, 7 pile d’oro e 8 posizioni Cargo fisse con la scena city. Sala VIP 0–6, Garage non necessario a carico zero. Completati 6 test unitari raid, lint e 180 combinazioni di guida, lingua e larghezza in test:raid. Ispezionati Strip Club a 360 e 1366 px, nessuna anomalia. Resta casuale il contenuto effettivo e vanno documentate le fonti della revisione.

Prossima operazione — Censire i record con nomi uguali e i dati tecnici e stagionali, mantenendo distinte le fonti.

# Revisione wiki · 2026-12-20 12:11:29 Europe/Rome · 26%

Copyright 95% █████████░ · Guide raid 10% █░░░░░░░░░ · Altre voci 5% ░░░░░░░░░░ · Banner dimostrativi 10% █░░░░░░░░░ · Verifiche e documentazione 10% █░░░░░░░░░

Merge locale di features/BFC fino a bc8dfc0. Test completi della base superati. Introdotta una barra globale per ROB RUN Wiki, BFC e Doke, con anno locale, crediti del gioco e link alle fonti. Superato test:doke con cambio di anno simulato. Controllate tre larghezze in Chromium, da rivedere il ritorno a capo mobile dopo il bilanciamento. In corso il controllo delle 20 guide con la build 27506826 e delle altre voci incerte. Censiti due spazi pubblicitari precedentemente nascosti. Nessun invio remoto.

Prossima operazione — Confrontare le posizioni Cargo con la scena city e le fonti pubbliche, poi aggiornare i test.

# Revisione del 20 dicembre · 2026-12-20 15:13:13 Europe/Rome · 96%

Patch 100% ██████████ · Database 100% ██████████ · Pulizia 100% ██████████ · Sicurezza 100% ██████████ · Lingue e UX 100% ██████████ · Test 100% ██████████ · Git e report 75% ███████░░░

Suite test:all superata. Verificati 638 dettagli, timer e riavvio, 17 schede natalizie in 12 configurazioni, 20 guide Raid in 9 configurazioni, RealmGrid, immagini, collegamenti, console e stime per combinazione. Superati anche lint, typecheck, test:visual, build, build:public, audit:security, audit dei dati e immagini. Zero riferimenti attivi ai 32 file rimossi. Registro di fonti e limiti in SOURCES.md e MISSING_DATA.md. Verificato origin/features/BFC su bc8dfc0. Nessun deploy.

Prossima operazione — Registrare le modifiche su features/BFC escludendo Unsnooze e confrontare git rev-parse HEAD con git ls-remote --heads origin refs/heads/features/BFC. Per la prossima patch seguire TODO.md.

# Revisione del 20 dicembre · 2026-12-20 15:10:20 Europe/Rome · 84%

Patch 98% █████████░ · Database 100% ██████████ · Pulizia 100% ██████████ · Sicurezza 100% ██████████ · Lingue e UX 98% █████████░ · Test 85% ████████░░ · Git e report 10% █░░░░░░░░░

Verificati 94 test unitari, 8 controlli del modello, lint, audit immagini e sicurezza. Build interna di 721 file e distribuzione di 689 più _headers. Chromium ha aperto le 27 voci in IT, EN e RU dalla distribuzione isolata senza errori, violazioni CSP o file mancanti. test:visual superato, controllati campioni desktop e mobile, inclusa la statua. Aggiunti PUBLICATION.md e aggiornamenti a README, fonti, limiti, economia, cronologia e TODO. Restano da verificare i diritti prima della pubblicazione.

Prossima operazione — Concludere test:all e verificare diff, staging selettivo e allineamento remoto.

# Revisione del 20 dicembre · 2026-12-20 15:06:44 Europe/Rome · 71%

Patch 90% █████████░ · Database 96% █████████░ · Pulizia 98% █████████░ · Sicurezza 90% █████████░ · Lingue e UX 85% ████████░░ · Test 40% ████░░░░░░ · Git e report 0% ░░░░░░░░░░

Aggiunto al perimetro il controllo Golden Statue Legendary. Verificati 4 riferimenti Cargo del client. Lo sprite Cargo_Statue_01 sostituisce il JPEG da 6.818 byte. 569 sprite, 3.477 campi confermati, 7.251 secondari, 76 ignoti, 2 sospesi, 1 storico obsoleto. Registro e test audit 2/2. Le prove dei timer hanno trovato un elemento time in più nella navigazione. Data resa con data-release e riaperte le due suite.

Prossima operazione — Controllare la scheda della statua, le tre lingue e i timer, completare documentazione e build.

# Revisione del 20 dicembre · 2026-12-20 15:03:18 Europe/Rome · 67%

Patch 90% █████████░ · Database 90% █████████░ · Pulizia 95% █████████░ · Sicurezza 85% ████████░░ · Lingue e UX 80% ████████░░ · Test 30% ███░░░░░░░ · Git e report 0% ░░░░░░░░░░

Distribuzione limitata a 689 file e intestazioni, senza dipendenze npm. Scansione offline di 821 file locali, 1.078 blob e 11 commit senza corrispondenze dopo la correzione di un falso positivo nello scanner. Il CSV non aggiornato dopo la deduplicazione ha fermato la prima suite. Rigenerato dal client, 10.807 campi ricontrollati. Suite completa e visuale in corso.

Prossima operazione — Ispezionare schermate, verificare gli esiti e documentare provider, licenze e fonti.

# Revisione del 20 dicembre · 2026-12-20 14:57:12 Europe/Rome · 49%

Patch 90% █████████░ · Database 90% █████████░ · Pulizia 95% █████████░ · Sicurezza 0% ░░░░░░░░░░ · Lingue e UX 55% █████░░░░░ · Test 10% █░░░░░░░░░ · Git e report 0% ░░░░░░░░░░

850 file censiti senza .git. Rimossi 21 WebP di vecchie associazioni errate, 8 copie identiche e 2 duplicati Cargo Sheet dopo la condivisione degli asset, 160.566 byte. Conservati due originali di confronto, documenti richiamati e Unsnooze. Aggiunto .gitignore. Riferimenti e copertura da riverificare.

Prossima operazione — Controllare storico e file pubblici, predisporre distribuzione e verifiche difensive.

# Revisione del 20 dicembre · 2026-12-20 14:55:30 Europe/Rome · 35%

Patch 90% █████████░ · Database 90% █████████░ · Pulizia 0% ░░░░░░░░░░ · Sicurezza 0% ░░░░░░░░░░ · Lingue e UX 55% █████░░░░░ · Test 10% █░░░░░░░░░ · Git e report 0% ░░░░░░░░░░

638 schede e 10.807 campi in qa-bfc/statistiche.csv. Client 27506826, 513 chiavi inventario, 85 configurazioni Cargo, 58 finiture, 34 casse. Aggiornati items, raid, christmas e relativi manifesti. 14 pile, 2 listini, 3 cosmetici, 4 parametri raid da fonti secondarie. 76 campi ancora assenti. Verifiche client e raid superate, verifiche grafiche riaperte.

Prossima operazione — Censire file ed equivalenze, separare materiale operativo e distribuzione.

# Revisione del 20 dicembre · 2026-12-20 14:48:53 Europe/Rome · 16%

Patch 90% █████████░ · Database 0% ░░░░░░░░░░ · Pulizia 0% ░░░░░░░░░░ · Sicurezza 0% ░░░░░░░░░░ · Lingue e UX 20% ██░░░░░░░░ · Test 0% ░░░░░░░░░░ · Git e report 0% ░░░░░░░░░░

Branch features/BFC e remoto bc8dfc0. Conservare la modifica preesistente Unsnooze. src/patches.js, menu, tre YAML, CSS e test di navigazione aggiornati. Steam conferma 18 dicembre 2026. Collegamenti natalizi invariati. Verifiche Chromium ancora da eseguire.

Prossima operazione — Confrontare il client locale con i registri e gli annunci degli sviluppatori.

# Icone mappa · 2026-12-19 20:59:38 Europe/Rome · 100%

Atlante e associazioni 100% ██████████ · Interfaccia 100% ██████████ · Verifiche 100% ██████████ · Collection collegate 100% ██████████

31 PNG del client verificati, 92 punti su sette mappe, 37/37 a Looty Bay. Verificati 21 punti con Collection, 28 schede dei luoghi e schermate desktop/mobile. Superato test:all. Ripetuti test:doke, test:images (612 file) e 94 test unitari dopo gli aggiornamenti. Lint, typecheck 8/8, images:report, build locale 747 file e pubblica 723 superati. Riferimenti e limiti in SOURCES.md e MISSING_DATA.md. Nessuna pubblicazione.

Prossima operazione — Alla prossima build controllare gli ID in data/map-icons.json e ripetere l’esportazione --map e node tests/map-icons.mjs.

# Icone mappa · 2026-12-19 20:56:53 Europe/Rome · 93%

Atlante e associazioni 100% ██████████ · Interfaccia 100% ██████████ · Verifiche 75% ███████░░░ · Collection collegate 95% █████████░

Controllati in Chromium i 21 punti di Looty Bay con Collection, tre icone per riga, quantità, immagini, link e gradienti CSS. Controllate le 17 Collection di Reef Hotel anche dalla scheda del luogo e ispezionate le schermate a 360 e 1440 px. Correzione del registro precedente — i 14 set con materiale comune sono 7 Basic e 7 Additional.

Prossima operazione — Verificare le 28 schede dei luoghi, aggiornare i documenti e completare i test.

# Icone mappa · 2026-12-19 20:55:57 Europe/Rome · 81%

Atlante e associazioni 100% ██████████ · Interfaccia 100% ██████████ · Verifiche 60% ██████░░░░ · Collection collegate 65% ██████░░░░

Quarto criterio aggiunto al conteggio. Le viste in src/maps.js e src/records.js condividono relatedCollections e placeCollections. Tutte le 34 Collection hanno tre requisiti non comuni. Le 14 Basic hanno anche un materiale comune ×10 indicato a parte. Restano da controllare gli ingombri e i gradienti.

Prossima operazione — Eseguire node tests/map-icons.mjs e ispezionare le schede.

# Icone mappa · 2026-12-19 20:54:49 Europe/Rome · 88%

Atlante e associazioni 100% ██████████ · Interfaccia 100% ██████████ · Verifiche 65% ██████░░░░

Confermata la build 27506826 dal manifesto Steam. Verificati 31 sprite e 92 marker su sette mappe. Le chiavi di localizzazione collegano Fence a ShoppingVan e Smuggler’s Van a Collections. Verificati esportatore e test Chromium aggiornati. Nuovo requisito per le tre icone delle Collection collegate.

Prossima operazione — Integrare le tre icone dei requisiti nelle viste dei luoghi e controllare i gradienti.

# Icone mappa · 2026-12-19 20:53:13 Europe/Rome · 85%

Atlante e associazioni 100% ██████████ · Interfaccia 100% ██████████ · Verifiche 55% █████░░░░░

Aggiunto Marker_Mail per i due punti postali, raggiunti 30 sprite e 92 punti. Verificata la decodifica e la corrispondenza dei percorsi nel browser sulle sette mappe con tests/map-icons.mjs. Controllato lo screenshot a 390 px dopo la modifica delle dimensioni. In corso test:all.

Prossima operazione — Aggiornare i registri delle fonti, eseguire immagini, lint, typecheck e build. Verificare test:all.

# Icone mappa · 2026-12-19 20:52:04 Europe/Rome · 68%

Atlante e associazioni 100% ██████████ · Interfaccia 90% █████████░ · Verifiche 15% █░░░░░░░░░

Integrati 90 riferimenti in src/catalog.js e src/maps.js, con PNG nel marker e nel titolo dei dettagli. assets/maps.css conserva evidenza del punto selezionato e colore del livello. Controllo immagini esteso in scripts/check-images.mjs. Sintassi di src/maps.js valida.

Prossima operazione — Provare i sette percorsi da #/mappa in Chromium, i test di regressione e la build.

# Icone mappa · 2026-12-19 20:51:15 Europe/Rome · 37%

Atlante e associazioni 100% ██████████ · Interfaccia 0% ░░░░░░░░░░ · Verifiche 10% █░░░░░░░░░

Censiti e importati localmente 29 sprite dell’atlante Steam 27506826 per 90 punti, inclusi i 37 punti di Looty Bay. Ispezionata la tavola delle icone. data/map-icons.json e scripts/export-icons.mjs verificano tabella, ID e variante. Diritti di pubblicazione da verificare.

Prossima operazione — Integrare i PNG nei marker e verificare la resa in Chromium.

# Riavvio, sicurezza e banner · 2026-12-19 20:20 Europe/Rome · 100%

Riavvio 100% ██████████ · Segnali 100% ██████████ · Anteprima 100% ██████████ · Protezioni 100% ██████████ · Verifiche 100% ██████████

Due spazi verificati a 360, 820 e 1440 px, sei segnali e ripetizione del ciclo. Superati 94 test, controlli visivi e decodifica di 581 immagini. Il test immagini ora usa l’origine della wiki. La CSP consente i file blob locali per esportare i piani. Superati `npm.cmd run test:all`, `npm.cmd run test:visual`, lint, typecheck e le due build. Verificati riavvio di una postazione dopo la riapertura, annullamento della conferma e prova con due Harvest Bag e un Hard Crystals. `npm.cmd run build:public` include 691 file applicativi e _headers. Pubblicità reale disattivata. Verificare le intestazioni sull’hosting al momento della pubblicazione.

# Mappe, timer e interfaccia · 2026-12-19 17:19 Europe/Rome · 100%

Interfaccia e raid 100% ██████████ · Audio 100% ██████████ · Mappe e spedizioni 100% ██████████ · Chiavi e bottino 100% ██████████ · Verifiche finali 100% ██████████

Verificati 17 accessi viola e gialli e 21 strutture con componenti di Collection. Ripristinate tutte le Collection collegate. Censiti 170 punti casuali e 8 fissi in 28 edifici. Verificati al Reef Hotel 30 oggetti, 17 Collection e due Closed Money Bag segnalate tra quattro Cargo. Corretto il salto di fotogrammi sotto carico. Ripetuto con esito positivo il test dei distretti interrotto durante le modifiche. Restano da confermare in gioco i dati segnalati dalla community. Superati lint, build, typecheck, 92 test unitari, test Doke, immagini, revisione ed espansione. Superati `npm.cmd run test:all` e `npm.cmd run test:visual`, incluse 20 guide in 3 lingue su 3 larghezze. Per riprodurre la verifica aprire `#/mappa/city/poi-reef-hotel` e seguire il link accanto alla Room Key.

# Raid Calculator e Room Raid Guide

### Raid · 2026-12-19 15:23:41 Europe/Rome · 100%

Dati e fonti 100% ██████████ · Raid Calculator 100% ██████████ · Guide e trasporto 100% ██████████ · Integrazione e lingue 100% ██████████ · Test e report 100% ██████████

Completati sviluppo e verifiche previste per il goal Raid. test:visual superato su 120 combinazioni di pagina, lingua e dimensione. Report e 6 screenshot disponibili. Verifiche server residue in MISSING_DATA.md e RAID-REPORT.md. Nessuna modifica pubblicata.

Prossima operazione — Alla prossima build ripetere node scripts/verify-raid.mjs con il percorso StandaloneWindows64 e confrontare le quantità segnalate nei punti aperti.

### Raid · 2026-12-19 15:22:48 Europe/Rome · 98%

Dati e fonti 100% ██████████ · Raid Calculator 100% ██████████ · Guide e trasporto 100% ██████████ · Integrazione e lingue 100% ██████████ · Test e report 90% █████████░

Aggiunti RAID-REPORT.md, sei screenshot in qa-raid e aggiornamenti a README, SOURCES, ECONOMY, MISSING_DATA e CHANGELOG. npm.cmd run test:all superato. Test raid ripetuto con verifica dei 20 pulsanti di accesso, svuotamento e limite fusibili in Chromium. Passano 92 test, typecheck 8/8, lint, images:report e build locale di 713 file. Restano ignote le probabilità lato server e le posizioni puntuali contestate, registrate in MISSING_DATA.md.

Prossima operazione — Controllare l’esito di npm.cmd run test:visual e ultimare il report QA, git diff --check e git status.

### Raid · 2026-12-19 15:19:57 Europe/Rome · 94%

Dati e fonti 100% ██████████ · Raid Calculator 100% ██████████ · Guide e trasporto 95% █████████░ · Integrazione e lingue 100% ██████████ · Test e report 75% ███████░░░

src/raid.js e assets/raid.css aggiungono scorciatoie nelle schede. data/raid.json e scripts/verify-raid.mjs distinguono computer e punti. Confermati 17 computer, 6 edifici con punti contanti, 8 posizioni Cargo. Test indipendente sui minimi per soglie 1–50 superato. Ispezionate le schermate desktop e mobile delle tre lingue. Dati di bottino non quantificabili segnalati in pagina.

Prossima operazione — Aggiornare le fonti e il report. Verificare esito di npm.cmd run test:all e build finale.

### Raid · 2026-12-19 15:16:18 Europe/Rome · 90%

Dati e fonti 100% ██████████ · Raid Calculator 95% █████████░ · Guide e trasporto 95% █████████░ · Integrazione e lingue 95% █████████░ · Test e report 65% ██████░░░░

Confermata la persistenza di 27 fusibili Epic nella Small House dopo il riavvio di Chromium (96 punti). Escluse ora anche le simulazioni di Mansion dopo il controllo ROB RUN Database. 14 scelte attive su 16 record. Le tre casseforti della polizia sono indicate per l’edificio a causa di indicazioni discordanti. Il nuovo riferimento Git esterno è b8f2cfd su features/BFC. tests/sessions.mjs supera la prova isolata.

Prossima operazione — Verificare i test completi, le combinazioni contro enumerazione indipendente, il costo delle flotte e i controlli grafici. Documentare esiti e dati non disponibili.

### Raid · 2026-12-19 15:14:19 Europe/Rome · 85%

Dati e fonti 98% █████████░ · Raid Calculator 92% █████████░ · Guide e trasporto 90% █████████░ · Integrazione e lingue 90% █████████░ · Test e report 55% █████░░░░░

Prima verifica Chromium su 180 visualizzazioni e 27 voci di navigazione superata. Corretto il titolo iniziale di PROGRESS.md dopo test:browser. Scena verificata con otto posizioni Cargo e sei edifici con punti contanti. Nuovi riscontri su Growing Bushes, armeria e banca. Aggiunti pulsanti di navigazione e svuotamento, proposta per dimensione del convoglio.

Prossima operazione — Rieseguire test:all dopo la correzione del titolo, verificare le schermate e documentare le fonti.

### Raid · 2026-12-19 15:10:54 Europe/Rome · 76%

Dati e fonti 95% █████████░ · Raid Calculator 85% ████████░░ · Guide e trasporto 80% ████████░░ · Integrazione e lingue 85% ████████░░ · Test e report 35% ███░░░░░░░

Aggiunti src/raid.js, assets/raid.css, integrazione in app.js, index.html e tre YAML. Conteggio navigazione nei test aggiornato a 27. I 90 test unitari passano, compresi slot, strutture, pannelli indipendenti, trasporto e chiavi. In corso test:all.

Prossima operazione — Verificare il percorso utente con tests/raid-browser.mjs su tre lingue e tre larghezze. Controllare console e screenshot.

### Raid · 2026-12-19 15:07:30 Europe/Rome · 44%

Dati e fonti 95% █████████░ · Raid Calculator 50% █████░░░░░ · Guide e trasporto 45% ████░░░░░░ · Integrazione e lingue 10% █░░░░░░░░░ · Test e report 20% ██░░░░░░░░

data/raid.json e src/raid-model.js, 16 strutture censite di cui 15 configurabili e 1 tecnica esclusa. 19 chiavi e accesso Drill. Integrazione catalogo, navigazione, storage e preferiti predisposta. Quattro test modello superati. scripts/verify-raid.mjs verifica i 17 computer e quattro edifici con punto contanti, correggendo il doppio abbinamento dei terminali di Gas Station.

Prossima operazione — Integrare src/raid.js, CSS e YAML. Verificare in Chromium tutte le schede e la persistenza.

### Raid · 2026-12-19 15:03:43 Europe/Rome · 15%

Dati e fonti 75% ███████░░░ · Raid Calculator 0% ░░░░░░░░░░ · Guide e trasporto 0% ░░░░░░░░░░ · Integrazione e lingue 0% ░░░░░░░░░░ · Test e report 0% ░░░░░░░░░░

Nuovo obiettivo Raid sul branch features/BFC con modifiche natalizie già locali. Client Steam 27506826, 513 chiavi e 85 configurazioni Cargo confrontate. Suggerimenti 57–61, sicurezza per struttura. Dati numerici secondari da Wikily e Companion. Identificati 13 accessi Room Key, 4 Keycard, 2 ID Card. Verifica delle guide Pro ROB RUN e ROB RUN Wiki. Valori per PC e presenza di alcuni oggetti incerti.

Prossima operazione — Creare data/raid.json e i modelli condivisi. Poi integrare schermate, salvataggi, tre lingue, prove e report.

# Christmas Update · [Checklist](CHRISTMAS-CHECKLIST.md) · [Storico BFC](PROGRESS_BFC.md)

Ultimo aggiornamento **2026-12-19 01:07:30 +01:00 (Europe/Rome)**

**Completamento complessivo 92%** `█████████░` 92% · 412 verifiche soddisfatte su 448.

| Area | Stato | Avanzamento | Verificate | Aperte o da verificare |
|---|---|---|---|---|
| 0. Premessa e fonti primarie | Completata | `██████████` 100% | 0.1 · 0.2 · 0.3 | — |
| 1. Gestione Git e protezione del progetto | Completata | `██████████` 100% | 1.1 · 1.2 · 1.3 · 1.4 · 1.5 · 1.6 · 1.7 · 1.8 · 1.9 · 1.10 · 1.11 · 1.12 · 1.13 · 1.14 | — |
| 2. Analisi preliminare e sincronizzazione dei dati | Riscontri parziali | `█████████░` 97% | 2.1 · 2.2 · 2.3 · 2.4 · 2.5 · 2.6 · 2.7 · 2.8 · 2.9 · 2.10 · 2.11 · 2.12 · 2.13 · 2.14 · 2.15 · 2.17 · 2.18 · 2.19 · 2.20 · 2.21 · 2.22 · 2.23 · 2.24 · 2.25 · 2.26 · 2.27 · 2.28 · 2.29 · 2.30 · 2.31 · 2.32 | 2.16 |
| 3. Aggiornamento natalizio: cargo e decorazioni | Riscontri parziali | `████████░░` 85% | 3.1 · 3.2 · 3.3 · 3.4 · 3.5 · 3.6 · 3.7 · 3.8 · 3.11 · 3.12 · 3.13 · 3.15 · 3.16 · 3.17 · 3.18 · 3.19 · 3.20 | 3.9 · 3.10 · 3.14 |
| 4. Nuovo Holiday Skin Pack | Riscontri parziali | `███████░░░` 75% | 4.1 · 4.2 · 4.3 · 4.4 · 4.5 · 4.7 · 4.8 · 4.11 · 4.12 | 4.6 · 4.9 · 4.10 |
| 5. Nuovi Gift Boxes apribili e relativo loot | Riscontri parziali | `█████░░░░░` 57% | 5.1 · 5.2 · 5.3 · 5.4 · 5.5 · 5.6 · 5.7 · 5.8 · 5.9 · 5.11 · 5.20 · 5.21 | 5.10 · 5.12 · 5.13 · 5.14 · 5.15 · 5.16 · 5.17 · 5.18 · 5.19 |
| 6. Nuovi oggetti loot di rarità superiore | Riscontri parziali | `█████████░` 90% | 6.1 · 6.2 · 6.3 · 6.4 · 6.5 · 6.7 · 6.8 · 6.9 · 6.10 · 6.11 · 6.12 · 6.14 · 6.15 · 6.16 · 6.17 · 6.18 · 6.19 · 6.20 · 6.21 | 6.6 · 6.13 |
| 7. Valuable Cargo City Event | Riscontri parziali | `███████░░░` 71% | 7.1 · 7.2 · 7.3 · 7.4 · 7.5 · 7.6 · 7.7 · 7.12 · 7.13 · 7.14 | 7.8 · 7.9 · 7.10 · 7.11 |
| 8. Veicoli decorativi nella città | Riscontri parziali | `████████░░` 80% | 8.1 · 8.3 · 8.4 · 8.5 | 8.2 |
| 9. Modifica dei posti della vettura standard della polizia | Completata | `██████████` 100% | 9.1 · 9.2 · 9.3 · 9.4 · 9.5 · 9.6 · 9.7 · 9.8 · 9.9 · 9.10 · 9.11 · 9.12 · 9.13 | — |
| 10. Modifiche alla velocità di movimento | Riscontri parziali | `██████░░░░` 69% | 10.1 · 10.3 · 10.4 · 10.5 · 10.6 · 10.7 · 10.11 · 10.12 · 10.13 | 10.2 · 10.8 · 10.9 · 10.10 |
| 11. Nuovo sistema di pagamento | Riscontri parziali | `█████████░` 93% | 11.1 · 11.2 · 11.3 · 11.4 · 11.5 · 11.7 · 11.8 · 11.9 · 11.10 · 11.11 · 11.12 · 11.13 · 11.14 | 11.6 |
| 12. Damage Zones, filo spinato e nuovi moduli | Riscontri parziali | `████████░░` 84% | 12.1 · 12.3 · 12.4 · 12.5 · 12.6 · 12.7 · 12.8 · 12.9 · 12.10 · 12.11 · 12.12 · 12.13 · 12.14 · 12.17 · 12.18 · 12.19 | 12.2 · 12.15 · 12.16 |
| 13. Eviction Right e Decoders | Riscontri parziali | `█████████░` 94% | 13.1 · 13.2 · 13.4 · 13.5 · 13.6 · 13.7 · 13.8 · 13.9 · 13.10 · 13.11 · 13.12 · 13.13 · 13.14 · 13.15 · 13.16 | 13.3 |
| 14. Nuove regole di resa alle autorità durante un Raid Block | Riscontri parziali | `████████░░` 89% | 14.1 · 14.2 · 14.3 · 14.4 · 14.5 · 14.7 · 14.8 · 14.9 | 14.6 |
| 15. Restrizioni alla distruzione degli oggetti durante un Raid Block | Riscontri parziali | `███████░░░` 73% | 15.1 · 15.2 · 15.3 · 15.6 · 15.8 · 15.9 · 15.10 · 15.11 | 15.4 · 15.5 · 15.7 |
| 16. Modifiche non dettagliate nelle patch notes | Completata | `██████████` 100% | 16.1 · 16.2 · 16.3 · 16.4 · 16.5 · 16.6 · 16.7 · 16.8 · 16.9 · 16.10 · 16.11 · 16.12 · 16.13 · 16.14 · 16.15 · 16.16 · 16.17 · 16.18 · 16.19 · 16.20 · 16.21 · 16.22 · 16.23 · 16.24 · 16.25 · 16.26 · 16.27 · 16.28 · 16.29 | — |
| 17. Immagini e asset grafici | Completata | `██████████` 100% | 17.1 · 17.2 · 17.3 · 17.4 · 17.5 · 17.6 · 17.7 · 17.8 · 17.9 · 17.10 · 17.11 · 17.12 · 17.13 · 17.14 | — |
| 18. Traduzioni IT, EN e RU | Completata | `██████████` 100% | 18.1 · 18.2 · 18.3 · 18.4 · 18.5 · 18.6 · 18.7 · 18.8 · 18.9 · 18.10 · 18.11 · 18.12 · 18.13 · 18.14 · 18.15 · 18.16 · 18.17 · 18.18 · 18.19 · 18.20 | — |
| 19. Aggiornamento delle funzionalità interattive | Completata | `██████████` 100% | 19.1 · 19.2 · 19.3 · 19.4 · 19.5 · 19.6 · 19.7 · 19.8 · 19.9 · 19.10 · 19.11 · 19.12 · 19.13 · 19.14 · 19.15 · 19.16 · 19.17 · 19.18 · 19.19 · 19.20 · 19.21 · 19.22 | — |
| 20. Sezione dedicata all'aggiornamento | Completata | `██████████` 100% | 20.1 · 20.2 · 20.3 · 20.4 · 20.5 · 20.6 · 20.7 · 20.8 · 20.9 · 20.10 · 20.11 · 20.12 · 20.13 · 20.14 · 20.15 · 20.16 · 20.17 | — |
| 21. Gestione persistente del goal | Completata | `██████████` 100% | 21.1 · 21.2 · 21.3 · 21.4 · 21.5 · 21.6 · 21.7 · 21.8 · 21.9 · 21.10 · 21.11 · 21.12 · 21.13 · 21.14 · 21.15 · 21.16 · 21.17 · 21.18 · 21.19 · 21.20 | — |
| 22. Test e controllo qualità | Completata | `██████████` 100% | 22.1 · 22.2 · 22.3 · 22.4 · 22.5 · 22.6 · 22.7 · 22.8 · 22.9 · 22.10 · 22.11 · 22.12 · 22.13 · 22.14 · 22.15 · 22.16 · 22.17 · 22.18 · 22.19 · 22.20 · 22.21 · 22.22 · 22.23 | — |
| 23. Condizioni di completamento | Completata | `██████████` 100% | 23.1 · 23.2 · 23.3 · 23.4 · 23.5 · 23.6 · 23.7 · 23.8 · 23.9 · 23.10 · 23.11 · 23.12 · 23.13 · 23.14 · 23.15 · 23.16 · 23.17 · 23.18 · 23.19 · 23.20 | — |
| 24. Report finale | Completata | `██████████` 100% | 24.1 · 24.2 · 24.3 · 24.4 · 24.5 · 24.6 · 24.7 · 24.8 · 24.9 · 24.10 · 24.11 · 24.12 · 24.13 · 24.14 · 24.15 · 24.16 · 24.17 · 24.18 · 24.19 · 24.20 · 24.21 · 24.22 | — |
| 25. PATCH NOTES UFFICIALI — FONTE ORIGINALE INTEGRALE | Completata | `██████████` 100% | 25.1 · 25.2 · 25.3 · 25.4 · 25.5 · 25.6 · 25.7 · 25.8 · 25.9 · 25.10 · 25.11 · 25.12 · 25.13 · 25.14 · 25.15 · 25.16 · 25.17 · 25.18 | — |
| 26. Aggiornamento Shipments richiesto dal proprietario | Completata | `██████████` 100% | 26.1 · 26.2 · 26.3 · 26.4 | — |
| 27. Relazioni richieste dal proprietario | Completata | `██████████` 100% | 27.1 · 27.2 | — |

## Diario natalizio

### 2026-12-19 01:07:30 +01:00 (Europe/Rome) · 412/448

Suite test:all, test:browser ripetuto e test:visual superati. Lint e build locale da 708 file verificati. Dopo l’introduzione dello stato Riscontri parziali, tests/progress.test.mjs ora controlla anche i singoli ID e gli esiti e supera il test mirato. CHRISTMAS-REPORT.md e qa-christmas raccolgono esiti, schermate e confronto. Tutti i criteri hanno una classificazione. I 36 con ? richiedono dati ulteriori, elencati in MISSING_DATA.md. Nessuna pubblicazione.

Prossima operazione — Per ripetere la verifica locale eseguire npm.cmd run test:all e node scripts/audit-stats.mjs --check. Aggiornare le informazioni parziali solo su nuove prove. Attendere la revisione del proprietario.

### 2026-12-19 01:05:54 +01:00 (Europe/Rome) · 393/448

Riletti i due obiettivi e confrontato ogni enunciato della specifica natalizia con CHRISTMAS-CHECKLIST.md. Inclusi nel denominatore anche i tre enunciati introduttivi e le due richieste esplicite sulle schede del barter. Rimossa in src/records.js la frase ripetuta dei Gift. La reperibilità resta in Dove trovarlo. Nuovo controllo delle schede in corso.

Prossima operazione — Completare test:all, test:browser, build, controllo statico e inventario Git dopo l’ultima modifica.

### 2026-12-19 01:04:35 +01:00 (Europe/Rome) · 387/443

In tests/christmas.mjs controllo effettivo delle 51 icone Cargo tra le due pagine da 40 e 11. Il primo controllo si fermava a pagina uno. Risolti due timeout di navigazione consecutivi distanziando le visite come in tests/browser.mjs. Suite natalizia superata su tutte le 12 combinazioni con i testi aggiornati su movimento, parcheggi e configurazione del mondo. In CHRISTMAS-REPORT.md confronto delle 16 note. In MISSING_DATA.md 36 criteri con informazioni non dimostrabili o parziali, contrassegnati con ? nella checklist.

Prossima operazione — Verificare rr-final-all.txt, le immagini e la build. Completare il report con gli esiti e la verifica Git.

### 2026-12-19 01:01:18 +01:00 (Europe/Rome) · 353/443

src/christmas.js distingue le fonti per gli slot. tests/christmas.mjs verifica anche filtro Epic, preferiti, ricarica e ripresa del timer di sfratto in tre lingue. test:christmas superato su 12 combinazioni incluse le due mappe Realm. Ispezionati layout, fonti, gradienti, collegamenti e galleria. 86 test Node e controllo browser su 638 schede superati. Lint, typecheck e build da ripetere dopo le ultime modifiche.

Prossima operazione — Consolidare i risultati della suite in CHRISTMAS-REPORT.md e contrassegnare le informazioni prive di fonte in CHRISTMAS-CHECKLIST.md.

### 2026-12-19 00:59:11 +01:00 (Europe/Rome) · 270/443

scripts/christmas-diff.mjs confronta 30 archivi con 49a710d. Su 2756 riscontri della 27322087, 2753 coincidono, cambiano lo sprite di Parcel e la serratura di Safe Key 13, una voce è sospesa. Rieseguiti i controlli auto con scripts/audit-stats.mjs e 2 test audit. Ora 3418 riscontri sulla 27506826, inclusi gli stati sospesi. Corretto in src/catalog.js il riferimento temporale di Parcel che aveva interrotto test:browser. test:visual superato su 15 combinazioni. Ispezionati scambi, modulo e carico a 360 px.

Prossima operazione — Controllare il log rr-638b.txt e le schermate aggiornate, poi validare build, lint e tipi.

### 2026-12-19 00:55:34 +01:00 (Europe/Rome) · 213/443

Confronto inverso in scripts/verify-descriptions.mjs completato per tutte le 513 chiavi e 85 configurazioni Cargo. Integrata la variante storica Electronic Fuse Exotic e l’apertura di Parcel. 638 schede, 569 testi assegnati, 3293 riscontri Steam diretti, 581 file immagine decodificati. Corretti i conteggi della nuova caratteristica, 17 test di contenuto ed economia superati. Avviati test:all e test:visual sulla versione a 638 schede.

Prossima operazione — Generare il confronto sistematico tra 49a710d e il catalogo locale e analizzare i risultati di rr-638.txt e rr-xmas-visual.txt nella cartella temporanea.

### 2026-12-19 00:53:17 +01:00 (Europe/Rome) · 192/443

Riscontrati i 13 ricavi Fence, dimensioni e premi di sequestro mancanti. Corretti data/items.json, cargo.json, module-effects, records, availability, catalog, christmas e audit. Documentazione in SOURCES, ECONOMY, MISSING_DATA e CHANGELOG. Confermati i tre modelli di recinzione e l’uso sulla planimetria. Aggiornata la scheda Grenade Launcher Shell. 85 test unitari prima della rivalutazione, aggiornamento generale ancora da verificare.

Prossima operazione — Verificare tutte le chiavi del client in verify-descriptions. Recuperare la scheda storica defense_module_4 e l’azione Open di Parcel, poi ripetere i test.

### 2026-12-19 00:49:09 +01:00 (Europe/Rome) · 185/443

scripts/verify-key-map.mjs e verify-descriptions.mjs confrontano le 64 decorazioni e 4 tipologie di effetto. src/maps.js, map-model.js, storage.js, christmas.js, data/christmas.json, YAML e assets/maps.css aggiornati. 85 test unitari, test:christmas superato nelle 12 combinazioni incluse apertura mappa e disattivazione decorazioni. Verificati 33 indici veicoli, 58 finiture e geometria nel client. Nessun nuovo veicolo guidabile dedotto.

Prossima operazione — Incorporare i valori di vendita e le dimensioni ora riscontrati nelle fonti aggiuntive, ricontrollare le schede.

### 2026-12-19 00:42:26 +01:00 (Europe/Rome) · 178/443

src/christmas.js, timers.js, app.js, exchanges.js, data/christmas.json e YAML aggiornati. Confronti di movimento e limiti per 11 schede. Timer da 45 secondi e controlli Raid Block su sei esempi, confermati in 12 combinazioni lingua e larghezza. test:christmas e lint superati. Riepilogo dei limiti e dei testi verificati in SOURCES.md.

Prossima operazione — Controllare le decorazioni, le zone di danno e i veicoli decorativi sulla scena city, poi ripetere audit-stats con il client.

### 2026-12-19 00:38:56 +01:00 (Europe/Rome) · 156/443

data/christmas.json, src/catalog.js e christmas.js espongono 2 pacchetti, 13 skin e 24 immagini originali. Verificati 15 nomi in Steam e 13 collegamenti di serie, controllo di andata e ritorno sul DP-9. Audit aggiornato a 3285 riscontri Steam. Superati 84 test unitari e 204 controlli scheda su 4 larghezze e 3 lingue con test:christmas. Ispezionate le gallerie mobile e desktop, documentati i limiti in MISSING_DATA.md.

Prossima operazione — Integrare i valori di movimento, il timer di sfratto e i dettagli Raid Block. Rieseguire test:christmas e test:all.

### 2026-12-19 00:36:03 +01:00 (Europe/Rome) · 146/443

Aggiornati data/items.json, cargo.json, registro CSV, src/christmas.js, records.js, localizzazione e test. Prezzi secondari degli 11 contenitori e 4 carichi. Tempi disponibili su 36 carichi, 8 configurazioni ciascuno. Confronto di Valuable Cargo a 5 livelli verificato in Chromium. Superati 83 test unitari e test:christmas, 102 schede. Mancano distribuzioni, ricavi al Fence e luoghi precisi.

Prossima operazione — Integrare le anteprime dei pacchetti e verificare le corrispondenze con la localizzazione Steam.

### 2026-12-19 00:32:49 +01:00 (Europe/Rome) · 127/443

Richiesta Shipments 26.1–26.4 completata. npm.cmd run test:all terminato con codice 0, inclusi browser su 637 schede, integrazioni, immagini, BFC, sessioni e mappe. Ripetuti separatamente test:revision, lint e build locale (706 file) dopo il ritocco al riepilogo. git diff --check pulito. Verificati visivamente i due screenshot Construction e gli esempi di sfondi a 360 px. Nessuna pubblicazione.

Prossima operazione — Per il resto del goal natalizio ripartire da CHRISTMAS-CHECKLIST.md e dalla fonte del 18 dicembre per i dati dei Cargo e il pacchetto cosmetico.

### 2026-12-19 00:31:27 +01:00 (Europe/Rome) · 126/443

Construction verificato a 360, 390, 820, 1920 e 2560 pixel. Filtri e raccordi coerenti, errore massimo storico 0,93 px. My Plan conserva due ricerche e 240.000 al refresh. src/shipments.js indica il requisito di detenzione sconosciuto con un trattino. In data/module-effects.json e src/module-effects.js inseriti i valori secondari per entrambi i moduli con confronto localizzato. 82 test unitari, 7 di contenuto, 102 schede nelle tre lingue e test Realm superati. Aggiornati qa-christmas e qa-bfc/statistiche.csv. Restano da verificare armatura e manutenzione.

Prossima operazione — Verificare il termine della suite e della revisione dopo la correzione di Jail Time.

### 2026-12-19 00:28:33 +01:00 (Europe/Rome) · 116/443

data/shipments.json e shipment-layout.json aggiornati in base alla cattura 0.7.4.4084. Verificati nel client 173 nodi attivi e 30 radici. Una ricerca sospesa. Costi e offerte distinti, Jail Time ignoto. src/records.js collega i moduli al piano. data/items.json, cargo.json e image-sources.json coprono 17 rarità su 17. Fonti e limiti in SOURCES.md e MISSING_DATA.md. Verificate 102 schede con gradiente in Chromium. Screenshot Construction in qa-christmas. Estratte e registrate 24 immagini cosmetiche. Superati 82 test unitari, lint e build. Registro Steam 3270 riscontri. Corretto test della cattura storica per la traslazione di Car Lift, 172 centri verificati separatamente. Suite completa riavviata.

Prossima operazione — Controllare il risultato di npm.cmd run test:all in rr-wires-all2.txt nella cartella temporanea.

### 2026-12-19 00:17:05 +01:00 (Europe/Rome) · 105/439

Richiesta aggiuntiva del proprietario. Usato l’indice condiviso per la nona ricetta del Motel. Da 50 Decoder Epic e 5 Legendary si ottiene un Eviction Right, con fonte community del 18 dicembre. Aggiornati barter, revision-sources, src/exchanges, christmas, YAML, CSS, audit, documenti e test. Controllato il percorso da Epic al titolo e da lì a Legendary in tre lingue su desktop e mobile. Test:integrations superato su 18 schede di scambio e 52 moduli. Confronto di rivendita su 5 livelli, differenze verificate ai livelli 1 e 5. Screenshot in qa-christmas. Durata esatta e conferma server mancanti. Test di condivisione delle 551 celle v1 superato.

Prossima operazione — Verificare il selettore RealmGrid v1 nel browser e l’indipendenza dei salvataggi, poi procedere con il pacchetto natalizio e Shipments.

### 2026-12-19 00:14:12 +01:00 (Europe/Rome) · 94/439

Nei dati della build natalizia trovate Runtime_RealmGrid_v0 e v1. scripts/export-settlements e verify-world controllano entrambe le griglie con confronto indipendente delle mesh. 1.088 celle e 26 centri, 28 serrature (una spostata). Aggiornati settlements, cartography, src/maps, map-model, settlements.js, YAML e CSV. 80/80 unitari e audit su Steam passati. Il selettore richiede verifica browser, da controllare la separazione delle osservazioni tra v0 e v1.

Prossima operazione — Integrare il Barter richiesto del Decoder Epic con Eviction Right, quindi completare le prove dei due layout.

### 2026-12-19 00:10:12 +01:00 (Europe/Rome) · 94/439

Pagina #/christmas e 11 sezioni in src/christmas.js, integrazione in app, catalog, visuals, studio.css e YAML. Aggiunti link da schede correlate, economia, inventario e Shipments. Aggiornati README, SOURCES, MISSING_DATA, ECONOMY e CHANGELOG. Test:christmas superato nelle tre lingue con 102 controlli scheda e 6 panoramiche esaminate. Risolto stallo del test sulle immagini fuori schermo. Test:identity e test:revision passati su 26 sezioni, 80 prove Node, build 681 file e git diff --check superati. Riaperta la voce generale 22.2 fino alla suite conclusiva.

Prossima operazione — Controllare le variazioni della mappa città e del mondo. Verificare anche la copertina Merry Christmas e il grafo dei due moduli di recinzione.

### 2026-12-19 00:06:14 +01:00 (Europe/Rome) · 49/439

Aggiornati workbench, catalogo, attività, schede, moduli, YAML, CSS, audit e suite. 80/80 Node, test:expansion e test:browser su 637 schede superati. Archiviata la prova storica 27322087 con impronta verificata. CSV di 10.188 righe, 1.763 riscontri della nuova build. I quattro nuovi Cargo apribili non generano durate né ricavi fittizi. Aggiunto test:christmas per 17 schede × tre lingue × due dimensioni. Corretto overflow di 3 px nel menu, ricontrollate tutte le 102 combinazioni e ispezionate schermate da 360 px. Rieseguire le prove complete dopo le ulteriori modifiche.

Prossima operazione — Integrare la pagina Christmas Update, le guide e i collegamenti. Verificare poi i dati territoriali, Shipments e asset del pacchetto.

### 2026-12-18 19:35:43 +01:00 (Europe/Rome) · 43/439

17 schede inserite in items e cargo con gameKey, build e campi ignoti nulli. 11 azioni Open, 2 moduli, 4 cargo. data/descriptions e tre YAML confrontati con Steam, 480 testi per 568 schede, 521 voci per lingua. Estratte e ispezionate 18 immagini PNG con scripts/export-icons.mjs --build 27506826. Aggiornati art, icons, image-sources, qa-bfc/atlas-27506826.json, IMAGE_COVERAGE e verifica sprite. 557 immagini decodificate, 567 sprite riscontrati e 7 segnaposto. Suite Node 75/80, da risolvere audit storico, dati e banco. HEAD osservato 49a710d Lingue, nessuna operazione di scrittura Git eseguita.

Prossima operazione — Controllare tests/content.test.mjs e workbench, separare le prove dei due snapshot in scripts/audit-stats.mjs e completare la verifica browser delle schede.

### 2026-12-18 19:33:01 +01:00 (Europe/Rome) · 25/439

Aggiornati data/vehicles.json, YAML IT EN RU, audit-stats, CSV, SOURCES, CHANGELOG, tests/vehicles.test.mjs e tests/expansion.mjs. Longhorn Guard identificata con police_car_name e police_car_1. Posti 4 → 2 dalla nota 7. Le varianti Wild e Outrider restano distinte ed escluse dal Cargo. Filtri e calcolatori non hanno dipendenze autonome dal numero di posti. 21/21 prove mirate e test:expansion superati nelle cinque dimensioni. Il CSV BFC ha 2.805 conferme miste, una della patch natalizia.

Prossima operazione — Estrarre i nuovi sprite verificati con readAtlas e controllare il confronto delle serrature e delle celle del mondo. Conservare separate le prove BFC.

### 2026-12-18 19:31:47 +01:00 (Europe/Rome) · 12/439

Build 27506826 confermata con le tabelle natalizie e il pacchetto merry_christmas_pack. Adeguati scripts/atlas.mjs, verify-key-map.mjs, verify-descriptions.mjs e verify-sprites.mjs per Unity senza TypeTree, nomi hash, riferimenti grafici variabili e nuovi record Cargo. Confrontati 551 nomi, 463 testi, 28 caratteristiche e 504 voci per lingua. Censiti 11 apribili, 2 fili, 3 cargo regalo e valuable_cargo_2. La verifica precedente si ferma su Parcel, safe-key-uncommon-13, geometria mondo e due nuovi nodi Shipments. Congelare i riscontri storici prima di sostituirli.

Prossima operazione — Verificare sprite Package_1 e coordinate City, salvare il confronto 27506826 e aggiornare Longhorn Guard. Usare scripts/verify-client.mjs e la directory ROB RUN_Data/StreamingAssets/aa/StandaloneWindows64.

### 2026-12-18 19:28:58 +01:00 (Europe/Rome) · 10/439

Letto l’allegato completo, conservato in christmas-update-objective.md con SHA256 596297392E1944DFE06D20095AF419FE8EBB6B8AD8A363B1896C87F70B594439. Creati CHRISTMAS-CHECKLIST.md e PROGRESS_BFC.md. Branch features/BFC con modifiche BFC e Unsnooze preesistenti. Manifesto Steam 4262460 in D:/SteamLibrary/steamapps con StateFlags 4 e build di destinazione e installata 27506826. Snapshot storico 27322087.

Prossima operazione — Confrontare localizzazione e inventario dei bundle del client con gli archivi BFC.

