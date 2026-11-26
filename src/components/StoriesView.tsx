import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Volume2, Square, CheckCircle2, Sparkles} from 'lucide-react';
import {STORIES, type StoryItem} from '../data/learningContent';
import {playSoftChime, playSuccessMelody, speakText, stopSpeaking} from '../utils/speech';
import {StoryImage} from './StoryImage';

interface StoriesViewProps {
  onLessonComplete: (lessonId: string, starsEarned: number) => void;
  completedIds: string[];
}

export function StoriesView({onLessonComplete, completedIds}: StoriesViewProps) {
  const [selectedStory, setSelectedStory] = useState<StoryItem>(STORIES[0]);
  const [pageIndex, setPageIndex] = useState(0);
  const [isReading, setIsReading] = useState(false);
  const [completedMessage, setCompletedMessage] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const currentPage = selectedStory.pages[pageIndex];
  const isLastPage = pageIndex === selectedStory.pages.length - 1;

  const handleSelectStory = (story: StoryItem) => {
    stopSpeaking();
    setIsReading(false);
    setSelectedStory(story);
    setPageIndex(0);
    setCompletedMessage(false);
    playSoftChime(523.25, 0.14);
  };

  const handleReadPage = () => {
    if (isReading) {
      stopSpeaking();
      setIsReading(false);
      return;
    }
    setIsReading(true);
    speakText(currentPage.text, 'bn', () => {
      setIsReading(false);
    });
  };

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      stopSpeaking();
      setIsReading(false);
      setPageIndex((p) => p - 1);
      playSoftChime(440, 0.1);
    }
  };

  const handleNextPage = () => {
    if (!isLastPage) {
      stopSpeaking();
      setIsReading(false);
      setPageIndex((p) => p + 1);
      playSoftChime(659.25, 0.12);
    }
  };

  const handleFinishStory = () => {
    stopSpeaking();
    setIsReading(false);
    playSuccessMelody();
    setCompletedMessage(true);
    onLessonComplete(`story-${selectedStory.id}`, 2);
  };

  return (
    <div className="space-y-6">
      {/* Story Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STORIES.map((story) => {
          const active = story.id === selectedStory.id;
          const done = completedIds.includes(`story-${story.id}`);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => handleSelectStory(story)}
              className={`text-left rounded-2xl border p-3.5 transition-all flex items-center gap-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                active
                  ? 'bg-teal-50 border-teal-300 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-teal-200'
              }`}
            >
              <div className="w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-amber-50">
                <StoryImage
                  src={story.coverImage}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900 text-sm sm:text-base truncate">
                  {story.title}
                </p>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {story.readTimeLabel}
                </p>
              </div>
              {done && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Main Illustrated Storybook Stage */}
      <article className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-100 bg-amber-50/40 min-h-[240px] lg:min-h-[360px]">
            <StoryImage
              src={currentPage.image}
              alt={selectedStory.title}
              className="w-full h-full lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-teal-700 tabular-nums">
                  পৃষ্ঠা {pageIndex + 1} / {selectedStory.pages.length} · {selectedStory.title}
                </p>
                <button
                  type="button"
                  onClick={handleReadPage}
                  className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isReading
                      ? 'bg-rose-600 hover:bg-rose-700 text-white focus-visible:outline-rose-600'
                      : 'bg-sky-600 hover:bg-sky-700 text-white focus-visible:outline-sky-600'
                  }`}
                >
                  {isReading ? (
                    <>
                      <Square className="w-4 h-4 fill-current" />
                      <span>থামাও</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>গল্প শোনো</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xl sm:text-2xl text-slate-800 leading-relaxed font-medium pt-2">
                {currentPage.text}
              </p>

              {isLastPage && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-1 mt-4">
                  <p className="text-xs font-semibold text-amber-800 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>গল্পের শিক্ষা</span>
                  </p>
                  <p className="text-base font-semibold text-slate-900">
                    {selectedStory.moral}
                  </p>
                </div>
              )}

              {completedMessage && (
                <div
                  role="status"
                  className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl px-4 py-3 text-sm font-medium"
                >
                  চমৎকার! তুমি সম্পূর্ণ গল্পটি পড়ে ২টি তারা অর্জন করেছো।
                </div>
              )}
            </div>

            {/* Page Navigation Controls */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={pageIndex === 0}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>আগের পৃষ্ঠা</span>
              </button>

              {isLastPage ? (
                <button
                  type="button"
                  onClick={handleFinishStory}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>গল্প শেষ (+২ তারা)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextPage}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  <span>পরের পৃষ্ঠা</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
