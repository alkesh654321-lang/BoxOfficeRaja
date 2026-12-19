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
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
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
    private boolean bannerShowing = false;
    private InterstitialAd breakAdObj;
    private boolean breakLoading = false;
    private final long sessionStart = System.currentTimeMillis();
    // ---- Ad policy: premium. Only ads the player chooses (Sponsor break). ----
    // Set these to true to switch banner / full-screen ads back on later.
    private static final boolean USE_BANNER = false;
    private static final boolean USE_BREAKS = false;
    private static final int BANNER_PER_DAY = 2;               // short banner appearances per 24 hours
    private static final long BANNER_SHOW_MS = 3 * 60_000L;     // each lasts 3 minutes
    private static final long BANNER_GAP_MS = 3 * 3600_000L;    // at least 3 hours apart
    private static final int BREAK_PER_DAY = 2;                // full-screen ads per 24 hours
    private static final long BREAK_GAP_MS = 90 * 60_000L;      // at least 90 minutes apart
    private static final long BREAK_GRACE_MS = 8 * 60_000L;     // never in the first 8 minutes of play
    private static final long DAY = 24 * 3600_000L;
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
        web.addJavascriptInterface(new ShareBridge(), "RajaShare");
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
            if (USE_BANNER) loadBanner();
            loadRewarded();
            if (USE_BREAKS) loadBreak();
        }))).start();
    }

    private void loadBanner() {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        int w = (int) (dm.widthPixels / dm.density);
        banner = new AdView(this);
        banner.setAdUnitId(BuildConfig.BANNER_ID);
        banner.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, w));
        banner.setAdListener(new AdListener() {
            @Override public void onAdLoaded() { bannerReady = true; tryBanner(); updateSlot(); }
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
        adSlot.setVisibility(bannerReady && bannerShowing && !free ? View.VISIBLE : View.GONE);
        if (banner != null) { if (free || !bannerShowing) banner.pause(); else banner.resume(); }
    }

    private void loadRewarded() {
        if (rewardLoading || rewarded != null) return;
        rewardLoading = true;
        RewardedAd.load(this, BuildConfig.REWARDED_ID, new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
            @Override public void onAdLoaded(RewardedAd ad) { rewarded = ad; rewardLoading = false; js("window.onAdReady&&onAdReady()"); }
            @Override public void onAdFailedToLoad(LoadAdError e) { rewarded = null; rewardLoading = false; }
        });
    }

    private android.content.SharedPreferences prefs() { return getSharedPreferences("ads", MODE_PRIVATE); }
    private java.util.List<Long> times(String key) {
        java.util.List<Long> out = new java.util.ArrayList<>();
        long now = System.currentTimeMillis();
        for (String t : prefs().getString(key, "").split(",")) {
            try { long v = Long.parseLong(t); if (now - v < DAY) out.add(v); } catch (Exception ignored) {}
        }
        return out;
    }
    private void addTime(String key) {
        java.util.List<Long> l = times(key); l.add(System.currentTimeMillis());
        StringBuilder b = new StringBuilder(); for (Long v : l) { if (b.length() > 0) b.append(','); b.append(v); }
        prefs().edit().putString(key, b.toString()).apply();
    }
    private boolean allowed(String key, int perDay, long gap) {
        java.util.List<Long> l = times(key);
        if (l.size() >= perDay) return false;
        long last = 0; for (Long v : l) last = Math.max(last, v);
        return System.currentTimeMillis() - last >= gap;
    }
    private void tryBanner() {
        if (!bannerReady || bannerShowing || System.currentTimeMillis() < adFreeUntil) return;
        if (!allowed("banner", BANNER_PER_DAY, BANNER_GAP_MS)) return;
        addTime("banner");
        bannerShowing = true; updateSlot();
        ui.postDelayed(() -> { bannerShowing = false; updateSlot(); }, BANNER_SHOW_MS);
    }
    private void loadBreak() {
        if (breakLoading || breakAdObj != null) return;
        breakLoading = true;
        InterstitialAd.load(this, BuildConfig.INTERSTITIAL_ID, new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
            @Override public void onAdLoaded(InterstitialAd ad) { breakAdObj = ad; breakLoading = false; }
            @Override public void onAdFailedToLoad(LoadAdError e) { breakAdObj = null; breakLoading = false; }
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

        /** Called by the game at a natural pause. Shows a full-screen ad only if the daily limits allow. */
        @JavascriptInterface public boolean breakAd() {
            if (!USE_BREAKS) return false;
            if (breakAdObj == null) { runOnUiThread(MainActivity.this::loadBreak); return false; }
            if (System.currentTimeMillis() - sessionStart < BREAK_GRACE_MS) return false;
            if (System.currentTimeMillis() < adFreeUntil) return false;
            if (!allowed("break", BREAK_PER_DAY, BREAK_GAP_MS)) return false;
            addTime("break");
            final InterstitialAd ad = breakAdObj; breakAdObj = null;
            runOnUiThread(() -> {
                ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                    @Override public void onAdDismissedFullScreenContent() { js("window.onBreakDone&&onBreakDone()"); loadBreak(); }
                    @Override public void onAdFailedToShowFullScreenContent(com.google.android.gms.ads.AdError e) { js("window.onBreakDone&&onBreakDone()"); loadBreak(); }
                });
                ad.show(MainActivity.this);
            });
            return true;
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

    /** Lets the game share a poster image through the phone's normal share menu. */
    class ShareBridge {
        @JavascriptInterface public void image(String base64Png, String text) {
            runOnUiThread(() -> {
                try {
                    java.io.File dir = new java.io.File(getCacheDir(), "share");
                    dir.mkdirs();
                    java.io.File f = new java.io.File(dir, "friday-release.png");
                    try (java.io.FileOutputStream o = new java.io.FileOutputStream(f)) {
                        o.write(android.util.Base64.decode(base64Png, android.util.Base64.DEFAULT));
                    }
                    android.net.Uri uri = androidx.core.content.FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", f);
                    android.content.Intent i = new android.content.Intent(android.content.Intent.ACTION_SEND);
                    i.setType("image/png");
                    i.putExtra(android.content.Intent.EXTRA_STREAM, uri);
                    i.putExtra(android.content.Intent.EXTRA_TEXT, text);
                    i.addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(android.content.Intent.createChooser(i, "Share your poster"));
                } catch (Exception e) {
                    js("toast('Could not share the poster.')");
                }
            });
        }
    }

    private static String safe(String s) { return s == null ? "" : s.replaceAll("[^a-zA-Z0-9_-]", ""); }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onPause() { if (banner != null) banner.pause(); super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); updateSlotSafe(); if (banner != null) tryBanner(); }
    private void updateSlotSafe() { if (banner != null) updateSlot(); }
    @Override protected void onDestroy() { if (banner != null) banner.destroy(); super.onDestroy(); }
}
