import React from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, ShieldCheck, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveModule } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveModule('landing')}>
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                BUILD<span className="text-orange-500">INTEL</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              BuildIntel is Nigeria's Digital Construction Intelligence Platform. Connecting Quantity Surveyors, Suppliers, Contractors, Developers, and Consultants through trusted data and intelligent services.
            </p>
            <div className="flex items-center space-x-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Compliant with NIQS & COREN Professional Standards</span>
            </div>
          </div>

          {/* Quick Modules */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Core Modules</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveModule('market-pulse')} className="hover:text-white transition-colors">
                  Daily Market Pulse
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModule('materials')} className="hover:text-white transition-colors">
                  Master Catalogue
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModule('suppliers')} className="hover:text-white transition-colors">
                  Verified Storefronts
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModule('directory')} className="hover:text-white transition-colors">
                  Supplier Directory
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModule('rfqs')} className="hover:text-white transition-colors">
                  RFQ & Quotes Comparison
                </button>
              </li>
            </ul>
          </div>

          {/* User Roles */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Industry Solutions</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveModule('materials')} className="hover:text-white transition-colors">
                  For Quantity Surveyors
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModule('suppliers')} className="hover:text-white transition-colors">
                  For Material Suppliers
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModule('rfqs')} className="hover:text-white transition-colors">
                  For Building Contractors
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModule('future-ai')} className="hover:text-white transition-colors">
                  AI Cost Estimator
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Regional Hubs */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Regional Hubs</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>Lagos: Lekki Phase 1 / Victoria Island</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>Abuja: Cadastral Zone, Mabushi, FCT</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                <span>+234 800 BUILDINTEL</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-orange-400" />
                <span>contact@buildintel.ng</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} BuildIntel Technologies Ltd. All rights reserved.</p>
          <div className="flex space-x-4 mt-3 md:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Market Data Methodology</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
