import React from 'react';
import { Material } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  X,
  TrendingUp,
  Package,
  Building2,
  FileText,
  ShieldCheck,
  CheckCircle,
  ExternalLink,
  Plus
} from 'lucide-react';

interface MaterialDetailModalProps {
  material: Material | null;
  onClose: () => void;
}

export const MaterialDetailModal: React.FC<MaterialDetailModalProps> = ({ material, onClose }) => {
  const { supplierProducts, suppliers, setActiveModule, createRFQ } = useApp();

  if (!material) return null;

  const linkedProducts = supplierProducts.filter((sp) => sp.materialId === material.id);

  // Simulated 6-Month Historical Price Points for chart
  const historicalData = [
    { month: 'Feb', price: Math.round(material.standardPriceNaira * 0.92) },
    { month: 'Mar', price: Math.round(material.standardPriceNaira * 0.94) },
    { month: 'Apr', price: Math.round(material.standardPriceNaira * 0.95) },
    { month: 'May', price: Math.round(material.standardPriceNaira * 0.97) },
    { month: 'Jun', price: Math.round(material.standardPriceNaira * 0.99) },
    { month: 'Jul', price: material.standardPriceNaira }
  ];

  const maxPriceInChart = Math.max(...historicalData.map((d) => d.price));

  const handleQuickAddToRFQ = () => {
    // Navigate to RFQ tab with pre-filled material
    setActiveModule('rfqs');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800">
        {/* Header Banner */}
        <div className="relative p-6 bg-gradient-to-r from-blue-900 to-slate-900 text-white flex items-start justify-between">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start space-x-4">
            <img
              src={material.image}
              alt={material.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-white/20 shrink-0"
            />
            <div className="space-y-1">
              <span className="bg-blue-500/30 text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-400/30 uppercase">
                {material.category}
              </span>
              <h2 className="text-xl font-black">{material.name}</h2>
              <p className="text-xs text-slate-300">
                Standard Unit: <span className="font-bold text-white">{material.unit}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 text-xs text-slate-700 dark:text-slate-300">
          {/* Official Specification & Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Official Standard Spec (BS / NIS)
              </span>
              <p className="font-bold text-slate-900 dark:text-white text-xs">
                {material.specification}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Verified Brands
              </span>
              <div className="flex flex-wrap gap-1">
                {material.popularBrands.map((b) => (
                  <span
                    key={b}
                    className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 font-semibold"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="leading-relaxed">{material.description}</p>

          {/* Price Trend Chart Simulation */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span>6-Month Price Trend Index</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Current Market Benchmark: ₦{material.standardPriceNaira.toLocaleString()}
                </p>
              </div>

              <button
                onClick={handleQuickAddToRFQ}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add to RFQ</span>
              </button>
            </div>

            {/* Visual Bar Chart */}
            <div className="pt-6 pb-2 flex items-end justify-between space-x-2 h-36">
              {historicalData.map((item, idx) => {
                const heightPercent = Math.round((item.price / maxPriceInChart) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center space-y-1 h-full justify-end">
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">
                      ₦{(item.price / 1000).toFixed(0)}k
                    </span>
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className="w-full bg-blue-600/80 hover:bg-blue-600 rounded-t-lg transition-all"
                    />
                    <span className="text-[10px] font-bold text-slate-400">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Linked Verified Suppliers Offering This Material */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between">
              <span>Verified Suppliers Selling This Material</span>
              <span className="text-xs text-blue-600 dark:text-blue-400 font-bold">
                {linkedProducts.length} Offers Available
              </span>
            </h3>

            {linkedProducts.length > 0 ? (
              <div className="space-y-2">
                {linkedProducts.map((prod) => {
                  const supplier = suppliers.find((s) => s.id === prod.supplierId);
                  return (
                    <div
                      key={prod.id}
                      className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-xs flex items-center space-x-1.5">
                          <span>{supplier?.companyName || 'Verified Supplier'}</span>
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Brand: <span className="font-semibold text-slate-700 dark:text-slate-300">{prod.brand}</span> • Location: {supplier?.state} ({supplier?.lga})
                        </div>
                        <div className="text-[10px] text-emerald-600 font-medium mt-0.5">
                          {prod.deliveryTime} • Min Order: {prod.minOrderQuantity} {prod.unit}s
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-extrabold text-sm text-blue-600 dark:text-blue-400">
                          ₦{prod.priceNaira.toLocaleString()}
                        </div>
                        <div className="text-[10px] text-slate-400">per {prod.unit}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">
                No direct supplier listings found. Broadcast an RFQ to all state suppliers.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
