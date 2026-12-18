import React from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  FileScan,
  GitCompare,
  Languages,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import type { ScreenId } from './types';

interface LandingPageProps {
  onStart: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const SERVICES = [
  {
    icon: FileScan,
    title: 'OCR & quality review',
    description: 'Extract visible text and identify blur, contrast, brightness, or resolution issues.',
    screen: 'analysis' as ScreenId,
  },
  {
    icon: GitCompare,
    title: 'Field comparison',
    description: 'Compare names, dates, and document numbers across uploaded files.',
    screen: 'compare' as ScreenId,
  },
  {
    icon: ClipboardCheck,
    title: 'Readiness checklist',
    description: 'See missing categories and an explainable prototype readiness score.',
    screen: 'readiness' as ScreenId,
  },
  {
    icon: Languages,
    title: 'Guidance assistant',
    description: 'Get grounded next-step guidance in English, Urdu, or Roman Urdu.',
    screen: 'guidance' as ScreenId,
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, onNavigate }) => {
  return (
    <div className="overflow-hidden">
      <section className="hero-grid relative">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 items-center gap-12 min-h-[650px]">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-[#167B38] font-bold text-xs uppercase tracking-[0.18em] mb-5">
              <span className="w-8 h-0.5 bg-[#F5BB18]" /> Smart document assistance
            </div>
            <p className="text-2xl sm:text-3xl font-light text-[#323232] mb-1">Your digital one-window for</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#167B38] tracking-[-0.04em] leading-[1.02]">
              Document<br />pre-checking
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl">
              Upload synthetic documents, review OCR and scan quality, compare important fields, and prepare a clearer application package before human review.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={onStart} className="hero-btn-yellow">
                Start checking
                <span className="hero-btn-icon"><ArrowRight className="w-5 h-5" /></span>
              </button>
              <button type="button" onClick={() => onNavigate('dashboard')} className="hero-btn-muted">
                View dashboard
                <span className="hero-btn-icon-muted"><ClipboardCheck className="w-5 h-5" /></span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#167B38]" /> Local storage</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#167B38]" /> Explainable checks</span>
              <span className="inline-flex items-center gap-1.5"><Languages className="w-4 h-4 text-[#167B38]" /> Multilingual help</span>
            </div>
          </div>

          <div className="relative min-h-[460px] flex items-center justify-center">
            <div className="hero-yellow-orb" />
            <div className="document-stage">
              <div className="document-sheet document-sheet-back" />
              <div className="document-sheet document-sheet-main">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 rounded-lg bg-[#167B38] text-white flex items-center justify-center"><FileScan className="w-5 h-5" /></span>
                    <div><div className="h-2.5 w-24 bg-[#272E26]/80 rounded" /><div className="h-2 w-16 bg-[#838E91]/30 rounded mt-2" /></div>
                  </div>
                  <span className="text-[10px] font-bold text-[#167B38] bg-[#167B38]/10 px-2 py-1 rounded-full">ANALYSED</span>
                </div>
                <div className="space-y-4">
                  {['Full name', 'Date of birth', 'Document number'].map((label, index) => (
                    <div key={label}>
                      <div className="text-[10px] text-[#838E91] mb-1">{label}</div>
                      <div className="h-9 rounded-lg bg-[#F3F7F4] border border-[#167B38]/10 flex items-center px-3">
                        <div className={`h-2 rounded bg-[#272E26]/20 ${index === 2 ? 'w-2/3' : 'w-1/2'}`} />
                        <CheckCircle2 className="w-4 h-4 text-[#167B38] ml-auto" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                  <div className="h-full w-[86%] bg-[#167B38] rounded-full" />
                </div>
                <div className="mt-2 flex justify-between text-[10px]"><span className="text-[#838E91]">Prototype readiness</span><strong className="text-[#167B38]">86%</strong></div>
              </div>
              <div className="floating-check-card">
                <span className="w-10 h-10 rounded-full bg-[#F5BB18] flex items-center justify-center"><Sparkles className="w-5 h-5" /></span>
                <div><div className="text-xs font-bold text-[#272E26]">Ready to review</div><div className="text-[10px] text-[#838E91]">3 fields matched</div></div>
              </div>
              <div className="floating-ai-card">
                <Bot className="w-5 h-5 text-white" />
                <span>AI guidance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-5 pb-12">
        <div className="max-w-5xl mx-auto px-4">
          <button type="button" onClick={onStart} className="w-full bg-white rounded-2xl p-3 shadow-[0_20px_50px_rgba(13,107,57,0.14)] border border-black/5 flex items-center gap-3 text-left group">
            <span className="w-12 h-12 rounded-xl bg-[#F3F7F4] flex items-center justify-center text-[#167B38]"><Search className="w-5 h-5" /></span>
            <span className="flex-1">
              <span className="block text-sm font-semibold text-[#272E26]">What would you like to check today?</span>
              <span className="block text-xs text-[#838E91] mt-0.5">Start a general, university admission, or travel document package</span>
            </span>
            <span className="w-12 h-12 rounded-xl bg-[#F5BB18] flex items-center justify-center group-hover:bg-[#E5B00A] transition-colors"><ArrowRight className="w-5 h-5" /></span>
          </button>
        </div>
      </section>
      <section className="bg-[#FAFAFA] py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
            <div>
              <div className="section-kicker">Explore available tools</div>
              <h2 className="section-heading">One window, <span>all checks</span></h2>
              <p className="text-[#838E91] max-w-xl mt-3">Move through the complete document pre-checking workflow without leaving the application.</p>
            </div>
            <button type="button" onClick={() => onNavigate('dashboard')} className="inline-flex items-center gap-2 text-sm font-semibold text-[#167B38] hover:text-[#0D6B39]">
              View all activity <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <button key={service.title} type="button" onClick={() => onNavigate(service.screen)} className="service-card group text-left">
                  <span className="service-card-blob" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between">
                      <span className="w-12 h-12 rounded-xl bg-[#F3F7F4] text-[#167B38] flex items-center justify-center group-hover:bg-white/15 group-hover:text-white transition-colors"><Icon className="w-6 h-6" /></span>
                      <span className="text-xs font-bold text-[#838E91] group-hover:text-white/60">0{index + 1}</span>
                    </div>
                    <h3 className="font-bold text-[#167B38] text-lg mt-7 group-hover:text-white transition-colors">{service.title}</h3>
                    <p className="text-sm text-[#6B7280] mt-2 leading-relaxed group-hover:text-white/75 transition-colors">{service.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="section-kicker">Easy and transparent</div>
            <h2 className="section-heading">How it <span>works</span></h2>
          </div>
          <div className="mt-14 grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[12%] right-[12%] border-t-2 border-dashed border-[#167B38]/20" />
            {[
              { icon: Upload, title: 'Upload samples', text: 'Choose synthetic JPG, PNG, or PDF files.' },
              { icon: FileScan, title: 'Run analysis', text: 'Review OCR, quality, and classification.' },
              { icon: GitCompare, title: 'Check consistency', text: 'Compare key values across documents.' },
              { icon: ClipboardCheck, title: 'Get guidance', text: 'Review readiness and download a report.' },
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative text-center">
                  <div className="step-icon-circle"><Icon className="w-7 h-7" /></div>
                  <div className="text-[10px] font-bold tracking-widest text-[#F5BB18] mt-5">STEP 0{index + 1}</div>
                  <h3 className="font-bold text-[#272E26] mt-1">{step.title}</h3>
                  <p className="text-sm text-[#838E91] mt-2 max-w-[220px] mx-auto">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-20">
        <div className="rounded-[28px] bg-[#0D6B39] text-white p-8 lg:p-12 relative overflow-hidden">
          <div className="cta-orb" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-[#F5BB18] text-xs font-bold uppercase tracking-[0.18em]">Academic prototype</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold mt-3">Prepare documents with more confidence.</h2>
              <p className="text-white/70 mt-3 leading-relaxed">Use fictional samples to explore the workflow. The system does not access government data and cannot verify identity or legal authenticity.</p>
            </div>
            <button type="button" onClick={onStart} className="hero-btn-yellow shrink-0">Start a new check <span className="hero-btn-icon"><ArrowRight className="w-5 h-5" /></span></button>
          </div>
        </div>
      </section>
    </div>
  );
};