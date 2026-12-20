import { useState } from 'react';
import { Crosshair, Sparkles, Terminal, Info } from 'lucide-react';
import { EXAM_CODE_LINES, DISSECTOR_QUESTIONS } from '../data/examCodeDissector';
import BidiText from './BidiText';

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
    <div className="space-y-4">
      {/* Clear Purpose Banner */}
      <div className="glass-panel rounded-2xl border-sky-400/25 bg-sky-950/25 p-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-300" />
          <div className="text-xs leading-relaxed text-slate-200 sm:text-sm">
            <strong className="mb-1 block text-sky-300">
              {isEn ? 'Why is this tool here? (42/60 Marks in the Final Exam!)' : 'إيه فائدة مفكك الكود ده؟ (عليه 42 درجة من 60 في الفاينل!)'}
            </strong>
            <BidiText
              isEn={isEn}
              text={
                isEn
                  ? 'In Dr. Abeer’s final & summer exams, you are given a full C++ class (like Calculator) and asked 20–42 quick questions: "Get the declaration statement", "Get the calling statement", "Get the overload body", or "What happens if we remove default?". Click any question or code line below to see the exact line and model answer.'
                  : 'في امتحان د. عبير (الفاينل والسمر)، السؤال الأكبر بيكون عبارة عن كود C++ كامل جواه class مثل Calculator، وعليه من 20 لـ 42 سؤال سريع زي: هات سطر الـ declaration أو الـ calling أو الـ overload أو الـ pointer. هنا الكود الفعلي للامتحان: اضغط على أي سؤال أو سطر في الكود عشان تشوف مكانه وإجابته النموذجية فوراً.'
              }
            />
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 text-xs font-bold text-indigo-300">
              <Crosshair className="h-3.5 w-3.5" />
              {isEn ? 'Interactive Exam Code Map' : 'خريطة أسئلة كود الامتحان'}
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
              {isEn
                ? 'Select a question or click any line in Calculator.cpp'
                : 'اختر أي سؤال أو اضغط على أي سطر في الكود'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  filterCat === cat
                    ? 'bg-indigo-500 text-white'
                    : 'glass-chip text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="flex max-h-[500px] flex-col gap-2 overflow-y-auto pr-1 lg:col-span-5">
            {filteredQuestions.map((q) => {
              const isActive = q.id === activeQuestion.id;
              return (
                <button
                  key={q.id}
                  onClick={() => setSelectedId(q.id)}
                  className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                    isActive
                      ? 'border-sky-400/60 bg-sky-400/15 shadow-lg shadow-sky-500/10'
                      : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                    <span className="text-indigo-300">{q.category}</span>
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
            <div className="rounded-2xl border border-sky-400/30 bg-slate-900/90 p-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-sky-300">
                <Sparkles className="h-4 w-4" />
                {isEn ? 'Model Exam Answer:' : 'إجابة ورقة الامتحان:'}
              </div>
              <div className="ltr-inline w-full rounded-xl bg-[#060a14] px-3 py-2.5 text-left font-mono text-xs font-bold text-emerald-300 sm:text-sm">
                {activeQuestion.answer}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                <BidiText text={isEn ? activeQuestion.explainEn : activeQuestion.explainAr} isEn={isEn} />
              </p>
            </div>

            <div className="max-h-[360px] overflow-auto rounded-2xl border border-slate-800 bg-[#060a14] p-3 font-mono text-xs shadow-inner">
              <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" />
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
                          ? 'bg-sky-400/20 text-sky-100 ring-1 ring-sky-400/60'
                          : 'text-slate-300 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="w-6 shrink-0 select-none text-right text-[11px] text-slate-500">
                        {line.num}
                      </span>
                      <span className="flex-1 whitespace-pre text-left">{line.code}</span>
                      <span className="hidden rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300 sm:inline">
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
    </div>
  );
}
