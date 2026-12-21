import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Code2,
  Cpu,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Globe,
  BookmarkCheck,
  FileDown,
} from 'lucide-react';
import CyberScene3D from './components/CyberScene3D';
import TiltGlassCard from './components/TiltGlassCard';
import RemotionConceptPlayer from './components/RemotionConceptPlayer';
import CodeDissector from './components/CodeDissector';
import BidiText from './components/BidiText';
import { LectureVisuals } from './components/LectureVisuals';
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
    { id: 'remotion', label: isEn ? '3D Motion Studio' : 'استوديو 3D', icon: Cpu },
  ];

  const activeLecture = LECTURES.find((l) => l.id === activeLectureId) || LECTURES[0];
  const progressPct = Math.round((completed.length / LECTURES.length) * 100);
  const baseUrl = import.meta.env.BASE_URL || '/';

  return (
    <div className="relative min-h-screen text-slate-100">
      <CyberScene3D />

      <header className="sticky top-2 z-40 mx-auto max-w-6xl px-3 sm:px-5">
        <div className="glass-panel rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-950">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span dir="ltr" className="text-sm font-black text-white sm:text-base">
                    C++ Final
                  </span>
                  <span className="hidden rounded-full border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 text-[10px] font-bold text-sky-300 sm:inline">
                    HITU
                  </span>
                </div>
                <p className="hidden text-[11px] text-slate-400 sm:block">
                  Programming for Cyber Security
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-xs md:flex">
                <span className="text-slate-400">{isEn ? 'Progress' : 'التقدم'}</span>
                <span className="font-mono font-bold text-sky-300">{progressPct}%</span>
              </div>
              <button
                onClick={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
                className="cursor-pointer glass-chip flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs font-extrabold text-sky-300 transition hover:bg-slate-800"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{isEn ? 'AR' : 'EN'}</span>
              </button>
            </div>
          </div>

          <nav className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto border-t border-slate-800/80 pt-2.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-sky-400 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl overflow-x-hidden px-3 pb-20 pt-5 sm:px-5 sm:pt-7">
        <TiltGlassCard className="mb-6 p-5 sm:p-7" glowColor="rgba(56, 189, 248, 0.14)">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h1 className="text-xl font-black text-white sm:text-3xl">
                <BidiText
                  isEn={isEn}
                  text={
                    isEn
                      ? 'C++ for Cyber Security — Final Prep'
                      : 'الاستعداد لفاينل C++ للأمن السيبراني'
                  }
                />
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                <BidiText
                  isEn={isEn}
                  text={
                    isEn
                      ? 'Full coverage of all 5 lectures, interactive diagrams, 42-point exam code dissector, and 3D memory motion.'
                      : 'تغطية كاملة لكل تفاصيل المحاضرات الخمس مع صور ورسومات توضيحية، مفكك كود الامتحان، وعرض متحرك للذاكرة.'
                  }
                />
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('dissector')}
                className="cursor-pointer rounded-xl bg-sky-400 px-4 py-2 text-xs font-black text-slate-950 transition hover:bg-sky-300"
              >
                {isEn ? 'Code Dissector (42 pts)' : 'مفكك الكود (42 درجة)'}
              </button>
              <button
                onClick={() => setActiveTab('remotion')}
                className="cursor-pointer glass-chip rounded-xl px-4 py-2 text-xs font-bold text-slate-200 transition hover:bg-slate-800"
              >
                {isEn ? '3D Motion Studio' : 'استوديو 3D'}
              </button>
              <a
                href={`${baseUrl}CST301_Exam_Prep_Guide.pdf`}
                download="Cpp_Final_Guide_AR.pdf"
                className="cursor-pointer flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>{isEn ? 'PDF Guide (AR)' : 'دليل الامتحان PDF (عربي)'}</span>
              </a>
              <a
                href={`${baseUrl}CST301_Exam_Prep_Guide_EN.pdf`}
                download="Cpp_Final_Guide_EN.pdf"
                className="cursor-pointer flex items-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3.5 py-2 text-xs font-bold text-indigo-300 transition hover:bg-indigo-500/25"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>{isEn ? 'PDF Guide (EN)' : 'دليل الامتحان PDF (إنجليزي)'}</span>
              </a>
            </div>
          </div>
        </TiltGlassCard>

        <AnimatePresence mode="wait">
          {activeTab === 'lectures' && (
            <motion.div
              key="lectures"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              {/* Lecture Selector */}
              <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
                {LECTURES.map((lec) => {
                  const isActive = lec.id === activeLecture.id;
                  const isDone = completed.includes(lec.id);
                  return (
                    <button
                      key={lec.id}
                      onClick={() => setActiveLectureId(lec.id)}
                      className={`cursor-pointer min-w-[205px] flex-1 rounded-2xl border p-3.5 transition ${
                        isEn ? 'text-left' : 'text-right'
                      } ${
                        isActive
                          ? 'glass-panel border-sky-400/70 bg-sky-500/10'
                          : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-mono font-bold text-sky-300">Lec {lec.number}</span>
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <span className="text-slate-400">{lec.estimatedMinutes}m</span>
                        )}
                      </div>
                      <div className="mt-1 line-clamp-1 text-xs font-extrabold text-white">
                        <BidiText isEn={isEn} text={isEn ? lec.titleEn : lec.titleAr} />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Lecture Header */}
              <div className="glass-panel rounded-3xl p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-sky-300">
                      LECTURE {activeLecture.number}
                    </span>
                    <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
                      <BidiText isEn={isEn} text={isEn ? activeLecture.titleEn : activeLecture.titleAr} />
                    </h2>
                    <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                      <BidiText isEn={isEn} text={isEn ? activeLecture.subtitleEn : activeLecture.subtitleAr} />
                    </p>
                  </div>
                  <button
                    onClick={() => toggleCompleted(activeLecture.id)}
                    className={`cursor-pointer flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      completed.includes(activeLecture.id)
                        ? 'bg-emerald-400 text-slate-950'
                        : 'glass-chip text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {completed.includes(activeLecture.id)
                      ? isEn ? 'Completed' : 'مكتملة'
                      : isEn ? 'Mark Done' : 'علّم كمكتمل'}
                  </button>
                </div>
              </div>

              {/* Custom Generated Visual Images */}
              {activeLecture.image && (
                <div className={`grid gap-4 ${activeLecture.secondImage ? 'md:grid-cols-2' : ''}`}>
                  <div className="glass-panel overflow-hidden rounded-2xl p-3">
                    <img
                      src={`${baseUrl}${activeLecture.image}`}
                      alt={isEn ? activeLecture.imageCaptionEn : activeLecture.imageCaptionAr}
                      className="w-full rounded-xl object-cover"
                    />
                    <p className="mt-2 text-center text-xs font-bold text-slate-300">
                      <BidiText isEn={isEn} text={isEn ? activeLecture.imageCaptionEn : activeLecture.imageCaptionAr} />
                    </p>
                  </div>
                  {activeLecture.secondImage && (
                    <div className="glass-panel overflow-hidden rounded-2xl p-3">
                      <img
                        src={`${baseUrl}${activeLecture.secondImage}`}
                        alt={isEn ? activeLecture.secondImageCaptionEn : activeLecture.secondImageCaptionAr}
                        className="w-full rounded-xl object-cover"
                      />
                      <p className="mt-2 text-center text-xs font-bold text-slate-300">
                        <BidiText isEn={isEn} text={isEn ? activeLecture.secondImageCaptionEn : activeLecture.secondImageCaptionAr} />
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Lecture Visuals (Flowcharts, Bitwise, Arrays) */}
              <LectureVisuals lectureId={activeLecture.id} lang={lang} />

              {/* Detailed Lecture Sections */}
              <div className="space-y-4">
                {activeLecture.sections.map((sec) => (
                  <div key={sec.titleEn} className="glass-panel min-w-0 rounded-3xl p-4 sm:p-6">
                    <h3 className="text-base font-extrabold text-white sm:text-lg">
                      <BidiText isEn={isEn} text={isEn ? sec.titleEn : sec.titleAr} />
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <BidiText isEn={isEn} text={isEn ? sec.bodyEn : sec.bodyAr} />
                    </p>

                    {sec.bullets && (
                      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                        {sec.bullets.map((b) => (
                          <div
                            key={b.label}
                            className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
                          >
                            <div className="ltr-inline mb-0.5 font-mono text-xs font-bold text-sky-300">
                              {b.label}
                            </div>
                            <p className="text-xs leading-relaxed text-slate-200">
                              <BidiText isEn={isEn} text={isEn ? b.textEn : b.textAr} />
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.table && (
                      <div className="mt-3.5 overflow-x-auto rounded-xl border border-slate-800">
                        <table className={`w-full text-xs ${isEn ? 'text-left' : 'text-right'}`}>
                          <thead className="bg-slate-800/80 text-sky-300">
                            <tr>
                              {(isEn ? sec.table.headersEn : sec.table.headersAr).map((h) => (
                                <th key={h} className="p-2.5 font-bold">
                                  <BidiText isEn={isEn} text={h} />
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {sec.table.rows.map((row, idx) => (
                              <tr key={idx} className="bg-slate-900/50">
                                {(isEn ? row.en : row.ar).map((cell, cIdx) => (
                                  <td key={cIdx} className="p-2.5 text-slate-200">
                                    <BidiText isEn={isEn} text={cell} />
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
                        className="mt-3.5 overflow-x-auto rounded-xl border border-slate-800 bg-[#060a14] p-3.5 text-left font-mono text-xs leading-relaxed text-emerald-300"
                      >
                        {sec.code}
                      </pre>
                    )}

                    {(sec.examTrapAr || sec.examTrapEn) && (
                      <div className="mt-3.5 flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-100">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>
                          <strong className="text-amber-300">
                            {isEn ? 'Crocodile Exam Trick 🐊: ' : 'تريكاية تمساحية 🐊: '}
                          </strong>
                          <BidiText isEn={isEn} text={isEn ? sec.examTrapEn : sec.examTrapAr} />
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* End-of-Lecture Summary */}
              <div className="glass-panel rounded-3xl border-emerald-400/30 bg-emerald-950/20 p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-2 text-sm font-black text-emerald-300 sm:text-base">
                  <BookmarkCheck className="h-5 w-5" />
                  <span>{isEn ? `Lecture ${activeLecture.number} Summary` : `خلاصة المحاضرة ${activeLecture.number}`}</span>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-100 sm:text-sm">
                  {(isEn ? activeLecture.summaryEn : activeLecture.summaryAr).map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>
                        <BidiText isEn={isEn} text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Check */}
              <div className="glass-panel rounded-3xl p-5">
                <h3 className="text-sm font-extrabold text-white sm:text-base">
                  {isEn ? 'Quick Check:' : 'تأكد من فهمك:'}
                </h3>
                <div className="mt-3 grid gap-2.5 md:grid-cols-2">
                  {activeLecture.quickCheck.map((qc, i) => {
                    const key = `${activeLecture.id}-${i}`;
                    const isOpen = !!openChecks[key];
                    return (
                      <div key={key} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                        <button
                          onClick={() => setOpenChecks((p) => ({ ...p, [key]: !p[key] }))}
                          className={`cursor-pointer flex w-full items-center justify-between gap-2 text-xs font-bold text-slate-100 ${
                            isEn ? 'text-left' : 'text-right'
                          }`}
                        >
                          <span>
                            <BidiText isEn={isEn} text={isEn ? qc.qEn : qc.qAr} />
                          </span>
                          <ChevronDown className={`h-4 w-4 shrink-0 transition ${isOpen ? 'rotate-180 text-sky-300' : ''}`} />
                        </button>
                        {isOpen && (
                          <p className="mt-2 border-t border-slate-800 pt-2 text-xs text-emerald-300">
                            <BidiText isEn={isEn} text={isEn ? qc.aEn : qc.aAr} />
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'dissector' && (
            <motion.div
              key="dissector"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <CodeDissector lang={lang} />
            </motion.div>
          )}

          {activeTab === 'remotion' && (
            <motion.div
              key="remotion"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <RemotionConceptPlayer lang={lang} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
