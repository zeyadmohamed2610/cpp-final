import { useState } from 'react';
import { Player } from '@remotion/player';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Cpu, GitBranch, Binary, BookOpenCheck } from 'lucide-react';
import BidiText from './BidiText';

function CyberMotionScene({ mode, lang }) {
  const isEn = lang === 'en';
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headerScale = spring({ frame, fps, config: { damping: 14 } });

  if (mode === 'pointers') {
    const ptrActive = frame > 35;
    const derefActive = frame > 80;
    const boxPop = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 12 } });
    const arrowProgress = interpolate(frame, [40, 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 20% 20%, #0f172a 0%, #0b1120 75%)',
          fontFamily: 'Cairo, sans-serif',
          color: '#f8fafc',
          padding: '28px 36px',
          direction: 'ltr',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ transform: `scale(${headerScale})`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#38bdf8' }}>
            {isEn ? '1. How Pointers Point to Arrays in Memory' : '1. المؤشرات والمصفوفات في الذاكرة'}
          </span>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 14, color: '#94a3b8' }}>int *ptr = arr;</span>
        </div>

        <div style={{ display: 'flex', gap: 22, marginTop: 46, justifyContent: 'center', direction: 'ltr' }}>
          {[11, 23, 33, 54, 25].map((val, idx) => (
            <div
              key={val}
              style={{
                width: 112,
                padding: '16px 12px',
                borderRadius: 16,
                background: idx === 0 && derefActive ? 'rgba(56,189,248,0.2)' : 'rgba(255,255,255,0.06)',
                border: idx === 0 && ptrActive ? '2px solid #38bdf8' : '1px solid rgba(255,255,255,0.14)',
                textAlign: 'center',
                transform: `scale(${boxPop})`,
              }}
            >
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: '#94a3b8' }}>arr[{idx}]</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 28, fontWeight: 700, color: '#fff', margin: '6px 0' }}>{val}</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#34d399' }}>0x7ff{idx * 4}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 42, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, direction: 'ltr' }}>
          <div
            style={{
              padding: '16px 26px',
              borderRadius: 16,
              background: 'rgba(129,140,248,0.18)',
              border: '2px solid #818cf8',
              textAlign: 'center',
              opacity: ptrActive ? 1 : 0.35,
            }}
          >
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 13, color: '#c7d2fe' }}>int *ptr</div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 22, fontWeight: 700, color: '#fff' }}>
              {ptrActive ? '0x7ff0' : '???'}
            </div>
          </div>

          <div style={{ width: 140, height: 4, background: 'rgba(255,255,255,0.12)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${arrowProgress * 100}%`, height: '100%', background: 'linear-gradient(90deg,#818cf8,#38bdf8)' }} />
          </div>

          <div
            style={{
              padding: '16px 24px',
              borderRadius: 16,
              background: derefActive ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.05)',
              border: derefActive ? '2px solid #10b981' : '1px solid rgba(255,255,255,0.12)',
              fontFamily: 'JetBrains Mono',
              fontSize: 18,
            }}
          >
            *ptr = <strong style={{ color: '#34d399' }}>{derefActive ? '11' : '...'}</strong>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === 'recursion') {
    const step1 = frame > 20;
    const step2 = frame > 55;
    const step3 = frame > 90;
    const unwind = frame > 125;

    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 80% 20%, #1e1b4b 0%, #0b1120 75%)',
          fontFamily: 'Cairo, sans-serif',
          color: '#f8fafc',
          padding: '28px 36px',
          direction: 'ltr',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ transform: `scale(${headerScale})`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#a5b4fc' }}>
            {isEn ? '2. Recursion Trace: calcPower(3, 2)' : '2. تتبع الاستدعاء الذاتي: calcPower(3, 2)'}
          </span>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 14, color: '#94a3b8' }}>Call Stack</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 34, direction: 'ltr' }}>
          {[
            { show: step1, title: 'calcPower(3, 2)', formula: '3 * calcPower(3, 1)', result: unwind ? '3 * 3 = 9' : 'waiting...' },
            { show: step2, title: 'calcPower(3, 1)', formula: '3 * calcPower(3, 0)', result: unwind ? '3 * 1 = 3' : 'waiting...' },
            { show: step3, title: 'calcPower(3, 0)', formula: 'b == 0 (Base Case)', result: 'returns 1' },
          ].map((item, i) => (
            <div
              key={item.title}
              style={{
                opacity: item.show ? 1 : 0.15,
                transform: `translateX(${item.show ? 0 : -24}px)`,
                padding: '16px 22px',
                borderRadius: 14,
                background: i === 0 && unwind ? 'rgba(16,185,129,0.18)' : 'rgba(255,255,255,0.06)',
                border: i === 0 && unwind ? '2px solid #10b981' : '1px solid rgba(255,255,255,0.14)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'JetBrains Mono',
              }}
            >
              <span style={{ color: '#38bdf8', fontWeight: 700 }}>{item.title}</span>
              <span style={{ color: '#cbd5e1' }}>{item.formula}</span>
              <span style={{ color: '#fbbf24', fontWeight: 700 }}>{item.result}</span>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }

  const showBits = frame > 25;
  const showAnd = frame > 75;
  const showOr = frame > 120;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 10%, #064e3b 0%, #0b1120 75%)',
        fontFamily: 'Cairo, sans-serif',
        color: '#f8fafc',
        padding: '28px 36px',
        direction: 'ltr',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ transform: `scale(${headerScale})`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: 20, fontWeight: 800, color: '#34d399' }}>
          {isEn ? '3. Bitwise (& and |): a = 7, b = 2' : '3. حسابات البتات (& و |): a = 7, b = 2'}
        </span>
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: 14, color: '#94a3b8' }}>Binary 4-bit</span>
      </div>

      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, direction: 'ltr' }}>
        <div style={{ padding: 20, borderRadius: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', opacity: showBits ? 1 : 0.2 }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 16, color: '#38bdf8', marginBottom: 10 }}>7 in Binary = 0 1 1 1</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 16, color: '#c084fc', marginBottom: 14 }}>2 in Binary = 0 0 1 0</div>
          <div style={{ borderTop: '1px dashed rgba(255,255,255,0.2)', paddingTop: 12, fontFamily: 'JetBrains Mono', fontSize: 20, color: '#fbbf24' }}>
            7 &amp; 2 = {showAnd ? '0 0 1 0  (Decimal: 2)' : '...'}
          </div>
        </div>

        <div style={{ padding: 20, borderRadius: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', opacity: showOr ? 1 : 0.2 }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 16, color: '#38bdf8', marginBottom: 10 }}>7 in Binary = 0 1 1 1</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 16, color: '#c084fc', marginBottom: 14 }}>2 in Binary = 0 0 1 0</div>
          <div style={{ borderTop: '1px dashed rgba(255,255,255,0.2)', paddingTop: 12, fontFamily: 'JetBrains Mono', fontSize: 20, color: '#34d399' }}>
            7 | 2 = {showOr ? '0 1 1 1  (Decimal: 7)' : '...'}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

const MODES = [
  {
    id: 'pointers',
    labelAr: 'الـ Pointer والذاكرة',
    labelEn: 'Pointers & Memory',
    icon: Cpu,
    titleAr: 'شرح حركة الـ Pointer مع المصفوفة في الذاكرة:',
    titleEn: 'How Pointers Point to Array Memory:',
    stepsAr: [
      'المصفوفة arr بتتحجز في الذاكرة كخانات متجاورة ورا بعض (كل خانة int بتاخد 4 بايت، وعناوينها بتزيد 4 كل مرة).',
      'لما نكتب int *ptr = arr; المؤشر ptr بيخزن عنوان أول خانة فقط (0x7ff0).',
      'لما نطبع *ptr (Dereference) بيجيب القيمة الموجودة جوا العنوان ده وهي 11، أما &ptr فبيطبع عنوان المؤشر نفسه.'
    ],
    stepsEn: [
      'An array allocates contiguous memory cells (each int takes 4 bytes, so hex addresses step by +4).',
      'Writing int *ptr = arr; stores the address of the first element arr[0] (0x7ff0) inside ptr.',
      'Printing *ptr dereferences that address to get 11, whereas &ptr prints the pointer’s own memory address.'
    ]
  },
  {
    id: 'recursion',
    labelAr: 'تتبع الـ Recursion',
    labelEn: 'Recursion Stack',
    icon: GitBranch,
    titleAr: 'شرح تتبع الـ Recursion خطوة بخطوة (مثل Factorial و calcPower):',
    titleEn: 'How Recursion Unwinds Step-by-Step:',
    stepsAr: [
      'أي دالة Recursion لازم فيها جزئين: شرط توقف (Base Case) عشان متلفش للأبد، واستدعاء ذاتي يقربنا للشرط ده.',
      'أولاً (مرحلة النزول): الدالة بتستني نتيجة النداء الأصغر: calcPower(3, 2) تستني calcPower(3, 1) اللي بتستني calcPower(3, 0).',
      'ثانياً (مرحلة الرجوع): أول ما نوصل للشرط b == 0 ترجع 1، وبعدها كل خطوة تضرب وترجع ناتجها للي فوقها: 3*1=3 ثم 3*3=9.'
    ],
    stepsEn: [
      'Every recursive function needs a Base Case (to stop) and a Recursive Step (moving closer to the base case).',
      'Phase 1 (Winding down): calcPower(3,2) pauses waiting for calcPower(3,1), which pauses for calcPower(3,0).',
      'Phase 2 (Unwinding up): When b == 0, it returns 1; each waiting call multiplies and returns upward: 3*1=3, then 3*3=9.'
    ]
  },
  {
    id: 'bitwise',
    labelAr: 'حسابات الـ Bitwise',
    labelEn: 'Bitwise Math',
    icon: Binary,
    titleAr: 'شرح حسابات البتات (& و |) في ثواني:',
    titleEn: 'How Bitwise (& and |) Work in Binary:',
    stepsAr: [
      'حوّل الرقمين لـ 4 خانات باينري بأوزان (8 - 4 - 2 - 1): مثلاً 7 = 4+2+1 = 0111، و 2 = 0010.',
      'في (&) AND: بتكتب 1 بس لو الخانتين اللي تحت بعض 1؛ غير كده صفر (0111 & 0010 = 0010 = 2).',
      'في (|) OR: بتكتب 1 لو أي خانة فيهم 1 (0111 | 0010 = 0111 = 7).'
    ],
    stepsEn: [
      'Convert both numbers to 4-bit binary using weights (8, 4, 2, 1): 7 = 0111, and 2 = 0010.',
      'Bitwise AND (&): output 1 only when BOTH bits are 1 -> 0111 & 0010 = 0010 (Decimal 2).',
      'Bitwise OR (|): output 1 when AT LEAST ONE bit is 1 -> 0111 | 0010 = 0111 (Decimal 7).'
    ]
  },
];

export default function RemotionConceptPlayer({ lang = 'ar' }) {
  const isEn = lang === 'en';
  const [mode, setMode] = useState('pointers');
  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div className="space-y-4">
      <div className="glass-panel rounded-3xl p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-bold text-sky-300">
              Remotion Motion Studio • 30 FPS
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-white sm:text-2xl">
              {isEn ? 'Animated Memory & Execution Visualizer' : 'عرض متحرك لتنفيذ الكود في الذاكرة'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`cursor-pointer flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20'
                      : 'glass-chip text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {isEn ? m.labelEn : m.labelAr}
                </button>
              );
            })}
          </div>
        </div>

        <div dir="ltr" className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">
          <Player
            key={`${mode}-${lang}`}
            component={CyberMotionScene}
            inputProps={{ mode, lang }}
            durationInFrames={180}
            compositionWidth={960}
            compositionHeight={380}
            fps={30}
            controls
            loop
            autoPlay
            style={{ width: '100%', aspectRatio: '960 / 380' }}
          />
        </div>
      </div>

      {/* Step-by-step Explanation Card for the Active Animation */}
      <div className="glass-panel rounded-3xl p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-black text-sky-300 sm:text-base">
          <BookOpenCheck className="h-5 w-5" />
          <span>
            <BidiText text={isEn ? activeMode.titleEn : activeMode.titleAr} isEn={isEn} />
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {(isEn ? activeMode.stepsEn : activeMode.stepsAr).map((step, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5">
              <div className="mb-1 font-mono text-xs font-bold text-emerald-300">
                {isEn ? `Step ${idx + 1}` : `الخطوة ${idx + 1}`}
              </div>
              <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                <BidiText text={step} isEn={isEn} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
