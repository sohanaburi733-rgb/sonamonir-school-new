export interface AdMobPolicyConfig {
  productionIds: {
    banner: string;
    interstitial: string;
  };
  testIds: {
    banner: string;
    interstitial: string;
  };
  familiesCompliance: {
    tagForChildDirectedTreatment: true;
    tagForUnderAgeOfConsent: true;
    maxAdContentRating: 'G';
    nonPersonalizedAdsOnly: true;
  };
  safeguards: {
    interstitialCooldownMs: number;
    completionsBeforeInterstitial: number;
    bannerSafeMarginPx: number;
    blockAdsDuringActiveLesson: boolean;
  };
}

export const ADMOB_CONFIG: AdMobPolicyConfig = {
  productionIds: {
    banner: 'ca-app-pub-6763360098013991/5029074088',
    interstitial: 'ca-app-pub-6763360098013991/2845763871',
  },
  testIds: {
    // Official Google AdMob test unit IDs to prevent self-click invalid traffic bans during development
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
  },
  familiesCompliance: {
    tagForChildDirectedTreatment: true,
    tagForUnderAgeOfConsent: true,
    maxAdContentRating: 'G',
    nonPersonalizedAdsOnly: true,
  },
  safeguards: {
    interstitialCooldownMs: 120_000, // Minimum 2 minutes between interstitial ads
    completionsBeforeInterstitial: 3, // Trigger only after 3 completed lessons/stories
    bannerSafeMarginPx: 16, // Clear buffer away from clickable kid buttons
    blockAdsDuringActiveLesson: true, // Never interrupt tracing, reading, or mid-rhyme
  },
};

export interface AdMobBridgeWindow extends Window {
  AndroidAdMob?: {
    configureFamiliesPolicy?: (jsonConfig: string) => void;
    loadAndShowBanner?: (adUnitId: string) => void;
    hideBanner?: () => void;
    showInterstitial?: (adUnitId: string) => void;
  };
  Capacitor?: {
    Plugins?: {
      AdMob?: {
        initialize?: (options: Record<string, unknown>) => Promise<void>;
        showBanner?: (options: Record<string, unknown>) => Promise<void>;
        hideBanner?: () => Promise<void>;
        prepareInterstitial?: (options: Record<string, unknown>) => Promise<void>;
        showInterstitial?: () => Promise<void>;
      };
    };
  };
}

const STORAGE_KEY_TEST_MODE = 'sonamonir_admob_test_mode';

export function getIsTestMode(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_TEST_MODE);
    // Default to false in production builds, or user-controlled in Parent Settings
    return saved === 'true';
  } catch {
    return false;
  }
}

export function setIsTestMode(enabled: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY_TEST_MODE, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export function getActiveAdUnitIds(testMode: boolean) {
  return testMode ? ADMOB_CONFIG.testIds : ADMOB_CONFIG.productionIds;
}

export function isNativeAdMobAvailable(): boolean {
  const win = window as AdMobBridgeWindow;
  return Boolean(win.AndroidAdMob || win.Capacitor?.Plugins?.AdMob);
}

export async function initializeFamiliesSafeAdMob(testMode: boolean): Promise<void> {
  const win = window as AdMobBridgeWindow;
  const activeIds = getActiveAdUnitIds(testMode);

  if (win.AndroidAdMob?.configureFamiliesPolicy) {
    win.AndroidAdMob.configureFamiliesPolicy(
      JSON.stringify({
        ...ADMOB_CONFIG.familiesCompliance,
        bannerAdUnitId: activeIds.banner,
        interstitialAdUnitId: activeIds.interstitial,
        isTestMode: testMode,
      })
    );
  }

  if (win.Capacitor?.Plugins?.AdMob?.initialize) {
    try {
      await win.Capacitor.Plugins.AdMob.initialize({
        initializeForTesting: testMode,
        tagForChildDirectedTreatment: true,
        tagForUnderAgeOfConsent: true,
        maxAdContentRating: 'General',
      });
    } catch {
      // Safe fallback when running in standard browser
    }
  }
}

export async function mountSafeBannerAd(testMode: boolean): Promise<void> {
  const win = window as AdMobBridgeWindow;
  const {banner} = getActiveAdUnitIds(testMode);

  if (win.AndroidAdMob?.loadAndShowBanner) {
    win.AndroidAdMob.loadAndShowBanner(banner);
    return;
  }

  if (win.Capacitor?.Plugins?.AdMob?.showBanner) {
    try {
      await win.Capacitor.Plugins.AdMob.showBanner({
        adId: banner,
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER',
        margin: ADMOB_CONFIG.safeguards.bannerSafeMarginPx,
        npa: true,
        isTesting: testMode,
      });
    } catch {
      // Ignore in browser preview
    }
  }
}

export async function triggerNativeInterstitialIfAvailable(testMode: boolean): Promise<boolean> {
  const win = window as AdMobBridgeWindow;
  const {interstitial} = getActiveAdUnitIds(testMode);

  if (win.AndroidAdMob?.showInterstitial) {
    win.AndroidAdMob.showInterstitial(interstitial);
    return true;
  }

  const capAdMob = win.Capacitor?.Plugins?.AdMob;
  if (capAdMob?.prepareInterstitial && capAdMob?.showInterstitial) {
    try {
      await capAdMob.prepareInterstitial({
        adId: interstitial,
        npa: true,
        isTesting: testMode,
      });
      await capAdMob.showInterstitial();
      return true;
    } catch {
      return false;
    }
  }

  return false;
}
