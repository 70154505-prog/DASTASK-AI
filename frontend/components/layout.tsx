import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  Compass,
  FileCheck2,
  FileSearch,
  FileText,
  GitCompare,
  Home,
  Info,
  LayoutDashboard,
  Menu,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { ScreenId, SessionSummary } from '../types';

interface LayoutProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  activeSession: SessionSummary | null;
  onDeleteSession: () => void;
  backendConnected: boolean | null;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'landing', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'upload', label: 'Upload', icon: Upload },
  { id: 'analysis', label: 'Analysis', icon: FileSearch },
  { id: 'compare', label: 'Compare', icon: GitCompare },
  { id: 'readiness', label: 'Readiness', icon: CheckSquare },
  { id: 'guidance', label: 'AI Guidance', icon: Compass },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'about', label: 'Privacy', icon: Info },
];

export const Layout: React.FC<LayoutProps> = ({
  activeScreen,
  onNavigate,
  activeSession,
  onDeleteSession,
  backendConnected,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (screen: ScreenId) => {
    onNavigate(screen);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#272E26]">
      <div className="bg-[#0D6B39] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-[#F5BB18]" />
            <span><strong>Academic prototype:</strong> not an official government or NADRA service.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-white/75">Use synthetic documents only</span>
            {backendConnected === true && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F5BB18]" /> API connected
              </span>
            )}
            {backendConnected === false && (
              <span className="inline-flex items-center gap-1.5 text-amber-200">
                <AlertTriangle className="w-3.5 h-3.5" /> API offline
              </span>
            )}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-lg border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-[76px] flex items-center justify-between gap-5">
          <button type="button" onClick={() => navigate('landing')} className="flex items-center gap-3 text-left group shrink-0">
            <span className="brand-mark" aria-hidden="true"><FileCheck2 className="w-6 h-6" /></span>
            <span>
              <span className="block text-xl font-extrabold leading-none text-[#0D6B39] tracking-tight">DASTAK <span className="text-[#F5BB18]">AI</span></span>
              <span className="block text-[10px] text-[#838E91] mt-1 uppercase tracking-[0.16em]">Document facilitation</span>
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
            {NAV_ITEMS.slice(0, 7).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`nav-link ${activeScreen === item.id ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button type="button" onClick={() => navigate('reports')} className="btn-outline-brand">Reports</button>
            <button type="button" onClick={() => navigate('upload')} className="btn-yellow-brand">
              Start checking <Upload className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="xl:hidden w-10 h-10 rounded-lg border border-[#167B38]/20 text-[#167B38] flex items-center justify-center"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile navigation" className="xl:hidden border-t border-black/5 bg-white px-4 py-3 grid sm:grid-cols-3 gap-2 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-left ${
                    activeScreen === item.id ? 'bg-[#167B38] text-white' : 'text-[#474A4E] hover:bg-[#F3F7F4]'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {activeSession && (
        <div className="bg-[#F3F7F4] border-b border-[#167B38]/10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-[#838E91]">Active session</span>{' '}
              <strong className="text-[#0D6B39]">{activeSession.application_type}</strong>{' '}
              <span className="font-mono text-[#838E91]">#{activeSession.id.slice(0, 8)}</span>
            </div>
            <button type="button" onClick={onDeleteSession} className="inline-flex items-center gap-1.5 text-rose-700 hover:text-rose-900 font-semibold">
              <Trash2 className="w-3.5 h-3.5" /> Delete session
            </button>
          </div>
        </div>
      )}

      <main className={`flex-1 w-full ${activeScreen === 'landing' ? '' : 'bg-[#F9FAF9]'}`}>
        <div className={activeScreen === 'landing' ? '' : 'max-w-7xl mx-auto px-4 lg:px-8 py-8'}>
          {children}
        </div>
      </main>
      <footer className="bg-[#0D6B39] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 grid md:grid-cols-[1.5fr_1fr_1fr] gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="brand-mark brand-mark-footer"><FileCheck2 className="w-6 h-6" /></span>
              <span className="text-xl font-extrabold">DASTAK <span className="text-[#F5BB18]">AI</span></span>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              A local academic document pre-checking prototype for clearer scans, consistent fields, readiness guidance, and downloadable reports.
            </p>
          </div>
          <div>
            <h2 className="font-bold mb-3">Quick links</h2>
            <div className="grid grid-cols-2 gap-2 text-sm text-white/70">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <button key={item.id} type="button" onClick={() => navigate(item.id)} className="text-left hover:text-[#F5BB18] transition-colors">
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-bold mb-3">Prototype notice</h2>
            <p className="text-sm text-white/70 leading-relaxed">
              No connection to government databases. Results are review aids and never legal or identity verification decisions.
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/55">
          © 2026 DASTAK AI Academic Prototype • Synthetic data only
        </div>
      </footer>
    </div>
  );
};