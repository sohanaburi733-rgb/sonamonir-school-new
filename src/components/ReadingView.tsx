import {useState} from 'react';
import {Volume2, PenTool, CheckCircle2, Gamepad2, RefreshCw} from 'lucide-react';
import {
  BYANJANBORNO,
  ENGLISH_ABC,
  NUMBERS_LIST,
  SWARABORNO,
  type LetterCard,
} from '../data/learningContent';
import {playSoftChime, playSuccessMelody, speakText} from '../utils/speech';
import {LetterIllustration} from './LetterIllustration';

interface ReadingViewProps {
  onPracticeWriting: (char: string) => void;
  onLessonComplete: (lessonId: string, starsEarned: number) => void;
}

type ReadingTab = 'swaraborno' | 'byanjanborno' | 'english' | 'numbers';

const TABS: Array<{id: ReadingTab; label: string}> = [
  {id: 'swaraborno', label: 'স্বরবর্ণ (অ-ঔ)'},
  {id: 'byanjanborno', label: 'ব্যঞ্জনবর্ণ (ক-ম)'},
  {id: 'english', label: 'English ABC'},
  {id: 'numbers', label: 'সংখ্যা (১-১০)'},
];

interface QuizRound {
  target: LetterCard;
  options: LetterCard[];
}

function createQuizRound(pool: LetterCard[]): QuizRound {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const target = shuffled[0];
  const options = shuffled.slice(0, 3).sort(() => Math.random() - 0.5);
  return {target, options};
}

export function ReadingView({onPracticeWriting, onLessonComplete}: ReadingViewProps) {
  const [activeTab, setActiveTab] = useState<ReadingTab>('swaraborno');
  const [selectedCard, setSelectedCard] = useState<LetterCard>(SWARABORNO[0]);
  const [practicedChars, setPracticedChars] = useState<string[]>([]);
  const [quizMode, setQuizMode] = useState(false);
  const [quizRound, setQuizRound] = useState<QuizRound>(() => createQuizRound(SWARABORNO));
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'wrong' | null>(null);

  const items: LetterCard[] =
    activeTab === 'swaraborno'
      ? SWARABORNO
      : activeTab === 'byanjanborno'
      ? BYANJANBORNO
      : activeTab === 'english'
      ? ENGLISH_ABC
      : NUMBERS_LIST;

  const handleTabChange = (tab: ReadingTab) => {
    setActiveTab(tab);
    const pool =
      tab === 'swaraborno'
        ? SWARABORNO
        : tab === 'byanjanborno'
        ? BYANJANBORNO
        : tab === 'english'
        ? ENGLISH_ABC
        : NUMBERS_LIST;
    setSelectedCard(pool[0]);
    setQuizRound(createQuizRound(pool));
    setQuizFeedback(null);
    if (!quizMode) {
      speakText(pool[0].pronunciation, pool[0].lang);
    }
  };

  const handleSelectCard = (card: LetterCard) => {
    setSelectedCard(card);
    speakText(card.pronunciation, card.lang);
    setPracticedChars((prev) => {
      if (prev.includes(card.char)) return prev;
      const updated = [...prev, card.char];
      if (updated.length % 5 === 0) {
        playSuccessMelody();
        onLessonComplete(`reading-batch-${updated.length}`, 1);
      }
      return updated;
    });
  };

  const handleStartQuiz = () => {
    const nextMode = !quizMode;
    setQuizMode(nextMode);
    if (nextMode) {
      const round = createQuizRound(items);
      setQuizRound(round);
      setQuizFeedback(null);
      speakText(round.target.pronunciation, round.target.lang);
    }
  };

  const handleAnswerQuiz = (chosen: LetterCard) => {
    if (chosen.char === quizRound.target.char) {
      setQuizFeedback('correct');
      playSuccessMelody();
      onLessonComplete(`quiz-${chosen.char}-${Date.now()}`, 1);
      globalThis.setTimeout(() => {
        const nextRound = createQuizRound(items);
        setQuizRound(nextRound);
        setQuizFeedback(null);
        speakText(nextRound.target.pronunciation, nextRound.target.lang);
      }, 1100);
    } else {
      setQuizFeedback('wrong');
      playSoftChime(280, 0.2);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Category Tabs + Quiz Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 rounded-2xl">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  isActive
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleStartQuiz}
          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
            quizMode
              ? 'bg-amber-500 border-amber-500 text-white shadow-sm'
              : 'bg-white border-slate-200 hover:border-amber-300 text-slate-800'
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          <span>{quizMode ? 'পড়ায় ফিরে যাই' : 'খেলে শিখি (কুইজ)'}</span>
        </button>
      </div>

      {quizMode ? (
        /* Interactive Picture-Word Quiz Stage */
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm max-w-3xl mx-auto text-center space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-teal-700">
              ছবি ও আওয়াজ শুনে সঠিক বর্ণটি খুঁজে বের করো
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              "{quizRound.target.word}" — কোনটি সঠিক?
            </h2>
          </div>

          <div className="flex flex-col items-center justify-center gap-3">
            <div className="p-4 rounded-3xl bg-[#FAF9F6] border border-slate-200">
              <LetterIllustration char={quizRound.target.char} word={quizRound.target.word} />
            </div>
            <button
              type="button"
              onClick={() => speakText(quizRound.target.pronunciation, quizRound.target.lang)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>আবার শোনো</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-2">
            {quizRound.options.map((opt) => (
              <button
                key={`${opt.category}-${opt.char}`}
                type="button"
                onClick={() => handleAnswerQuiz(opt)}
                className="min-h-[104px] rounded-2xl border-2 border-slate-200 hover:border-teal-400 bg-[#FAF9F6] hover:bg-teal-50 text-4xl sm:text-5xl font-bold text-slate-900 transition-all active:scale-95 cursor-pointer"
              >
                {opt.char}
              </button>
            ))}
          </div>

          {quizFeedback === 'correct' && (
            <p role="status" className="text-base font-bold text-emerald-700">
              সাবাশ! একদম সঠিক উত্তর, তুমি ১টি তারা পেয়েছো!
            </p>
          )}
          {quizFeedback === 'wrong' && (
            <p role="status" className="text-base font-semibold text-amber-700">
              আরেকবার শোনো আর চেষ্টা করো!
            </p>
          )}

          <button
            type="button"
            onClick={() => {
              const nextRound = createQuizRound(items);
              setQuizRound(nextRound);
              setQuizFeedback(null);
              speakText(nextRound.target.pronunciation, nextRound.target.lang);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>নতুন প্রশ্ন</span>
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left/Top Focal Letter & Picture Stage */}
          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-teal-700">
                মনোযোগ দিয়ে দেখো ও শোনো
              </p>
              <span className="text-xs text-slate-500 tabular-nums">
                শেখা হয়েছে: {practicedChars.length}টি
              </span>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200/80 rounded-3xl py-8 px-6 flex flex-col items-center justify-center text-center space-y-4">
              <div className="flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => speakText(selectedCard.pronunciation, selectedCard.lang)}
                  className="text-7xl sm:text-8xl font-bold text-teal-700 leading-none select-none hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
                  aria-label={`${selectedCard.char} উচ্চারণ শুনুন`}
                >
                  {selectedCard.char}
                </button>
                <div className="p-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
                  <LetterIllustration char={selectedCard.char} word={selectedCard.word} />
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-2xl font-bold text-slate-900">{selectedCard.word}</p>
                <p className="text-base text-slate-600">{selectedCard.pronunciation}</p>
              </div>

              {typeof selectedCard.hintCount === 'number' && (
                <div
                  className="flex flex-wrap items-center justify-center gap-2 pt-2 max-w-[220px]"
                  aria-label={`${selectedCard.hintCount}টি গণনা বিন্দু`}
                >
                  {Array.from({length: selectedCard.hintCount}).map((_, i) => (
                    <span
                      key={i}
                      className="w-4 h-4 rounded-full bg-amber-400 border border-amber-500/40"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => speakText(selectedCard.pronunciation, selectedCard.lang)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <Volume2 className="w-4 h-4" />
                <span>উচ্চারণ শোনো</span>
              </button>

              <button
                type="button"
                onClick={() => onPracticeWriting(selectedCard.char)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                <PenTool className="w-4 h-4" />
                <span>হাতে লিখি</span>
              </button>
            </div>
          </section>

          {/* Right Letter Grid */}
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                যেকোনো অক্ষরে ট্যাপ করো
              </h2>
              <p className="text-xs text-slate-500">প্রতি ৫টি অক্ষরে +১ তারা</p>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
              {items.map((item) => {
                const isSelected =
                  selectedCard.char === item.char && selectedCard.category === item.category;
                const isPracticed = practicedChars.includes(item.char);
                return (
                  <button
                    key={`${item.category}-${item.char}`}
                    type="button"
                    onClick={() => handleSelectCard(item)}
                    className={`relative min-h-[72px] rounded-2xl border p-2 flex flex-col items-center justify-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                      isSelected
                        ? 'bg-teal-600 border-teal-600 text-white shadow-sm scale-[1.03]'
                        : 'bg-[#FAF9F6] border-slate-200 hover:border-teal-300 hover:bg-white text-slate-900'
                    }`}
                  >
                    <span className="text-2xl sm:text-3xl font-bold leading-none">
                      {item.char}
                    </span>
                    <span
                      className={`text-[11px] mt-1.5 truncate max-w-full ${
                        isSelected ? 'text-teal-50' : 'text-slate-500'
                      }`}
                    >
                      {item.word.split(' ')[0]}
                    </span>
                    {isPracticed && !isSelected && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 absolute top-1.5 right-1.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
