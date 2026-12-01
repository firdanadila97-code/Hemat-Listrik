import { ArrowRight, ShoppingBag } from 'lucide-react';
import { HERO_IMAGE, HERO_IMPACT_METRICS } from '../data/ecovoltData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column Hero Split with Equal-Height Alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#065F46] mb-4 flex items-center gap-2">
              <span>Transisi Energi Bersih Rumah Tangga</span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span className="text-slate-600">Indonesia</span>
            </p>

            <h1
              className="font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
            >
              Pangkas Tagihan Listrik, Bangun Rumah{' '}
              <span className="text-[#065F46]">Ramah Lingkungan</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch]">
              Beralih ke kebiasaan hemat daya, perangkat rumah pintar, dan panel surya
              atap yang dirancang untuk iklim tropis Indonesia. Transparan dari
              simulasi penghematan hingga instalasi.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('tips-hemat')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#065F46] hover:bg-[#10B981] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <span>Pelajari Tips</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('produk')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#065F46] bg-white hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Lihat Produk</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
              <span>Standar efisiensi SKEM &amp; IEC</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Simulasi berbasis tarif listrik rumah tangga RI</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Konsultasi teknis gratis</span>
            </div>
          </div>

          {/* Right Architectural Solar Home Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-[0_18px_40px_-24px_rgba(6,95,70,0.28)] min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Rumah pintar modern tropis Indonesia dengan panel surya atap monokristalin di sore hari"
                fallbackTitle="Hunian Cerdas Bertenaga Surya"
                className="w-full h-full object-cover"
              />
              {/* Measured bottom contrast scrim for crisp architectural caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-6 sm:p-7 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-amber-300 tracking-wide">
                    Integrasi PLTS Atap &amp; Smart Home
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white mt-1">
                    Produksi listrik bersih mandiri langsung dari atap hunian Anda
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('kalkulator')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-[#F59E0B] hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Hitung Potensi
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Impact Strip Below Hero Split */}
        <div className="mt-12 lg:mt-16 bg-white rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/70">
          {HERO_IMPACT_METRICS.map((item) => (
            <div key={item.label} className="p-6 sm:p-7">
              <p className="font-mono text-2xl sm:text-[1.65rem] font-semibold text-[#065F46] tabular-nums tracking-tight">
                {item.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">{item.label}</p>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
