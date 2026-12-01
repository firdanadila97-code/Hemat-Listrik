import { useState } from 'react';
import { Zap, Mail, CheckCircle2, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setStatus('error');
      setFeedback('Masukkan alamat email yang valid agar kami bisa mengirim panduan hijau.');
      return;
    }

    setStatus('success');
    setFeedback(
      `Terima kasih! Panduan mingguan hemat energi telah didaftarkan untuk ${trimmed}.`
    );
    setEmail('');
  };

  return (
    <footer className="bg-[#064E3B] text-emerald-50 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Environmental Mission */}
          <div className="lg:col-span-4">
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
              }}
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <span className="w-8 h-8 rounded-lg bg-emerald-900 border border-emerald-700 flex items-center justify-center">
                <Zap className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
              </span>
              <span>EcoVolt Indonesia</span>
            </a>

            <p className="mt-4 text-sm text-emerald-100/85 leading-relaxed max-w-sm">
              Misi kami mempercepat adopsi gaya hidup hemat energi dan teknologi hijau
              yang terjangkau bagi keluarga Indonesia — menekan biaya tagihan bulanan
              sekaligus menjaga kualitas udara untuk generasi mendatang.
            </p>

            <p className="mt-5 text-xs text-emerald-200/75">
              Jakarta · Bandung · Surabaya · Denpasar
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white tracking-wide">Tautan Cepat</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              {[
                { id: 'beranda', label: 'Beranda' },
                { id: 'tips-hemat', label: 'Tips Hemat Listrik' },
                { id: 'energi-terbarukan', label: 'Energi Surya & Angin' },
                { id: 'kalkulator', label: 'Kalkulator Penghematan' },
                { id: 'produk', label: 'Katalog Produk Hijau' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscription Form */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-bold text-white tracking-wide">
              Newsletter Tips Hijau Mingguan
            </h3>
            <p className="mt-3 text-sm text-emerald-100/85 leading-relaxed">
              Dapatkan panduan praktis efisiensi daya rumah tangga, pembaruan regulasi
              PLTS atap, dan promo perangkat hemat energi langsung ke kotak masuk Anda.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="mt-5">
              <label htmlFor="newsletter-email" className="sr-only">
                Alamat email untuk newsletter tips hijau
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail
                    className="w-4 h-4 text-emerald-300/70 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="nama@email.com"
                    className="w-full pl-10 pr-4 py-3 text-sm bg-emerald-950/60 border border-emerald-700/80 focus:border-[#10B981] focus:ring-2 focus:ring-emerald-400/20 text-white placeholder:text-emerald-200/50 rounded-xl outline-none transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-[#F59E0B] hover:bg-amber-400 active:scale-[0.98] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <span>Berlangganan</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {status === 'error' && (
                <p role="alert" className="mt-2.5 text-xs text-amber-300">
                  {feedback}
                </p>
              )}

              {status === 'success' && (
                <p
                  role="status"
                  className="mt-2.5 text-xs text-emerald-200 flex items-start gap-2"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>© 2026 EcoVolt Indonesia. Seluruh hak cipta dilindungi.</p>
          <p>Energi bersih dimulai dari keputusan cerdas di rumah Anda.</p>
        </div>
      </div>
    </footer>
  );
}
