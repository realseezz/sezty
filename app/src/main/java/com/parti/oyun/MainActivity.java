package com.parti.oyun;

import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.text.InputType;
import android.view.Gravity;
import android.view.WindowManager;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.*;

public class MainActivity extends Activity {
    WebView web;
    FrameLayout root;
    SharedPreferences sp;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        sp = getSharedPreferences("parti", 0);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        root = new FrameLayout(this);
        setContentView(root);
        String u = sp.getString("url", null);
        if (u == null) setup(null); else open(u);
    }

    void setup(String err) {
        if (web != null) { web.destroy(); web = null; }
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.VERTICAL);
        l.setGravity(Gravity.CENTER);
        l.setPadding(48, 48, 48, 48);
        TextView t = new TextView(this);
        t.setText("🎉 Parti Odası\nSunucu adresini yaz (örn. 192.168.1.5:3000)");
        t.setTextSize(18);
        t.setGravity(Gravity.CENTER);
        l.addView(t);
        if (err != null) {
            TextView e = new TextView(this);
            e.setText(err);
            e.setTextColor(Color.RED);
            e.setGravity(Gravity.CENTER);
            l.addView(e);
        }
        final EditText in = new EditText(this);
        in.setSingleLine(true);
        in.setHint("192.168.1.5:3000");
        in.setInputType(InputType.TYPE_TEXT_VARIATION_URI);
        in.setText(sp.getString("url", ""));
        l.addView(in);
        Button bt = new Button(this);
        bt.setText("Bağlan");
        bt.setOnClickListener(v -> {
            String u = in.getText().toString().trim();
            if (u.isEmpty()) return;
            if (!u.startsWith("http")) u = "http://" + u;
            sp.edit().putString("url", u).apply();
            open(u);
        });
        l.addView(bt);
        root.removeAllViews();
        root.addView(l, new FrameLayout.LayoutParams(-1, -1));
    }

    void open(final String u) {
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) runOnUiThread(() -> setup("Bağlanılamadı: " + u));
            }
        });
        web.loadUrl(u);
        root.removeAllViews();
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        TextView gear = new TextView(this);
        gear.setText("⚙");
        gear.setTextSize(20);
        gear.setAlpha(0.4f);
        gear.setGravity(Gravity.CENTER);
        gear.setOnClickListener(v -> setup(null));
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(110, 110, Gravity.TOP | Gravity.END);
        root.addView(gear, lp);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}
