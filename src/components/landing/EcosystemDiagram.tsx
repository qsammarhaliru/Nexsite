import React from 'react';
import { Building2, PackageCheck, Store, ShieldCheck, Scale, FileSpreadsheet, ArrowRightLeft } from 'lucide-react';

export const EcosystemDiagram: React.FC = () => {
  return (
    <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 relative overflow-hidden my-8 shadow-xl">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="text-center max-w-xl mx-auto mb-8">
        <span className="text-orange-400 font-extrabold text-xs uppercase tracking-widest bg-orange-950/60 border border-orange-800/60 px-3 py-1 rounded-full">
          CONNECTED ARCHITECTURE
        </span>
        <h3 className="text-xl sm:text-2xl font-bold mt-3 text-white">
          Nigeria's Digital Construction Ecosystem
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          One unified platform eliminating price opacity and connecting key industry stakeholders.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative z-10">
        {/* Left Stakeholders */}
        <div className="space-y-4">
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700/80 p-4 rounded-xl flex items-center space-x-3 hover:border-blue-500 transition-all">
            <div className="w-10 h-10 rounded-lg bg-blue-900/60 text-blue-400 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Quantity Surveyors (NIQS)</h4>
              <p className="text-[11px] text-slate-400">Benchmark BOQs & Audit Cost Estimates with real daily prices.</p>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur border border-slate-700/80 p-4 rounded-xl flex items-center space-x-3 hover:border-blue-500 transition-all">
            <div className="w-10 h-10 rounded-lg bg-emerald-900/60 text-emerald-400 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Contractors & Developers</h4>
              <p className="text-[11px] text-slate-400">Request multi-supplier RFQs and compare unit prices in 1 click.</p>
            </div>
          </div>
        </div>

        {/* Center Platform Engine */}
        <div className="bg-gradient-to-b from-blue-900/60 to-blue-950/80 border-2 border-blue-500/50 p-6 rounded-2xl text-center shadow-2xl space-y-3 relative group">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/40 group-hover:scale-105 transition-transform">
            <Building2 className="w-8 h-8" />
          </div>
          <div className="font-black text-lg text-white tracking-tight">
            BUILD<span className="text-orange-500">INTEL</span> ENGINE
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Standardized Master Catalogue, Regional Price Analytics, Verification Badges & RFQ Matching
          </p>
          <div className="flex items-center justify-center space-x-2 text-[10px] font-bold text-orange-400 bg-orange-950/60 py-1 px-3 rounded-full border border-orange-800/40">
            <ArrowRightLeft className="w-3 h-3" />
            <span>36 States Live Data Stream</span>
          </div>
        </div>

        {/* Right Stakeholders */}
        <div className="space-y-4">
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700/80 p-4 rounded-xl flex items-center space-x-3 hover:border-orange-500 transition-all">
            <div className="w-10 h-10 rounded-lg bg-orange-900/60 text-orange-400 flex items-center justify-center shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Verified Material Suppliers</h4>
              <p className="text-[11px] text-slate-400">Maintain digital storefronts & respond to nationwide RFQs.</p>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur border border-slate-700/80 p-4 rounded-xl flex items-center space-x-3 hover:border-orange-500 transition-all">
            <div className="w-10 h-10 rounded-lg bg-purple-900/60 text-purple-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Manufacturers & Regulators</h4>
              <p className="text-[11px] text-slate-400">Track market distribution, price trends & NIS standard compliance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
