import { useState } from 'react';
import { Crosshair, Sparkles, Terminal } from 'lucide-react';
import { EXAM_CODE_LINES, DISSECTOR_QUESTIONS } from '../data/examCodeDissector';

export default function CodeDissector({ lang = 'ar' }) {
  const isEn = lang === 'en';
  const [selectedId, setSelectedId] = useState(DISSECTOR_QUESTIONS[0].id);
  const [filterCat, setFilterCat] = useState('All');

  const categories = ['All', ...new Set(DISSECTOR_QUESTIONS.map((q) => q.category))];
  const filteredQuestions =
    filterCat === 'All'
      ? DISSECTOR_QUESTIONS
      : DISSECTOR_QUESTIONS.filter((q) => q.category === filterCat);

  const activeQuestion =
    DISSECTOR_QUESTIONS.find((q) => q.id === selectedId) || DISSECTOR_QUESTIONS[0];

  const handleLineClick = (lineNum) => {
    const match = DISSECTOR_QUESTIONS.find((q) => q.lines.includes(lineNum));
    if (match) setSelectedId(match.id);
  };

  return (
    <div className="glass-panel rounded-3xl p-5 md:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-bold text-violet-300">
            <Crosshair className="h-3.5 w-3.5" />
            {isEn ? 'Exam Code Dissector (42 Points)' : 'مفكك كود الامتحان (42 درجة)'}
          </span>
          <h3 className="mt-2 text-xl font-extrabold text-white md:text-2xl">
            {isEn
              ? 'Click any exam question or code line to see the exact model answer'
              : 'اضغط على أي سؤال أو سطر في الكود لعرض الإجابة النموذجية'}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                filterCat === cat
                  ? 'bg-violet-500 text-white'
                  : 'glass-chip text-slate-300 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex max-h-[540px] flex-col gap-2 overflow-y-auto pr-1 lg:col-span-5">
          {filteredQuestions.map((q) => {
            const isActive = q.id === activeQuestion.id;
            return (
              <button
                key={q.id}
                onClick={() => setSelectedId(q.id)}
                className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                  isActive
                    ? 'border-cyan-400/60 bg-cyan-400/15 shadow-lg shadow-cyan-500/10'
                    : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                }`}
              >
                <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                  <span className="text-violet-300">{q.category}</span>
                  <span className="ltr-inline font-mono text-slate-400">
                    Lines: {q.lines.join(', ')}
                  </span>
                </div>
                <div className="ltr-inline w-full text-left font-mono text-xs font-semibold text-slate-100">
                  {q.questionEn}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-950/60 to-slate-900/80 p-4">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-cyan-300">
              <Sparkles className="h-4 w-4" />
              {isEn ? 'Model Exam Answer:' : 'إجابة ورقة الامتحان:'}
            </div>
            <div className="ltr-inline w-full rounded-xl bg-slate-950/80 px-3 py-2.5 text-left font-mono text-xs font-bold text-emerald-300 md:text-sm">
              {activeQuestion.answer}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
              {isEn ? activeQuestion.explainEn : activeQuestion.explainAr}
            </p>
          </div>

          <div className="max-h-[380px] overflow-auto rounded-2xl border border-white/15 bg-[#040711] p-3 font-mono text-xs shadow-inner">
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                Calculator.cpp (Final Exam Code)
              </span>
              <span>{isEn ? 'Click any line' : 'اضغط على أي سطر'}</span>
            </div>
            <div className="space-y-0.5" dir="ltr">
              {EXAM_CODE_LINES.map((line) => {
                const highlighted = activeQuestion.lines.includes(line.num);
                return (
                  <div
                    key={line.num}
                    onClick={() => handleLineClick(line.num)}
                    className={`flex cursor-pointer items-center gap-3 rounded-md px-2 py-1 transition ${
                      highlighted
                        ? 'bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-400/60'
                        : 'text-slate-300 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="w-6 shrink-0 select-none text-right text-[11px] text-slate-500">
                      {line.num}
                    </span>
                    <span className="flex-1 whitespace-pre text-left">{line.code}</span>
                    <span className="hidden rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline">
                      {line.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
