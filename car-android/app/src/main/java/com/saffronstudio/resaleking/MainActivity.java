package com.saffronstudio.resaleking;

import android.app.Activity;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;

public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.main);
        View root = findViewById(R.id.root);
        web = findViewById(R.id.web);
        // Keep the game clear of the status bar and the gesture bar (Android 15+ draws edge-to-edge).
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
        web.setBackgroundColor(0xFF0B2A26);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                String u = req.getUrl().toString();
                if (u.startsWith("http")) {
                    try { startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW, req.getUrl())); } catch (Exception e) {}
                    return true;
                }
                return false;
            }
        });
        if (savedInstanceState == null) web.loadUrl("file:///android_asset/index.html");
        else web.restoreState(savedInstanceState);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
    }

    // Back: close an open pop-up first, otherwise leave the app.
    private void handleBack() {
        web.evaluateJavascript("(function(){try{if(UI&&UI.sheet){UI.sheet=null;render();return 1}}catch(e){}return 0})()", v -> {
            if (!"1".equals(v)) finish();
        });
    }

    @Override @SuppressWarnings("deprecation")
    public void onBackPressed() { handleBack(); }

    @Override protected void onPause() {
        // Save and pause the clock whenever the player leaves the app.
        web.evaluateJavascript("try{if(typeof setSpeed==='function'&&S&&S.spd)setSpeed(0);save()}catch(e){}", null);
        super.onPause();
        web.onPause();
    }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
}
