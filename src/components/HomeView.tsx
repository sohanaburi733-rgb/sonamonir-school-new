import {BookOpen, Music, PenTool, Sparkles, ArrowRight, Star, Award} from 'lucide-react';
import {CHAND_MAMA_IMAGE, HERO_IMAGE, PROJAPOTI_IMAGE, STORIES} from '../data/learningContent';
import {StoryImage} from './StoryImage';

export type AppSection = 'home' | 'rhymes' | 'stories' | 'reading' | 'writing';

interface HomeViewProps {
  stars: number;
  completedCount: number;
  onNavigate: (section: AppSection) => void;
}

const MODULES: Array<{
  id: AppSection;
  titleBn: string;
  titleEn: string;
  description: string;
  meta: string;
  icon: typeof Music;
  accentBg: string;
  accentText: string;
}> = [
  {
    id: 'rhymes',
    titleBn: 'মজার ছড়া',
    titleEn: 'Rhymes',
    description: 'তাল-ছন্দে বাংলা ও ইংরেজি ছড়া শুনুন এবং সুরে সুরে আবৃত্তি শিখুন।',
    meta: '৬টি ছড়া · সচিত্র অডিও',
    icon: Music,
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-700',
  },
  {
    id: 'stories',
    titleBn: 'ছোটদের গল্প',
    titleEn: 'Stories',
    description: 'রঙিন ছবির সাথে সুন্দর নীতিগল্প পড়ুন আর ভালো শিক্ষা গ্রহণ করুন।',
    meta: '৩টি সচিত্র গল্প · নীতিশিক্ষা',
    icon: BookOpen,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
  },
  {
    id: 'reading',
    titleBn: 'বর্ণ, ছবি ও কুইজ',
    titleEn: 'Reading',
    description: 'স্বরবর্ণ, ব্যঞ্জনবর্ণ, ABC, সংখ্যা এবং ছবির কুইজ খেলে শিখুন।',
    meta: '৭৯টি কার্ড · মজার কুইজ',
    icon: Sparkles,
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
  },
  {
    id: 'writing',
    titleBn: 'হাতে লিখা ও আঁকা',
    titleEn: 'Writing Slate',
    description: 'দাগ টেনে বর্ণ ও সংখ্যা লেখার অনুশীলন করুন রঙিন ও রংধনু স্লেটে।',
    meta: 'রংধনু পেন · ডিজিটাল স্লেট',
    icon: PenTool,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
  },
];

function getLearnerLevel(stars: number) {
  if (stars >= 20) return {title: 'সোনামণি চ্যাম্পিয়ন', nextTarget: 30};
  if (stars >= 10) return {title: 'তারকা শিক্ষার্থী', nextTarget: 20};
  if (stars >= 4) return {title: 'খুদে পাঠক', nextTarget: 10};
  return {title: 'নতুন বন্ধু', nextTarget: 4};
}

export function HomeView({stars, completedCount, onNavigate}: HomeViewProps) {
  const level = getLearnerLevel(stars);
  const progressPct = Math.min(100, Math.round((stars / level.nextTarget) * 100));

  return (
    <div className="space-y-10">
      {/* Hero Section: Balanced 2-Column Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-sm font-medium text-teal-700">
              সোনামণির স্কুল · ছোটদের আনন্দময় পাঠশালা
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight [text-wrap:balance]">
              এসো খেলায় খেলায় শিখি ছড়া, গল্প, পড়া ও লিখা
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              শিশুদের উপযোগী সহজ উচ্চারণ, ছবির গল্প, মজার কুইজ আর ডিজিটাল স্লেটে হাতের লেখা চর্চা—সবকিছু একসাথে নিরাপদ পরিবেশে।
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('reading')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-semibold text-base rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                <span>পড়া শুরু করি</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('writing')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-800 font-semibold text-base rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              >
                <span>রংধনু স্লেটে লিখি</span>
              </button>
            </div>

            {/* Clean Progress Strip */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 tabular-nums">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                    অর্জিত তারা: {stars}টি
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="tabular-nums">সম্পন্ন পাঠ: {completedCount}টি</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                  <Award className="w-4 h-4" />
                  <span>{level.title}</span>
                </span>
              </div>

              <div
                className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden"
                aria-label={`পরবর্তী ধাপের অগ্রগতি ${progressPct}%`}
              >
                <div
                  className="h-full rounded-full bg-amber-400 transition-all duration-300"
                  style={{width: `${progressPct}%`}}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-100 bg-amber-50/40 min-h-[240px] lg:min-h-[340px]">
          <StoryImage
            src={HERO_IMAGE}
            alt="সোনামণির স্কুলের বাগানে খরগোশ ও পেঁচার পড়াশোনা"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      {/* Four Core Learning Modules */}
      <section aria-labelledby="modules-heading" className="space-y-5">
        <div>
          <h2 id="modules-heading" className="text-2xl font-bold text-slate-900">
            আজকে কী শিখতে চাও?
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            যেকোনো একটি বিষয় বেছে নিয়ে মজার পাঠ শুরু করো
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group text-left bg-white border border-slate-200 hover:border-teal-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-2xl ${mod.accentBg} ${mod.accentText} flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      {mod.titleBn}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {mod.titleEn} · {mod.meta}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed pt-1">
                      {mod.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-sm font-semibold text-teal-700">
                  <span>শুরু করো</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Illustrated Highlights */}
      <section aria-labelledby="featured-heading" className="space-y-5">
        <div>
          <h2 id="featured-heading" className="text-2xl font-bold text-slate-900">
            আজকের প্রিয় ছড়া ও গল্প
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            রঙিন ছবি দেখে এক ক্লিকেই শুনতে ও পড়তে শুরু করো
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('rhymes')}
            className="group text-left bg-white border border-slate-200 hover:border-teal-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <StoryImage
                src={CHAND_MAMA_IMAGE}
                alt="আয় আয় চাঁদ মামা ছড়ার ছবি"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-xs font-medium text-teal-700">জনপ্রিয় ছড়া · অডিওসহ</p>
              <h3 className="text-lg font-bold text-slate-900">আয় আয় চাঁদ মামা</h3>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rhymes')}
            className="group text-left bg-white border border-slate-200 hover:border-teal-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <StoryImage
                src={PROJAPOTI_IMAGE}
                alt="প্রজাপতি প্রজাপতি ছড়ার ছবি"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-xs font-medium text-sky-700">প্রকৃতির ছড়া · অডিওসহ</p>
              <h3 className="text-lg font-bold text-slate-900">প্রজাপতি প্রজাপতি</h3>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('stories')}
            className="group text-left bg-white border border-slate-200 hover:border-teal-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <StoryImage
                src={STORIES[0].coverImage}
                alt={STORIES[0].title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-xs font-medium text-amber-700">সচিত্র গল্প · নীতিশিক্ষা</p>
              <h3 className="text-lg font-bold text-slate-900">{STORIES[0].title}</h3>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
