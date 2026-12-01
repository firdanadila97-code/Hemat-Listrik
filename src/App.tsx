import { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { HeroSection } from './components/HeroSection';
import { TipsSection } from './components/TipsSection';
import { RenewableSection } from './components/RenewableSection';
import { SavingsCalculator } from './components/SavingsCalculator';
import { ProductCatalog } from './components/ProductCatalog';
import { Footer } from './components/Footer';
import { EcoChatbot } from './components/EcoChatbot';

const SECTION_IDS = [
  'beranda',
  'tips-hemat',
  'energi-terbarukan',
  'kalkulator',
  'produk',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= 1024;
  });
  const [selectedTipIds, setSelectedTipIds] = useState<string[]>([
    'standby-power',
    'ac-temperature',
  ]);

  const handleNavigate = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleToggleTip = useCallback((tipId: string) => {
    setSelectedTipIds((prev) =>
      prev.includes(tipId) ? prev.filter((id) => id !== tipId) : [...prev, tipId]
    );
  }, []);

  // Track currently visible section for sidebar active indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900">
      <Sidebar
        activeSection={activeSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onNavigate={handleNavigate}
        onOpenChat={() => setIsChatOpen(true)}
        isChatOpen={isChatOpen}
      />

      <div
        className={`min-h-screen flex flex-col transition-[padding] duration-200 ease-out ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <main className="flex-1">
          <HeroSection onNavigate={handleNavigate} />

          <TipsSection
            selectedTipIds={selectedTipIds}
            onToggleTip={handleToggleTip}
            onGoToCalculator={() => handleNavigate('kalkulator')}
          />

          <RenewableSection onNavigate={handleNavigate} />

          <SavingsCalculator
            selectedTipIds={selectedTipIds}
            onNavigateToProducts={() => handleNavigate('produk')}
          />

          <ProductCatalog />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      <EcoChatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((prev) => !prev)}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
}
