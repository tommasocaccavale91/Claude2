// Ponte tra il gioco (muretto/index.html) e le funzioni native di Android.
// Nel browser non fa nulla: window.NATIVE resta undefined e il gioco usa annunci e acquisti simulati.
(function () {
  const cap = window.Capacitor, C = window.capacitorExports, CFG = window.NATIVE_CONFIG;
  if (!cap || !C || !CFG || !(cap.isNativePlatform && cap.isNativePlatform())) return;
  const AdMob = C.registerPlugin('AdMob'), Pay = C.registerPlugin('NativePurchases');
  const Haptics = C.registerPlugin('Haptics'), App = C.registerPlugin('App');
  let ready = null; const prices = {};

  async function init() {
    if (ready) return ready;
    ready = (async () => {
      try {
        await AdMob.initialize({ initializeForTesting: CFG.TESTING });
        const info = await AdMob.requestConsentInfo();
        if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') await AdMob.showConsentForm();
      } catch (e) { console.warn('AdMob init', e); }
      try {
        const { products } = await Pay.getProducts({ productIdentifiers:Object.keys(CFG.products), productType:'inapp' });
        for (const p of products || []) prices[p.identifier || p.productIdentifier] = p.priceString;
      } catch (e) { console.warn('Billing init', e); }
    })();
    return ready;
  }

  window.NATIVE = {
    init,
    price: (id, fallback) => prices[id] || fallback,
    async rewarded() {
      await init();
      try { await AdMob.prepareRewardVideoAd({ adId:CFG.ads.rewarded, isTesting:CFG.TESTING }); const r = await AdMob.showRewardVideoAd(); return !!r; }
      catch (e) { console.warn('rewarded', e); return false; }
    },
    async interstitial() {
      await init();
      try { await AdMob.prepareInterstitial({ adId:CFG.ads.interstitial, isTesting:CFG.TESTING }); await AdMob.showInterstitial(); }
      catch (e) { console.warn('interstitial', e); }
    },
    async buy(id) {
      await init();
      const p = CFG.products[id] || { consumable:false };
      try { const t = await Pay.purchaseProduct({ productIdentifier:id, productType:'inapp', isConsumable:!!p.consumable }); return !!t; }
      catch (e) { console.warn('buy', e); return false; }
    },
    async restore() {
      await init();
      try { await Pay.restorePurchases(); const { purchases } = await Pay.getPurchases({ productType:'inapp' }); return (purchases || []).map(p => p.productIdentifier); }
      catch (e) { console.warn('restore', e); return []; }
    },
    async privacy() { await init(); try { await AdMob.showPrivacyOptionsForm(); } catch (e) { console.warn('privacy', e); } },
    haptic(kind) { try { Haptics.impact({ style:{ light:'LIGHT', medium:'MEDIUM', heavy:'HEAVY' }[kind] || 'LIGHT' }); } catch (e) {} },
    // Qui si collegherà Firebase Analytics (serve google-services.json del tuo progetto Firebase).
    track() {}
  };

  // Tasto indietro di Android e app in background: li gestisce il gioco (window.MURETTO_APP).
  App.addListener('backButton', () => { const h = window.MURETTO_APP; if (h && h.back && h.back()) return; App.minimizeApp(); });
  App.addListener('pause', () => { const h = window.MURETTO_APP; if (h && h.pause) h.pause(); });
  init();
})();
