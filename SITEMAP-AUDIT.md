# Audit sitemap · ROB RUN Wiki

Audit del 30 dicembre 2026 per il dominio ufficiale `https://robrunwiki.pages.dev`. Produzione confrontata con il deploy Pages del merge `7a4cb6e`. Il messaggio «Impossibile leggere la Sitemap» è stato segnalato dal titolare in Search Console. Le prove esterne descrivono le risposte osservate durante l’audit. Lo stato del rapporto Google e l’ultimo tentativo del crawler restano da verificare nella proprietà.

## Trasporto HTTP

| Controllo in produzione | Risultato osservato |
|---|---|
| `GET` di `/sitemap.xml` e `/robots.txt` con user-agent normale e Googlebot simulato | HTTP 200 diretto, senza redirect. Nessuna risposta di challenge rilevata |
| `HEAD` dei due file | HTTP 200 diretto |
| Tipi MIME | `application/xml` per la sitemap e `text/plain; charset=utf-8` per robots.txt. La sitemap dichiara UTF-8 nell’XML |
| Codifiche della sitemap | `identity`, gzip e Brotli restituiscono gli stessi 1.071.553 byte dopo decompressione |
| Cache della sitemap | `Cache-Control: no-cache`, ETag presente. La richiesta condizionale con ETag corrispondente riceve HTTP 304. Una richiesta ordinaria riceve HTTP 200 |
| Direttive HTTP | Nessun `X-Robots-Tag` sulle risorse controllate. Conservati CSP, HSTS e `nosniff` |
| Fallback | La sitemap contiene XML. Una scheda inesistente riceve HTTP 404 con il documento di errore |

Il crawler autentico di Google ha una propria origine di rete. Sostituire lo user-agent verifica soltanto il comportamento osservabile da questo ambiente. Le prove non mostrano quali regole Cloudflare, se presenti, siano applicate direttamente alle richieste di Google.

## XML, link e build

Il documento UTF-8 è leggibile senza BOM e ha un unico `urlset` nel namespace Sitemap 0.9. Verificato il nucleo con lo schema XSD ufficiale. Controllata separatamente l’estensione XHTML usata da Google per le lingue. Sono presenti 2.007 URL canonici distinti e 8.028 riferimenti `hreflang` reciproci e autoreferenziali. Tutti usano HTTPS sul dominio ufficiale. Il file rientra nei limiti del protocollo per numero di URL e dimensione.

Verificati in produzione tutti i 2.007 URL tramite GET senza seguire redirect. Ognuno ha restituito HTTP 200 con HTML, un solo H1, canonical verso se stesso, lingua e alternati corrispondenti all’XML, un solo beacon e nessuna direttiva `noindex`. Nessun URL della sitemap ha restituito una pagina di errore o un challenge. Preferiti, impostazioni e una scheda tecnica esclusa sono stati campionati separatamente e mostrano `noindex`. Gli alias `/index.html`, `/it/mappa` e `/it/mappa/index.html` hanno restituito 308 verso il canonical. I test della build verificano l’unicità dei titoli nella stessa lingua. Il confronto byte per byte con la build locale conferma che la sitemap XML e robots.txt di produzione coincidono con i file generati da questo branch.

Il generatore in `scripts/seo-pages.mjs` censisce i documenti pubblicati. `scripts/public-files.mjs` include i file generati nella lista di pubblicazione. `scripts/validate-static.mjs` copia i byte controllati nell’output Pages e produce `_headers`. Il server locale in `scripts/server.mjs` serve XML, testo e HTML con MIME distinti e risponde con 404 sui percorsi inesistenti. `tests/seo-browser.mjs` controlla HTML leggibile senza JavaScript, navigazione interattiva, lingue e preferenze.

La repository non contiene `_redirects`, `_worker.js`, Pages Functions, configurazione Wrangler o workflow che riscrivano le sitemap. GitHub riporta il completamento del deploy Pages. Le regole di dashboard, gli eventi del WAF e la configurazione dei bot richiedono accesso al pannello Cloudflare per una verifica diretta.

## Modifiche su features/BFC

- La sitemap XML, il suo serializzatore e i riferimenti in `robots.txt` sono conservati. La nuova build genera una copia diagnostica `sitemap.txt` dalla stessa lista canonica e nello stesso ordine. Il file di testo resta fuori da `robots.txt` e non sostituisce la sitemap XML.
- I test controllano struttura e limiti del file XML, equivalenza dei riferimenti linguistici XML e HTML, contenuto testuale, status e MIME per GET e HEAD, e inclusione dei file nella directory effettiva di consegna a Pages.
- Google Site Verification resta nell’HTML statico. Il test di build verifica l’assenza di un beacon aggiunto manualmente e la presenza della direttiva CSP necessaria per l’integrazione automatica. In produzione, il beacon ufficiale ha prodotto cinque POST con HTTP 204, senza violazioni CSP o CORS nel test Chromium.

## Esito delle suite

Passati 103 test unitari, lint, audit di sicurezza, build Pages con 2.735 file e prova browser SEO con persistenza delle preferenze. Passati anche browser desktop e mobile, Doke, immagini, revisione, integrazioni, identità, Christmas, Raid, 180 catture visuali e lettore virtuale. Riprodotti gli esiti già osservati prima della modifica per l’incognito disabilitato, lo zoom a due dita e l’accesso tra finestre nel Chromium del Cloud. La parte funzionale BFC passa prima della prova tra finestre. Nessun errore legato all’audit sitemap è emerso dalle regressioni.

## Verifiche da fare in Search Console e Cloudflare

1. Aprire la proprietà con prefisso esatto `https://robrunwiki.pages.dev/`. L’indicizzazione della home e l’acquisizione di una sitemap sono verifiche distinte. Nel rapporto Sitemap aprire `https://robrunwiki.pages.dev/sitemap.xml` e annotare descrizione estesa dell’errore e data dell’ultima lettura. Eseguire anche **Test URL pubblicato** sulla sitemap e controllare l’esito di recupero della pagina.
2. Una volta verificato l’URL, inviare di nuovo la sitemap XML in quella proprietà. Il riscontro richiesto è una nuova lettura con stato **Riuscito**.
3. Se il recupero fallisce ancora, confrontare data e ora dell’errore con gli eventi di sicurezza Cloudflare. Filtrare hostname e percorsi esatti `/sitemap.xml` e `/robots.txt`, verificare se si tratta di Googlebot autentico e controllare regola, azione e risposta. Esaminare anche eventuali Redirect Rules, Worker Routes o configurazioni esterne al checkout. Correggere una regola solo quando gli eventi ne documentano l’interferenza.
4. Dopo la pubblicazione del ramo, usare `sitemap.txt` come prova separata se l’errore persiste e serve distinguere recupero e formato. L’esito del file di testo non certifica la lettura del file XML.

[Rapporto Sitemap di Search Console](https://support.google.com/webmasters/answer/7451001) · [Creare una sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Versioni localizzate](https://developers.google.com/search/docs/specialty/international/localized-versions) · [Protocollo Sitemap](https://www.sitemaps.org/protocol.html) · [Intestazioni di Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/headers/)
