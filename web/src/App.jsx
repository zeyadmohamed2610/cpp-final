import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Code2,
  Cpu,
  FlaskConical,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Layers,
  Globe,
} from 'lucide-react';
import CyberScene3D from './components/CyberScene3D';
import TiltGlassCard from './components/TiltGlassCard';
import RemotionConceptPlayer from './components/RemotionConceptPlayer';
import CodeDissector from './components/CodeDissector';
import ExamLab from './components/ExamLab';
import { LECTURES } from './data/curriculum';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('cst301_lang') || 'ar');
  const isEn = lang === 'en';

  const [activeTab, setActiveTab] = useState('lectures');
  const [activeLectureId, setActiveLectureId] = useState(LECTURES[0].id);
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cst301_completed') || '[]');
    } catch {
      return [];
    }
  });
  const [openChecks, setOpenChecks] = useState({});

  useEffect(() => {
    localStorage.setItem('cst301_completed', JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem('cst301_lang', lang);
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.documentElement.lang = lang;
  }, [lang, isEn]);

  const toggleCompleted = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const TABS = [
    { id: 'lectures', label: isEn ? 'Lectures' : 'المحاضرات', icon: BookOpen },
    { id: 'dissector', label: isEn ? 'Code Dissector (42 pts)' : 'مفكك الكود (42 درجة)', icon: Code2 },
    { id: 'remotion', label: isEn ? '3D & Remotion' : 'استوديو 3D & Remotion', icon: Cpu },
    { id: 'exam', label: isEn ? 'Exam Lab' : 'مختبر الامتحان', icon: FlaskConical },
  ];

  const activeLecture = LECTURES.find((l) => l.id === activeLectureId) || LECTURES[0];
  const progressPct = Math.round((completed.length / LECTURES.length) * 100);

  return (
    <div className="relative min-h-screen text-slate-100">
      <CyberScene3D />

      <header className="sticky top-3 z-40 mx-auto max-w-7xl px-4">
        <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/25">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black tracking-wide text-white md:text-base">
                  CST301 • Cyber C++
                </span>
                <span className="hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-bold text-cyan-300 sm:inline">
                  HITU Year 2
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Programming for Cyber Security • C++
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <nav className="flex flex-wrap gap-1.5">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                      active
                        ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-lg shadow-cyan-500/25'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              onClick={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
              className="cursor-pointer glass-chip flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs font-extrabold text-cyan-300 transition hover:bg-white/15"
              title="Switch Language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{isEn ? 'AR' : 'EN'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 grid gap-5 lg:grid-cols-12"
        >
          <TiltGlassCard className="p-6 md:p-8 lg:col-span-8" glowColor="rgba(34,211,238,0.22)">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              {isEn
                ? 'Aligned with Dr. Abeer Hassan El Bakly Final & Summer Exams'
                : 'مرتب على نمط امتحانات د. عبير حسن البقلي (الفاينل + السمر)'}
            </div>
            <h1 className="text-2xl font-black leading-snug text-white md:text-4xl">
              {isEn ? (
                <>
                  <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                    C++ for Cyber Security
                  </span>{' '}
                  Study Hub
                </>
              ) : (
                <>
                  منهج{' '}
                  <span className="bg-gradient-to-l from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                    C++ للأمن السيبراني
                  </span>
                </>
              )}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
              {isEn
                ? 'All 5 lectures structured clearly with exam terminology, an interactive 42-point Code Dissector, 3D/Remotion memory animations, and past-exam practice.'
                : 'الـ 5 محاضرات مرتبين ومشروحين ببساطة مع مصطلحات الامتحان الإنجليزي، ومفكك كود تفاعلي، ورسوم متحركة للذاكرة.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={() => setActiveTab('dissector')}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.02]"
              >
                {isEn ? 'Open Code Dissector (42 pts)' : 'افتح مفكك الكود (42 درجة)'}
              </button>
              <button
                onClick={() => setActiveTab('exam')}
                className="cursor-pointer glass-chip rounded-xl px-5 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/15"
              >
                {isEn ? 'Open Exam Lab' : 'افتح مختبر الامتحان'}
              </button>
            </div>
          </TiltGlassCard>

          <TiltGlassCard className="flex flex-col justify-between p-6 lg:col-span-4" glowColor="rgba(168,85,247,0.22)">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>{isEn ? 'Course Progress' : 'تقدمك في المنهج'}</span>
                <span className="font-mono text-cyan-300">{progressPct}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {isEn
                  ? `Completed ${completed.length} of ${LECTURES.length} lectures`
                  : `أتممت ${completed.length} من ${LECTURES.length} محاضرات`}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                <div className="font-mono text-lg font-black text-cyan-300">5</div>
                <div className="text-[11px] text-slate-400">{isEn ? 'Lectures' : 'محاضرات'}</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                <div className="font-mono text-lg font-black text-violet-300">32</div>
                <div className="text-[11px] text-slate-400">{isEn ? 'Code Lines' : 'سطر كود'}</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                <div className="font-mono text-lg font-black text-emerald-300">3D</div>
                <div className="text-[11px] text-slate-400">Remotion</div>
              </div>
            </div>
          </TiltGlassCard>
        </motion.section>

        <AnimatePresence mode="wait">
          {activeTab === 'lectures' && (
            <motion.div
              key="lectures"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="grid gap-6 lg:grid-cols-12"
            >
              <aside className="space-y-2.5 lg:col-span-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Layers className="h-4 w-4 text-cyan-400" />
                  {isEn ? 'Select Lecture' : 'اختر المحاضرة'}
                </div>
                {LECTURES.map((lec) => {
                  const isActive = lec.id === activeLecture.id;
                  const isDone = completed.includes(lec.id);
                  return (
                    <button
                      key={lec.id}
                      onClick={() => setActiveLectureId(lec.id)}
                      className={`cursor-pointer w-full rounded-2xl border p-4 transition ${
                        isEn ? 'text-left' : 'text-right'
                      } ${
                        isActive
                          ? 'glass-panel border-cyan-400/60 shadow-lg shadow-cyan-500/10'
                          : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-cyan-300">
                          Lecture {lec.number}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-400">
                            {lec.estimatedMinutes} {isEn ? 'min' : 'دقيقة'}
                          </span>
                          {isDone && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                        </div>
                      </div>
                      <h3 className="mt-1 text-sm font-extrabold text-white">
                        {isEn ? lec.titleEn : lec.titleAr}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {isEn ? lec.subtitleEn : lec.titleEn}
                      </p>
                    </button>
                  );
                })}
              </aside>

              <section className="space-y-5 lg:col-span-8">
                <div className="glass-panel rounded-3xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-cyan-300">
                        LECTURE {activeLecture.number} • {activeLecture.titleEn}
                      </span>
                      <h2 className="mt-1 text-2xl font-black text-white">
                        {isEn ? activeLecture.titleEn : activeLecture.titleAr}
                      </h2>
                      <p className="mt-1 text-sm text-slate-300">
                        {isEn ? activeLecture.subtitleEn : activeLecture.subtitleAr}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleCompleted(activeLecture.id)}
                      className={`cursor-pointer flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        completed.includes(activeLecture.id)
                          ? 'bg-emerald-400 text-slate-950'
                          : 'glass-chip text-slate-200 hover:bg-white/15'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {completed.includes(activeLecture.id)
                        ? isEn ? 'Completed ✓' : 'تمت المذاكرة ✓'
                        : isEn ? 'Mark Done' : 'علّم كمكتمل'}
                    </button>
                  </div>

                  <div className="mt-4 rounded-2xl border border-cyan-400/25 bg-cyan-400/10 p-4 text-sm leading-relaxed text-cyan-100">
                    <strong className="mb-1 block text-xs text-cyan-300">
                      {isEn ? 'Key Takeaway:' : 'الخلاصة:'}
                    </strong>
                    {isEn ? activeLecture.tldrEn : activeLecture.tldrAr}
                  </div>
                </div>

                {activeLecture.sections.map((sec) => (
                  <div key={sec.titleEn} className="glass-panel rounded-3xl p-6">
                    <h3 className="text-lg font-extrabold text-white">
                      {isEn ? sec.titleEn : sec.titleAr}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {isEn ? sec.bodyEn : sec.bodyAr}
                    </p>

                    {sec.bullets && (
                      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {sec.bullets.map((b) => (
                          <div
                            key={b.label}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                          >
                            <div className="ltr-inline mb-1 font-mono text-xs font-bold text-cyan-300">
                              {b.label}
                            </div>
                            <p className="text-xs leading-relaxed text-slate-200">
                              {isEn ? b.textEn : b.textAr}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.table && (
                      <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
                        <table className={`w-full text-xs ${isEn ? 'text-left' : 'text-right'}`}>
                          <thead className="bg-white/10 text-cyan-300">
                            <tr>
                              {(isEn ? sec.table.headersEn : sec.table.headersAr).map((h) => (
                                <th key={h} className="p-3 font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {sec.table.rows.map((row, idx) => (
                              <tr key={idx} className="bg-white/[0.02]">
                                {(isEn ? row.en : row.ar).map((cell, cIdx) => (
                                  <td key={cIdx} className="p-3 text-slate-200">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {sec.code && (
                      <pre
                        dir="ltr"
                        className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-[#040711] p-4 text-left font-mono text-xs leading-relaxed text-emerald-300"
                      >
                        {sec.code}
                      </pre>
                    )}

                    {(sec.examTrapAr || sec.examTrapEn) && (
                      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs leading-relaxed text-amber-100">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <div>
                          <strong className="text-amber-300">
                            {isEn ? 'Exam Note: ' : 'ملاحظة امتحان: '}
                          </strong>
                          {isEn ? sec.examTrapEn : sec.examTrapAr}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <div className="glass-panel rounded-3xl p-6">
                  <h3 className="text-base font-extrabold text-white">
                    {isEn ? 'Quick Check:' : 'تأكد من فهمك:'}
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {activeLecture.quickCheck.map((qc, i) => {
                      const key = `${activeLecture.id}-${i}`;
                      const isOpen = !!openChecks[key];
                      return (
                        <div key={key} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                          <button
                            onClick={() => setOpenChecks((p) => ({ ...p, [key]: !p[key] }))}
                            className={`cursor-pointer flex w-full items-center justify-between gap-2 text-xs font-bold text-slate-100 ${
                              isEn ? 'text-left' : 'text-right'
                            }`}
                          >
                            <span>{isEn ? qc.qEn : qc.qAr}</span>
                            <ChevronDown className={`h-4 w-4 shrink-0 transition ${isOpen ? 'rotate-180 text-cyan-300' : ''}`} />
                          </button>
                          {isOpen && (
                            <p className="mt-2 border-t border-white/10 pt-2 text-xs text-emerald-300">
                              {isEn ? qc.aEn : qc.aAr}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'dissector' && (
            <motion.div
              key="dissector"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <CodeDissector lang={lang} />
            </motion.div>
          )}

          {activeTab === 'remotion' && (
            <motion.div
              key="remotion"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <RemotionConceptPlayer lang={lang} />
            </motion.div>
          )}

          {activeTab === 'exam' && (
            <motion.div
              key="exam"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <ExamLab lang={lang} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
