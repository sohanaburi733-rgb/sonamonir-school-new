import {useEffect, useState} from 'react';
import {ShieldCheck, X} from 'lucide-react';
import {getActiveAdUnitIds} from '../config/admob';

interface AdMobInterstitialModalProps {
  isOpen: boolean;
  testMode: boolean;
  onClose: () => void;
}

export function AdMobInterstitialModal({
  isOpen,
  testMode,
  onClose,
}: AdMobInterstitialModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(2);
  const activeIds = getActiveAdUnitIds(testMode);

  useEffect(() => {
    if (!isOpen) return;
    setSecondsLeft(2);
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="interstitial-heading"
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl space-y-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-500">
            Advertisement · বিরতি বিজ্ঞাপন
          </span>
          <button
            type="button"
            onClick={onClose}
            disabled={secondsLeft > 0}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-800 text-xs font-semibold cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" />
            <span>{secondsLeft > 0 ? `অপেক্ষা (${secondsLeft}s)` : 'বন্ধ করুন'}</span>
          </button>
        </div>

        <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 id="interstitial-heading" className="text-lg font-bold text-slate-900">
            AdMob Interstitial Ad Slot
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            পাঠ শেষ হওয়ার পর নিরাপদ বিরতিতে এই ইন্টারস্টিশিয়াল বিজ্ঞাপন প্রদর্শিত হয়। শিশুদের সুরক্ষায় কেবল G-Rated বিজ্ঞাপন অনুমোদিত।
          </p>
          <p className="text-xs font-mono-code text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2 break-all">
            {activeIds.interstitial}
          </p>
          <p className="text-[11px] text-slate-500">
            {testMode
              ? 'Test Mode সক্রিয় (Invalid Traffic সুরক্ষিত)'
              : 'Live Production Unit · 120s Cooldown Active'}
          </p>
        </div>
      </div>
    </div>
  );
}
