import {useMemo, useState} from 'react';
import {X, ShieldCheck, Copy, Check, Lock, Play} from 'lucide-react';
import {ADMOB_CONFIG, getActiveAdUnitIds} from '../config/admob';

interface ParentGateModalProps {
  isOpen: boolean;
  testMode: boolean;
  onToggleTestMode: (enabled: boolean) => void;
  onPreviewInterstitial: () => void;
  onClose: () => void;
}

const ANDROID_BRIDGE_SNIPPET = `// Android MainActivity.kt (WebView AdMob Bridge - Families Policy Safe)
val requestConfig = RequestConfiguration.Builder()
    .setTagForChildDirectedTreatment(RequestConfiguration.TAG_FOR_CHILD_DIRECTED_TREATMENT_TRUE)
    .setTagForUnderAgeOfConsent(RequestConfiguration.TAG_FOR_UNDER_AGE_OF_CONSENT_TRUE)
    .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G)
    .build()
MobileAds.setRequestConfiguration(requestConfig)

// Banner ID: ${ADMOB_CONFIG.productionIds.banner}
// Interstitial ID: ${ADMOB_CONFIG.productionIds.interstitial}`;

export function ParentGateModal({
  isOpen,
  testMode,
  onToggleTestMode,
  onPreviewInterstitial,
  onClose,
}: ParentGateModalProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const challenge = useMemo(() => {
    const a = 4 + Math.floor(Math.random() * 5);
    const b = 3 + Math.floor(Math.random() * 6);
    return {a, b, sum: a + b};
  }, [isOpen]);

  if (!isOpen) return null;

  const activeIds = getActiveAdUnitIds(testMode);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(answer.trim()) === challenge.sum) {
      setUnlocked(true);
      setErrorMsg('');
    } else {
      setErrorMsg('উত্তরটি সঠিক নয়। অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  const handleClose = () => {
    setUnlocked(false);
    setAnswer('');
    setErrorMsg('');
    onClose();
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(ANDROID_BRIDGE_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-gate-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-xl space-y-6 my-8">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-teal-700" />
            <h2 id="parent-gate-title" className="text-xl font-bold text-slate-900">
              অভিভাবক যাচাই ও AdMob সুরক্ষা সেটিংস
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="বন্ধ করুন"
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleVerify} className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              শিশুরা যেন ভুল করে বিজ্ঞাপন সেটিংস পরিবর্তন করতে না পারে, তাই অভিভাবক যাচাইয়ের জন্য নিচের সহজ যোগফলটি লিখুন:
            </p>
            <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                {challenge.a} + {challenge.b} = ?
              </span>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  inputMode="numeric"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="উত্তর লিখুন"
                  className="w-36 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-base font-semibold focus:outline-none focus:border-teal-600"
                  autoFocus
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  প্রবেশ করুন
                </button>
              </div>
            </div>
            {errorMsg && <p className="text-sm text-rose-600 font-medium">{errorMsg}</p>}
          </form>
        ) : (
          <div className="space-y-6">
            {/* Test Mode Switch (Crucial to prevent self-click AdMob disablement) */}
            <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  AdMob Test Mode (নিজ ডিভাইসে পরীক্ষার জন্য)
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  ডেভেলপমেন্ট বা নিজের ফোনে পরীক্ষা করার সময় Test Mode চালু রাখলে ভুল ক্লিকে AdMob একাউন্ট Disable হওয়ার ঝুঁকি থাকে না।
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleTestMode(!testMode)}
                className={`min-h-[44px] px-5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  testMode
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : 'bg-teal-600 hover:bg-teal-700 text-white'
                }`}
              >
                {testMode ? 'Test Mode চালু আছে' : 'Live Production ID সক্রিয়'}
              </button>
            </div>

            {/* Configured IDs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-2xl p-4 space-y-1.5">
                <p className="text-xs font-semibold text-slate-500">Banner Ad Unit ID</p>
                <p className="text-xs font-mono-code text-slate-900 break-all">
                  {activeIds.banner}
                </p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-4 space-y-1.5">
                <p className="text-xs font-semibold text-slate-500">
                  Interstitial Ad Unit ID
                </p>
                <p className="text-xs font-mono-code text-slate-900 break-all">
                  {activeIds.interstitial}
                </p>
              </div>
            </div>

            {/* Built-in Anti-Disablement Safeguards */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>AdMob একাউন্ট নিরাপদ রাখার ৫টি সক্রিয় ব্যবস্থা</span>
              </h3>
              <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 pl-1">
                <li>১. COPPA এবং Families Policy অনুযায়ী কেবল General (G-Rated) Non-Personalized Ads কনফিগার করা।</li>
                <li>২. Banner বিজ্ঞাপনের চারপাশে ১৬px+ নিরাপদ দূরত্ব রাখা হয়েছে যাতে শিশুরা ভুল করে ক্লিক না করে।</li>
                <li>৩. অ্যাপ চালু বা বন্ধ করার সময় এবং পড়া/লেখার মাঝখানে কখনোই Interstitial Ad আসে না।</li>
                <li>৪. প্রতিটি Interstitial বিজ্ঞাপনের মাঝে ন্যূনতম ১২০ সেকেন্ড বিরতি ও ৩টি পাঠ সম্পন্ন হওয়ার শর্ত দেওয়া।</li>
                <li>৫. নিজের ফোনে টেস্ট করার জন্য ১-ক্লিক Google Official Test ID সুইচ যুক্ত করা।</li>
              </ul>
            </div>

            {/* Android WebView / Capacitor Snippet */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-700">
                  Android APK / WebView কনফিগারেশন কোড
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onPreviewInterstitial();
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Interstitial টেস্ট</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-semibold cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'কপি হয়েছে' : 'কোড কপি'}</span>
                  </button>
                </div>
              </div>
              <pre className="bg-slate-900 text-slate-100 rounded-2xl p-4 text-[11px] font-mono-code overflow-x-auto leading-relaxed">
                {ANDROID_BRIDGE_SNIPPET}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
