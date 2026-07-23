import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { NIGERIAN_STATES, STATE_LGAS } from '../../data/nigerianData';
import { RFQItem, RFQ } from '../../types';
import { RFQComparisonModal } from './RFQComparisonModal';
import {
  FileText,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Send,
  MapPin,
  TrendingDown,
  X
} from 'lucide-react';

export const RFQModule: React.FC = () => {
  const { rfqs, materials, createRFQ, selectedRFQ, setSelectedRFQ } = useApp();
  const { currentUser } = useAuth();
  const [showWizard, setShowWizard] = useState(false);

  // Wizard Form State
  const [projectTitle, setProjectTitle] = useState('');
  const [deliveryState, setDeliveryState] = useState('Lagos');
  const [deliveryLGA, setDeliveryLGA] = useState('Eti-Osa (Lekki/VI)');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [selectedItems, setSelectedItems] = useState<RFQItem[]>([
    {
      materialId: materials[0]?.id || 'mat-001',
      materialName: materials[0]?.name || 'Cement',
      quantity: 500,
      unit: materials[0]?.unit || '50kg Bag',
      specNotes: '42.5N Structural Cement'
    }
  ]);

  const handleAddItem = () => {
    if (materials.length > 0) {
      const mat = materials[0];
      setSelectedItems((prev) => [
        ...prev,
        {
          materialId: mat.id,
          materialName: mat.name,
          quantity: 100,
          unit: mat.unit,
          specNotes: ''
        }
      ]);
    }
  };

  const handleRemoveItem = (index: number) => {
    setSelectedItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpdateItem = (index: number, field: keyof RFQItem, value: any) => {
    setSelectedItems((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          if (field === 'materialId') {
            const mat = materials.find((m) => m.id === value);
            return {
              ...item,
              materialId: value,
              materialName: mat?.name || '',
              unit: mat?.unit || ''
            };
          }
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const handleSubmitRFQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || selectedItems.length === 0) return;

    createRFQ({
      userId: currentUser?.uid || 'usr-qs-01',
      userName: currentUser?.fullName || 'QS Babatunde Adebayo',
      userRole: currentUser?.role || 'Quantity Surveyor',
      userPhone: currentUser?.phone || '+234 803 123 4567',
      projectTitle,
      deliveryState,
      deliveryLGA,
      deliveryAddress,
      items: selectedItems,
      status: 'Submitted',
      deadlineDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });

    setShowWizard(false);
    setProjectTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              RFQ & QUOTATIONS DESK
            </span>
            <span className="text-slate-400 text-xs">Side-by-Side Supplier Price Analysis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Request for Quotation (RFQ) System
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Broadcast quotation requests to verified distributors across Nigeria and compare formal responses in 1 click.
          </p>
        </div>

        <button
          onClick={() => setShowWizard(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-colors flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create New RFQ Request</span>
        </button>
      </div>

      {/* RFQ List Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            Your Active Quotation Requests
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            {rfqs.length} Requests Total
          </span>
        </div>

        <div className="space-y-3">
          {rfqs.map((rfq) => (
            <div
              key={rfq.id}
              className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded">
                    {rfq.rfqNumber}
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                    {rfq.status}
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {rfq.projectTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  Location: {rfq.deliveryState} State ({rfq.deliveryLGA}) • Created: {rfq.createdAt}
                </p>
                <div className="text-[11px] text-slate-600 dark:text-slate-300 font-medium pt-1">
                  Items: {rfq.items.map((i) => `${i.quantity} ${i.unit} ${i.materialName}`).join(', ')}
                </div>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    {rfq.responses.length} Quotes Received
                  </span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    Deadline: {rfq.deadlineDate}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedRFQ(rfq)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors shadow-xs"
                >
                  Compare Quotes
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RFQ Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
                <FileText className="w-4 h-4 text-orange-500" />
                <span>Create Request for Quotation (RFQ)</span>
              </h3>
              <button onClick={() => setShowWizard(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmitRFQ} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Project Title / Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Construction of 4-Storey Office Block in Victoria Island"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Delivery State
                  </label>
                  <select
                    value={deliveryState}
                    onChange={(e) => {
                      setDeliveryState(e.target.value);
                      const lgas = STATE_LGAS[e.target.value] || [];
                      if (lgas.length > 0) setDeliveryLGA(lgas[0]);
                    }}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                  >
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Delivery LGA
                  </label>
                  <select
                    value={deliveryLGA}
                    onChange={(e) => setDeliveryLGA(e.target.value)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                  >
                    {(STATE_LGAS[deliveryState] || []).map((lga) => (
                      <option key={lga} value={lga}>
                        {lga}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Specific Site Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. Plot 14 Commercial Avenue, Victoria Island, Lagos"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>

              {/* Items List */}
              <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
                    Requested Line Items
                  </span>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>

                {selectedItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] text-slate-400">Material</label>
                        <select
                          value={item.materialId}
                          onChange={(e) => handleUpdateItem(idx, 'materialId', e.target.value)}
                          className="w-full p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold"
                        >
                          {materials.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.name} ({m.unit})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div className="flex-1">
                          <label className="block text-[10px] text-slate-400">Quantity</label>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleUpdateItem(idx, 'quantity', Number(e.target.value))}
                            className="w-full p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold"
                          />
                        </div>

                        {selectedItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(idx)}
                            className="text-rose-500 hover:text-rose-700 p-1 mt-3"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <input
                      type="text"
                      placeholder="Specification Notes (e.g., Grade 500B Ribbed Steel, Mill Certificates required)"
                      value={item.specNotes}
                      onChange={(e) => handleUpdateItem(idx, 'specNotes', e.target.value)}
                      className="w-full p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[11px]"
                    />
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center space-x-2 text-xs"
              >
                <Send className="w-4 h-4" />
                <span>Broadcast RFQ to Verified Suppliers</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {selectedRFQ && (
        <RFQComparisonModal
          rfq={selectedRFQ}
          onClose={() => setSelectedRFQ(null)}
        />
      )}
    </div>
  );
};
