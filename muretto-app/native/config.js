// Configurazione nativa di Muretto per Android.
// Finché TESTING è true si usano gli ID di prova di Google: annunci finti, nessun guadagno, nessun rischio per l'account.
// Prima della pubblicazione: metti qui gli ID del tuo account AdMob, TESTING a false,
// e aggiorna ADMOB_APP_ID in android/app/src/main/AndroidManifest.xml (vedi docs/PUBBLICAZIONE.md).
window.NATIVE_CONFIG = {
  TESTING: true,
  ads: {
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
    interstitial: 'ca-app-pub-3940256099942544/1033173712'
  },
  // ID dei prodotti da creare identici nella Google Play Console (Monetizza > Prodotti in-app).
  // consumable: si può comprare più volte (crediti, pass di una stagione); gli altri restano per sempre.
  products: {
    starter_pack:   { consumable:false },
    credits_1200:   { consumable:true },
    credits_7000:   { consumable:true },
    credits_16000:  { consumable:true },
    credits_36000:  { consumable:true },
    season_pass:    { consumable:true },
    muretto_pro:    { consumable:false },
    remove_ads:     { consumable:false }
  }
};
