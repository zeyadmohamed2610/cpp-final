import { useState } from 'react';
import { CheckCircle2, XCircle, Play, RotateCcw, Calculator, GitCommitHorizontal } from 'lucide-react';

const MCQS = [
  {
    q: 'RCA is a method for:',
    options: ['problem solving', 'identifying problem', 'recognition problem'],
    correct: 1,
    whyAr: 'RCA (Root Cause Analysis) تُستخدم لتحديد المشكلة وجذورها.',
    whyEn: 'RCA (Root Cause Analysis) is used for identifying the problem and its root causes.',
  },
  {
    q: 'C++ is much faster than Python or Java because it is:',
    options: ['a compiler based', 'simple and easy', 'object oriented'],
    correct: 0,
    whyAr: 'لأن C++ لغة مترجمة (Compiler-based) عكس اللغات المفسرة.',
    whyEn: 'C++ is compiler-based, translating code directly to machine instructions.',
  },
  {
    q: 'LOAD is a command for:',
    options: ['machine language', 'Assembly level language', 'binary language'],
    correct: 1,
    whyAr: 'أوامر LOAD و MOV و PUSH هي Mnemonics خاصة بلغة Assembly.',
    whyEn: 'Commands like LOAD, MOV, and PUSH are Assembly mnemonics.',
  },
  {
    q: 'If we remove "default" from switch statement, does the code give error?',
    options: ['Yes, Syntax error', 'No, it is optional', 'Yes, Runtime error'],
    correct: 1,
    whyAr: 'كلمتا break و default اختياريتان في switch.',
    whyEn: 'Both break and default are optional in C++ switch statements.',
  },
  {
    q: 'In the Prime Number flowchart, if number = 5, what is the result of (number % i) when i = 2?',
    options: ['3', '2', '1'],
    correct: 2,
    whyAr: 'باقي قسمة 5 على 2 يساوي 1.',
    whyEn: '5 divided by 2 leaves a remainder of 1.',
  },
  {
    q: 'One of the most widely used Machine Learning libraries uses C++ as backend:',
    options: ['TensorFlow', 'Routers', 'Cloud computing'],
    correct: 0,
    whyAr: 'مكتبة TensorFlow تعتمد على C++ في الـ Backend.',
    whyEn: 'TensorFlow uses C++ as its high-performance backend language.',
  },
];

const PRIME_STEPS = [
  { node: '11', title: 'Start (Oval)', descAr: 'بداية البرنامج.', descEn: 'Program starts.' },
  { node: '1', title: 'Input number (Parallelogram)', descAr: 'إدخال الرقم، مثلاً number = 5.', descEn: 'Read input, e.g. number = 5.' },
  { node: '2', title: 'i = 2 (Rectangle)', descAr: 'القيمة المبدئية للعداد i هي 2.', descEn: 'Initial value of counter i is 2.' },
  { node: '3', title: 'If i < number (Diamond)', descAr: 'فحص الشرط: 2 < 5 ؟ النتيجة Yes.', descEn: 'Check condition: 2 < 5 -> Yes.' },
  { node: '4', title: 'If number % i == 0 (Diamond)', descAr: 'فحص 5 % 2 = 1 (لا يساوي 0) ← No.', descEn: 'Check 5 % 2 = 1 (not 0) -> No.' },
  { node: '5', title: 'i = i + 1 (Rectangle)', descAr: 'زيادة i لتصبح 3 ثم 4 ثم 5 والعودة للـ Loop.', descEn: 'Increment i to 3, 4, 5 and loop back to step 3.' },
  { node: '10', title: 'Display "prime number"', descAr: 'عند 5 < 5 تكون النتيجة No ← يطبع prime number ثم Stop (12).', descEn: 'When 5 < 5 is No -> displays "prime number" and reaches Stop (12).' },
];

export default function ExamLab({ lang = 'ar' }) {
  const isEn = lang === 'en';
  const [answers, setAnswers] = useState({});
  const [qVals, setQVals] = useState({ q1: '', q2: '', q3: '', q4: '', q5: '' });
  const [checkedMatrix, setCheckedMatrix] = useState(false);
  const [primeStep, setPrimeStep] = useState(0);

  const expectedMatrix = { q1: '30', q2: '3', q3: '18', q4: '15', q5: '5' };
  const score = Object.entries(answers).reduce(
    (acc, [idx, val]) => (MCQS[idx].correct === val ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-5 md:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <Calculator className="h-3.5 w-3.5" />
              {isEn ? 'Question 1 Practice: Decision Matrix' : 'تدريب السؤال الأول: Decision Matrix'}
            </span>
            <h3 className="mt-2 text-xl font-extrabold text-white">
              {isEn ? 'Complete Q1–Q5 and verify your totals' : 'أكمل القيم الناقصة (Q1..Q5) وتحقق من الحل'}
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            {isEn ? 'Rule: ' : 'القاعدة: '}
            <code className="rounded bg-white/10 px-2 py-0.5 text-cyan-300">Score = Weight × Rating</code>
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center text-xs md:text-sm">
            <thead>
              <tr className="border-b border-white/15 bg-white/5 text-cyan-300">
                <th className="p-2.5">Criteria</th>
                <th className="p-2.5">Weight</th>
                <th className="p-2.5">Sol 1 Rating</th>
                <th className="p-2.5">Sol 1 Score</th>
                <th className="p-2.5">Sol 2 Rating</th>
                <th className="p-2.5">Sol 2 Score</th>
                <th className="p-2.5">Sol 3 Rating</th>
                <th className="p-2.5">Sol 3 Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <td className="p-2.5 font-bold">C1</td>
                <td className="p-2.5">6</td>
                <td className="p-2.5">5</td>
                <td className="p-2.5">
                  <input
                    value={qVals.q1}
                    onChange={(e) => setQVals({ ...qVals, q1: e.target.value.trim() })}
                    placeholder="Q1"
                    className="w-16 rounded-lg border border-white/20 bg-slate-900 px-2 py-1 text-center font-mono text-white focus:border-cyan-400 focus:outline-none"
                  />
                </td>
                <td className="p-2.5">3</td>
                <td className="p-2.5">
                  <input
                    value={qVals.q3}
                    onChange={(e) => setQVals({ ...qVals, q3: e.target.value.trim() })}
                    placeholder="Q3"
                    className="w-16 rounded-lg border border-white/20 bg-slate-900 px-2 py-1 text-center font-mono text-white focus:border-cyan-400 focus:outline-none"
                  />
                </td>
                <td className="p-2.5">9</td>
                <td className="p-2.5">54</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">C2</td>
                <td className="p-2.5">
                  <input
                    value={qVals.q2}
                    onChange={(e) => setQVals({ ...qVals, q2: e.target.value.trim() })}
                    placeholder="Q2"
                    className="w-16 rounded-lg border border-white/20 bg-slate-900 px-2 py-1 text-center font-mono text-white focus:border-cyan-400 focus:outline-none"
                  />
                </td>
                <td className="p-2.5">4</td>
                <td className="p-2.5">12</td>
                <td className="p-2.5">2</td>
                <td className="p-2.5">6</td>
                <td className="p-2.5">5</td>
                <td className="p-2.5">
                  <input
                    value={qVals.q4}
                    onChange={(e) => setQVals({ ...qVals, q4: e.target.value.trim() })}
                    placeholder="Q4"
                    className="w-16 rounded-lg border border-white/20 bg-slate-900 px-2 py-1 text-center font-mono text-white focus:border-cyan-400 focus:outline-none"
                  />
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">C3</td>
                <td className="p-2.5">5</td>
                <td className="p-2.5">3</td>
                <td className="p-2.5">15</td>
                <td className="p-2.5">7</td>
                <td className="p-2.5">35</td>
                <td className="p-2.5">1</td>
                <td className="p-2.5">
                  <input
                    value={qVals.q5}
                    onChange={(e) => setQVals({ ...qVals, q5: e.target.value.trim() })}
                    placeholder="Q5"
                    className="w-16 rounded-lg border border-white/20 bg-slate-900 px-2 py-1 text-center font-mono text-white focus:border-cyan-400 focus:outline-none"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setCheckedMatrix(true)}
            className="cursor-pointer rounded-xl bg-emerald-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-300"
          >
            {isEn ? 'Check Answer' : 'تحقق من الحل'}
          </button>
          {checkedMatrix && (
            <div className="flex flex-wrap gap-2 text-xs">
              {Object.entries(expectedMatrix).map(([k, v]) => {
                const ok = qVals[k] === v;
                return (
                  <span
                    key={k}
                    className={`rounded-lg px-2.5 py-1 font-mono font-bold ${
                      ok ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {k.toUpperCase()}: {ok ? `${v} ✓` : isEn ? `Expected ${v}` : `الصح ${v}`}
                  </span>
                );
              })}
              <span className="rounded-lg bg-cyan-500/20 px-2.5 py-1 font-bold text-cyan-200">
                {isEn ? 'Best Solution: Solution 3 (Total 74)' : 'Best Solution: Solution 3 (المجموع 74)'}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-3xl p-5 lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-300">
            <GitCommitHorizontal className="h-3.5 w-3.5" />
            {isEn ? 'Prime Number Flowchart Tracer (Q3)' : 'تتبع خريطة Prime Number (سؤال 3)'}
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-white">
            {isEn ? 'Step through the flowchart (number = 5)' : 'تتبع الخريطة خطوة بخطوة (number = 5)'}
          </h3>

          <div className="mt-4 space-y-2">
            {PRIME_STEPS.map((st, idx) => (
              <div
                key={st.node}
                className={`rounded-xl border p-3 transition ${
                  idx === primeStep
                    ? 'border-amber-400/70 bg-amber-400/15'
                    : idx < primeStep
                    ? 'border-emerald-500/30 bg-emerald-500/10 opacity-85'
                    : 'border-white/10 bg-white/[0.02] opacity-55'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-amber-300">
                    {isEn ? `Node (${st.node})` : `رقم (${st.node})`}
                  </span>
                  <span className="ltr-inline font-mono text-slate-300">{st.title}</span>
                </div>
                <p className="mt-1 text-xs text-slate-200">{isEn ? st.descEn : st.descAr}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setPrimeStep((s) => (s + 1) % PRIME_STEPS.length)}
              className="cursor-pointer flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950"
            >
              <Play className="h-3.5 w-3.5" />
              {isEn ? 'Next Step' : 'الخطوة التالية'}
            </button>
            <button
              onClick={() => setPrimeStep(0)}
              className="cursor-pointer glass-chip flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isEn ? 'Reset' : 'إعادة'}
            </button>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-white">
                {isEn ? 'Past Exam MCQs Quiz' : 'اختبار سريع من أسئلة الفاينل والسمر'}
              </h3>
              <p className="text-xs text-slate-400">
                {isEn ? 'Select an option for instant feedback' : 'اختر الإجابة لعرض النتيجة والتفسير'}
              </p>
            </div>
            <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs font-bold text-cyan-300">
              Score: {score} / {MCQS.length}
            </div>
          </div>

          <div className="space-y-4">
            {MCQS.map((item, qIdx) => {
              const picked = answers[qIdx];
              return (
                <div key={item.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                  <div className="ltr-inline mb-2.5 w-full text-left font-mono text-xs font-bold text-slate-100">
                    {qIdx + 1}. {item.q}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3" dir="ltr">
                    {item.options.map((opt, oIdx) => {
                      const isPicked = picked === oIdx;
                      const isRight = item.correct === oIdx;
                      let cls = 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10';
                      if (picked !== undefined) {
                        if (isRight) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-200';
                        else if (isPicked) cls = 'border-rose-400 bg-rose-500/20 text-rose-200';
                      }
                      return (
                        <button
                          key={opt}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`cursor-pointer flex items-center justify-between rounded-xl border px-3 py-2 text-left font-mono text-xs transition ${cls}`}
                        >
                          <span>{opt}</span>
                          {picked !== undefined && isRight && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                          {picked !== undefined && isPicked && !isRight && <XCircle className="h-3.5 w-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <p className="mt-2 text-xs text-cyan-200">{isEn ? item.whyEn : item.whyAr}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
