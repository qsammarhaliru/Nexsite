import React from 'react';
import { RFQ } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  X,
  Printer,
  CheckCircle,
  ShieldCheck,
  FileText,
  Award,
  Clock,
  Building2,
  TrendingDown
} from 'lucide-react';

interface RFQComparisonModalProps {
  rfq: RFQ;
  onClose: () => void;
}

export const RFQComparisonModal: React.FC<RFQComparisonModalProps> = ({ rfq, onClose }) => {
  const { materials } = useApp();

  const handlePrintBOQ = () => {
    window.print();
  };

  // Find lowest bidder
  const lowestTotal = Math.min(...rfq.responses.map((r) => r.totalNaira));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
              QUANTITY SURVEYOR PRICE AUDIT MATRIX
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
              Quotation Comparison for {rfq.rfqNumber}
            </h2>
            <p className="text-xs text-slate-500">
              Project: {rfq.projectTitle} • Location: {rfq.deliveryState} State ({rfq.deliveryLGA})
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrintBOQ}
              className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Export BOQ</span>
            </button>
            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Requested Line Items Table */}
        <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
          <h3 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
            Requested Materials & Quantities
          </h3>
          <div className="divide-y divide-slate-200 dark:divide-slate-700 text-xs">
            {rfq.items.map((item, idx) => (
              <div key={idx} className="py-2 flex justify-between">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {item.materialName}
                  </span>
                  {item.specNotes && (
                    <p className="text-[10px] text-slate-500 italic">{item.specNotes}</p>
                  )}
                </div>
                <div className="font-bold text-slate-700 dark:text-slate-300">
                  {item.quantity} {item.unit}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Side-by-Side Quotation Matrix */}
        {rfq.responses.length > 0 ? (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Supplier Quotations Analysis ({rfq.responses.length} Quotes Received)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rfq.responses.map((quote) => {
                const isLowest = quote.totalNaira === lowestTotal;
                return (
                  <div
                    key={quote.id}
                    className={`p-5 rounded-2xl border transition-all space-y-4 ${
                      isLowest
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-500 ring-2 ring-emerald-500/20'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={quote.supplierLogo}
                          alt={quote.supplierName}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center space-x-1">
                            <span>{quote.supplierName}</span>
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                          </div>
                          <div className="text-[11px] text-slate-500">{quote.supplierState} • {quote.supplierPhone}</div>
                        </div>
                      </div>

                      {isLowest && (
                        <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                          <TrendingDown className="w-3 h-3" />
                          <span>Lowest Bid</span>
                        </span>
                      )}
                    </div>

                    {/* Breakdown */}
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      {quote.unitPrices.map((up) => {
                        const mat = rfq.items.find((i) => i.materialId === up.materialId);
                        return (
                          <div key={up.materialId} className="flex justify-between text-slate-600 dark:text-slate-300">
                            <span>{mat?.materialName || 'Material'}:</span>
                            <span className="font-bold">₦{up.price.toLocaleString()} / unit</span>
                          </div>
                        );
                      })}
                      <div className="flex justify-between text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
                        <span>Delivery & Site Offloading:</span>
                        <span className="font-bold">₦{quote.deliveryFeeNaira.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-extrabold text-sm text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
                        <span>Grand Total (Naira):</span>
                        <span className="text-blue-600 dark:text-blue-400">
                          ₦{quote.totalNaira.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 space-y-1">
                      <p>
                        <span className="font-bold text-slate-700 dark:text-slate-300">Validity:</span> Until {quote.validUntil}
                      </p>
                      <p>
                        <span className="font-bold text-slate-700 dark:text-slate-300">Lead Time:</span> {quote.deliveryDays} Days
                      </p>
                      <p className="italic text-[10px]">"{quote.terms}"</p>
                    </div>

                    <button
                      onClick={() => {
                        alert(`Quotation from ${quote.supplierName} accepted for ${rfq.projectTitle}!`);
                        onClose();
                      }}
                      className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors"
                    >
                      Accept & Issue Purchase Order
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
            <Clock className="w-8 h-8 text-orange-500 mx-auto animate-pulse" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Awaiting Supplier Quotation Responses
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Your request has been broadcasted to verified suppliers in {rfq.deliveryState}. Quotations will appear here as suppliers respond.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
