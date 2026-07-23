import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NIGERIAN_STATES } from '../../data/nigerianData';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Globe,
  MapPin,
  Calendar,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Info,
  ShieldCheck
} from 'lucide-react';

export const MarketPulseModule: React.FC = () => {
  const { materials, selectedStateFilter, setSelectedStateFilter, setSelectedMaterial, setActiveModule } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...new Set(materials.map((m) => m.category))];

  const filteredMaterials = materials.filter(
    (m) => selectedCategory === 'All' || m.category === selectedCategory
  );

  const topGainers = [...materials].sort((a, b) => b.priceTrendPercentage - a.priceTrendPercentage).slice(0, 3);
  const topLosers = [...materials].sort((a, b) => a.priceTrendPercentage - b.priceTrendPercentage).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              DAILY PRICE INDEX
            </span>
            <span className="text-slate-400 text-xs">Updated: July 23, 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Market Pulse & Regional Price Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time tracking of construction material prices, regional variances, and market volatility across Nigeria.
          </p>
        </div>

        {/* State Selector */}
        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0 space-y-1">
          <label className="block text-[11px] font-bold text-slate-500 uppercase">
            Benchmark Region
          </label>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-blue-600" />
            <select
              value={selectedStateFilter}
              onChange={(e) => setSelectedStateFilter(e.target.value)}
              className="bg-transparent font-bold text-xs text-slate-900 dark:text-white focus:outline-none"
            >
              {NIGERIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st} State Benchmark
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Top Gainers & Top Losers Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Gainers */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-emerald-600 font-extrabold text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
            <TrendingUp className="w-4 h-4" />
            <span>Highest 24h Price Movements (+%)</span>
          </div>
          <div className="space-y-2">
            {topGainers.map((mat) => (
              <div
                key={mat.id}
                onClick={() => {
                  setSelectedMaterial(mat);
                  setActiveModule('materials');
                }}
                className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between hover:border-blue-400 border border-transparent transition-all cursor-pointer"
              >
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    {mat.name}
                  </div>
                  <div className="text-[11px] text-slate-500">{mat.unit}</div>
                </div>
                <div className="text-right">
                  <div className="font-black text-xs text-slate-900 dark:text-white">
                    ₦{mat.standardPriceNaira.toLocaleString()}
                  </div>
                  <div className="text-[11px] font-extrabold text-emerald-600 flex items-center justify-end">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>+{mat.priceTrendPercentage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Price Drops */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-rose-600 font-extrabold text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
            <TrendingDown className="w-4 h-4" />
            <span>Price Adjustments / Reductions (-%)</span>
          </div>
          <div className="space-y-2">
            {topLosers.map((mat) => (
              <div
                key={mat.id}
                onClick={() => {
                  setSelectedMaterial(mat);
                  setActiveModule('materials');
                }}
                className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between hover:border-blue-400 border border-transparent transition-all cursor-pointer"
              >
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    {mat.name}
                  </div>
                  <div className="text-[11px] text-slate-500">{mat.unit}</div>
                </div>
                <div className="text-right">
                  <div className="font-black text-xs text-slate-900 dark:text-white">
                    ₦{mat.standardPriceNaira.toLocaleString()}
                  </div>
                  <div className="text-[11px] font-extrabold text-rose-600 flex items-center justify-end">
                    <ArrowDownRight className="w-3.5 h-3.5" />
                    <span>{mat.priceTrendPercentage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter & Full Regional Benchmark Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              National Price Benchmark Matrix
            </h3>
            <p className="text-xs text-slate-500">
              Average, Lowest, and Highest prices recorded across Verified Nigerian Suppliers
            </p>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Material Price Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((mat) => {
            // Regional multipliers simulation for authentic variance
            const lagosPrice = mat.standardPriceNaira;
            const abujaPrice = Math.round(mat.standardPriceNaira * 1.015);
            const kanoPrice = Math.round(mat.standardPriceNaira * 0.96);
            const phPrice = Math.round(mat.standardPriceNaira * 1.03);

            return (
              <div
                key={mat.id}
                className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">
                      {mat.category}
                    </span>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                      {mat.name}
                    </h4>
                    <p className="text-[11px] text-slate-500">Unit: {mat.unit}</p>
                  </div>
                  <img
                    src={mat.image}
                    alt={mat.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                  />
                </div>

                {/* Price Stat Box */}
                <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">National Avg:</span>
                    <span className="text-base font-black text-slate-900 dark:text-white">
                      ₦{mat.standardPriceNaira.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] border-t border-slate-100 dark:border-slate-800 pt-2">
                    <span className="text-slate-500">Range:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      ₦{mat.priceRange.min.toLocaleString()} – ₦{mat.priceRange.max.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Regional Variance Snapshot */}
                <div className="space-y-1.5 text-[11px]">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Regional Benchmarks
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                    <div className="flex justify-between bg-white dark:bg-slate-900/60 p-1.5 rounded-lg">
                      <span className="font-semibold">Lagos:</span>
                      <span className="font-bold">₦{lagosPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between bg-white dark:bg-slate-900/60 p-1.5 rounded-lg">
                      <span className="font-semibold">Abuja FCT:</span>
                      <span className="font-bold">₦{abujaPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between bg-white dark:bg-slate-900/60 p-1.5 rounded-lg">
                      <span className="font-semibold">Kano:</span>
                      <span className="font-bold">₦{kanoPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between bg-white dark:bg-slate-900/60 p-1.5 rounded-lg">
                      <span className="font-semibold">Port Harcourt:</span>
                      <span className="font-bold">₦{phPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedMaterial(mat);
                    setActiveModule('materials');
                  }}
                  className="w-full text-center py-2 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 text-blue-700 dark:text-blue-300 font-bold text-xs rounded-xl transition-colors"
                >
                  View Full Historical Price Chart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
