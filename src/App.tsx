import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {BookOpen, Music, PenTool, Sparkles, ShieldCheck} from 'lucide-react';
import {
  ADMOB_CONFIG,
  getIsTestMode,
  initializeFamiliesSafeAdMob,
  setIsTestMode,
  triggerNativeInterstitialIfAvailable,
} from './config/admob';
import {HomeView, type AppSection} from './components/HomeView';
import {RhymesView} from './components/RhymesView';
import {StoriesView} from './components/StoriesView';
import {ReadingView} from './components/ReadingView';
import {WritingView} from './components/WritingView';
import {AdMobSafeBanner} from './components/AdMobSafeBanner';
import {AdMobInterstitialModal} from './components/AdMobInterstitialModal';
import {ParentGateModal} from './components/ParentGateModal';
import {StarCelebration} from './components/StarCelebration';

const NAV_ITEMS: Array<{id: Exclude<AppSection, 'home'>; label: string; icon: typeof Music}> = [
  {id: 'rhymes', label: 'ছড়া', icon: Music},
  {id: 'stories', label: 'গল্প', icon: BookOpen},
  {id: 'reading', label: 'পড়া', icon: Sparkles},
  {id: 'writing', label: 'লিখা', icon: PenTool},
];

export default function App() {
  const [section, setSection] = useState<AppSection>('home');
  const [writingChar, setWritingChar] = useState<string>('অ');

  const [stars, setStars] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('sonamonir_stars');
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sonamonir_completed');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [testMode, setTestModeState] = useState<boolean>(() => getIsTestMode());
  const [parentModalOpen, setParentModalOpen] = useState(false);
  const [interstitialOpen, setInterstitialOpen] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState<string | null>(null);

  const completionsSinceAdRef = useRef<number>(0);
  const lastInterstitialAtRef = useRef<number>(0);
  const celebrationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    initializeFamiliesSafeAdMob(testMode);
  }, [testMode]);

  useEffect(() => {
    try {
      localStorage.setItem('sonamonir_stars', String(stars));
      localStorage.setItem('sonamonir_completed', JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [stars, completedIds]);

  const handleToggleTestMode = (enabled: boolean) => {
    setTestModeState(enabled);
    setIsTestMode(enabled);
  };

  const maybeShowSafeInterstitial = async () => {
    completionsSinceAdRef.current += 1;
    const now = Date.now();
    const cooldownElapsed =
      now - lastInterstitialAtRef.current >= ADMOB_CONFIG.safeguards.interstitialCooldownMs;
    const thresholdMet =
      completionsSinceAdRef.current >= ADMOB_CONFIG.safeguards.completionsBeforeInterstitial;

    if (cooldownElapsed && thresholdMet) {
      completionsSinceAdRef.current = 0;
      lastInterstitialAtRef.current = now;

      const handledNatively = await triggerNativeInterstitialIfAvailable(testMode);
      if (!handledNatively) {
        setInterstitialOpen(true);
      }
    }
  };

  const handleLessonComplete = (lessonId: string, starsEarned: number) => {
    setStars((s) => s + starsEarned);
    setCompletedIds((prev) => (prev.includes(lessonId) ? prev : [...prev, lessonId]));
    setCelebrationMessage(`দারুণ! তুমি +${starsEarned}টি তারা অর্জন করেছো!`);
    if (celebrationTimerRef.current) {
      window.clearTimeout(celebrationTimerRef.current);
    }
    celebrationTimerRef.current = window.setTimeout(() => {
      setCelebrationMessage(null);
    }, 2200);
    void maybeShowSafeInterstitial();
  };

  const handlePracticeWriting = (char: string) => {
    setWritingChar(char);
    setSection('writing');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNavigate = (next: AppSection) => {
    setSection(next);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto h-14 md:h-16 px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-teal-800 hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            Sonamonir School
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="প্রধান পাঠ্যসূচি"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                    active
                      ? 'border-teal-600 text-teal-800'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Parent Gate & AdMob Settings) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setParentModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] md:min-h-[44px] px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>অভিভাবক</span>
            </button>
          </div>
        </div>
      </header>

      {/* Non-blocking Star Reward Celebration Toast */}
      <StarCelebration message={celebrationMessage} />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-24 md:pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={section}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -6}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
          >
            {section === 'home' && (
              <HomeView
                stars={stars}
                completedCount={completedIds.length}
                onNavigate={handleNavigate}
              />
            )}

            {section === 'rhymes' && (
              <RhymesView
                onLessonComplete={handleLessonComplete}
                completedIds={completedIds}
              />
            )}

            {section === 'stories' && (
              <StoriesView
                onLessonComplete={handleLessonComplete}
                completedIds={completedIds}
              />
            )}

            {section === 'reading' && (
              <ReadingView
                onPracticeWriting={handlePracticeWriting}
                onLessonComplete={handleLessonComplete}
              />
            )}

            {section === 'writing' && (
              <WritingView
                initialChar={writingChar}
                onLessonComplete={handleLessonComplete}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Child-Safe AdMob Banner Zone (separated cleanly from controls) */}
        <AdMobSafeBanner
          testMode={testMode}
          onOpenParentSettings={() => setParentModalOpen(true)}
        />
      </main>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white/60 py-5">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-slate-500">
          <span>Sonamonir School · সোনামণির স্কুল</span>
          <span>ছোটদের জন্য নিরাপদ ও আনন্দময় শিক্ষামূলক মাধ্যম</span>
        </div>
      </footer>

      {/* Mobile Thumb-Friendly Bottom Tab Bar (Compact 56px height) */}
      <nav
        aria-label="মোবাইল নেভিগেশন"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                active ? 'text-teal-700 font-bold' : 'text-slate-500 font-medium'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.25 : 1.75} />
              <span className="text-[11px] leading-none whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Math-Gated Parent & AdMob Safeguards Panel */}
      <ParentGateModal
        isOpen={parentModalOpen}
        testMode={testMode}
        onToggleTestMode={handleToggleTestMode}
        onPreviewInterstitial={async () => {
          const handledNatively = await triggerNativeInterstitialIfAvailable(testMode);
          if (!handledNatively) {
            setInterstitialOpen(true);
          }
        }}
        onClose={() => setParentModalOpen(false)}
      />

      {/* Safe Transition Interstitial Modal */}
      <AdMobInterstitialModal
        isOpen={interstitialOpen}
        testMode={testMode}
        onClose={() => setInterstitialOpen(false)}
      />
    </div>
  );
}
