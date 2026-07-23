import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, onSnapshot, setDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  Material,
  SupplierStorefront,
  SupplierProduct,
  DailyPricePoint,
  RFQ,
  RFQQuotationResponse,
  Message,
  Notification
} from '../types';
import {
  INITIAL_MATERIALS,
  SEED_SUPPLIERS,
  SEED_SUPPLIER_PRODUCTS,
  SEED_PRICE_POINTS,
  SEED_RFQS
} from '../data/nigerianData';

export type NavigationModule =
  | 'landing'
  | 'dashboard'
  | 'market-pulse'
  | 'materials'
  | 'suppliers'
  | 'directory'
  | 'rfqs'
  | 'messages'
  | 'notifications'
  | 'profile'
  | 'admin'
  | 'future-ai';

interface AppContextType {
  activeModule: NavigationModule;
  setActiveModule: (module: NavigationModule) => void;
  selectedStateFilter: string;
  setSelectedStateFilter: (state: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;

  // Data Collections
  materials: Material[];
  suppliers: SupplierStorefront[];
  supplierProducts: SupplierProduct[];
  pricePoints: DailyPricePoint[];
  rfqs: RFQ[];
  messages: Message[];
  notifications: Notification[];

  // Selected Entities for Views/Modals
  selectedMaterial: Material | null;
  setSelectedMaterial: (mat: Material | null) => void;
  selectedSupplier: SupplierStorefront | null;
  setSelectedSupplier: (sup: SupplierStorefront | null) => void;
  selectedRFQ: RFQ | null;
  setSelectedRFQ: (rfq: RFQ | null) => void;

  // Actions
  addNewMaterial: (material: Omit<Material, 'id' | 'lastUpdated'>) => void;
  updateMaterialPrice: (materialId: string, newPrice: number) => void;
  addSupplierProduct: (product: Omit<SupplierProduct, 'id' | 'lastPriceUpdate'>) => void;
  updateSupplierProduct: (productId: string, updates: Partial<SupplierProduct>) => void;
  createRFQ: (rfq: Omit<RFQ, 'id' | 'rfqNumber' | 'responses' | 'createdAt'>) => string;
  submitRFQQuotation: (rfqId: string, quotation: Omit<RFQQuotationResponse, 'id' | 'createdAt'>) => void;
  sendMessage: (receiverId: string, receiverName: string, content: string, rfqId?: string) => void;
  markNotificationRead: (notifId: string) => void;
  verifySupplierStatus: (supplierId: string, status: 'Verified' | 'Gold Verified' | 'Rejected') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModule, setActiveModule] = useState<NavigationModule>('landing');
  const [selectedStateFilter, setSelectedStateFilter] = useState<string>('Lagos');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Collections
  const [materials, setMaterials] = useState<Material[]>(INITIAL_MATERIALS);
  const [suppliers, setSuppliers] = useState<SupplierStorefront[]>(SEED_SUPPLIERS);
  const [supplierProducts, setSupplierProducts] = useState<SupplierProduct[]>(SEED_SUPPLIER_PRODUCTS);
  const [pricePoints, setPricePoints] = useState<DailyPricePoint[]>(SEED_PRICE_POINTS);
  const [rfqs, setRfqs] = useState<RFQ[]>(SEED_RFQS);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<SupplierStorefront | null>(null);
  const [selectedRFQ, setSelectedRFQ] = useState<RFQ | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      senderId: 'usr-sup-01',
      senderName: 'Lekki Mega Build Supplies',
      receiverId: 'usr-qs-01',
      receiverName: 'QS Babatunde Adebayo',
      content: 'Good day QS Adebayo, we received your RFQ for the Victoria Island commercial complex. Our 1,200 bags Dangote cement order can be delivered in two batches starting tomorrow morning.',
      timestamp: '2026-07-22 14:30',
      rfqId: 'rfq-101',
      read: false
    }
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'notif-1',
      userId: 'usr-qs-01',
      title: 'Quotation Received',
      message: 'Lekki Mega Build Supplies Ltd submitted a formal price quote for BI-RFQ-2026-089.',
      type: 'rfq_update',
      read: false,
      createdAt: '2026-07-22 14:32',
      linkModule: 'rfqs'
    },
    {
      id: 'notif-2',
      userId: 'usr-qs-01',
      title: 'Market Intelligence Alert',
      message: '12mm TMT Steel rebar prices dropped by 0.9% in Lagos regional markets today.',
      type: 'price_alert',
      read: false,
      createdAt: '2026-07-23 08:00',
      linkModule: 'market-pulse'
    }
  ]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Firestore Real-Time Listeners & Auto-Seeding
  useEffect(() => {
    try {
      const unsubRFQs = onSnapshot(collection(db, 'rfqs'), (snapshot) => {
        if (!snapshot.empty) {
          const remoteRFQs: RFQ[] = snapshot.docs.map((d) => d.data() as RFQ);
          setRfqs(remoteRFQs);
        } else {
          // Seed initial RFQs to Firestore if database is fresh
          SEED_RFQS.forEach((r) => {
            setDoc(doc(db, 'rfqs', r.id), r).catch(() => {});
          });
        }
      }, (err) => console.log('Firestore RFQ sync fallback:', err));

      const unsubMaterials = onSnapshot(collection(db, 'materials'), (snapshot) => {
        if (!snapshot.empty) {
          const remoteMats: Material[] = snapshot.docs.map((d) => d.data() as Material);
          setMaterials(remoteMats);
        } else {
          INITIAL_MATERIALS.forEach((m) => {
            setDoc(doc(db, 'materials', m.id), m).catch(() => {});
          });
        }
      }, (err) => console.log('Firestore Material sync fallback:', err));

      const unsubMessages = onSnapshot(collection(db, 'messages'), (snapshot) => {
        if (!snapshot.empty) {
          const remoteMsgs: Message[] = snapshot.docs.map((d) => d.data() as Message);
          setMessages(remoteMsgs);
        }
      }, (err) => console.log('Firestore Messages sync fallback:', err));

      return () => {
        unsubRFQs();
        unsubMaterials();
        unsubMessages();
      };
    } catch (e) {
      console.warn('Firestore initialization warning:', e);
    }
  }, []);

  const addNewMaterial = (newMat: Omit<Material, 'id' | 'lastUpdated'>) => {
    const mat: Material = {
      ...newMat,
      id: `mat-${Date.now()}`,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    setMaterials((prev) => [mat, ...prev]);
    setDoc(doc(db, 'materials', mat.id), mat).catch((err) => console.error('Firestore write mat error:', err));
  };

  const updateMaterialPrice = (materialId: string, newPrice: number) => {
    let updatedMat: Material | null = null;
    setMaterials((prev) =>
      prev.map((m) => {
        if (m.id === materialId) {
          const diff = ((newPrice - m.standardPriceNaira) / m.standardPriceNaira) * 100;
          updatedMat = {
            ...m,
            standardPriceNaira: newPrice,
            priceTrendPercentage: parseFloat(diff.toFixed(1)),
            lastUpdated: new Date().toISOString().split('T')[0]
          };
          return updatedMat;
        }
        return m;
      })
    );
    if (updatedMat) {
      setDoc(doc(db, 'materials', materialId), updatedMat).catch(() => {});
    }
  };

  const addSupplierProduct = (prod: Omit<SupplierProduct, 'id' | 'lastPriceUpdate'>) => {
    const newProd: SupplierProduct = {
      ...prod,
      id: `sp-${Date.now()}`,
      lastPriceUpdate: new Date().toISOString().split('T')[0]
    };
    setSupplierProducts((prev) => [...prev, newProd]);
  };

  const updateSupplierProduct = (productId: string, updates: Partial<SupplierProduct>) => {
    setSupplierProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updates, lastPriceUpdate: new Date().toISOString().split('T')[0] } : p))
    );
  };

  const createRFQ = (newRfq: Omit<RFQ, 'id' | 'rfqNumber' | 'responses' | 'createdAt'>) => {
    const id = `rfq-${Date.now()}`;
    const rfqNumber = `BI-RFQ-2026-${Math.floor(100 + Math.random() * 900)}`;
    const fullRFQ: RFQ = {
      ...newRfq,
      id,
      rfqNumber,
      responses: [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRfqs((prev) => [fullRFQ, ...prev]);

    // Persist to Firestore
    setDoc(doc(db, 'rfqs', id), fullRFQ).catch((err) => console.error('Firestore RFQ write error:', err));

    // Send notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        userId: newRfq.userId,
        title: 'RFQ Broadcasted Successfully',
        message: `Your request ${rfqNumber} for ${newRfq.projectTitle} has been sent to verified suppliers in ${newRfq.deliveryState}.`,
        type: 'rfq_update',
        read: false,
        createdAt: new Date().toLocaleString(),
        linkModule: 'rfqs'
      },
      ...prev
    ]);

    return id;
  };

  const submitRFQQuotation = (rfqId: string, quotation: Omit<RFQQuotationResponse, 'id' | 'createdAt'>) => {
    const quote: RFQQuotationResponse = {
      ...quotation,
      id: `qres-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };

    let updatedRFQDoc: RFQ | null = null;
    setRfqs((prev) =>
      prev.map((r) => {
        if (r.id === rfqId) {
          updatedRFQDoc = {
            ...r,
            status: 'Quotes Received',
            responses: [...r.responses, quote]
          };
          return updatedRFQDoc;
        }
        return r;
      })
    );

    if (updatedRFQDoc) {
      setDoc(doc(db, 'rfqs', rfqId), updatedRFQDoc).catch(() => {});
    }

    // Notify RFQ owner
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        userId: 'usr-qs-01',
        title: 'New Quotation Received',
        message: `${quote.supplierName} submitted a quotation of ₦${quote.totalNaira.toLocaleString()} for RFQ.`,
        type: 'rfq_update',
        read: false,
        createdAt: new Date().toLocaleString(),
        linkModule: 'rfqs'
      },
      ...prev
    ]);
  };

  const sendMessage = (receiverId: string, receiverName: string, content: string, rfqId?: string) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'current-user-id',
      senderName: 'Me',
      receiverId,
      receiverName,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      rfqId,
      read: true
    };
    setMessages((prev) => [...prev, newMsg]);
    setDoc(doc(db, 'messages', newMsg.id), newMsg).catch(() => {});
  };

  const markNotificationRead = (notifId: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === notifId ? { ...n, read: true } : n)));
  };

  const verifySupplierStatus = (supplierId: string, status: 'Verified' | 'Gold Verified' | 'Rejected') => {
    setSuppliers((prev) => prev.map((s) => (s.id === supplierId ? { ...s, verificationStatus: status } : s)));
  };

  return (
    <AppContext.Provider
      value={{
        activeModule,
        setActiveModule,
        selectedStateFilter,
        setSelectedStateFilter,
        isDarkMode,
        toggleTheme,
        materials,
        suppliers,
        supplierProducts,
        pricePoints,
        rfqs,
        messages,
        notifications,
        selectedMaterial,
        setSelectedMaterial,
        selectedSupplier,
        setSelectedSupplier,
        selectedRFQ,
        setSelectedRFQ,
        addNewMaterial,
        updateMaterialPrice,
        addSupplierProduct,
        updateSupplierProduct,
        createRFQ,
        submitRFQQuotation,
        sendMessage,
        markNotificationRead,
        verifySupplierStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
