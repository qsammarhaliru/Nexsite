import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, CheckCircle, TrendingUp, FileText, ShieldCheck, MessageSquare } from 'lucide-react';

export const NotificationsModule: React.FC = () => {
  const { notifications, markNotificationRead, setActiveModule } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
            <Bell className="w-5 h-5 text-orange-500" />
            <span>Notifications & Market Alerts</span>
          </h1>
          <p className="text-xs text-slate-500">
            Real-time notifications for material price alerts, RFQ quotes, and supplier verification updates.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden shadow-xs">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            onClick={() => {
              markNotificationRead(notif.id);
              if (notif.linkModule) {
                setActiveModule(notif.linkModule as any);
              }
            }}
            className={`p-5 flex items-start space-x-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
              !notif.read ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
              {notif.type === 'price_alert' && <TrendingUp className="w-5 h-5 text-emerald-600" />}
              {notif.type === 'rfq_update' && <FileText className="w-5 h-5 text-blue-600" />}
              {notif.type === 'verification' && <ShieldCheck className="w-5 h-5 text-orange-500" />}
              {notif.type === 'message' && <MessageSquare className="w-5 h-5 text-purple-600" />}
            </div>

            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                  {notif.title}
                </h3>
                <span className="text-[10px] text-slate-400">{notif.createdAt}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {notif.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
