import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';

export const HeaderPriceTicker: React.FC = () => {
  const { materials } = useApp();

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800 overflow-hidden flex items-center justify-between">
      <div className="flex items-center space-x-2 shrink-0 pr-4 border-r border-slate-700">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span className="font-semibold tracking-wider text-slate-300 uppercase text-[11px]">
          MARKET PULSE
        </span>
      </div>

      <div className="flex items-center space-x-6 overflow-x-auto no-scrollbar whitespace-nowrap px-4 py-0.5">
        {materials.slice(0, 6).map((mat) => {
          const isUp = mat.priceTrendPercentage >= 0;
          return (
            <div key={mat.id} className="flex items-center space-x-2 text-xs">
              <span className="font-medium text-slate-300">{mat.name.split('(')[0]}</span>
              <span className="font-bold text-white">₦{mat.standardPriceNaira.toLocaleString()}</span>
              <span
                className={`flex items-center font-medium text-[11px] ${
                  isUp ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {isUp ? (
                  <TrendingUp className="w-3 h-3 mr-0.5" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-0.5" />
                )}
                {isUp ? '+' : ''}
                {mat.priceTrendPercentage}%
              </span>
            </div>
          );
        })}
      </div>

      <div className="hidden lg:flex items-center space-x-2 text-xs text-blue-400 font-medium shrink-0 pl-4 border-l border-slate-700">
        <span>Lagos & Abuja Benchmarks</span>
        <ArrowRight className="w-3 h-3" />
      </div>
    </div>
  );
};
