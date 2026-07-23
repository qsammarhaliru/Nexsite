import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SupplierStorefront } from '../../types';
import { SupplierStorefrontView } from './SupplierStorefrontView';
import {
  Store,
  ShieldCheck,
  Search,
  MapPin,
  Star,
  Award,
  ArrowRight,
  Filter
} from 'lucide-react';

export const SupplierMarketplaceModule: React.FC = () => {
  const { suppliers, selectedSupplier, setSelectedSupplier } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All');

  const filteredSuppliers = suppliers.filter((sup) => {
    const matchesSearch =
      sup.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sup.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sup.state.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesState = selectedState === 'All' || sup.state === selectedState;

    return matchesSearch && matchesState;
  });

  if (selectedSupplier) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SupplierStorefrontView
          supplier={selectedSupplier}
          onBack={() => setSelectedSupplier(null)}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              VERIFIED MARKETPLACE
            </span>
            <span className="text-slate-400 text-xs">Audited CAC & Yard Locations</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Verified Supplier Storefronts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Explore official digital storefronts for major cement, steel rebar, sand, and finish material distributors across Nigeria.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search supplier, company name or LGA..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full sm:w-48 p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
          >
            <option value="All">All Nigerian States</option>
            <option value="Lagos">Lagos State</option>
            <option value="Abuja (FCT)">Abuja (FCT)</option>
            <option value="Kano">Kano State</option>
            <option value="Rivers">Rivers State</option>
          </select>
        </div>
      </div>

      {/* Supplier Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSuppliers.map((sup) => (
          <div
            key={sup.id}
            onClick={() => setSelectedSupplier(sup)}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:border-blue-500 transition-all cursor-pointer group flex flex-col justify-between"
          >
            {/* Banner */}
            <div className="h-32 relative bg-slate-800">
              <img
                src={sup.banner}
                alt={sup.companyName}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 right-3 bg-blue-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3" />
                <span>{sup.verificationStatus}</span>
              </span>
            </div>

            {/* Profile Info */}
            <div className="p-5 space-y-4 relative -mt-10">
              <div className="flex items-end space-x-3">
                <img
                  src={sup.logo}
                  alt={sup.companyName}
                  className="w-16 h-16 rounded-xl object-cover border-2 border-white dark:border-slate-900 shadow-md shrink-0"
                />
                <div className="space-y-0.5">
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                    {sup.companyName}
                  </h3>
                  <div className="flex items-center space-x-2 text-[11px] text-slate-500">
                    <span className="flex items-center text-amber-500 font-bold">
                      <Star className="w-3 h-3 fill-current mr-0.5" />
                      {sup.rating}
                    </span>
                    <span>•</span>
                    <span className="flex items-center text-slate-500">
                      <MapPin className="w-3 h-3 text-blue-500 mr-0.5" />
                      {sup.state} ({sup.lga})
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                {sup.tagline}
              </p>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                <span>View Digital Storefront & Catalog</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
