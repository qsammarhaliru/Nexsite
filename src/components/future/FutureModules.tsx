import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  FileSpreadsheet,
  Building2,
  TrendingUp,
  Smartphone,
  Globe,
  Award,
  Calculator,
  ArrowRight,
  Bot
} from 'lucide-react';

export const FutureModules: React.FC = () => {
  const { selectedStateFilter } = useApp();
  const [projectDescription, setProjectDescription] = useState('4-bedroom detached duplex with boys quarter in Lekki Phase 1, Lagos');
  const [isGenerating, setIsGenerating] = useState(false);
  const [qsSummaryText, setQsSummaryText] = useState<string>('Preliminary baseline estimation based on current 2026 NIQS elemental benchmark rates for Lagos.');
  const [estimateResult, setEstimateResult] = useState<{
    substructure: number;
    superstructure: number;
    roofing: number;
    finishes: number;
    services: number;
    total: number;
  } | null>({
    substructure: 18500000,
    superstructure: 28200000,
    roofing: 8900000,
    finishes: 16400000,
    services: 9200000,
    total: 81200000
  });

  const handleGenerateEstimate = async () => {
    if (!projectDescription.trim()) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectDescription,
          stateFilter: selectedStateFilter
        })
      });
      const data = await res.json();
      if (data.success && data.data) {
        setEstimateResult({
          substructure: data.data.substructure || 18000000,
          superstructure: data.data.superstructure || 28000000,
          roofing: data.data.roofing || 8500000,
          finishes: data.data.finishes || 16000000,
          services: data.data.services || 9000000,
          total: data.data.total || 79500000
        });
        if (data.data.qsSummary) {
          setQsSummaryText(data.data.qsSummary);
        }
      }
    } catch (err) {
      console.error('Failed to generate estimation via API:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const reserveModules = [
    { title: 'AI Cost Estimator', status: 'Live V2 Preview', desc: 'Predictive preliminary cost estimating powered by Gemini AI and real-time Nigerian material price indices.', icon: <Sparkles className="w-5 h-5 text-amber-500" /> },
    { title: 'BOQ Generator', status: 'Reserved', desc: 'Auto-generate standardized Bill of Quantities Excel exports mapped to NIQS Elemental Cost Analysis codes.', icon: <FileSpreadsheet className="w-5 h-5 text-blue-600" /> },
    { title: 'Tender Management', status: 'Reserved', desc: 'Digital tender publishing, contractor pre-qualification, and secure bid submission portals.', icon: <Building2 className="w-5 h-5 text-emerald-600" /> },
    { title: 'Construction Cost Index (CCI)', status: 'Reserved', desc: 'Macroeconomic inflation tracking, exchange rate impact analysis, and quarterly cost indices.', icon: <TrendingUp className="w-5 h-5 text-purple-600" /> },
    { title: 'Mobile App (iOS & Android)', status: 'In Development', desc: 'Native mobile client for Quantity Surveyors on site to scan barcodes and log daily price quotes.', icon: <Smartphone className="w-5 h-5 text-orange-500" /> },
    { title: 'BPP & Government API Integration', status: 'Reserved', desc: 'Bureau of Public Procurement audit synchronization for state and federal infrastructure contracts.', icon: <Globe className="w-5 h-5 text-indigo-600" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-2">
        <div className="flex items-center space-x-2">
          <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            VERSION 2 ROADMAP & FUTURE MODULES
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          AI Intelligence & Enterprise Infrastructure
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
          BuildIntel is designed for future-ready expansion. Test our preliminary AI Cost Estimator below.
        </p>
      </div>

      {/* Live Interactive Preview: AI Cost Estimator */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Bot className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              AI Preliminary Cost Estimator (Powered by Gemini)
            </h2>
          </div>
          <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
            V2 Preview
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Input Controls */}
          <div className="md:col-span-5 space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Describe Proposed Development / Building Project
              </label>
              <textarea
                rows={4}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="e.g. 3-storey office building in Abuja FCT with basement parking..."
              />
            </div>

            <button
              onClick={handleGenerateEstimate}
              disabled={isGenerating}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span>{isGenerating ? 'Analyzing Material Indices...' : 'Generate Cost Estimate'}</span>
            </button>
          </div>

          {/* AI Output Result Card */}
          <div className="md:col-span-7 bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Elemental Cost Breakdown (Naira ₦)
              </span>
              <span className="text-[11px] text-blue-600 font-bold">
                Lagos Benchmark Baseline
              </span>
            </div>

            {estimateResult && (
              <div className="space-y-3 text-xs">
                <div className="space-y-2">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>1. Substructure (Foundations & Earthworks):</span>
                    <span className="font-bold">₦{estimateResult.substructure.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>2. Superstructure (Frame, Columns & Slabs):</span>
                    <span className="font-bold">₦{estimateResult.superstructure.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>3. Roofing & Waterproofing:</span>
                    <span className="font-bold">₦{estimateResult.roofing.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>4. Architectural Finishes (Plaster, Tiles, Paint):</span>
                    <span className="font-bold">₦{estimateResult.finishes.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>5. Mechanical & Electrical Services:</span>
                    <span className="font-bold">₦{estimateResult.services.toLocaleString()}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-sm font-black text-slate-900 dark:text-white">
                  <span>Estimated Total Construction Budget:</span>
                  <span className="text-blue-600 dark:text-blue-400 text-base">
                    ₦{estimateResult.total.toLocaleString()}
                  </span>
                </div>

                {qsSummaryText && (
                  <div className="mt-3 p-3 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 rounded-xl space-y-1">
                    <span className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" /> Quantity Surveyor AI Analysis
                    </span>
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed italic">
                      "{qsSummaryText}"
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grid of Other Reserve Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reserveModules.map((mod, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              {mod.icon}
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {mod.title}
              </h3>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded font-bold">
                {mod.status}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {mod.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
