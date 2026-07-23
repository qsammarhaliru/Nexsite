import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { NIGERIAN_STATES } from '../../data/nigerianData';
import {
  TrendingUp,
  TrendingDown,
  Building2,
  Package,
  FileText,
  Store,
  MessageSquare,
  Bell,
  ArrowRight,
  ShieldCheck,
  Plus,
  Search,
  SlidersHorizontal,
  Clock,
  Sparkles,
  Layers,
  MapPin
} from 'lucide-react';

export const MainDashboard: React.FC = () => {
  const {
    setActiveModule,
    selectedStateFilter,
    setSelectedStateFilter,
    materials,
    suppliers,
    rfqs,
    messages,
    notifications,
    setSelectedMaterial,
    setSelectedRFQ
  } = useApp();

  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMaterials = materials.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Personalized Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {currentUser?.role || 'Guest Professional'}
              </span>
              <span className="text-emerald-400 text-xs font-semibold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{currentUser?.verificationStatus || 'Verified'}</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {currentUser?.fullName.split(' ')[0] || 'Professional'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Here is your daily construction market pulse. Monitor material prices across Nigeria and manage your ongoing RFQ workflows.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => setActiveModule('rfqs')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create New RFQ</span>
            </button>

            <button
              onClick={() => setActiveModule('market-pulse')}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-white/20 backdrop-blur transition-all flex items-center space-x-2"
            >
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span>Market Analytics</span>
            </button>
          </div>
        </div>
      </div>

      {/* State Location Selector & Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Regional Market Filter Card */}
        <div className="bento-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Active Benchmark State
            </span>
            <MapPin className="w-4 h-4 text-blue-600" />
          </div>
          <select
            value={selectedStateFilter}
            onChange={(e) => setSelectedStateFilter(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
          >
            {NIGERIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st} Regional Market
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Comparing prices for {selectedStateFilter} State distributors and yards.
          </p>
        </div>

        {/* Quick Stat 1 */}
        <div
          onClick={() => setActiveModule('materials')}
          className="bento-card bento-card-hover p-5 hover:border-blue-500/80 transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Master Materials</span>
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {materials.length} Items
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span>Updated Today for {selectedStateFilter}</span>
          </div>
        </div>

        {/* Quick Stat 2 */}
        <div
          onClick={() => setActiveModule('suppliers')}
          className="bento-card bento-card-hover p-5 hover:border-blue-500/80 transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Verified Storefronts</span>
            <Store className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {suppliers.length} Suppliers
          </div>
          <div className="text-[11px] text-blue-600 font-semibold">
            100% CAC & Yard Verified
          </div>
        </div>

        {/* Quick Stat 3 */}
        <div
          onClick={() => setActiveModule('rfqs')}
          className="bento-card bento-card-hover p-5 hover:border-blue-500/80 transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active RFQs</span>
            <FileText className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {rfqs.length} Requests
          </div>
          <div className="text-[11px] text-orange-600 font-semibold">
            {rfqs[0]?.responses.length || 0} Quotes Available
          </div>
        </div>
      </div>

      {/* Main Content Layout: Material Table (Left 8) vs Activity Feed (Right 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Today's Material Prices Table */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bento-card p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                  <span>Today's Material Price Index</span>
                  <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded">
                    {selectedStateFilter} Market
                  </span>
                </h3>
                <p className="text-xs text-slate-500">
                  Standardized material codes owned by BuildIntel Master Catalogue
                </p>
              </div>

              {/* Table Search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter materials..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none w-full sm:w-52"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-3">Material Name</th>
                    <th className="py-3 px-3">Standard Unit</th>
                    <th className="py-3 px-3 text-right">Avg Price (₦)</th>
                    <th className="py-3 px-3 text-right">24h Trend</th>
                    <th className="py-3 px-3 text-center">Suppliers</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {filteredMaterials.map((mat) => {
                    const isUp = mat.priceTrendPercentage >= 0;
                    return (
                      <tr
                        key={mat.id}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                          <div className="flex items-center space-x-2">
                            <img
                              src={mat.image}
                              alt={mat.name}
                              className="w-8 h-8 rounded-lg object-cover shrink-0"
                            />
                            <div>
                              <p className="text-xs line-clamp-1">{mat.name}</p>
                              <p className="text-[10px] text-slate-400 font-normal">{mat.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-slate-600 dark:text-slate-300 font-medium">
                          {mat.unit}
                        </td>
                        <td className="py-3 px-3 text-right font-extrabold text-slate-900 dark:text-white">
                          ₦{mat.standardPriceNaira.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span
                            className={`inline-flex items-center font-bold text-[11px] px-1.5 py-0.5 rounded ${
                              isUp
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                                : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400'
                            }`}
                          >
                            {isUp ? '+' : ''}
                            {mat.priceTrendPercentage}%
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-semibold text-blue-600 dark:text-blue-400">
                          {mat.verifiedSupplierCount}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={() => {
                              setSelectedMaterial(mat);
                              setActiveModule('materials');
                            }}
                            className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="pt-4 text-center border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setActiveModule('materials')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center space-x-1"
              >
                <span>View All 10 Master Materials in Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Activity Timeline & Notifications */}
        <div className="lg:col-span-4 space-y-6">
          {/* Notifications / Alerts Widget */}
          <div className="bento-card p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
                <Bell className="w-4 h-4 text-orange-500" />
                <span>Recent Market Updates</span>
              </h3>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-bold">
                Live
              </span>
            </div>

            <div className="space-y-3">
              {notifications.slice(0, 4).map((notif) => (
                <div
                  key={notif.id}
                  className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1 border border-slate-100 dark:border-slate-800"
                >
                  <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                    <span>{notif.title}</span>
                    <span className="text-[10px] text-slate-400 font-normal">{notif.createdAt.split(' ')[0]}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-tight">
                    {notif.message}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveModule('notifications')}
              className="w-full text-center py-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-colors"
            >
              View All Notifications
            </button>
          </div>

          {/* Quick Direct Messages Widget */}
          <div className="bento-card p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span>Supplier Messaging</span>
              </h3>
            </div>

            {messages.slice(0, 2).map((msg) => (
              <div
                key={msg.id}
                onClick={() => setActiveModule('messages')}
                className="p-3 bg-blue-50/60 dark:bg-blue-950/40 rounded-xl text-xs space-y-1 cursor-pointer hover:border-blue-400 border border-transparent transition-all"
              >
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>{msg.senderName}</span>
                  <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 line-clamp-2">
                  {msg.content}
                </p>
              </div>
            ))}

            <button
              onClick={() => setActiveModule('messages')}
              className="w-full text-center py-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-colors"
            >
              Open Messaging Desk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
