import React, { useState } from 'react';
import { SupplierStorefront, SupplierProduct } from '../../types';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  Store,
  ShieldCheck,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  Award,
  Plus,
  Package,
  CheckCircle,
  FileText,
  X,
  Building2
} from 'lucide-react';

interface SupplierStorefrontViewProps {
  supplier: SupplierStorefront;
  onBack: () => void;
}

export const SupplierStorefrontView: React.FC<SupplierStorefrontViewProps> = ({ supplier, onBack }) => {
  const { supplierProducts, materials, addSupplierProduct, setActiveModule } = useApp();
  const { currentUser } = useAuth();
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // Supplier Products
  const products = supplierProducts.filter((p) => p.supplierId === supplier.id);

  // New Product Form State (Supplier attaches from BuildIntel Master Catalogue)
  const [selectedMaterialId, setSelectedMaterialId] = useState(materials[0]?.id || '');
  const [selectedBrand, setSelectedBrand] = useState(materials[0]?.popularBrands[0] || 'Dangote Cement');
  const [unitPrice, setUnitPrice] = useState<number>(8800);
  const [stockStatus, setStockStatus] = useState<'In Stock' | 'Low Stock' | 'Out of Stock' | 'Made to Order'>('In Stock');
  const [deliveryTime, setDeliveryTime] = useState('Same Day Delivery');
  const [minOrderQty, setMinOrderQty] = useState(100);

  const isOwner = currentUser?.companyName === supplier.companyName || currentUser?.role === 'Supplier';

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const targetMat = materials.find((m) => m.id === selectedMaterialId);
    if (!targetMat) return;

    addSupplierProduct({
      supplierId: supplier.id,
      materialId: targetMat.id,
      materialName: targetMat.name,
      category: targetMat.category,
      brand: selectedBrand,
      priceNaira: unitPrice,
      unit: targetMat.unit,
      stockStatus,
      deliveryTime,
      minOrderQuantity: minOrderQty
    });

    setShowAddProductModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 flex items-center space-x-1"
      >
        <span>← Back to Marketplace Directory</span>
      </button>

      {/* Storefront Hero Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        {/* Banner */}
        <div className="h-48 sm:h-64 relative bg-slate-800">
          <img
            src={supplier.banner}
            alt={supplier.companyName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
        </div>

        {/* Profile Info */}
        <div className="p-6 relative -mt-16 sm:-mt-20 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end space-x-4">
              <img
                src={supplier.logo}
                alt={supplier.companyName}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-4 border-white dark:border-slate-900 shadow-xl shrink-0"
              />
              <div className="space-y-1 pb-1">
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {supplier.companyName}
                  </h1>
                  <span className="bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800 flex items-center space-x-1">
                    <ShieldCheck className="w-3 h-3 text-blue-600" />
                    <span>{supplier.verificationStatus}</span>
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {supplier.tagline}
                </p>
                <div className="flex items-center space-x-3 text-xs text-slate-500">
                  <span className="flex items-center space-x-1 text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{supplier.rating} ({supplier.reviewCount} Reviews)</span>
                  </span>
                  <span>•</span>
                  <span>Est. {supplier.yearEstablished}</span>
                  <span>•</span>
                  <span>CAC: {supplier.cacNumber}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions for Buyer or Supplier */}
            <div className="flex items-center space-x-2">
              {isOwner && (
                <button
                  onClick={() => setShowAddProductModal(true)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-colors flex items-center space-x-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Update Stock & Prices</span>
                </button>
              )}

              <button
                onClick={() => setActiveModule('rfqs')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-colors"
              >
                Request Quotation
              </button>
            </div>
          </div>

          {/* Contact & Location Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Yard Location</p>
                <p className="text-slate-500">{supplier.address}</p>
                <p className="text-[11px] text-blue-600 font-semibold">{supplier.state} State ({supplier.lga})</p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Phone className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Contact & WhatsApp</p>
                <p className="text-slate-500">{supplier.contactPhone}</p>
                <p className="text-slate-500">{supplier.contactEmail}</p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Business Hours</p>
                <p className="text-slate-500">{supplier.businessHours}</p>
                <p className="text-[10px] text-emerald-600 font-bold">Coverage: {supplier.deliveryCoverage.join(', ')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Supplier's Catalog Products List */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Available Products & Daily Store Prices
            </h2>
            <p className="text-xs text-slate-500">
              Linked directly from the BuildIntel Master Catalogue
            </p>
          </div>

          <span className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-xs font-bold px-3 py-1 rounded-full">
            {products.length} Products Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase">
                    {prod.category}
                  </span>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                    {prod.materialName}
                  </h3>
                  <p className="text-[11px] text-slate-500">Brand: {prod.brand}</p>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                  {prod.stockStatus}
                </span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-medium block">
                    Supplier Store Price
                  </span>
                  <span className="font-black text-base text-blue-600 dark:text-blue-400">
                    ₦{prod.priceNaira.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-400"> / {prod.unit}</span>
                </div>
                <div className="text-right text-[10px] text-slate-500">
                  <p>Min Order: {prod.minOrderQuantity}</p>
                  <p className="font-semibold text-emerald-600">{prod.deliveryTime}</p>
                </div>
              </div>

              {prod.notes && (
                <p className="text-[11px] text-slate-500 italic bg-white/50 dark:bg-slate-900/50 p-2 rounded border border-slate-100 dark:border-slate-800">
                  "{prod.notes}"
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Supplier Modal: Attach Product from Master Catalogue */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
                <Plus className="w-4 h-4 text-orange-500" />
                <span>Link Product from Master Catalogue</span>
              </h3>
              <button onClick={() => setShowAddProductModal(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Suppliers do NOT create raw materials. Select an existing item from BuildIntel Master Catalogue and update your stock price and lead times.
            </p>

            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Select Master Material
                </label>
                <select
                  value={selectedMaterialId}
                  onChange={(e) => {
                    setSelectedMaterialId(e.target.value);
                    const mat = materials.find((m) => m.id === e.target.value);
                    if (mat && mat.popularBrands.length > 0) {
                      setSelectedBrand(mat.popularBrands[0]);
                      setUnitPrice(mat.standardPriceNaira);
                    }
                  }}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                >
                  {materials.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Brand Selection
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
                >
                  {(materials.find((m) => m.id === selectedMaterialId)?.popularBrands || []).map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Your Store Price (₦)
                  </label>
                  <input
                    type="number"
                    required
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Minimum Order Qty
                  </label>
                  <input
                    type="number"
                    required
                    value={minOrderQty}
                    onChange={(e) => setMinOrderQty(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Delivery Timeframe
                </label>
                <input
                  type="text"
                  required
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  placeholder="e.g. Same Day in Lekki & Ikeja"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow-md"
              >
                Update Storefront Listing
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
