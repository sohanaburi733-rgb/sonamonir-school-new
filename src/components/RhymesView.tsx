import {useEffect, useRef, useState} from 'react';
import {Play, Square, Volume2, CheckCircle2, Music} from 'lucide-react';
import {RHYMES, type RhymeItem} from '../data/learningContent';
import {playSoftChime, playSuccessMelody, speakText, stopSpeaking} from '../utils/speech';
import {StoryImage} from './StoryImage';

interface RhymesViewProps {
  onLessonComplete: (lessonId: string, starsEarned: number) => void;
  completedIds: string[];
}

export function RhymesView({onLessonComplete, completedIds}: RhymesViewProps) {
  const [selectedRhyme, setSelectedRhyme] = useState<RhymeItem>(RHYMES[0]);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [justCompletedId, setJustCompletedId] = useState<string | null>(null);
  const playbackCancelledRef = useRef(false);

  useEffect(() => {
    return () => {
      playbackCancelledRef.current = true;
      stopSpeaking();
    };
  }, []);

  const handleSelectRhyme = (rhyme: RhymeItem) => {
    playbackCancelledRef.current = true;
    stopSpeaking();
    setIsPlayingAll(false);
    setActiveLineIdx(null);
    setJustCompletedId(null);
    setSelectedRhyme(rhyme);
    playSoftChime(587.33, 0.14);
  };

  const playLineSequence = (rhyme: RhymeItem, index: number) => {
    if (playbackCancelledRef.current || index >= rhyme.lines.length) {
      setIsPlayingAll(false);
      setActiveLineIdx(null);
      if (!playbackCancelledRef.current && index >= rhyme.lines.length) {
        playSuccessMelody();
        setJustCompletedId(rhyme.id);
        onLessonComplete(`rhyme-${rhyme.id}`, 1);
      }
      return;
    }

    setActiveLineIdx(index);
    speakText(rhyme.lines[index], rhyme.language, () => {
      globalThis.setTimeout(() => {
        playLineSequence(rhyme, index + 1);
      }, 320);
    });
  };

  const handleTogglePlayAll = () => {
    if (isPlayingAll) {
      playbackCancelledRef.current = true;
      stopSpeaking();
      setIsPlayingAll(false);
      setActiveLineIdx(null);
      return;
    }

    playbackCancelledRef.current = false;
    setJustCompletedId(null);
    setIsPlayingAll(true);
    playLineSequence(selectedRhyme, 0);
  };

  const handleTapLine = (line: string, idx: number) => {
    playbackCancelledRef.current = true;
    setIsPlayingAll(false);
    setActiveLineIdx(idx);
    speakText(line, selectedRhyme.language, () => {
      setActiveLineIdx((current) => (current === idx ? null : current));
    });
  };

  const handleMarkComplete = () => {
    playSuccessMelody();
    setJustCompletedId(selectedRhyme.id);
    onLessonComplete(`rhyme-${selectedRhyme.id}`, 1);
  };

  const isCompleted = completedIds.includes(`rhyme-${selectedRhyme.id}`);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left Column: Rhyme Selector List */}
      <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="space-y-1 px-1">
          <h2 className="text-xl font-bold text-slate-900">ছড়ার তালিকা</h2>
          <p className="text-xs text-slate-500">যে কোনো ছড়ায় ট্যাপ করে শুনুন</p>
        </div>

        <div className="space-y-2">
          {RHYMES.map((rhyme) => {
            const selected = rhyme.id === selectedRhyme.id;
            const done = completedIds.includes(`rhyme-${rhyme.id}`);
            return (
              <button
                key={rhyme.id}
                type="button"
                onClick={() => handleSelectRhyme(rhyme)}
                className={`w-full text-left px-3.5 py-3 rounded-2xl border transition-all flex items-center justify-between gap-3 min-h-[60px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  selected
                    ? 'bg-teal-50 border-teal-300 text-teal-900'
                    : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0 bg-amber-50">
                    <StoryImage
                      src={rhyme.illustration}
                      alt={rhyme.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-base truncate">{rhyme.title}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {rhyme.subtitle} · {rhyme.language === 'bn' ? 'বাংলা' : 'English'}
                    </p>
                  </div>
                </div>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <Music
                    className={`w-4 h-4 shrink-0 ${
                      selected ? 'text-teal-600' : 'text-slate-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Column: Illustrated Interactive Rhyme Stage */}
      <section className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        {/* Illustrated Banner with Measured Contrast Scrim */}
        <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-slate-900">
          <StoryImage
            src={selectedRhyme.illustration}
            alt={selectedRhyme.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1 text-white">
              <p className="text-xs font-medium text-amber-200">
                {selectedRhyme.subtitle} · {selectedRhyme.author}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                {selectedRhyme.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleTogglePlayAll}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl font-semibold text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isPlayingAll
                    ? 'bg-rose-600 hover:bg-rose-700 text-white focus-visible:outline-rose-500'
                    : 'bg-teal-500 hover:bg-teal-600 text-white focus-visible:outline-teal-400'
                }`}
              >
                {isPlayingAll ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>থামাও</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>সব লাইন শোনো</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleMarkComplete}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-2xl font-semibold text-sm bg-white/95 hover:bg-white text-amber-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>{isCompleted ? 'আবার সম্পন্ন (+১)' : 'পড়া শেষ (+১)'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-4">
          {justCompletedId === selectedRhyme.id && (
            <div
              role="status"
              className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl px-5 py-3.5 text-sm font-medium"
            >
              দারুণ! তুমি "{selectedRhyme.title}" ছড়াটি সুন্দরভাবে শেষ করেছো এবং ১টি তারা পেয়েছো।
            </div>
          )}

          <p className="text-xs text-slate-500">
            যেকোনো লাইনে ট্যাপ করলে সেই লাইনটি পড়ে শোনানো হবে
          </p>

          <div className="space-y-2.5">
            {selectedRhyme.lines.map((line, idx) => {
              const isHighlighted = activeLineIdx === idx;
              return (
                <button
                  key={`${selectedRhyme.id}-${idx}`}
                  type="button"
                  onClick={() => handleTapLine(line, idx)}
                  className={`w-full text-left px-5 py-4 rounded-2xl border transition-all flex items-center justify-between gap-4 min-h-[56px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                    isHighlighted
                      ? 'bg-teal-50 border-teal-400 text-teal-950 shadow-sm scale-[1.01]'
                      : 'bg-[#FAF9F6] border-slate-200/80 hover:border-teal-200 hover:bg-white text-slate-800'
                  }`}
                >
                  <span className="text-lg sm:text-xl font-medium leading-relaxed">
                    {line}
                  </span>
                  <Volume2
                    className={`w-5 h-5 shrink-0 ${
                      isHighlighted ? 'text-teal-600' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
