import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { MessageSquare, Send, ShieldCheck, User } from 'lucide-react';

export const MessagingModule: React.FC = () => {
  const { messages, sendMessage } = useApp();
  const { currentUser } = useAuth();
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendMessage(
      'usr-sup-01',
      'Lekki Mega Build Supplies',
      inputText
    );

    setInputText('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
        {/* Left Contacts Sidebar */}
        <div className="md:col-span-4 border-r border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50 dark:bg-slate-950">
          <h2 className="font-bold text-xs uppercase tracking-wider text-slate-400">
            Active Supplier Inquiries
          </h2>

          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-blue-500 shadow-xs space-y-1 cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 dark:text-white flex items-center space-x-1">
                <span>Lekki Mega Build Supplies</span>
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              </span>
              <span className="text-[10px] text-slate-400">14:30</span>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              Order dispatch for Victoria Island commercial complex...
            </p>
          </div>
        </div>

        {/* Right Chat Thread */}
        <div className="md:col-span-8 flex flex-col justify-between p-6 bg-white dark:bg-slate-900 space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                L
              </div>
              <div>
                <h3 className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center space-x-1">
                  <span>Lekki Mega Build Supplies Ltd</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                </h3>
                <p className="text-[10px] text-emerald-600 font-semibold">Online • Verified Distributor</p>
              </div>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 space-y-3 overflow-y-auto max-h-80">
            {messages.map((msg) => {
              const isMe = msg.senderName === 'Me';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs sm:max-w-md p-3.5 rounded-2xl text-xs space-y-1 ${
                      isMe
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none'
                    }`}
                  >
                    <div className="font-bold text-[10px] opacity-80">{msg.senderName}</div>
                    <p className="leading-relaxed">{msg.content}</p>
                    <div className="text-[9px] opacity-70 text-right">{msg.timestamp}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Send Input */}
          <form onSubmit={handleSend} className="flex items-center space-x-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <input
              type="text"
              placeholder="Type inquiry or negotiation message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-2.5 rounded-xl shadow-md transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
