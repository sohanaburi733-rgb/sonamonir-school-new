import {useCallback, useEffect, useRef, useState, type PointerEvent} from 'react';
import {RotateCcw, Eraser, CheckCircle2, Volume2, Sparkles, Eye, EyeOff} from 'lucide-react';
import {TRACING_TEMPLATES} from '../data/learningContent';
import {playSoftChime, playSuccessMelody, speakText} from '../utils/speech';

interface WritingViewProps {
  initialChar?: string;
  onLessonComplete: (lessonId: string, starsEarned: number) => void;
}

interface Stroke {
  color: string;
  isRainbow?: boolean;
  width: number;
  points: Array<{x: number; y: number}>;
}

const PEN_COLORS = [
  {name: 'সবুজ', hex: '#0F766E'},
  {name: 'নীল', hex: '#0284C7'},
  {name: 'লাল', hex: '#DC2626'},
  {name: 'কমলা', hex: '#D97706'},
  {name: 'বেগুনি', hex: '#7C3AED'},
];

const BRUSH_SIZES = [
  {label: 'চিকন', size: 6},
  {label: 'মাঝারি', size: 12},
  {label: 'মোটা', size: 18},
];

export function WritingView({initialChar, onLessonComplete}: WritingViewProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>(
    initialChar && TRACING_TEMPLATES.includes(initialChar) ? initialChar : 'অ'
  );
  const [freeDrawMode, setFreeDrawMode] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex);
  const [rainbowMode, setRainbowMode] = useState(false);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].size);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [celebrated, setCelebrated] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    if (initialChar) {
      setSelectedTemplate(initialChar);
      setFreeDrawMode(false);
      setShowGuide(true);
      setStrokes([]);
      setCelebrated(false);
    }
  }, [initialChar]);

  const redrawCanvas = useCallback(
    (currentStrokes: Stroke[], liveStroke: Stroke | null = null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Warm paper background
      ctx.fillStyle = '#FFFDF9';
      ctx.fillRect(0, 0, width, height);

      // Notebook ruled guide lines
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 6]);
      [0.25, 0.5, 0.75].forEach((ratio) => {
        ctx.beginPath();
        ctx.moveTo(24, height * ratio);
        ctx.lineTo(width - 24, height * ratio);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Ghost template character for tracing
      if (!freeDrawMode && showGuide && selectedTemplate) {
        const fontSize = Math.min(width, height) * 0.62;
        ctx.font = `700 ${fontSize}px 'Hind Siliguri', 'Fredoka', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(15, 118, 110, 0.12)';
        ctx.fillText(selectedTemplate, width / 2, height / 2 + 6);

        ctx.lineWidth = 2;
        ctx.setLineDash([5, 6]);
        ctx.strokeStyle = 'rgba(15, 118, 110, 0.30)';
        ctx.strokeText(selectedTemplate, width / 2, height / 2 + 6);
        ctx.setLineDash([]);
      }

      // Draw all strokes smoothly (supporting solid & rainbow crayon)
      const allStrokes = liveStroke ? [...currentStrokes, liveStroke] : currentStrokes;
      for (const stroke of allStrokes) {
        if (stroke.points.length === 0) continue;
        ctx.lineWidth = stroke.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (stroke.points.length === 1) {
          ctx.fillStyle = stroke.isRainbow ? 'hsl(18, 90%, 52%)' : stroke.color;
          ctx.beginPath();
          ctx.arc(stroke.points[0].x, stroke.points[0].y, stroke.width / 2, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        if (stroke.isRainbow) {
          for (let i = 0; i < stroke.points.length - 1; i++) {
            const hue = (i * 12) % 360;
            ctx.strokeStyle = `hsl(${hue}, 82%, 48%)`;
            ctx.beginPath();
            ctx.moveTo(stroke.points[i].x, stroke.points[i].y);
            ctx.lineTo(stroke.points[i + 1].x, stroke.points[i + 1].y);
            ctx.stroke();
          }
        } else {
          ctx.strokeStyle = stroke.color;
          ctx.beginPath();
          ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
          for (let i = 1; i < stroke.points.length - 1; i++) {
            const midX = (stroke.points[i].x + stroke.points[i + 1].x) / 2;
            const midY = (stroke.points[i].y + stroke.points[i + 1].y) / 2;
            ctx.quadraticCurveTo(stroke.points[i].x, stroke.points[i].y, midX, midY);
          }
          const last = stroke.points[stroke.points.length - 1];
          ctx.lineTo(last.x, last.y);
          ctx.stroke();
        }
      }

      ctx.restore();
    },
    [freeDrawMode, selectedTemplate, showGuide]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(280, Math.floor(rect.height * dpr));
      redrawCanvas(strokes);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [redrawCanvas, strokes]);

  useEffect(() => {
    redrawCanvas(strokes);
  }, [strokes, selectedTemplate, freeDrawMode, showGuide, redrawCanvas]);

  const getRelativeCoords = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return {x: 0, y: 0};
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const point = getRelativeCoords(e);
    isDrawingRef.current = true;
    activeStrokeRef.current = {
      color: penColor,
      isRainbow: rainbowMode,
      width: brushSize,
      points: [point],
    };
    setCelebrated(false);
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    const point = getRelativeCoords(e);
    activeStrokeRef.current.points.push(point);
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    isDrawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setStrokes((prev) => [...prev, finished]);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
    playSoftChime(440, 0.1);
  };

  const handleClear = () => {
    setStrokes([]);
    setCelebrated(false);
    playSoftChime(392, 0.12);
  };

  const handleSelectChar = (char: string) => {
    setFreeDrawMode(false);
    setSelectedTemplate(char);
    setStrokes([]);
    setCelebrated(false);
    const isEn = /^[A-Za-z0-9]$/.test(char) && !/[০-৯]/.test(char);
    speakText(char, isEn ? 'en' : 'bn');
  };

  const handleCompleteTracing = () => {
    if (strokes.length === 0) return;
    playSuccessMelody();
    setCelebrated(true);
    const id = freeDrawMode ? `draw-${Date.now()}` : `write-${selectedTemplate}`;
    onLessonComplete(id, 1);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left/Top Interactive Tracing Slate */}
      <section className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {freeDrawMode
                ? 'মুক্তভাবে আঁকা ও লেখার স্লেট'
                : `হাতের লেখা অনুশীলন: "${selectedTemplate}"`}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              আঙুল বা মাউস দিয়ে দাগের উপর ঘুরিয়ে সুন্দর করে লিখো
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!freeDrawMode && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      selectedTemplate,
                      /^[A-Za-z0-9]$/.test(selectedTemplate) ? 'en' : 'bn'
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>শোনো</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuide((g) => !g)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showGuide ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>{showGuide ? 'গাইড লুকাও' : 'গাইড দেখাও'}</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                setFreeDrawMode((v) => !v);
                setStrokes([]);
                setCelebrated(false);
              }}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer border ${
                freeDrawMode
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{freeDrawMode ? 'অক্ষর ট্রেস করি' : 'মুক্ত আঁকা'}</span>
            </button>
          </div>
        </div>

        {/* Drawing Canvas */}
        <div className="relative rounded-2xl border-2 border-slate-200 overflow-hidden bg-[#FFFDF9]">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-[320px] sm:h-[380px] touch-none cursor-crosshair block"
          />
        </div>

        {celebrated && (
          <div
            role="status"
            className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl px-4 py-3 text-sm font-medium"
          >
            অসাধারণ! তোমার হাতের লেখা খুব সুন্দর হয়েছে। তুমি ১টি তারা পেয়েছো।
          </div>
        )}

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          {/* Pen Colors, Rainbow Mode & Brush Sizes */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2" role="group" aria-label="পেন্সিলের রঙ">
              {PEN_COLORS.map((color) => {
                const active = !rainbowMode && penColor === color.hex;
                return (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => {
                      setRainbowMode(false);
                      setPenColor(color.hex);
                    }}
                    aria-label={`${color.name} রঙ`}
                    className={`w-10 h-10 rounded-full transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                      active ? 'scale-110 ring-2 ring-offset-2 ring-slate-800' : 'hover:scale-105'
                    }`}
                    style={{backgroundColor: color.hex}}
                  />
                );
              })}

              <button
                type="button"
                onClick={() => setRainbowMode((r) => !r)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border whitespace-nowrap shrink-0 ${
                  rainbowMode
                    ? 'bg-gradient-to-r from-rose-500 via-amber-500 to-teal-500 text-white border-transparent ring-2 ring-offset-2 ring-slate-800'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                রংধনু
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {BRUSH_SIZES.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => setBrushSize(b.size)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    brushSize === b.size
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Undo, Clear, Complete */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokes.length === 0}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>পিছনে</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              disabled={strokes.length === 0}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eraser className="w-4 h-4" />
              <span>মুছুন</span>
            </button>

            <button
              type="button"
              onClick={handleCompleteTracing}
              disabled={strokes.length === 0}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>লেখা শেষ (+১ তারা)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Right Column: Character Picker */}
      <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">লিখার বর্ণ বেছে নাও</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            বাংলা, ইংরেজি ও সংখ্যা থেকে যেকোনোটি বেছে নাও
          </p>
        </div>

        <div className="grid grid-cols-5 gap-2.5">
          {TRACING_TEMPLATES.map((char) => {
            const active = !freeDrawMode && selectedTemplate === char;
            return (
              <button
                key={char}
                type="button"
                onClick={() => handleSelectChar(char)}
                className={`min-h-[48px] rounded-xl border text-xl font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  active
                    ? 'bg-teal-600 border-teal-600 text-white shadow-sm'
                    : 'bg-[#FAF9F6] border-slate-200 hover:border-teal-300 text-slate-800'
                }`}
              >
                {char}
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
