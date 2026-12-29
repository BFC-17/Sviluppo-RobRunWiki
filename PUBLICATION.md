# Distribuzione statica · 22 dicembre 2026

## Stato comunicato dai gestori

I gestori indicano Cloudflare Pages su https://robrunwiki.pages.dev/ dal ramo main. Il dominio è attivo. Le informative 1.0 sono approvate dai gestori. La loro approvazione editoriale non abilita la distribuzione degli asset o la monetizzazione. Consultare [audit e blocchi](PRIVACY-AUDIT.md). Il ramo di sviluppo e la build di prova non autorizzano la distribuzione degli asset. Verificare con i titolari i diritti per immagini, loghi, mappe, testi, dati e file forniti manualmente. Consultare [registro immagini](data/image-sources.json), [licenza Steam](https://store.steampowered.com/eula/4262460_eula_0) e [condizioni di Kefir](https://kefirgames.com/terms-of-service). Le condizioni di uso personale non documentano un permesso generale di estrazione, riproduzione o monetizzazione. Ottenere autorizzazione scritta o sostituire i contenuti privi di permesso. Conservare attribuzioni e licenze applicabili. Per le immagini aggiornate, verificare la provenienza e l’impronta nel registro.

## Controlli locali

1. Usare Node aggiornato compatibile con package.json e Git. Nessuna dipendenza npm di runtime o sviluppo. Chromium e Node sono strumenti locali. Non distribuire gli eseguibili. Se si introducono pacchetti, verificare licenze, lockfile e avvisi di sicurezza.
2. Eseguire i [controlli del progetto](README.md) e npm.cmd run audit:security. Lo scanner cerca firme note e assegnazioni sospette nei file Git presenti, nei nuovi file non ignorati e negli oggetti raggiungibili dai riferimenti locali. Esaminare separatamente dati personali e metadati dei commit prima di cambiare visibilità. La scansione è euristica, non copre segreti arbitrari, oggetti irraggiungibili o riferimenti remoti assenti. Se si rileva un segreto interrompere la distribuzione, revocarlo e concordare la bonifica dello storico.
3. Preparare npm.cmd run build:public. Ispezionare solo la nuova directory temporanea indicata dal comando. La selezione segue import, tabelle del catalogo, lingue e asset in uso. Il controllo esclude collegamenti indiretti, analizza i file prima della copia e confronta i byte. Non distribuire la radice del progetto, la build interna, .git, QA, file Steam, servizi locali o documentazione.
4. Nessun segreto è necessario al browser. PORT riguarda solo il server locale su loopback che espone anche documenti e immagini di test selezionati. L'applicazione non usa API private, autenticazione, pubblicità attiva o richieste a CDN. Il salvataggio rimane nel browser. Configurazioni e segreti dell'hosting devono restare esterni alla directory statica.

## Cloudflare Pages

Conservare il comando npm run build:public e il passaggio già configurato che seleziona la cartella di output. La build crea una directory temporanea e ne stampa il percorso. Verificare sulla dashboard il comando effettivo, l’eventuale copia nella directory Pages e la corrispondenza fra artefatto e deploy. Non usare la radice della repository come output. Verificare le impostazioni di preview prima di qualsiasi push.

Le 18 pagine sono generate da scripts/legal-pages.mjs e incluse tramite scripts/public-files.mjs. Gli URL /it/privacy/ e analoghi corrispondono a index.html nelle rispettive directory secondo il [routing Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/). Conservare [_headers](https://developers.cloudflare.com/pages/configuration/headers/) alla radice della build. Verificare che nessuna Function intercetti questi percorsi. Le regole seguenti sono controlli da effettuare sul dominio.

- Configurare il dominio, il certificato e il redirect HTTP verso HTTPS. Pubblicare esclusivamente il contenuto della build pubblica autorizzata. Disabilitare directory listing, upload, esecuzione lato server e metodi diversi da GET e HEAD. Servire index.html alla radice, 404 sui file assenti. Le rotte usano il frammento URL. Fornire MIME corretti per moduli JS, CSS, SVG, JSON e YAML.
- Applicare le regole del file _headers anche alle risposte di errore o tradurle nel formato del provider. Verificare tramite HTTP la [CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy), frame-ancestors, DENY, nosniff, no-referrer, Permissions-Policy, CORP e COOP. Il meta tag da solo non protegge dal framing. La pagina usa stili inline per coordinate, grafici e mappe, immagini data locali e blob per file generati. Script applicativi e moduli restano della stessa origine. La CSP consente anche il solo file del beacon automatico di Cloudflare.
- Verificare [HSTS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security) su HTTPS con durata iniziale di un giorno. Aumentarla dopo la verifica dei rinnovi. Non includere sottodomini o preload senza averli verificati.
- Ripetere le prove di navigazione, console, rete, intestazioni, accessi negati e traduzioni sul dominio autorizzato. Esaminare log del provider, privacy e consenso prima di attivare eventuali servizi esterni.

## Cloudflare Web Analytics

Il progetto usa `robrunwiki.pages.dev`. Nella verifica del 29 dicembre 2026 la home e le pagine campionate `/it/privacy/`, `/en/cookies/` e `/ru/terms/` rispondevano con HTTP 200 e contenevano già un solo beacon iniettato da Cloudflare Pages.

La build consente `https://static.cloudflareinsights.com/beacon.min.js` in `script-src`, sia nel meta tag della home sia nell’intestazione CSP di `_headers`. Le pagine legali ereditano l’intestazione. Il beacon automatico invia misure a `/cdn-cgi/rum` sulla stessa origine, già coperta da `connect-src 'self'`. L’HTML sorgente lascia l’inserimento dello script a Pages.

Le schede della wiki navigabili tramite il frammento URL condividono il percorso HTTP della home. Le pagine legali hanno percorsi propri e possono essere distinte nei report. Il pannello privacy gestisce la persistenza locale dei filtri. Le informative descrivono separatamente la misurazione aggregata del sito pubblico. Verificare che i testi corrispondano alla configurazione effettiva del titolare.

Dopo il deploy, controllare sul dominio HTTPS che compaia una sola richiesta per il beacon, che il browser la accetti sotto entrambe le CSP e che `/cdn-cgi/rum` riceva le misure. Verificare i dati ricevuti nella dashboard del sito Analytics.

[Procedura Cloudflare Pages](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-on-cloudflare-pages/) · [FAQ su CSP e SPA](https://developers.cloudflare.com/web-analytics/faq/)
