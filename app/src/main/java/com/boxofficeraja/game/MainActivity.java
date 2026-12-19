package com.boxofficeraja.game;

import android.app.Activity;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.util.DisplayMetrics;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import com.google.android.gms.ads.AdListener;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

import java.util.concurrent.atomic.AtomicBoolean;

public class MainActivity extends Activity {
    private WebView web;
    private FrameLayout adSlot;
    private AdView banner;
    private RewardedAd rewarded;
    private boolean rewardLoading = false;
    private ConsentInformation consent;
    private final AtomicBoolean adsStarted = new AtomicBoolean(false);
    private long adFreeUntil = 0;
    private boolean bannerReady = false;
    private final android.os.Handler ui = new android.os.Handler(android.os.Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.main);
        View root = findViewById(R.id.root);
        web = findViewById(R.id.web);
        adSlot = findViewById(R.id.adSlot);

        // Android 15+ draws apps edge-to-edge: keep the game clear of the status bar and gesture bar.
        root.setOnApplyWindowInsetsListener((v, in) -> {
            int t, b, l, r;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                t = i.top; b = i.bottom; l = i.left; r = i.right;
            } else {
                t = in.getSystemWindowInsetTop(); b = in.getSystemWindowInsetBottom();
                l = in.getSystemWindowInsetLeft(); r = in.getSystemWindowInsetRight();
            }
            v.setPadding(l, t, r, b);
            return in;
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, android.webkit.WebResourceRequest req) {
                String u = req.getUrl().toString();
                if (u.startsWith("http")) {
                    try { startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW, req.getUrl())); } catch (Exception e) {}
                    return true;
                }
                return false;
            }
        });
        web.setBackgroundColor(0xFF1C1233);
        web.addJavascriptInterface(new AdBridge(), "RajaAds");
        if (savedInstanceState == null) web.loadUrl("file:///android_asset/index.html");
        else web.restoreState(savedInstanceState);

        // Back: close an open pop-up in the game first, otherwise leave the app.
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }

        // Ask for ad consent where the law requires it (EU/UK etc.), then start ads.
        consent = UserMessagingPlatform.getConsentInformation(this);
        ConsentRequestParameters params = new ConsentRequestParameters.Builder().build();
        consent.requestConsentInfoUpdate(this, params,
            () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, err -> {
                if (consent.canRequestAds()) startAds();
            }),
            err -> { if (consent.canRequestAds()) startAds(); });
        if (consent.canRequestAds()) startAds();
    }

    private void handleBack() {
        web.evaluateJavascript("(function(){try{if(UI&&UI.sheet){closeSheet();return 1}}catch(e){}return 0})()", v -> {
            if (!"1".equals(v)) finish();
        });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() { handleBack(); }

    private void startAds() {
        if (adsStarted.getAndSet(true)) return;
        new Thread(() -> MobileAds.initialize(this, st -> runOnUiThread(() -> {
            loadBanner();
            loadRewarded();
        }))).start();
    }

    private void loadBanner() {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        int w = (int) (dm.widthPixels / dm.density);
        banner = new AdView(this);
        banner.setAdUnitId(BuildConfig.BANNER_ID);
        banner.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, w));
        banner.setAdListener(new AdListener() {
            @Override public void onAdLoaded() { bannerReady = true; updateSlot(); }
            @Override public void onAdFailedToLoad(LoadAdError e) { bannerReady = false; updateSlot(); }
        });
        adSlot.removeAllViews();
        adSlot.addView(banner);
        adSlot.setVisibility(View.GONE); // only shown once an ad has really loaded
        banner.loadAd(new AdRequest.Builder().build());
    }

    /** Banner space is visible only when an ad is loaded and the player is not on an ad-free break. */
    private void updateSlot() {
        boolean free = System.currentTimeMillis() < adFreeUntil;
        adSlot.setVisibility(bannerReady && !free ? View.VISIBLE : View.GONE);
        if (banner != null) { if (free) banner.pause(); else banner.resume(); }
    }

    private void loadRewarded() {
        if (rewardLoading || rewarded != null) return;
        rewardLoading = true;
        RewardedAd.load(this, BuildConfig.REWARDED_ID, new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
            @Override public void onAdLoaded(RewardedAd ad) { rewarded = ad; rewardLoading = false; js("window.onAdReady&&onAdReady()"); }
            @Override public void onAdFailedToLoad(LoadAdError e) { rewarded = null; rewardLoading = false; }
        });
    }

    private void js(String code) { runOnUiThread(() -> web.evaluateJavascript(code, null)); }

    /** Methods the game (JavaScript) can call: window.RajaAds.* */
    class AdBridge {
        @JavascriptInterface public boolean ready() { return rewarded != null; }

        @JavascriptInterface public void showRewarded(String tag) {
            runOnUiThread(() -> {
                if (rewarded == null) { js("window.onAdFail&&onAdFail('" + safe(tag) + "')"); loadRewarded(); return; }
                final boolean[] earned = {false};
                RewardedAd ad = rewarded;
                rewarded = null;
                ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                    @Override public void onAdDismissedFullScreenContent() {
                        js(earned[0] ? "window.onAdReward&&onAdReward('" + safe(tag) + "')" : "window.onAdFail&&onAdFail('" + safe(tag) + "')");
                        loadRewarded();
                    }
                    @Override public void onAdFailedToShowFullScreenContent(com.google.android.gms.ads.AdError e) {
                        js("window.onAdFail&&onAdFail('" + safe(tag) + "')");
                        loadRewarded();
                    }
                });
                ad.show(MainActivity.this, item -> earned[0] = true);
            });
        }

        /** Reward: hide the bottom banner for some minutes. */
        @JavascriptInterface public void adFree(int minutes) {
            runOnUiThread(() -> {
                adFreeUntil = System.currentTimeMillis() + Math.max(1, Math.min(60, minutes)) * 60000L;
                updateSlot();
                ui.postDelayed(MainActivity.this::updateSlot, Math.max(1, Math.min(60, minutes)) * 60000L + 500);
            });
        }

        @JavascriptInterface public long adFreeLeft() { return Math.max(0, adFreeUntil - System.currentTimeMillis()); }

        @JavascriptInterface public boolean privacyRequired() {
            return consent != null && consent.getPrivacyOptionsRequirementStatus()
                == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
        }

        @JavascriptInterface public void privacyOptions() {
            runOnUiThread(() -> UserMessagingPlatform.showPrivacyOptionsForm(MainActivity.this, err -> {}));
        }
    }

    private static String safe(String s) { return s == null ? "" : s.replaceAll("[^a-zA-Z0-9_-]", ""); }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onPause() { if (banner != null) banner.pause(); super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); updateSlotSafe(); }
    private void updateSlotSafe() { if (banner != null) updateSlot(); }
    @Override protected void onDestroy() { if (banner != null) banner.destroy(); super.onDestroy(); }
}
