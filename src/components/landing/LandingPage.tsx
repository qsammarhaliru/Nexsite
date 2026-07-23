import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EcosystemDiagram } from './EcosystemDiagram';
import { Footer } from '../common/Footer';
import {
  Search,
  TrendingUp,
  ShieldCheck,
  Building2,
  Package,
  FileText,
  Store,
  Users,
  CheckCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Award,
  BarChart3,
  Globe,
  Sparkles,
  Zap,
  Lock,
  Layers
} from 'lucide-react';

interface LandingPageProps {
  onOpenAuthModal: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenAuthModal }) => {
  const { setActiveModule, materials, setSelectedMaterial } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredQuickSearch = materials.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const corePrinciples = [
    { title: 'Trust First', desc: 'Verified supplier storefronts backed by CAC and physical yard inspections.', icon: <ShieldCheck className="w-5 h-5 text-blue-600" /> },
    { title: 'Simplicity', desc: 'No complex procurement bloat — instant prices and 1-click RFQ requests.', icon: <Zap className="w-5 h-5 text-orange-500" /> },
    { title: 'Intelligence', desc: 'Historical price trend tracking across Lagos, Abuja, Kano, and 33 other states.', icon: <BarChart3 className="w-5 h-5 text-emerald-600" /> },
    { title: 'Transparency', desc: 'Eliminate price gouging with real-time market averages and range visibility.', icon: <Globe className="w-5 h-5 text-purple-600" /> },
  ];

  const statistics = [
    { value: '500+', label: 'Verified Suppliers', sub: 'Audited CAC & Yard Locations' },
    { value: '12,000+', label: 'Daily Price Points', sub: '36 States & FCT Coverage' },
    { value: '₦45 Billion+', label: 'Quotations Processed', sub: 'Across 1,200+ Projects' },
    { value: '100%', label: 'NIQS Standard Spec', sub: 'Standardized Material Codes' },
  ];

  const faqs = [
    {
      q: 'What is BuildIntel and how does it help Quantity Surveyors?',
      a: 'BuildIntel is Nigeria’s Digital Construction Intelligence Platform. It provides Quantity Surveyors (NIQS members), Cost Consultants, and Estimators with reliable daily material price benchmarks across all 36 States and FCT. Instead of making dozens of phone calls to suppliers every morning, QS professionals use BuildIntel to verify real-time market prices, generate bill of quantities (BOQ) estimates, and run side-by-side RFQ price comparisons.'
    },
    {
      q: 'How does BuildIntel verify suppliers on the platform?',
      a: 'Every supplier on BuildIntel undergoes a multi-tier verification process: (1) Business registration validation with the Corporate Affairs Commission (CAC), (2) Physical or satellite confirmation of warehouse/yard address, and (3) Verification of authorized distribution credentials from major manufacturers like Dangote, BUA, Lafarge, and Coleman Cables.'
    },
    {
      q: 'Can suppliers create new materials in the catalogue?',
      a: 'No. To maintain strict standard classification across Nigeria, BuildIntel owns and maintains the Master Catalogue. Suppliers simply locate existing standardized materials (e.g. 50kg Dangote Cement 42.5N, 12mm High Yield TMT Steel) and update their specific price, stock status, delivery timeframe, and minimum order quantity.'
    },
    {
      q: 'Is BuildIntel free to use for Quantity Surveyors and Contractors?',
      a: 'Yes! Quantity Surveyors, Contractors, Developers, and Clients can browse material market prices, search the supplier directory, and submit RFQs completely free of charge.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 border-b border-slate-200/80 dark:border-slate-800">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-blue-500/10 to-orange-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Pill Tagline */}
            <div className="inline-flex items-center space-x-2 bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-blue-200 dark:border-blue-800 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>NIGERIA'S DIGITAL CONSTRUCTION INTELLIGENCE PLATFORM</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Powering Nigeria's <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-orange-500 bg-clip-text text-transparent">
                Construction Industry
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              BuildIntel connects Quantity Surveyors, Verified Suppliers, Contractors, and Developers through trusted daily material prices, standardized master catalogues, and digital RFQs.
            </p>

            {/* Live Search Interactive Bar */}
            <div className="relative max-w-2xl mx-auto pt-2">
              <div className="flex items-center bg-white dark:bg-slate-900 rounded-2xl p-2 shadow-xl border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  placeholder="Search 50kg Dangote Cement, 12mm TMT Steel, Sharp Sand, Granite..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 bg-transparent text-sm focus:outline-none text-slate-900 dark:text-white placeholder-slate-400"
                />
                <button
                  onClick={() => setActiveModule('materials')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-3 rounded-xl transition-colors shrink-0 shadow-md shadow-blue-500/20"
                >
                  Explore Prices
                </button>
              </div>

              {/* Quick Search Dropdown Preview */}
              {searchQuery.trim().length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 text-left max-h-72 overflow-y-auto">
                  {filteredQuickSearch.length > 0 ? (
                    filteredQuickSearch.map((mat) => (
                      <div
                        key={mat.id}
                        onClick={() => {
                          setSelectedMaterial(mat);
                          setActiveModule('materials');
                        }}
                        className="px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer flex items-center justify-between border-b border-slate-100 dark:border-slate-800 last:border-0"
                      >
                        <div>
                          <div className="font-bold text-xs text-slate-900 dark:text-white">
                            {mat.name}
                          </div>
                          <div className="text-[11px] text-slate-500">{mat.category} • {mat.unit}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-extrabold text-xs text-blue-600 dark:text-blue-400">
                            ₦{mat.standardPriceNaira.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-emerald-600 font-semibold">
                            {mat.verifiedSupplierCount} Verified Suppliers
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-xs text-slate-500 text-center">
                      No materials found matching "{searchQuery}". Browse Master Catalogue.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setActiveModule('market-pulse')}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5"
              >
                <TrendingUp className="w-4 h-4" />
                <span>View Today's Market Pulse</span>
              </button>

              <button
                onClick={() => setActiveModule('rfqs')}
                className="flex items-center space-x-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs transition-all"
              >
                <FileText className="w-4 h-4 text-orange-500" />
                <span>Submit RFQ Request</span>
              </button>

              <button
                onClick={() => setActiveModule('suppliers')}
                className="flex items-center space-x-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs transition-all"
              >
                <Store className="w-4 h-4 text-blue-600" />
                <span>Supplier Storefronts</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement & Core Principles */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Mission text */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-blue-600 dark:text-blue-400 font-bold text-xs tracking-wider uppercase bg-blue-50 dark:bg-blue-950 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                OUR MISSION
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                To become the trusted digital infrastructure powering Nigeria's construction industry.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                By making construction information accessible, reliable, intelligent, and connected, BuildIntel eliminates guesswork for Quantity Surveyors, Contractors, and Developers across the 36 states of Nigeria.
              </p>

              <div className="pt-2">
                <button
                  onClick={onOpenAuthModal}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 group"
                >
                  <span>Join the BuildIntel Network</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Core Principles Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {corePrinciples.map((cp, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-500 dark:hover:border-blue-500 transition-all shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center mb-3 shadow-xs">
                    {cp.icon}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    {cp.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {cp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Connected Architecture Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EcosystemDiagram />
      </section>

      {/* Main Platform Features Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-orange-500 font-bold text-xs uppercase tracking-wider">
              PLATFORM MODULES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Built Specifically for Nigerian Construction Standards
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Everything Quantity Surveyors, Suppliers, and Contractors need to work together with trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Module 1 */}
            <div
              onClick={() => setActiveModule('market-pulse')}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>1. Market Pulse</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Daily material price updates, gainers and losers, regional price differences across Lagos, Abuja, Kano, Rivers, and Enugu.
              </p>
            </div>

            {/* Module 2 */}
            <div
              onClick={() => setActiveModule('materials')}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>2. Master Catalogue</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-colors" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                BuildIntel standard material catalogue covering Cement, Steel Rebar, Aggregates, Roofing, Electrical, and Finishing materials.
              </p>
            </div>

            {/* Module 3 */}
            <div
              onClick={() => setActiveModule('suppliers')}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Store className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>3. Verified Storefronts</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Suppliers maintain digital storefronts, link products from the master catalogue, and display stock levels, lead times, and MOQs.
              </p>
            </div>

            {/* Module 4 */}
            <div
              onClick={() => setActiveModule('rfqs')}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>4. RFQ & Quotes Comparison</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Select items from the master catalogue, broadcast quotation requests to suppliers, and compare unit prices side-by-side.
              </p>
            </div>

            {/* Module 5 */}
            <div
              onClick={() => setActiveModule('directory')}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>5. Supplier Directory</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Filter verified suppliers by State, LGA, material brand, CAC registration status, and customer review rating.
              </p>
            </div>

            {/* Module 6 */}
            <div
              onClick={() => setActiveModule('future-ai')}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>6. AI Cost Estimator</span>
                <span className="text-[10px] bg-orange-500 text-white font-extrabold px-2 py-0.5 rounded-full">V2 Ready</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Generate preliminary building cost estimates powered by Gemini AI and live Nigerian material prices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {statistics.map((stat, idx) => (
              <div key={idx} className="space-y-1 p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                <div className="text-3xl sm:text-4xl font-black text-blue-400 tracking-tight">
                  {stat.value}
                </div>
                <div className="font-bold text-xs sm:text-sm text-slate-200">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-400">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why BuildIntel Comparison */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Why Nigerian Professionals Trust BuildIntel
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
              Replacing chaotic WhatsApp group price quotes with audited digital intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Traditional Way */}
            <div className="p-6 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-3">
              <h3 className="font-bold text-sm text-rose-700 dark:text-rose-400 uppercase tracking-wider">
                Traditional Method
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span>Endless phone calls to unverified suppliers every morning.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span>Unpredictable price inflation and middleman markup.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span>Inconsistent material specs and fake gauge rebar risks.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span>Days wasted collecting paper quotations.</span>
                </li>
              </ul>
            </div>

            {/* BuildIntel Way */}
            <div className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-3 shadow-sm">
              <h3 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                The BuildIntel Advantage
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Real-time daily market pulse across all 36 Nigerian States.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>CAC & yard-verified suppliers with transparent pricing.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Standardized NIS / BS material codes for accurate BOQs.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Digital RFQs with 1-click side-by-side quotation comparison.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Everything you need to know about Nigeria's construction intelligence platform.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center justify-between"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-blue-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-slate-700/50 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Transform Your Construction Procurement?
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">
            Join thousands of Quantity Surveyors, Suppliers, and Contractors using BuildIntel every morning to monitor prices and trade with confidence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenAuthModal}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-lg transition-all hover:-translate-y-0.5"
            >
              Get Started Free
            </button>
            <button
              onClick={() => setActiveModule('dashboard')}
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-6 py-3.5 rounded-xl backdrop-blur border border-white/20 transition-all"
            >
              Explore Main Dashboard
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
