import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export function BeforeAfterSection() {
  const { lang } = useAcademy();
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, rawPct));
    setPosition(Math.round(clamped));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section className="py-18 sm:py-22 bg-[#F6F8FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1B36F4]">
              {lang === 'ar' ? 'الفرق في التنسيق والإخراج الأكاديمي' : 'Craft & Presentation Difference'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D1321] tracking-tight">
              {lang === 'ar'
                ? 'اسحب للمقارنة: قبل وبعد تنسيق أكاديمية زاد'
                : 'Drag to Compare: Before & After Zad Academy'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'نحوّل المسودات المبعثرة والجداول الخام إلى تقارير وشرائح أكاديمية محكمة الهرم البصري وجاهزة للتسليم والمناقشة.'
                : 'We transform raw, unformatted notes and cluttered tables into cohesive, committee-ready academic deliverables and executive slides.'}
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500">
            {lang === 'ar' ? 'اسحب المؤشر يميناً أو يساراً' : 'Drag divider left or right'}
          </p>
        </div>

        {/* Draggable Split Comparison Frame (always LTR geometry internally for intuitive left/right drag) */}
        <div
          ref={containerRef}
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full h-[420px] sm:h-[470px] rounded-2xl overflow-hidden border border-slate-300/80 bg-white select-none touch-none cursor-ew-resize"
          data-testid="before-after-slider"
        >
          {/* AFTER Layer (Polished Zad Academy Deliverable — full width underneath) */}
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="absolute inset-0 bg-[#0D1321] text-white p-6 sm:p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="text-[11px] font-semibold text-[#FFB800]">
                  {lang === 'ar'
                    ? 'بعد · إخراج أكاديمية زاد الاحترافي'
                    : 'AFTER · Zad Academy Polished Deliverable'}
                </p>
                <h3 className="mt-1 text-lg sm:text-2xl font-extrabold text-white">
                  {lang === 'ar'
                    ? 'تحليل أداء الطلاب وتأثير التعلم التفاعلي (نموذج SPSS)'
                    : 'Student Performance & Active Learning Impact (SPSS Study)'}
                </h3>
              </div>
              <span className="hidden sm:inline text-xs font-mono text-slate-300 tabular-nums">
                APA 7th · N = 184
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-auto py-4">
              <div className="md:col-span-7 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/8 border border-white/10">
                    <p className="text-[11px] text-slate-300">
                      {lang === 'ar' ? 'معامل التفسير R²' : 'Variance R²'}
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-[#FFB800] tabular-nums">0.68</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/8 border border-white/10">
                    <p className="text-[11px] text-slate-300">
                      {lang === 'ar' ? 'الدلالة الإحصائية' : 'Significance'}
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-white tabular-nums">p &lt; .001</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/8 border border-white/10">
                    <p className="text-[11px] text-slate-300">
                      {lang === 'ar' ? 'ثبات الأداة α' : 'Cronbach α'}
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-white tabular-nums">0.91</p>
                  </div>
                </div>

                {/* Clean structured summary table */}
                <div className="rounded-xl border border-white/15 overflow-hidden text-xs">
                  <div className="grid grid-cols-4 bg-[#1B36F4]/35 px-3.5 py-2 font-bold text-white">
                    <span>{lang === 'ar' ? 'المتغير' : 'Predictor'}</span>
                    <span className="tabular-nums">Beta</span>
                    <span className="tabular-nums">t-value</span>
                    <span className="tabular-nums">Sig.</span>
                  </div>
                  <div className="grid grid-cols-4 px-3.5 py-2 border-t border-white/10 text-slate-200">
                    <span>{lang === 'ar' ? 'التدريب التطبيقي' : 'Applied Drills'}</span>
                    <span className="tabular-nums">0.49</span>
                    <span className="tabular-nums">6.84</span>
                    <span className="tabular-nums text-[#FFB800]">.000</span>
                  </div>
                  <div className="grid grid-cols-4 px-3.5 py-2 border-t border-white/10 text-slate-200">
                    <span>{lang === 'ar' ? 'المراجعة البصرية' : 'Visual Sheets'}</span>
                    <span className="tabular-nums">0.34</span>
                    <span className="tabular-nums">4.91</span>
                    <span className="tabular-nums text-[#FFB800]">.001</span>
                  </div>
                </div>
              </div>

              {/* Clean Chart Box */}
              <div className="hidden md:flex md:col-span-5 flex-col justify-between p-4 rounded-xl bg-white/6 border border-white/10">
                <p className="text-xs font-semibold text-slate-200">
                  {lang === 'ar' ? 'مقارنة متوسط الدرجات قبل وبعد المراجعة' : 'Mean Score Progression'}
                </p>
                <div className="flex items-end gap-3 h-32 pt-4">
                  {[42, 58, 71, 86, 94].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                      <div
                        className="w-full rounded-t-md"
                        style={{
                          height: `${val}%`,
                          backgroundColor: idx === 4 ? '#FFB800' : '#1B36F4',
                        }}
                      />
                      <span className="text-[10px] font-mono text-slate-300 tabular-nums">
                        W{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-300 border-t border-white/10 pt-3">
              <span>
                {lang === 'ar'
                  ? 'تنسيق APA معتمد · جداول مقروءة · رسوم بيانية متناسقة'
                  : 'Verified APA hierarchy · Clean tables · Cohesive data visuals'}
              </span>
              <span className="font-semibold text-[#FFB800]">
                {lang === 'ar' ? 'بعد · Zad Academy' : 'AFTER · Zad Academy'}
              </span>
            </div>
          </div>

          {/* BEFORE Layer (Raw Unformatted Draft — clipped to slider position) */}
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="absolute inset-0 bg-[#EFEFEF] text-neutral-800 p-6 sm:p-10 flex flex-col justify-between"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <div className="border-b border-neutral-400 pb-3">
              <p className="text-xs font-bold text-neutral-600">
                {lang === 'ar'
                  ? 'قبل · مسودة خام غير منسقة'
                  : 'BEFORE · Raw Unformatted Draft'}
              </p>
              <p className="mt-1 text-base sm:text-lg font-serif font-bold text-neutral-900 underline">
                {lang === 'ar'
                  ? 'تقرير نتائج التحليل - نسخة أولية غير مرتبة (مسودة)'
                  : 'Analysis Results Report - rough draft v1 (unformatted)'}
              </p>
            </div>

            <div className="my-auto py-3 space-y-3 font-serif text-xs sm:text-sm text-neutral-700 leading-normal max-w-3xl">
              <p>
                {lang === 'ar'
                  ? 'النتائج الاولية من الاستبيان كانت عدد الطلاب 184 طالب وطلع معنا R2 يساوي 0.68 والنتيجة دالة احصائيا عند مستوى 0.001 ولكن الجدول هنا منسوخ مباشرة من البرنامج بدون تنسيق ولا عناوين واضحة ولا تفسير منهجي للفرضيات...'
                  : 'Initial output from survey had 184 students and R2 was 0.68 and sig was 0.001 but raw SPSS table was pasted directly without headers, APA formatting, or structured hypothesis interpretation...'}
              </p>
              <div className="border border-neutral-500 bg-white/70 p-2 font-mono text-[11px] text-neutral-700 overflow-hidden">
                <p>MODEL_SUMM | R=.824 | R2=.680 | ADJ=.671 | F=86.42 | SIG=.000</p>
                <p>VAR_01_DRILL | B=.491 | SE=.072 | T=6.84 | P=.000 | VIF=1.21</p>
                <p>VAR_02_SHEET | B=.340 | SE=.069 | T=4.91 | P=.001 | VIF=1.18</p>
              </div>
              <p className="text-neutral-600 italic">
                {lang === 'ar'
                  ? '* ملاحظة: يحتاج إعادة صياغة أكاديمية، رسم بياني مقروء، ومراجعة التوثيق قبل التسليم للجنة.'
                  : '* Note: Needs academic editing, legible charts, and proper citation check before submission.'}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-neutral-600 border-t border-neutral-400 pt-3">
              <span>
                {lang === 'ar'
                  ? 'نص متكدس · أرقام خام بلا هرم بصري'
                  : 'Dense raw text · Unstyled tables · Weak hierarchy'}
              </span>
              <span className="font-bold text-neutral-800">
                {lang === 'ar' ? 'قبل' : 'BEFORE'}
              </span>
            </div>
          </div>

          {/* Vertical Divider Line + Accessible Handle */}
          <div
            className="absolute inset-y-0 w-0.5 bg-[#FFB800] pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#FFB800] text-[#0D1321] shadow-lg border-2 border-white flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          {/* Accessible Range Slider Overlay for Keyboard Users */}
          <input
            type="range"
            min={8}
            max={92}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={
              lang === 'ar'
                ? 'مؤشر المقارنة بين قبل وبعد'
                : 'Before and after comparison slider'
            }
            className="sr-only"
          />
        </div>
      </div>
    </section>
  );
}
