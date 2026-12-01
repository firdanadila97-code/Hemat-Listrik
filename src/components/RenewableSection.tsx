import { useState } from 'react';
import { Sun, Wind, Columns2, Leaf, ShieldCheck, ArrowUpRight } from 'lucide-react';
import {
  RENEWABLE_IMAGE,
  RENEWABLE_SYSTEMS,
  type RenewableOption,
} from '../data/ecovoltData';
import { SafeImage } from './SafeImage';

type TabMode = 'solar' | 'wind' | 'compare';

interface RenewableSectionProps {
  onNavigate: (sectionId: string) => void;
}

function RenewableDetailCard({ system }: { system: RenewableOption }) {
  const isSolar = system.id === 'solar';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                isSolar
                  ? 'bg-amber-50 text-[#D97706] border border-amber-200/70'
                  : 'bg-emerald-50 text-[#065F46] border border-emerald-200/70'
              }`}
            >
              {isSolar ? (
                <Sun className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Wind className="w-6 h-6" aria-hidden="true" />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{system.name}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{system.subtitle}</p>
            </div>
          </div>
        </div>

        <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
          {system.tagline}
        </p>

        {/* Key Quantified Stats Row */}
        <div className="mt-6 grid grid-cols-3 gap-3 py-4 border-y border-slate-200/70">
          <div>
            <p className="text-[11px] text-slate-500">Reduksi CO₂ / thn</p>
            <p className="font-mono text-base sm:text-lg font-semibold text-[#065F46] tabular-nums mt-0.5">
              {system.co2ReductionKgPerYear.toLocaleString('id-ID')} kg
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Estimasi Balik Modal</p>
            <p className="font-mono text-base sm:text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {system.paybackYears}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Usia Ekonomis</p>
            <p className="font-mono text-base sm:text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {system.lifespanYears}
            </p>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-6">
          <h4 className="text-sm font-bold text-slate-900 mb-3.5">Cara Kerja Singkat</h4>
          <ol className="space-y-3.5">
            {system.howItWorks.map((item) => (
              <li key={item.step} className="flex items-start gap-3.5">
                <span className="font-mono text-xs font-semibold text-[#065F46] bg-emerald-50 border border-emerald-200/70 w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Statistical Performance Bars */}
        <div className="mt-7 pt-6 border-t border-slate-200/70">
          <h4 className="text-sm font-bold text-slate-900 mb-4">
            Data Statistik &amp; Potensi di Indonesia
          </h4>
          <div className="space-y-4">
            {system.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-medium text-slate-700">{metric.label}</span>
                  <span className="font-mono font-semibold text-[#065F46] tabular-nums shrink-0">
                    {metric.value}
                  </span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isSolar ? 'bg-[#F59E0B]' : 'bg-[#10B981]'
                    }`}
                    style={{ width: `${metric.barPercent}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{metric.unitContext}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ideal Location Footer */}
      <div className="mt-6 pt-5 border-t border-slate-200/70">
        <p className="text-xs font-semibold text-slate-800">Paling ideal untuk:</p>
        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {system.idealFor}
        </p>
      </div>
    </div>
  );
}

export function RenewableSection({ onNavigate }: RenewableSectionProps) {
  const [activeTab, setActiveTab] = useState<TabMode>('compare');
  const currentSingleSystem =
    activeTab === 'wind' ? RENEWABLE_SYSTEMS.wind : RENEWABLE_SYSTEMS.solar;

  return (
    <section id="energi-terbarukan" className="py-16 sm:py-20 lg:py-24 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#10B981] mb-2">
              02 · Energi Terbarukan Rumah Tangga
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Energi Surya vs. Turbin Angin Skala Mikro
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Pahami cara kerja, keunggulan jangka panjang, dan potensi pengurangan
              emisi karbon dari dua sumber energi bersih paling relevan untuk hunian di
              Indonesia.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Pilih jenis energi terbarukan"
            className="inline-flex items-center p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => setActiveTab('compare')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'compare'
                  ? 'bg-white text-[#065F46] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="w-4 h-4" aria-hidden="true" />
              <span>Bandingkan</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'solar'}
              onClick={() => setActiveTab('solar')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'solar'
                  ? 'bg-white text-[#065F46] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sun className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>Energi Surya</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'wind'}
              onClick={() => setActiveTab('wind')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'wind'
                  ? 'bg-white text-[#065F46] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Wind className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
              <span>Energi Angin</span>
            </button>
          </div>
        </div>

        {/* Comparison or Focused Single View */}
        {activeTab === 'compare' ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <RenewableDetailCard system={RENEWABLE_SYSTEMS.solar} />
              <RenewableDetailCard system={RENEWABLE_SYSTEMS.wind} />
            </div>

            {/* Editorial Visual Proof & Long-Term Impact Summary Banner */}
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[240px]">
                <SafeImage
                  src={RENEWABLE_IMAGE}
                  alt="Lanskap panel surya atap dan turbin angin mikro di perbukitan hijau Indonesia"
                  fallbackTitle="Sistem Hibrida Surya & Angin"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#065F46]">
                  Manfaat Jangka Panjang &amp; Sistem Hibrida
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900 [text-wrap:balance]">
                  Kemandirian Energi Sekaligus Pengurangan Jejak Karbon Nyata
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Mengombinasikan panel surya di siang hari dengan turbin angin mikro di
                  kawasan berangin mampu memasok hingga 80% kebutuhan listrik rumah tangga
                  mandiri sekaligus menekan lebih dari 2,6 ton emisi CO₂ setiap tahunnya.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Leaf className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Nol Emisi Operasional
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        Menggantikan listrik berbahan bakar fosil tanpa polusi suara atau
                        asap di lingkungan tempat tinggal.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Perlindungan Biaya Jangka Panjang
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        Setelah masa balik modal 4,5–6 tahun, listrik bersih yang
                        diproduksi praktis bebas biaya hingga dekade berikutnya.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/70">
                  <button
                    type="button"
                    onClick={() => onNavigate('kalkulator')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#065F46] hover:text-[#10B981] transition-colors cursor-pointer"
                  >
                    <span>Hitung estimasi penghematan Panel Surya untuk rumah Anda</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Single Deep-Dive Tab View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex">
              <div className="w-full">
                <RenewableDetailCard system={currentSingleSystem} />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white min-h-[220px] flex-1">
                <SafeImage
                  src={RENEWABLE_IMAGE}
                  alt={`Ilustrasi implementasi ${currentSingleSystem.name} di Indonesia`}
                  fallbackTitle={currentSingleSystem.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7">
                <h4 className="text-base font-bold text-slate-900 mb-4">
                  Keunggulan Jangka Panjang
                </h4>
                <ul className="space-y-4">
                  {currentSingleSystem.longTermBenefits.map((benefit) => (
                    <li key={benefit.title} className="flex items-start gap-3">
                      <Leaf
                        className="w-4 h-4 text-[#10B981] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {benefit.title}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                          {benefit.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
