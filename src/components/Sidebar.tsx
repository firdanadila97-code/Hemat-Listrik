import { useState } from 'react';
import {
  Zap,
  Home,
  Lightbulb,
  Sun,
  ShoppingBag,
  Calculator,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenChat: () => void;
  isChatOpen: boolean;
}

const NAV_LINKS = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'tips-hemat', label: 'Tips Hemat', icon: Lightbulb },
  { id: 'energi-terbarukan', label: 'Energi Terbarukan', icon: Sun },
  { id: 'kalkulator', label: 'Kalkulator', icon: Calculator },
  { id: 'produk', label: 'Produk', icon: ShoppingBag },
];

export function Sidebar({
  activeSection,
  collapsed,
  onToggleCollapse,
  onNavigate,
  onOpenChat,
  isChatOpen,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Mobile / Tablet Compact Top Bar (below lg) */}
      <div className="lg:hidden sticky top-0 z-40 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Buka menu sidebar"
            className="w-10 h-10 -ml-1.5 rounded-xl inline-flex items-center justify-center text-slate-700 hover:bg-emerald-50 hover:text-[#065F46] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>

          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('beranda');
            }}
            className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-[#065F46] whitespace-nowrap truncate"
          >
            <span className="w-7 h-7 rounded-lg bg-[#065F46] flex items-center justify-center shrink-0">
              <Zap className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
            </span>
            <span>EcoVolt Indonesia</span>
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenChat}
          aria-label="Buka asisten chatbot EcoBot"
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#10B981] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
          <span>EcoBot</span>
        </button>
      </div>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi sidebar EcoVolt Indonesia"
        >
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col justify-between border-r border-slate-200 shadow-2xl z-10">
            <div>
              {/* Drawer Brand Header */}
              <div className="h-16 px-5 border-b border-slate-200/80 flex items-center justify-between gap-3">
                <a
                  href="#beranda"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('beranda');
                  }}
                  className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#065F46] whitespace-nowrap"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#065F46] flex items-center justify-center shrink-0">
                    <Zap
                      className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
                      aria-hidden="true"
                    />
                  </span>
                  <span>EcoVolt Indonesia</span>
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Tutup sidebar"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Nav List */}
              <nav aria-label="Menu utama seluler" className="p-4 space-y-1.5">
                {NAV_LINKS.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.id);
                      }}
                      className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-emerald-50 text-[#065F46] font-semibold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#065F46]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#10B981]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-4 border-t border-slate-200/80 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenChat();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#065F46] bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                <span>Tanya EcoBot AI</span>
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('kalkulator')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#10B981] rounded-xl transition-colors cursor-pointer"
              >
                <span>Mulai Hemat</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Fixed Left Sidebar (lg and above) */}
      <aside
        aria-label="Navigasi sidebar utama"
        className={`hidden lg:flex fixed inset-y-0 left-0 z-40 flex-col justify-between bg-white border-r border-slate-200/80 transition-[width] duration-200 ease-out ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div>
          {/* Brand & Collapse Row */}
          <div
            className={`h-16 border-b border-slate-200/70 flex items-center ${
              collapsed ? 'justify-center px-2' : 'justify-between px-5'
            }`}
          >
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('beranda');
              }}
              title="EcoVolt Indonesia"
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#065F46] whitespace-nowrap overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
            >
              <span className="w-9 h-9 rounded-xl bg-[#065F46] text-white flex items-center justify-center shrink-0">
                <Zap
                  className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
                  aria-hidden="true"
                />
              </span>
              {!collapsed && <span>EcoVolt Indonesia</span>}
            </a>

            {!collapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Ciutkan sidebar"
                title="Ciutkan sidebar"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#065F46] hover:bg-emerald-50 transition-colors shrink-0 cursor-pointer"
              >
                <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Expand button when collapsed */}
          {collapsed && (
            <div className="pt-3 flex justify-center">
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Bentangkan sidebar"
                title="Bentangkan sidebar"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-[#065F46] hover:bg-emerald-50 transition-colors cursor-pointer"
              >
                <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Vertical Navigation Links */}
          <nav
            aria-label="Navigasi bagian halaman"
            className={`mt-4 space-y-1.5 ${collapsed ? 'px-3' : 'px-4'}`}
          >
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  title={collapsed ? link.label : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`group flex items-center rounded-xl text-sm font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    collapsed
                      ? 'justify-center w-14 h-11 mx-auto'
                      : 'gap-3 px-3.5 py-2.5'
                  } ${
                    isActive
                      ? 'bg-emerald-50 text-[#065F46] font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#065F46]'
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#10B981]'
                        : 'text-slate-400 group-hover:text-[#065F46]'
                    }`}
                    aria-hidden="true"
                  />
                  {!collapsed && <span className="truncate">{link.label}</span>}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions: EcoBot Trigger & Primary CTA */}
        <div
          className={`border-t border-slate-200/70 space-y-2.5 ${
            collapsed ? 'p-3' : 'p-4'
          }`}
        >
          <button
            type="button"
            onClick={onOpenChat}
            title={collapsed ? 'Buka Chatbot EcoBot' : undefined}
            aria-pressed={isChatOpen}
            className={`w-full inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
              collapsed ? 'h-11' : 'gap-2 px-4 py-2.5'
            } ${
              isChatOpen
                ? 'bg-emerald-50 text-[#065F46] border border-[#10B981]'
                : 'bg-[#F9FAFB] text-slate-700 border border-slate-200 hover:border-emerald-300 hover:text-[#065F46]'
            }`}
          >
            <MessageSquare
              className="w-4 h-4 text-[#10B981] shrink-0"
              aria-hidden="true"
            />
            {!collapsed && <span>Tanya EcoBot</span>}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('kalkulator')}
            title={collapsed ? 'Mulai Hemat' : undefined}
            className={`w-full inline-flex items-center justify-center rounded-xl text-sm font-semibold text-white bg-[#065F46] hover:bg-[#10B981] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
              collapsed ? 'h-11' : 'gap-2 px-4 py-2.5'
            }`}
          >
            {collapsed ? (
              <Calculator className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
            ) : (
              <>
                <span>Mulai Hemat</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
