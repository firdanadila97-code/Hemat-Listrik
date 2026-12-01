import { useState } from 'react';
import {
  Lightbulb,
  Cpu,
  Sun,
  RotateCcw,
  TreePine,
  TrendingDown,
  Sparkles,
  Check,
} from 'lucide-react';
import { ENERGY_TIPS, formatRupiah } from '../data/ecovoltData';

interface SavingsCalculatorProps {
  selectedTipIds: string[];
  onNavigateToProducts: () => void;
}

const BILL_PRESETS = [
  { label: '900 VA', amount: 350000 },
  { label: '1.300 VA', amount: 750000 },
  { label: '2.200 VA', amount: 1500000 },
  { label: '3.500+ VA', amount: 3200000 },
];

const MIN_BILL = 150000;
const MAX_BILL = 10000000;

export function SavingsCalculator({
  selectedTipIds,
  onNavigateToProducts,
}: SavingsCalculatorProps) {
  const [monthlyBill, setMonthlyBill] = useState<number>(1200000);
  const [useLed, setUseLed] = useState<boolean>(true);
  const [useSmartHome, setUseSmartHome] = useState<boolean>(true);
  const [useSolar, setUseSolar] = useState<boolean>(true);
  const [includeHabitTips, setIncludeHabitTips] = useState<boolean>(false);

  // Habit bonus from selected tips in Section 1 (capped realistically at 10% incremental boost)
  const habitBoostPercent =
    includeHabitTips && selectedTipIds.length > 0
      ? Math.min(
          10,
          Math.round(
            ENERGY_TIPS.filter((t) => selectedTipIds.includes(t.id)).reduce(
              (acc, t) => acc + t.savingsPercent * 0.18,
              0
            )
          )
        )
      : 0;

  // Individual technology savings shares (realistic Indonesian household electricity benchmarks)
  const ledPercent = useLed ? 12 : 0;
  const smartHomePercent = useSmartHome ? 16 : 0;
  const solarPercent = useSolar ? 42 : 0;

  const totalSavingsPercent = Math.min(
    78,
    ledPercent + smartHomePercent + solarPercent + habitBoostPercent
  );

  const ledSavingsRp = (monthlyBill * ledPercent) / 100;
  const smartHomeSavingsRp = (monthlyBill * smartHomePercent) / 100;
  const solarSavingsRp = (monthlyBill * solarPercent) / 100;
  const habitSavingsRp = (monthlyBill * habitBoostPercent) / 100;

  const monthlySavings = (monthlyBill * totalSavingsPercent) / 100;
  const yearlySavings = monthlySavings * 12;
  const fiveYearSavings = yearlySavings * 5;
  const estimatedNewBill = Math.max(0, monthlyBill - monthlySavings);

  // Average PLN household tariff ~Rp 1.444,70 / kWh, Grid emission factor ~0.85 kg CO2 / kWh
  const savedKwhPerYear = (yearlySavings / 1445);
  const co2SavedKgPerYear = Math.round(savedKwhPerYear * 0.85);
  const equivalentTrees = Math.max(1, Math.round(co2SavedKgPerYear / 22));

  const sliderProgress =
    ((Math.min(MAX_BILL, Math.max(MIN_BILL, monthlyBill)) - MIN_BILL) /
      (MAX_BILL - MIN_BILL)) *
    100;

  const handleBillInputChange = (rawValue: string) => {
    const digitsOnly = rawValue.replace(/\D/g, '');
    if (!digitsOnly) {
      setMonthlyBill(0);
      return;
    }
    const parsed = Math.min(50000000, parseInt(digitsOnly, 10));
    setMonthlyBill(parsed);
  };

  const handleReset = () => {
    setMonthlyBill(1200000);
    setUseLed(true);
    setUseSmartHome(true);
    setUseSolar(true);
    setIncludeHabitTips(false);
  };

  return (
    <section
      id="kalkulator"
      className="py-16 sm:py-20 lg:py-24 bg-white border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#10B981] mb-2">
            03 · Simulasi Interaktif
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Kalkulator Estimasi Penghematan Listrik
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Masukkan rata-rata tagihan listrik bulanan Anda saat ini dan pilih kombinasi
            teknologi hemat energi untuk melihat potensi penghematan otomatis dalam Rupiah.
          </p>
        </div>

        {/* Main 2-Column Calculator Surface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls Panel */}
          <div className="lg:col-span-6 bg-[#F9FAFB] rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-bold text-slate-900">
                  1. Tagihan Listrik Saat Ini
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#065F46] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Numeric Input */}
              <label
                htmlFor="monthly-bill-input"
                className="block text-xs font-medium text-slate-600 mb-2"
              >
                Perkiraan tagihan listrik per bulan (Rp)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                  Rp
                </span>
                <input
                  id="monthly-bill-input"
                  type="text"
                  inputMode="numeric"
                  value={monthlyBill === 0 ? '' : monthlyBill.toLocaleString('id-ID')}
                  onChange={(e) => handleBillInputChange(e.target.value)}
                  placeholder="1.200.000"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-300 focus:border-[#065F46] focus:ring-2 focus:ring-emerald-500/20 rounded-xl font-mono text-xl font-semibold text-slate-900 tabular-nums outline-none transition-all"
                />
              </div>

              {/* Range Slider */}
              <div className="mt-5">
                <input
                  aria-label="Geser perkiraan tagihan listrik bulanan"
                  type="range"
                  min={MIN_BILL}
                  max={MAX_BILL}
                  step={50000}
                  value={Math.min(MAX_BILL, Math.max(MIN_BILL, monthlyBill))}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="ecovolt-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #10B981 0%, #065F46 ${sliderProgress}%, #E2E8F0 ${sliderProgress}%, #E2E8F0 100%)`,
                  }}
                />
                <div className="mt-2 flex items-center justify-between text-xs font-mono text-slate-500 tabular-nums">
                  <span>Rp 150 rb</span>
                  <span>Rp 5 jt</span>
                  <span>Rp 10 jt</span>
                </div>
              </div>

              {/* Quick Golongan Daya Presets */}
              <div className="mt-5">
                <p className="text-xs text-slate-500 mb-2.5">
                  Atau pilih kisaran golongan daya rumah:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {BILL_PRESETS.map((preset) => {
                    const isActive = monthlyBill === preset.amount;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setMonthlyBill(preset.amount)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                          isActive
                            ? 'bg-[#065F46] text-white border-[#065F46]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:text-[#065F46]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technology Levers */}
              <div className="mt-8 pt-6 border-t border-slate-200/80">
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  2. Pilih Solusi yang Diterapkan
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Aktifkan atau nonaktifkan kombinasi teknologi di bawah ini secara bebas.
                </p>

                <div className="space-y-3">
                  {/* Toggle 1: Lampu LED */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={useLed}
                    onClick={() => setUseLed((v) => !v)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      useLed
                        ? 'bg-white border-[#10B981] shadow-[0_2px_10px_rgba(16,185,129,0.08)]'
                        : 'bg-white/60 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          useLed
                            ? 'bg-amber-50 text-[#D97706]'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        <Lightbulb className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          Beralih ke Lampu LED
                        </p>
                        <p className="text-xs text-slate-500">
                          Estimasi hemat 12% dari total tagihan
                        </p>
                      </div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        useLed
                          ? 'bg-[#065F46] text-white'
                          : 'border border-slate-300 bg-white'
                      }`}
                    >
                      {useLed && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </button>

                  {/* Toggle 2: Smart Home */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={useSmartHome}
                    onClick={() => setUseSmartHome((v) => !v)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      useSmartHome
                        ? 'bg-white border-[#10B981] shadow-[0_2px_10px_rgba(16,185,129,0.08)]'
                        : 'bg-white/60 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          useSmartHome
                            ? 'bg-emerald-50 text-[#065F46]'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        <Cpu className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          Perangkat Smart Home (Plug &amp; Thermostat)
                        </p>
                        <p className="text-xs text-slate-500">
                          Estimasi hemat 16% lewat kontrol AC &amp; cut-off standby
                        </p>
                      </div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        useSmartHome
                          ? 'bg-[#065F46] text-white'
                          : 'border border-slate-300 bg-white'
                      }`}
                    >
                      {useSmartHome && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </button>

                  {/* Toggle 3: Panel Surya */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={useSolar}
                    onClick={() => setUseSolar((v) => !v)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      useSolar
                        ? 'bg-white border-[#10B981] shadow-[0_2px_10px_rgba(16,185,129,0.08)]'
                        : 'bg-white/60 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          useSolar
                            ? 'bg-amber-50 text-[#D97706]'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        <Sun className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          Panel Surya Atap (PLTS Residensial)
                        </p>
                        <p className="text-xs text-slate-500">
                          Estimasi hemat 42% lewat produksi energi surya mandiri
                        </p>
                      </div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        useSolar
                          ? 'bg-[#065F46] text-white'
                          : 'border border-slate-300 bg-white'
                      }`}
                    >
                      {useSolar && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </button>

                  {/* Optional Habit Bonus if user checked tips in Section 1 */}
                  {selectedTipIds.length > 0 && (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={includeHabitTips}
                      onClick={() => setIncludeHabitTips((v) => !v)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                        includeHabitTips
                          ? 'bg-emerald-50/70 border-[#10B981]'
                          : 'bg-white/60 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Sparkles
                          className="w-4 h-4 text-[#065F46] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-slate-700">
                          Sertakan bonus {selectedTipIds.length} tips hemat harian yang Anda
                          pilih (+{Math.min(10, Math.round(ENERGY_TIPS.filter((t) => selectedTipIds.includes(t.id)).reduce((acc, t) => acc + t.savingsPercent * 0.18, 0)))}%)
                        </span>
                      </div>
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${
                          includeHabitTips
                            ? 'bg-[#065F46] text-white'
                            : 'border border-slate-300 bg-white'
                        }`}
                      >
                        {includeHabitTips && (
                          <Check className="w-3 h-3" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Simulation Results Panel */}
          <div className="lg:col-span-6 bg-[#065F46] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_48px_-24px_rgba(6,95,70,0.45)]">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-emerald-800/80">
                <div>
                  <p className="text-xs font-medium text-emerald-200">
                    Hasil Simulasi Otomatis
                  </p>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    Potensi Penghematan Anda
                  </h3>
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl font-bold text-[#F59E0B] tabular-nums">
                    -{totalSavingsPercent}%
                  </p>
                  <p className="text-[11px] text-emerald-200">Efisiensi total</p>
                </div>
              </div>

              {/* Primary Monthly & Yearly Savings Figures */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-emerald-200">Penghematan per Bulan</p>
                  <p className="mt-1 font-mono text-3xl sm:text-[2rem] font-bold text-white tabular-nums tracking-tight">
                    {formatRupiah(monthlySavings)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-emerald-200">Penghematan per Tahun</p>
                  <p className="mt-1 font-mono text-3xl sm:text-[2rem] font-bold text-[#F59E0B] tabular-nums tracking-tight">
                    {formatRupiah(yearlySavings)}
                  </p>
                </div>
              </div>

              {/* Before vs After Bill Comparison */}
              <div className="mt-7 p-5 rounded-xl bg-emerald-950/45 border border-emerald-800/70">
                <div className="flex items-center justify-between text-xs text-emerald-200 mb-3">
                  <span>Perbandingan Tagihan Bulanan</span>
                  <span className="font-mono">
                    Proyeksi 5 thn: {formatRupiah(fiveYearSavings)}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-emerald-100">Tagihan Saat Ini</span>
                      <span className="font-mono font-semibold text-white tabular-nums">
                        {formatRupiah(monthlyBill)}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-emerald-900 overflow-hidden">
                      <div className="h-full w-full bg-emerald-300/40 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-emerald-100">Estimasi Tagihan Baru</span>
                      <span className="font-mono font-semibold text-[#10B981] tabular-nums">
                        {formatRupiah(estimatedNewBill)}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-emerald-900 overflow-hidden">
                      <div
                        className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            monthlyBill > 0
                              ? Math.max(4, Math.round((estimatedNewBill / monthlyBill) * 100))
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contribution Breakdown per Technology */}
              <div className="mt-6">
                <p className="text-xs font-medium text-emerald-200 mb-3">
                  Rincian Kontribusi Penghematan / Bulan
                </p>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between py-1.5 border-b border-emerald-800/50">
                    <span className="text-emerald-100">Lampu LED ({ledPercent}%)</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {formatRupiah(ledSavingsRp)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-emerald-800/50">
                    <span className="text-emerald-100">
                      Perangkat Smart Home ({smartHomePercent}%)
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      {formatRupiah(smartHomeSavingsRp)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-emerald-800/50">
                    <span className="text-emerald-100">
                      Panel Surya Atap ({solarPercent}%)
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      {formatRupiah(solarSavingsRp)}
                    </span>
                  </div>
                  {habitBoostPercent > 0 && (
                    <div className="flex items-center justify-between py-1.5 border-b border-emerald-800/50">
                      <span className="text-emerald-100">
                        Kebiasaan Hemat Harian (+{habitBoostPercent}%)
                      </span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatRupiah(habitSavingsRp)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Environmental Impact + CTA */}
            <div className="mt-7 pt-6 border-t border-emerald-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-900/80 text-[#10B981] flex items-center justify-center shrink-0">
                  <TreePine className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-emerald-200">Dampak Lingkungan Tahunan</p>
                  <p className="text-sm font-semibold text-white tabular-nums">
                    -{co2SavedKgPerYear.toLocaleString('id-ID')} kg CO₂ · Setara{' '}
                    {equivalentTrees} pohon
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onNavigateToProducts}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-[#F59E0B] hover:bg-amber-400 active:scale-[0.98] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <TrendingDown className="w-4 h-4" aria-hidden="true" />
                <span>Wujudkan Penghematan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
