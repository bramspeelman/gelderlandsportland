# gelderlandsportland.nl: plan

Onafhankelijke infosite over sporten en bewegen in Gelderland. De site staat op GitHub Pages en de domeinnaam loopt via Cloudflare, voor de 301-doorverwijzingen.
De site is **geen** voortzetting van de Gelderse Sport Federatie en doet zich ook niet zo voor. Alle teksten zijn nieuw en geschreven met Muse Spark 1.3. Er worden geen oude teksten uit Archive overgenomen.

## Backlinks (Ahrefs-export, 11-12-2026)

16 links. 8 zijn spam (de *.shop/*.online-linkfarms): die negeren we. De 8 echte links komen van 6 domeinen.

| Oud doeladres | Linkt vanaf | Nieuwe bestemming |
|---|---|---|
| `/` (http, https, www) | loketgezondleven.nl (DR72, stappenplan alcoholbeleid), arnhem.begroting-2018.nl (DR35), svhetkasteel.nl (DR22, verloren), wwwindex.net (verloren) | Homepage, met een prominente link naar `/alcoholbeleid-sportvereniging/` |
| `/Gemeenten/landelijke_subsidiemogelijkheden_3352.ht` (afgekapt) | kennisbanksportenbewegen.nl (DR63) | 301 naar `/Gemeenten/landelijke_subsidiemogelijkheden_3352.html` |
| `/Gemeenten/landelijke_subsidiemogelijkheden_3352.html` | (oud adres) | Bestaat echt: pagina over landelijke subsidies voor sport |
| `/Default.asp?menu=508&Page=764` | publications.tno.nl (DR84) | 301 naar `/sportbeleid-gemeenten-gelderland/` (menu 508 was "Gemeenten > Beleid & sportstimulering") |
| `/News.asp?...news=248` | publications.tno.nl (DR84), in een TNO-rapport over de Nationale Gezondheidstest | 301 naar `/bewegen-en-gezondheid/` |

## Pagina's (alle teksten via Spark 1.3)

1. `/`: homepage, de gids sport en bewegen in Gelderland
2. `/Gemeenten/landelijke_subsidiemogelijkheden_3352.html`: landelijke subsidies voor sportverenigingen en gemeenten
3. `/sportbeleid-gemeenten-gelderland/`: sportbeleid en sportakkoorden van Gelderse gemeenten
4. `/bewegen-en-gezondheid/`: beweegrichtlijnen, hoeveel bewegen Nederlanders en hoe test je dat
5. `/alcoholbeleid-sportvereniging/`: alcoholbeleid in de sportkantine (Alcoholwet, IVA, stappenplan)
6. `/aangepast-sporten-gelderland/`: sporten met een beperking in Gelderland
7. `/over-deze-site/`: wie we zijn, dat we onafhankelijk zijn en dat we geen band hebben met de vroegere GSF

## Cloudflare-regels (Rules > Redirect Rules), alle 301 en zonder querystring

Status 11-12-2026: zone aangemaakt (Free), SSL Full (strict) en regels 1-3 actief. Nameservers bij Theory7 omgezet naar earl.ns.cloudflare.com en uma.ns.cloudflare.com. www gaat al via GitHub Pages naar de apex, dus regel 4 is niet nodig.

1. `http.request.uri.path eq "/Gemeenten/landelijke_subsidiemogelijkheden_3352.ht"` → `https://gelderlandsportland.nl/Gemeenten/landelijke_subsidiemogelijkheden_3352.html`
2. `lower(http.request.uri.path) in {"/default.asp" "/printdefault.asp" "/default.aspx"}` → `https://gelderlandsportland.nl/sportbeleid-gemeenten-gelderland/`
3. `lower(http.request.uri.path) in {"/news.asp" "/printnews.asp" "/news.aspx"}` → `https://gelderlandsportland.nl/bewegen-en-gezondheid/`
4. `www.gelderlandsportland.nl/*` → `https://gelderlandsportland.nl/${1}` (querystring behouden)

DNS bij Cloudflare: apex-A-records naar GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153), proxied. `www` is een CNAME naar `bramspeelman.github.io`, ook proxied. Het GitHub-certificaat was al uitgegeven voordat de proxy aanging.
