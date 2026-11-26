import {useEffect} from 'react';
import {ShieldCheck} from 'lucide-react';
import {
  getActiveAdUnitIds,
  isNativeAdMobAvailable,
  mountSafeBannerAd,
} from '../config/admob';

interface AdMobSafeBannerProps {
  testMode: boolean;
  onOpenParentSettings: () => void;
}

export function AdMobSafeBanner({testMode, onOpenParentSettings}: AdMobSafeBannerProps) {
  const activeIds = getActiveAdUnitIds(testMode);
  const nativeAvailable = isNativeAdMobAvailable();

  useEffect(() => {
    mountSafeBannerAd(testMode);
  }, [testMode]);

  return (
    <aside
      aria-label="Advertisement safe zone"
      className="mt-10 pt-6 border-t border-slate-200/80"
    >
      {/* Safe 16px+ buffer zone separating interactive kid buttons from the AdMob banner */}
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-2 px-4 py-3">
        <div className="w-full flex items-center justify-between text-[11px] text-slate-400">
          <span>Advertisement · শিশু-নিরাপদ বিজ্ঞাপন</span>
          <button
            type="button"
            onClick={onOpenParentSettings}
            className="hover:text-slate-600 underline underline-offset-2 cursor-pointer"
          >
            AdMob সেটিংস
          </button>
        </div>

        <div
          id="admob-banner-safe-slot"
          className="w-full min-h-[56px] max-h-[90px] bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex items-center justify-between gap-4 shadow-xs"
        >
          <div className="flex items-center gap-3 min-w-0">
            <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700 truncate">
                {nativeAvailable
                  ? 'AdMob Native Banner Active (Families G-Rated)'
                  : 'AdMob Safe Banner Slot (320×50 / Adaptive)'}
              </p>
              <p className="text-[11px] font-mono-code text-slate-500 truncate">
                {activeIds.banner} {testMode ? '(Test Mode)' : '(Live ID)'}
              </p>
            </div>
          </div>

          <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap shrink-0">
            COPPA Safe
          </span>
        </div>
      </div>
    </aside>
  );
}
