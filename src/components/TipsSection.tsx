import {
  PlugZap,
  Thermometer,
  Sun,
  Award,
  Lightbulb,
  Clock,
  Check,
  Calculator,
} from 'lucide-react';
import { ENERGY_TIPS, type EnergyTip } from '../data/ecovoltData';

interface TipsSectionProps {
  selectedTipIds: string[];
  onToggleTip: (tipId: string) => void;
  onGoToCalculator: () => void;
}

function TipIcon({ iconKey }: { iconKey: EnergyTip['iconKey'] }) {
  const iconClass = 'w-5 h-5';
  switch (iconKey) {
    case 'plug':
      return <PlugZap className={iconClass} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
  }
}

export function TipsSection({
  selectedTipIds,
  onToggleTip,
  onGoToCalculator,
}: TipsSectionProps) {
  // Compute realistic diminishing-return habit savings cap (max ~32% from pure habits)
  const combinedHabitSavings = Math.min(
    32,
    Math.round(
      ENERGY_TIPS.filter((t) => selectedTipIds.includes(t.id)).reduce(
        (acc, t) => acc + t.savingsPercent * 0.45,
        0
      )
    )
  );

  return (
    <section id="tips-hemat" className="py-16 sm:py-20 lg:py-24 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#10B981] mb-2">
              01 · Edukasi &amp; Kebiasaan Efisien
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              6 Langkah Praktis Mengurangi Konsumsi Listrik Harian
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Mulai dari perubahan kecil tanpa biaya hingga pemilihan perangkat efisien.
              Pilih kebiasaan yang ingin Anda terapkan untuk melihat estimasi dampaknya.
            </p>
          </div>

          {/* Interactive Habit Tracker Summary Bar */}
          <div className="bg-[#F9FAFB] border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-5 shrink-0">
            <div>
              <p className="text-xs text-slate-500">
                Kebiasaan dipilih:{' '}
                <span className="font-semibold text-slate-900 tabular-nums">
                  {selectedTipIds.length} dari {ENERGY_TIPS.length}
                </span>
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#065F46] tabular-nums">
                Estimasi hemat perilaku: ~{combinedHabitSavings}% / bulan
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToCalculator}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#10B981] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Simulasikan di Kalkulator</span>
            </button>
          </div>
        </div>

        {/* 6 Practical Tip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ENERGY_TIPS.map((tip) => {
            const isSelected = selectedTipIds.includes(tip.id);

            return (
              <article
                key={tip.id}
                className={`group rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 border ${
                  isSelected
                    ? 'bg-emerald-50/40 border-[#10B981] shadow-[0_8px_24px_-16px_rgba(16,185,129,0.35)]'
                    : 'bg-[#F9FAFB] border-slate-200/80 hover:border-emerald-300 hover:bg-white'
                }`}
              >
                <div>
                  {/* Top Row: Icon + Editorial Metadata + Savings Metric */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#065F46] text-white'
                            : 'bg-white text-[#065F46] border border-slate-200/80 group-hover:border-emerald-200'
                        }`}
                      >
                        <TipIcon iconKey={tip.iconKey} />
                      </div>
                      <div className="text-xs text-slate-500">
                        <span className="font-mono font-semibold text-[#065F46]">
                          {tip.number}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-slate-300">
                          ·
                        </span>
                        <span>{tip.category}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-mono text-base font-semibold text-[#065F46] tabular-nums">
                        {tip.savingsLabel}
                      </p>
                      <p className="text-[11px] text-slate-500">Estimasi hemat</p>
                    </div>
                  </div>

                  {/* Title & Explanation */}
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {tip.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {tip.summary}
                  </p>

                  {/* Practical Action Step */}
                  <div className="mt-4 pt-4 border-t border-slate-200/70">
                    <p className="text-xs font-semibold text-slate-800">Langkah cepat:</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {tip.actionStep}
                    </p>
                  </div>
                </div>

                {/* Footer Row: Context Note + Interactive Toggle */}
                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">{tip.monthlyNote}</span>
                  <button
                    type="button"
                    onClick={() => onToggleTip(tip.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                      isSelected
                        ? 'bg-[#065F46] text-white hover:bg-emerald-800'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-400 hover:text-[#065F46]'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{isSelected ? 'Diterapkan' : 'Terapkan Tip'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
