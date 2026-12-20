export function LectureVisuals({ lectureId, lang = 'ar' }) {
  const isEn = lang === 'en';
  const baseUrl = import.meta.env.BASE_URL || '/';

  if (lectureId === 'lec-0') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-panel overflow-hidden rounded-2xl p-3">
          <img
            src={`${baseUrl}images/flowchart_guide.jpg`}
            alt={isEn ? 'Flowchart Symbols & Control Structures' : 'رموز الفلوشارت وهياكل التحكم'}
            className="w-full rounded-xl object-cover"
          />
          <p className="mt-2 text-center text-xs font-bold text-slate-300">
            {isEn
              ? 'Flowchart Symbols & Structures (Sequence, Decision, Loop)'
              : 'رموز الفلوشارت والـ 3 هياكل الأساسية (Sequence, Decision, Loop)'}
          </p>
        </div>

        <div className="glass-panel overflow-hidden rounded-2xl p-3">
          <img
            src={`${baseUrl}images/prime_flowchart.jpg`}
            alt={isEn ? 'Prime Number Flowchart (Exam Q3)' : 'خريطة فحص العدد الأولي Prime Number (سؤال 3 في الامتحان)'}
            className="w-full rounded-xl object-cover"
          />
          <p className="mt-2 text-center text-xs font-bold text-amber-300">
            {isEn
              ? 'Exam Q3: Prime Number Flowchart (Nodes 1–12)'
              : 'خريطة سؤال 3 في الفاينل والسمر: فحص العدد الأولي (Prime Number)'}
          </p>
        </div>
      </div>
    );
  }

  if (lectureId === 'lec-2') {
    return (
      <div className="glass-panel rounded-2xl p-4">
        <div className="mb-3 text-xs font-bold text-emerald-300">
          {isEn ? 'How C++ Compiles: Portable (.cpp) vs Platform Dependent (.exe)' : 'كيف يشتغل الـ Compiler: الفرق بين Portable و Platform Dependent'}
        </div>
        <svg viewBox="0 0 680 125" className="w-full h-auto" direction="ltr" style={{ direction: 'ltr' }}>
          <rect x="14" y="25" width="170" height="72" rx="12" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
          <text x="99" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">main.cpp</text>
          <text x="99" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="10">Portable (Any OS)</text>

          <line x1="184" y1="61" x2="245" y2="61" stroke="#38bdf8" strokeWidth="2" />
          <rect x="246" y="34" width="130" height="54" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="311" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">C++ Compiler</text>
          <text x="311" y="75" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Machine Code</text>

          <line x1="376" y1="61" x2="438" y2="61" stroke="#38bdf8" strokeWidth="2" />
          <rect x="440" y="25" width="224" height="72" rx="12" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="552" y="54" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">program.exe</text>
          <text x="552" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="10">Platform Dependent (Same OS)</text>
        </svg>
      </div>
    );
  }

  if (lectureId === 'lec-3') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 text-xs font-bold text-indigo-300">
            {isEn ? 'Bitwise Gate Visual (a = 7, b = 2)' : 'جدول البتات البصري (a = 7, b = 2)'}
          </div>
          <div className="space-y-2 font-mono text-xs" dir="ltr">
            <div className="flex items-center justify-between rounded-lg bg-slate-900/90 px-3 py-2">
              <span className="text-sky-300">a = 7</span>
              <div className="flex gap-1.5">
                {[0, 1, 1, 1].map((b, i) => (
                  <span key={i} className={`flex h-6 w-6 items-center justify-center rounded ${b ? 'bg-sky-500/30 text-sky-200 ring-1 ring-sky-400/50' : 'bg-slate-800 text-slate-500'}`}>{b}</span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-slate-900/90 px-3 py-2">
              <span className="text-indigo-300">b = 2</span>
              <div className="flex gap-1.5">
                {[0, 0, 1, 0].map((b, i) => (
                  <span key={i} className={`flex h-6 w-6 items-center justify-center rounded ${b ? 'bg-indigo-500/30 text-indigo-200 ring-1 ring-indigo-400/50' : 'bg-slate-800 text-slate-500'}`}>{b}</span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-emerald-950/50 px-3 py-2 ring-1 ring-emerald-500/30">
              <span className="text-emerald-300">a &amp; b = 2</span>
              <div className="flex gap-1.5">
                {[0, 0, 1, 0].map((b, i) => (
                  <span key={i} className={`flex h-6 w-6 items-center justify-center rounded ${b ? 'bg-emerald-500/35 text-emerald-100' : 'bg-slate-800 text-slate-500'}`}>{b}</span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-amber-950/40 px-3 py-2 ring-1 ring-amber-500/30">
              <span className="text-amber-300">a | b = 7</span>
              <div className="flex gap-1.5">
                {[0, 1, 1, 1].map((b, i) => (
                  <span key={i} className={`flex h-6 w-6 items-center justify-center rounded ${b ? 'bg-amber-500/35 text-amber-100' : 'bg-slate-800 text-slate-500'}`}>{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 text-xs font-bold text-rose-300">
            {isEn ? 'Crocodile Trick 🐊: Missing break; in case \'*\'' : 'تريكاية تمساحية 🐊: نسيان break في case \'*\''}
          </div>
          <div className="space-y-2 font-mono text-xs" dir="ltr">
            <div className="rounded-lg border border-amber-400/40 bg-amber-500/10 p-2.5 text-amber-200">
              case &apos;*&apos;: cout &lt;&lt; calc.multiply(); <span className="rounded bg-rose-500/30 px-1.5 py-0.5 text-[10px] text-rose-200">NO break!</span>
            </div>
            <div className="text-center text-sky-300">↓ falls through automatically ↓</div>
            <div className="rounded-lg border border-sky-400/40 bg-sky-500/10 p-2.5 text-sky-200">
              cout &lt;&lt; calc.multiply(a,b,c); <span className="rounded bg-emerald-500/30 px-1.5 py-0.5 text-[10px] text-emerald-200">break;</span>
            </div>
            <div className="rounded-lg bg-slate-900/90 p-2 text-center text-[11px] text-slate-300">
              {isEn ? 'Both lines print when op = *' : 'السطرين بيتطبعوا ورا بعض لما op = *'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (lectureId === 'lec-4') {
    return (
      <div className="glass-panel rounded-2xl p-4">
        <div className="mb-3 text-xs font-bold text-amber-300">
          {isEn ? 'Array Memory Map (0-based Indexing)' : 'خريطة المصفوفة في الذاكرة (العد يبدأ من 0)'}
        </div>
        <div className="grid grid-cols-5 gap-2 text-center font-mono" dir="ltr">
          {[11, 23, 33, 54, 25].map((val, idx) => (
            <div
              key={val}
              className={`rounded-xl border p-2.5 ${
                idx === 2
                  ? 'border-sky-400 bg-sky-500/15'
                  : idx === 4
                  ? 'border-amber-400 bg-amber-500/15'
                  : 'border-slate-700 bg-slate-900/80'
              }`}
            >
              <div className="text-[10px] text-slate-400">index [{idx}]</div>
              <div className="my-1 text-base font-black text-white sm:text-lg">{val}</div>
              <div className="text-[10px] text-sky-300">
                {idx === 2 ? '3rd' : idx === 4 ? 'Last (4)' : 'elem'}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
