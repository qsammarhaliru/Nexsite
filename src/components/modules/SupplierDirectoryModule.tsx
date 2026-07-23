import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NIGERIAN_STATES, STATE_LGAS, CATEGORIES } from '../../data/nigerianData';
import {
  Users,
  Search,
  MapPin,
  ShieldCheck,
  Star,
  CheckCircle,
  Phone,
  Mail,
  ExternalLink,
  SlidersHorizontal
} from 'lucide-react';

export const SupplierDirectoryModule: React.FC = () => {
  const { suppliers, setSelectedSupplier, setActiveModule } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedLGA, setSelectedLGA] = useState<string>('All');
  const [verificationFilter, setVerificationFilter] = useState<string>('All');

  const availableLGAs = selectedState !== 'All' && STATE_LGAS[selectedState] ? STATE_LGAS[selectedState] : [];

  const filteredSuppliers = suppliers.filter((sup) => {
    const matchesSearch =
      sup.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sup.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sup.cacNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesState = selectedState === 'All' || sup.state === selectedState;
    const matchesLGA = selectedLGA === 'All' || sup.lga === selectedLGA;
    const matchesVerification =
      verificationFilter === 'All' || sup.verificationStatus === verificationFilter;

    return matchesSearch && matchesState && matchesLGA && matchesVerification;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              NATIONAL SUPPLIER DIRECTORY
            </span>
            <span className="text-slate-400 text-xs">Verified Construction Distributors</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Search Construction Suppliers Across Nigeria
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Filter certified suppliers by State, LGA, CAC registration, and customer rating.
          </p>
        </div>
      </div>

      {/* Multi-Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Keyword Search */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
              Search Term
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Company, CAC RC No..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* State Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
              Select State
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedLGA('All');
              }}
              className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
            >
              <option value="All">All 36 States & FCT</option>
              {NIGERIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* LGA Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
              Select LGA
            </label>
            <select
              value={selectedLGA}
              disabled={selectedState === 'All'}
              onChange={(e) => setSelectedLGA(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none disabled:opacity-50"
            >
              <option value="All">All LGAs in State</option>
              {availableLGAs.map((lga) => (
                <option key={lga} value={lga}>
                  {lga}
                </option>
              ))}
            </select>
          </div>

          {/* Verification Tier Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
              Verification Badge
            </label>
            <select
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
            >
              <option value="All">All Badges</option>
              <option value="Gold Verified">Gold Verified</option>
              <option value="Verified">Verified</option>
            </select>
          </div>
        </div>
      </div>

      {/* Directory Cards Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>Showing {filteredSuppliers.length} Verified Distributors</span>
          <span>100% Physical Yard Audited</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredSuppliers.map((sup) => (
            <div
              key={sup.id}
              className="p-5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start space-x-4">
                <img
                  src={sup.logo}
                  alt={sup.companyName}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {sup.companyName}
                    </h3>
                    <span className="bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800 flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3 text-blue-600" />
                      <span>{sup.verificationStatus}</span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1">{sup.tagline}</p>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                    <span className="flex items-center text-blue-600 font-semibold">
                      <MapPin className="w-3 h-3 mr-1" />
                      {sup.state} State ({sup.lga})
                    </span>
                    <span>•</span>
                    <span>CAC: {sup.cacNumber}</span>
                    <span>•</span>
                    <span className="text-amber-500 font-bold flex items-center">
                      <Star className="w-3 h-3 fill-current mr-0.5" />
                      {sup.rating} Rating
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0 pt-2 md:pt-0">
                <button
                  onClick={() => {
                    setSelectedSupplier(sup);
                    setActiveModule('suppliers');
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors"
                >
                  Visit Storefront
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
