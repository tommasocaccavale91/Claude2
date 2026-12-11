# Pubblicare "Muretto" su Google Play

La parte tecnica è nel repository (cartella `muretto-app/`). Qui ci sono i passaggi che spettano a te.
"Il Procuratore" ha la sua app separata nella radice del repository: le due app non si toccano.

## Come si costruisce l'app
A ogni modifica di `muretto/` o `muretto-app/` caricata su GitHub parte la compilazione automatica
(scheda **Actions → Muretto Android build**). A fine esecuzione, in fondo alla pagina, sezione "Artifacts":
- `muretto-apk-di-prova`: da installare sul tuo telefono Android per provarla (consenti "installa app sconosciute").
- `muretto-aab-play-store`: il file da caricare sulla Play Console (firmato quando imposti la chiave, punto 2).

Si può anche avviare a mano: Actions → Muretto Android build → **Run workflow**.

## 1. Account sviluppatore Google Play
1. https://play.google.com/console → crea l'account sviluppatore (25 $ una tantum) e completa la verifica dell'identità.
2. Gli account personali nuovi devono fare un **test chiuso con almeno 12 tester per 14 giorni consecutivi** prima della produzione.
   Se hai già l'account usato per Il Procuratore, vale lo stesso account.

## 2. Chiave di firma (una volta sola, diversa da quella del Procuratore)
Su un computer con Java:
```
keytool -genkeypair -v -keystore muretto-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload
```
Conserva il file e le password in un posto sicuro. **Non caricarlo mai nel repository.**
Poi su GitHub: **Settings → Secrets and variables → Actions → New repository secret**:
| Nome | Valore |
|---|---|
| `MURETTO_KEYSTORE_BASE64` | `base64 -w0 muretto-upload.jks` (su Mac: `base64 -i muretto-upload.jks`) |
| `MURETTO_KEYSTORE_PASSWORD` | password del keystore |
| `MURETTO_KEY_ALIAS` | `upload` |
| `MURETTO_KEY_PASSWORD` | password della chiave |

## 3. Nome del pacchetto
L'app usa `app.muretto.game`. **Dopo il primo caricamento non si può più cambiare.** Se ne vuoi un altro, dimmelo prima.

## 4. AdMob (pubblicità)
1. https://admob.google.com → aggiungi l'app Android "Muretto".
2. Crea due unità pubblicitarie: **Con premio** e **Interstitial**.
3. Privacy e messaggi → crea il messaggio di consenso **GDPR** per l'Europa (il gioco lo mostra da solo al primo avvio).
4. Mandami i tre codici (ID app `ca-app-pub-…~…` e i due ID unità `ca-app-pub-…/…`): li inserisco in
   `native/config.js` e `android/app/src/main/AndroidManifest.xml` e spengo la modalità di prova.
5. Dati fiscali e bancari in AdMob → Pagamenti.

Finché `TESTING: true` vedi gli annunci di esempio di Google: è normale e non viola le regole.

## 5. Prodotti in vendita (Play Console → Monetizza → Prodotti in-app)
Crea questi prodotti **con questi ID esatti** (sono già nel gioco):
| ID | Tipo | Prezzo | Contenuto |
|---|---|---|---|
| `starter_pack` | Non consumabile | €1,99 | 3.000 crediti + livrea Oro (offerta di benvenuto, 48 ore) |
| `credits_1200` | Consumabile | €0,99 | 1.200 crediti |
| `credits_7000` | Consumabile | €4,99 | 7.000 crediti |
| `credits_16000` | Consumabile | €9,99 | 16.000 crediti |
| `credits_36000` | Consumabile | €19,99 | 36.000 crediti |
| `season_pass` | Consumabile | €4,99 | Pass della stagione in corso |
| `muretto_pro` | Non consumabile | €4,99 | Niente pubblicità, 3 posti in accademia, scouting gratis a ogni stagione |
| `remove_ads` | Non consumabile | €3,99 | Niente annunci tra le gare |

Serve un profilo pagamenti attivo. I prodotti funzionano solo dopo aver caricato almeno una versione nel test interno.
Nel negozio del gioco c'è "Ripristina acquisti" per chi reinstalla.

## 6. Scheda dello store e moduli
- Testi, icona, grafica e 8 screenshot: in `muretto-app/store/` (vedi `SCHEDA-STORE.md`).
- **Privacy policy**: il testo è in `muretto-app/docs/privacy-policy.md`; va pubblicato a un indirizzo web
  (per esempio GitHub Pages o Google Sites) e l'indirizzo va messo nella Play Console.
- **Sicurezza dei dati**: le risposte sono in `SCHEDA-STORE.md`.
- **Classificazione dei contenuti** (IARC): gioco sportivo/manageriale, nessuna violenza, acquisti in app, pubblicità.
- **Pubblico di destinazione**: vedi la decisione in `SCHEDA-STORE.md` (13+ consigliato).

## 7. Ordine consigliato
1. Account Play Console + AdMob + chiave di firma (punti 1, 2, 4).
2. Prima versione nel **test interno** (solo tu e pochi altri): prova annunci, acquisti di prova, suono, vibrazione.
3. **Test chiuso** con 12+ tester per 14 giorni.
4. **Produzione**, partendo dall'Italia (soft launch), poi gli altri paesi.

## Cosa resta collegabile dopo
- **Statistiche**: gli eventi sono già registrati nel gioco (`track(...)`); per vederli serve un progetto Firebase.
  Mandami il file `google-services.json` e collego Firebase Analytics in `native/native.js`.
- **Salvataggio nel cloud** (Google Play Games): oggi la carriera resta sul telefono.
