export function LectureVisuals({ lectureId, lang = 'ar' }) {
  const isEn = lang === 'en';

  if (lectureId === 'lec-0') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {/* 1. Computer 4 Units Diagram */}
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 text-xs font-bold text-sky-300">
            {isEn ? 'Computer Architecture (4 Units)' : 'مخطط مكونات الكمبيوتر (4 وحدات)'}
          </div>
          <svg viewBox="0 0 420 220" className="w-full h-auto" direction="ltr" style={{ direction: 'ltr' }}>
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
            </defs>
            {/* Input */}
            <rect x="12" y="80" width="84" height="54" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="54" y="103" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Input Unit</text>
            <text x="54" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9">0 &amp; 1 Binary</text>

            {/* CPU */}
            <rect x="145" y="25" width="130" height="108" rx="12" fill="#1e293b" stroke="#818cf8" strokeWidth="1.5" />
            <text x="210" y="45" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="700">CPU</text>
            <rect x="158" y="55" width="104" height="30" rx="6" fill="#0f172a" stroke="#6366f1" strokeWidth="1" />
            <text x="210" y="74" textAnchor="middle" fill="#e2e8f0" fontSize="10">ALU (Math &amp; Logic)</text>
            <rect x="158" y="92" width="104" height="30" rx="6" fill="#0f172a" stroke="#6366f1" strokeWidth="1" />
            <text x="210" y="111" textAnchor="middle" fill="#e2e8f0" fontSize="10">Control Unit</text>

            {/* Memory */}
            <rect x="145" y="154" width="130" height="52" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <text x="210" y="176" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Memory</text>
            <text x="210" y="193" textAnchor="middle" fill="#94a3b8" fontSize="9">RAM (Volatile) • ROM</text>

            {/* Output */}
            <rect x="324" y="80" width="84" height="54" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="366" y="103" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Output Unit</text>
            <text x="366" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9">Screen / Print</text>

            {/* Arrows */}
            <line x1="96" y1="107" x2="142" y2="95" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="275" y1="95" x2="321" y2="107" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="210" y1="133" x2="210" y2="152" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
          </svg>
        </div>

        {/* 2. Prime Number Flowchart (Exam Q3) */}
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 text-xs font-bold text-amber-300">
            {isEn ? 'Exam Flowchart: Prime Number (Nodes 1–12)' : 'خريطة امتحان الفاينل والسمر: Prime Number'}
          </div>
          <svg viewBox="0 0 420 220" className="w-full h-auto" direction="ltr" style={{ direction: 'ltr' }}>
            {/* Start */}
            <ellipse cx="140" cy="20" rx="40" ry="13" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <text x="140" y="24" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">11. Start</text>
            <line x1="140" y1="33" x2="140" y2="44" stroke="#94a3b8" strokeWidth="1.2" />

            {/* Input */}
            <polygon points="98,45 190,45 182,69 90,69" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="140" y="61" textAnchor="middle" fill="#e2e8f0" fontSize="10">1. Input number</text>
            <line x1="140" y1="69" x2="140" y2="79" stroke="#94a3b8" strokeWidth="1.2" />

            {/* i=2 */}
            <rect x="98" y="80" width="84" height="24" rx="4" fill="#0f172a" stroke="#818cf8" strokeWidth="1.5" />
            <text x="140" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="10">2. i = 2</text>
            <line x1="140" y1="104" x2="140" y2="115" stroke="#94a3b8" strokeWidth="1.2" />

            {/* Decision 3 */}
            <polygon points="140,116 196,136 140,156 84,136" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
            <text x="140" y="140" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">3. i &lt; number?</text>

            {/* No -> Prime */}
            <line x1="84" y1="136" x2="48" y2="136" stroke="#34d399" strokeWidth="1.2" />
            <text x="66" y="131" textAnchor="middle" fill="#34d399" fontSize="9">No</text>
            <rect x="8" y="156" width="82" height="28" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.2" />
            <text x="49" y="174" textAnchor="middle" fill="#a7f3d0" fontSize="9">10. Prime!</text>
            <line x1="48" y1="136" x2="48" y2="156" stroke="#34d399" strokeWidth="1.2" />

            {/* Yes -> Decision 4 */}
            <line x1="140" y1="156" x2="140" y2="167" stroke="#fbbf24" strokeWidth="1.2" />
            <text x="154" y="164" fill="#fbbf24" fontSize="9">Yes</text>
            <polygon points="140,168 205,188 140,208 75,188" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
            <text x="140" y="191" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="700">4. num % i == 0?</text>

            {/* Yes -> Not Prime */}
            <line x1="205" y1="188" x2="255" y2="188" stroke="#f87171" strokeWidth="1.2" />
            <text x="230" y="182" textAnchor="middle" fill="#f87171" fontSize="9">Yes</text>
            <rect x="256" y="173" width="96" height="28" rx="6" fill="#450a0a" stroke="#f87171" strokeWidth="1.2" />
            <text x="304" y="191" textAnchor="middle" fill="#fecaca" fontSize="9">8. Not Prime</text>

            {/* Loop i = i + 1 */}
            <rect x="256" y="122" width="90" height="28" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="301" y="140" textAnchor="middle" fill="#7dd3fc" fontSize="10">5. i = i + 1</text>
            <path d="M 205 188 L 228 188 L 228 136 L 256 136" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
            <path d="M 301 122 L 301 108 L 146 108" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="4 2" />
            <text x="330" y="114" fill="#38bdf8" fontSize="9">Loop</text>
          </svg>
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
          <text x="99" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="10">Portable (Works on any OS)</text>

          <line x1="184" y1="61" x2="245" y2="61" stroke="#38bdf8" strokeWidth="2" />
          <rect x="246" y="34" width="130" height="54" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="311" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">C++ Compiler</text>
          <text x="311" y="75" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Fast Machine Code</text>

          <line x1="376" y1="61" x2="438" y2="61" stroke="#38bdf8" strokeWidth="2" />
          <rect x="440" y="25" width="224" height="72" rx="12" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="552" y="54" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">program.exe</text>
          <text x="552" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="10">Platform Dependent (Same OS only)</text>
        </svg>
      </div>
    );
  }

  if (lectureId === 'lec-3') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {/* Bitwise visual */}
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

        {/* Switch Fall-through visual */}
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 text-xs font-bold text-rose-300">
            {isEn ? 'Exam Trap: Missing break; in case \'*\'' : 'فخ الامتحان: نسيان break; في case \'*\''}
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
              <div className="my-1 text-base font-black text-white md:text-lg">{val}</div>
              <div className="text-[10px] text-sky-300">
                {idx === 2 ? '3rd' : idx === 4 ? 'Last (4)' : 'elem'}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="glass-panel rounded-2xl p-4">
        <div className="mb-3 text-xs font-bold text-sky-300">
          {isEn ? 'Class (Blueprint) vs Objects (Instances)' : 'الفرق بين Class (المخطط) و Object (النسخة)'}
        </div>
        <svg viewBox="0 0 400 135" className="w-full h-auto" direction="ltr" style={{ direction: 'ltr' }}>
          <rect x="14" y="20" width="145" height="92" rx="12" fill="#0f172a" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="86" y="45" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="700">class Calculator</text>
          <text x="86" y="65" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Blueprint (0 bytes)</text>
          <text x="86" y="85" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">sum() / multiply()</text>

          <line x1="159" y1="52" x2="225" y2="34" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="159" y1="78" x2="225" y2="96" stroke="#34d399" strokeWidth="1.5" />

          <rect x="228" y="12" width="156" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="306" y="32" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">Calculator calc;</text>
          <text x="306" y="47" textAnchor="middle" fill="#94a3b8" fontSize="9">Object 1 in RAM</text>

          <rect x="228" y="76" width="156" height="44" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
          <text x="306" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Calculator calc2;</text>
          <text x="306" y="111" textAnchor="middle" fill="#94a3b8" fontSize="9">Object 2 in RAM</text>
        </svg>
      </div>

      <div className="glass-panel rounded-2xl p-4">
        <div className="mb-3 text-xs font-bold text-emerald-300">
          {isEn ? 'Pointer Reference (&) & Dereference (*)' : 'البوينتر: العنوان (&) والقيمة (*)'}
        </div>
        <svg viewBox="0 0 400 135" className="w-full h-auto" direction="ltr" style={{ direction: 'ltr' }}>
          <rect x="16" y="30" width="135" height="72" rx="12" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
          <text x="83" y="54" textAnchor="middle" fill="#e9d5ff" fontSize="11" fontWeight="700">int *ptr</text>
          <text x="83" y="74" textAnchor="middle" fill="#38bdf8" fontSize="11">0x7ff0</text>
          <text x="83" y="91" textAnchor="middle" fill="#94a3b8" fontSize="9">&amp;ptr = its own addr</text>

          <line x1="151" y1="66" x2="238" y2="66" stroke="#34d399" strokeWidth="2" />
          <polygon points="235,61 245,66 235,71" fill="#34d399" />

          <rect x="246" y="30" width="138" height="72" rx="12" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
          <text x="315" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">arr[0] = 11</text>
          <text x="315" y="74" textAnchor="middle" fill="#e2e8f0" fontSize="11">*ptr == 11</text>
          <text x="315" y="91" textAnchor="middle" fill="#94a3b8" fontSize="9">Address: 0x7ff0</text>
        </svg>
      </div>
    </div>
  );
}
