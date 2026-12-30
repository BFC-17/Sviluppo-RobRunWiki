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

La build consente `https://static.cloudflareinsights.com/beacon.min.js` in `script-src`, sia nel meta tag della home sia nell’intestazione CSP di `_headers`. Le pagine legali ereditano l’intestazione. Il meta tag e l’intestazione dichiarano `connect-src 'self' blob: https://cloudflareinsights.com;` per consentire i POST del beacon all’endpoint osservato in produzione, `https://cloudflareinsights.com/cdn-cgi/rum`. L’HTML sorgente lascia l’inserimento dello script a Pages.

Le schede della wiki navigabili tramite il frammento URL condividono il percorso HTTP della home. Il beacon attuale può emettere richieste durante le transizioni tra frammenti. Nel test Chromium, tutti i payload riportavano il percorso `/` senza il frammento. Il report per percorso aggrega quindi queste visualizzazioni. Le pagine legali hanno percorsi propri e possono essere distinte nei report. Il pannello privacy gestisce la persistenza locale dei filtri. Le informative descrivono separatamente la misurazione aggregata del sito pubblico. Verificare che i testi corrispondano alla configurazione effettiva del titolare.

Dopo il deploy, controllare sul dominio HTTPS che compaia una sola richiesta per il beacon, che il browser la accetti sotto entrambe le CSP e che il POST reale a `https://cloudflareinsights.com/cdn-cgi/rum` riceva HTTP 204. Controllare anche la console per eventuali errori CSP o CORS. Il rifiuto della persistenza dei filtri non spegne il beacon iniettato dall’hosting. Verificare i dati ricevuti nella dashboard del sito Analytics.

[Procedura Cloudflare Pages](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-on-cloudflare-pages/) · [FAQ su CSP e SPA](https://developers.cloudflare.com/web-analytics/faq/)

## Indicizzazione e Google Search Console

La verifica HTML è nel sorgente di `index.html`. La build pubblica mantiene il tag nella risposta della home senza JavaScript. L’unico dominio canonico è `https://robrunwiki.pages.dev`.

La build genera pagine HTML con contenuto iniziale, link, metadati e dati strutturati. Le schede hanno percorsi come `/it/scheda/vehicle-longhorn-guard/`. La home inglese usa `/`, quelle italiana e russa usano `/it/` e `/ru/`. Ogni variante pubblica ha canonical proprio e riferimenti reciproci `hreflang`, inclusa la destinazione predefinita. Il catalogo è quello della wiki e genera automaticamente anche la sitemap quando cambiano le tabelle o il registro delle patch.

Cloudflare Pages serve le directory con `index.html` e risponde con HTTP 404 per le risorse mancanti grazie alla pagina radice `404.html`. Questi percorsi non richiedono una regola di riscrittura generale. La radice continua a interpretare i link con `#/`, inclusi i collegamenti condivisi. Impostazioni, preferiti, timer e schede tecniche non verificate restano raggiungibili, ma hanno `noindex` e sono esclusi dalla sitemap. Le preview di Pages ricevono l’intestazione `X-Robots-Tag: noindex` dal provider. Controllare l’intestazione sulla propria preview prima di diffonderne il link.

Per diagnosticare un errore di lettura, consultare [audit della sitemap](SITEMAP-AUDIT.md). La sitemap primaria resta XML. Il file `/sitemap.txt` viene generato dalla stessa lista canonica ed è disponibile come prova separata dopo la pubblicazione.

### Dopo il deployment

1. Aprire Search Console e aggiungere la proprietà con prefisso URL `https://robrunwiki.pages.dev/`. Scegliere la verifica tramite tag HTML e premere **Verifica**. Lasciare il tag nei deployment successivi.
2. In **Sitemap**, inviare `https://robrunwiki.pages.dev/sitemap.xml`. Controllare che la proprietà e la sitemap usino esattamente lo stesso dominio.
3. In **Controllo URL**, eseguire il test dal vivo su home, una scheda e una patch. Confrontare canonical dichiarato, HTML restituito e lingua. Verificare anche la risposta 404 di un percorso inesistente.
4. Controllare **Indicizzazione delle pagine** e **Segnali web essenziali** quando Search Console dispone di dati. I tempi misurati in Chromium locale sono diagnostici e non rappresentano LCP, INP e CLS degli utenti reali.
5. Sul dominio pubblico confermare anche il singolo beacon già previsto da Pages, l'esecuzione di una richiesta reale per la misura e l’assenza di violazioni CSP. Conservare la predisposizione di `ads.txt` per l’eventuale attivazione autorizzata di AdSense.

[Google Search Central su JavaScript e frammenti](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) · [Versioni localizzate](https://developers.google.com/search/docs/specialty/international/localized-versions) · [Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Routing e 404 Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [Preview Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/preview-deployments/)

[Verifica della proprietà Search Console](https://support.google.com/webmasters/answer/9008080) · [Favicon nella Ricerca Google](https://developers.google.com/search/docs/appearance/favicon-in-search)
