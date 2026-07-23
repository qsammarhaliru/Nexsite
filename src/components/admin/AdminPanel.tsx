import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sliders,
  Users,
  Package,
  Store,
  ShieldCheck,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  BarChart3,
  MapPin
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    materials,
    suppliers,
    addNewMaterial,
    updateMaterialPrice,
    verifySupplierStatus
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'materials' | 'suppliers' | 'market'>('materials');

  // New Material Form
  const [showAddMatModal, setShowAddMatModal] = useState(false);
  const [newMatName, setNewMatName] = useState('');
  const [newMatCat, setNewMatCat] = useState('Cement & Binding Materials');
  const [newMatUnit, setNewMatUnit] = useState('50kg Bag');
  const [newMatSpec, setNewMatSpec] = useState('NIS 444:2014 CEM I 42.5N');
  const [newMatPrice, setNewMatPrice] = useState(8900);

  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMatName.trim()) return;

    addNewMaterial({
      name: newMatName,
      category: newMatCat,
      unit: newMatUnit,
      specification: newMatSpec,
      standardPriceNaira: newMatPrice,
      priceRange: { min: Math.round(newMatPrice * 0.95), max: Math.round(newMatPrice * 1.05) },
      popularBrands: ['Dangote Cement', 'BUA Cement'],
      description: 'Standardized material entry added by BuildIntel Super Admin.',
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
      verifiedSupplierCount: 1,
      priceTrendPercentage: 0.0
    });

    setShowAddMatModal(false);
    setNewMatName('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Admin Header */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            BUILDINTEL PLATFORM CONTROL
          </span>
          <h1 className="text-2xl font-black mt-1">Administrator Command Panel</h1>
          <p className="text-xs text-slate-400">
            Audit master materials, verify supplier CAC credentials, and override national price benchmarks.
          </p>
        </div>

        {/* Admin Tabs */}
        <div className="flex space-x-2 shrink-0">
          <button
            onClick={() => setActiveAdminTab('materials')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeAdminTab === 'materials'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Master Materials ({materials.length})
          </button>
          <button
            onClick={() => setActiveAdminTab('suppliers')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeAdminTab === 'suppliers'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Supplier Verification ({suppliers.length})
          </button>
        </div>
      </div>

      {/* Admin Content View */}
      {activeAdminTab === 'materials' ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                BuildIntel Standard Master Catalogue
              </h2>
              <p className="text-xs text-slate-500">
                Only Administrators can add or edit master materials to maintain strict NIS/BS standards.
              </p>
            </div>

            <button
              onClick={() => setShowAddMatModal(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-colors flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Master Material</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-3">Material Name</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Standard Spec</th>
                  <th className="py-3 px-3 text-right">Standard Price (₦)</th>
                  <th className="py-3 px-3 text-right">Quick Price Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {materials.map((mat) => (
                  <tr key={mat.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                      {mat.name}
                    </td>
                    <td className="py-3 px-3 text-slate-500">{mat.category}</td>
                    <td className="py-3 px-3 text-slate-500">{mat.specification}</td>
                    <td className="py-3 px-3 text-right font-extrabold text-blue-600 dark:text-blue-400">
                      ₦{mat.standardPriceNaira.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <input
                        type="number"
                        defaultValue={mat.standardPriceNaira}
                        onBlur={(e) => updateMaterialPrice(mat.id, Number(e.target.value))}
                        className="w-28 p-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-right"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Supplier Verification Queue
            </h2>
            <p className="text-xs text-slate-500">
              Review physical yard audits and CAC registration documents to grant Gold Verification badges.
            </p>
          </div>

          <div className="space-y-3">
            {suppliers.map((sup) => (
              <div
                key={sup.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={sup.logo}
                    alt={sup.companyName}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <h3 className="font-extrabold text-xs text-slate-900 dark:text-white">
                      {sup.companyName}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      CAC: {sup.cacNumber} • Location: {sup.state} ({sup.lga})
                    </p>
                    <span className="text-[10px] text-blue-600 font-bold">
                      Current Badge: {sup.verificationStatus}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => verifySupplierStatus(sup.id, 'Gold Verified')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Grant Gold Verified</span>
                  </button>

                  <button
                    onClick={() => verifySupplierStatus(sup.id, 'Rejected')}
                    className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Material Modal */}
      {showAddMatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Add New Material to Master Catalogue
            </h3>

            <form onSubmit={handleCreateMaterial} className="space-y-3">
              <div>
                <label className="block font-bold mb-1">Material Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. POP Gypsum Powder (40kg Bag)"
                  value={newMatName}
                  onChange={(e) => setNewMatName(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Category</label>
                <input
                  type="text"
                  value={newMatCat}
                  onChange={(e) => setNewMatCat(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Standard Specification</label>
                <input
                  type="text"
                  value={newMatSpec}
                  onChange={(e) => setNewMatSpec(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Standard Price (₦)</label>
                <input
                  type="number"
                  required
                  value={newMatPrice}
                  onChange={(e) => setNewMatPrice(Number(e.target.value))}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-bold"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white font-bold rounded-xl"
                >
                  Save Material
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddMatModal(false)}
                  className="py-2 px-4 bg-slate-100 dark:bg-slate-800 font-bold rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
