package com.sonamonirschool.app

import android.annotation.SuppressLint
import android.os.Bundle
import android.os.SystemClock
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.webkit.WebViewAssetLoader
import com.google.ads.mediation.admob.AdMobAdapter
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.RequestConfiguration
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import org.json.JSONObject

class MainActivity : AppCompatActivity() {

    companion object {
        private const val PROD_BANNER_ID = "ca-app-pub-6763360098013991/5029074088"
        private const val PROD_INTERSTITIAL_ID = "ca-app-pub-6763360098013991/2845763871"
        private const val INTERSTITIAL_COOLDOWN_MS = 120_000L
    }

    private lateinit var webView: WebView
    private lateinit var bannerContainer: FrameLayout
    private var adView: AdView? = null
    private var interstitialAd: InterstitialAd? = null
    private var lastInterstitialShownAt = 0L
    private var activeInterstitialId = PROD_INTERSTITIAL_ID

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        webView = findViewById(R.id.schoolWebView)
        bannerContainer = findViewById(R.id.adBannerContainer)

        applyFamiliesPolicyConfiguration()
        MobileAds.initialize(this) {
            loadBannerAd(PROD_BANNER_ID)
            preloadInterstitialAd(PROD_INTERSTITIAL_ID)
        }

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = false
        }

        webView.addJavascriptInterface(AdMobJsBridge(), "AndroidAdMob")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }
        }

        // Load bundled Vite dist output copied into app/src/main/assets/
        webView.loadUrl("https://appassets.androidplatform.net/index.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    // Never show interstitial on exit (AdMob policy violation)
                    finish()
                }
            }
        })
    }

    private fun applyFamiliesPolicyConfiguration() {
        val config = RequestConfiguration.Builder()
            .setTagForChildDirectedTreatment(
                RequestConfiguration.TAG_FOR_CHILD_DIRECTED_TREATMENT_TRUE
            )
            .setTagForUnderAgeOfConsent(
                RequestConfiguration.TAG_FOR_UNDER_AGE_OF_CONSENT_TRUE
            )
            .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G)
            .build()
        MobileAds.setRequestConfiguration(config)
    }

    private fun buildNonPersonalizedAdRequest(): AdRequest {
        val extras = Bundle().apply {
            putString("npa", "1")
        }
        return AdRequest.Builder()
            .addNetworkExtrasBundle(AdMobAdapter::class.java, extras)
            .build()
    }

    private fun loadBannerAd(adUnitId: String) {
        runOnUiThread {
            bannerContainer.removeAllViews()
            adView?.destroy()

            val newBanner = AdView(this).apply {
                this.adUnitId = adUnitId
                setAdSize(AdSize.BANNER)
            }
            bannerContainer.visibility = View.VISIBLE
            bannerContainer.addView(newBanner)
            newBanner.loadAd(buildNonPersonalizedAdRequest())
            adView = newBanner
        }
    }

    private fun preloadInterstitialAd(adUnitId: String) {
        activeInterstitialId = adUnitId
        InterstitialAd.load(
            this,
            adUnitId,
            buildNonPersonalizedAdRequest(),
            object : InterstitialAdLoadCallback() {
                override fun onAdLoaded(ad: InterstitialAd) {
                    interstitialAd = ad
                    interstitialAd?.fullScreenContentCallback = object : FullScreenContentCallback() {
                        override fun onAdDismissedFullScreenContent() {
                            interstitialAd = null
                            preloadInterstitialAd(activeInterstitialId)
                        }
                    }
                }

                override fun onAdFailedToLoad(error: LoadAdError) {
                    interstitialAd = null
                }
            }
        )
    }

    override fun onPause() {
        adView?.pause()
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        adView?.resume()
    }

    override fun onDestroy() {
        adView?.destroy()
        super.onDestroy()
    }

    inner class AdMobJsBridge {
        @JavascriptInterface
        fun configureFamiliesPolicy(jsonConfig: String) {
            try {
                val obj = JSONObject(jsonConfig)
                val bannerId = obj.optString("bannerAdUnitId", PROD_BANNER_ID)
                val interstitialId = obj.optString("interstitialAdUnitId", PROD_INTERSTITIAL_ID)
                runOnUiThread {
                    applyFamiliesPolicyConfiguration()
                    loadBannerAd(bannerId)
                    preloadInterstitialAd(interstitialId)
                }
            } catch (_: Exception) {
            }
        }

        @JavascriptInterface
        fun loadAndShowBanner(adUnitId: String) {
            loadBannerAd(adUnitId)
        }

        @JavascriptInterface
        fun hideBanner() {
            runOnUiThread {
                bannerContainer.visibility = View.GONE
            }
        }

        @JavascriptInterface
        fun showInterstitial(adUnitId: String) {
            val now = SystemClock.elapsedRealtime()
            if (now - lastInterstitialShownAt < INTERSTITIAL_COOLDOWN_MS) {
                return
            }
            runOnUiThread {
                val ad = interstitialAd
                if (ad != null) {
                    lastInterstitialShownAt = now
                    ad.show(this@MainActivity)
                } else {
                    preloadInterstitialAd(adUnitId)
                }
            }
        }
    }
}
