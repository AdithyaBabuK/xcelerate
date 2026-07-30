import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet,
  Building2,
  Settings,
  DollarSign,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Save,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { tutorAnalytics } from '../data/extendedMockData';
import { UserAvatar } from '../components/UserAvatar';

/**
 * TutorProfilePage Component
 * Tutor Profile & Earnings Wallet page featuring:
 * 1. Available balance overview ($38,450) and payout request trigger
 * 2. Banking & IFSC details edit for receiving course earnings
 * 3. Tax & Site settings config
 */
export const TutorProfilePage = ({ user }) => {
  const [activeTab, setActiveTab] = useState('wallet'); // 'wallet' | 'banking' | 'settings'
  const [showToast, setShowToast] = useState(false);
  const [payoutRequested, setPayoutRequested] = useState(false);

  // Form State
  const [bankName, setBankName] = useState('HDFC Bank Corporate');
  const [accountNumber, setAccountNumber] = useState('91823049182301');
  const [ifscCode, setIfscCode] = useState('HDFC0000100');
  const [taxId, setTaxId] = useState('PAN/EIN-8849201');

  const handlePayoutRequest = () => {
    setPayoutRequested(true);
    setTimeout(() => setPayoutRequested(false), 3000);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const tutorName = user?.name || 'Dr. David Reynolds';

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-6 sm:py-10 px-3 sm:px-6 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#1f0b63] via-[#331398] to-[#18074d] rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <UserAvatar
            src={user?.avatar}
            name={tutorName}
            size="xl"
            isLight={false}
            statusDot="amber"
          />
          <div className="text-center sm:text-left min-w-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold mb-1">
              <Sparkles className="w-3 h-3" />
              <span>Verified Senior Instructor</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white truncate">{tutorName}</h1>
            <p className="text-xs text-purple-200">AI & ML Lead Tutor • 18,200 Enrolled Students</p>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-[#150a3c] border border-purple-500/20 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex lg:flex-col overflow-x-auto scrollbar-none gap-2">
            <button
              onClick={() => setActiveTab('wallet')}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'wallet' ? 'bg-purple-600 text-white shadow-lg' : 'text-purple-200/80 hover:bg-white/5 bg-white/5 lg:bg-transparent'
              }`}
            >
              <Wallet className="w-4 h-4 shrink-0" />
              <span>Earnings Wallet</span>
            </button>

            <button
              onClick={() => setActiveTab('banking')}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'banking' ? 'bg-purple-600 text-white shadow-lg' : 'text-purple-200/80 hover:bg-white/5 bg-white/5 lg:bg-transparent'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <span>Banking & Tax Details</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'settings' ? 'bg-purple-600 text-white shadow-lg' : 'text-purple-200/80 hover:bg-white/5 bg-white/5 lg:bg-transparent'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>Tutor Settings</span>
            </button>
          </aside>

          {/* Main Area */}
          <main className="lg:col-span-9 bg-[#150a3c] border border-purple-500/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl space-y-6">
            
            {showToast && (
              <div className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Banking information saved securely!</span>
              </div>
            )}

            {/* TAB 1: Wallet & Payout */}
            {activeTab === 'wallet' && (
              <div className="space-y-6">
                <h2 className="text-lg font-black text-white flex items-center gap-2 border-b border-purple-500/20 pb-3">
                  <Wallet className="w-5 h-5 text-amber-300" />
                  <span>Earnings & Payout Wallet</span>
                </h2>

                <div className="bg-gradient-to-br from-[#221066] to-[#30139e] border border-amber-400/30 rounded-3xl p-6 shadow-2xl space-y-4">
                  <div className="text-xs text-purple-200 font-bold uppercase tracking-wider">
                    Available Balance for Withdrawal
                  </div>
                  <div className="text-4xl font-black text-amber-300 font-mono">
                    ${tutorAnalytics.totalRevenue} USD
                  </div>

                  {payoutRequested ? (
                    <div className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Payout request of ${tutorAnalytics.totalRevenue} submitted to bank!</span>
                    </div>
                  ) : (
                    <button
                      onClick={handlePayoutRequest}
                      className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs shadow-xl transition-all cursor-pointer flex items-center gap-2"
                    >
                      <DollarSign className="w-4 h-4" />
                      <span>Request Payout to Bank Account</span>
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-purple-200">Recent Transaction History</h3>
                  <div className="space-y-2 text-xs">
                    <div className="bg-white/5 p-3.5 rounded-2xl flex justify-between">
                      <div>
                        <div className="font-bold text-white">Course Sale: Generative AI & LLM</div>
                        <div className="text-[10px] text-purple-300">Net Banking Gateway</div>
                      </div>
                      <div className="font-mono text-emerald-400 font-bold">+$199.00</div>
                    </div>

                    <div className="bg-white/5 p-3.5 rounded-2xl flex justify-between">
                      <div>
                        <div className="font-bold text-white">Course Sale: React 19 Masterclass</div>
                        <div className="text-[10px] text-purple-300">Net Banking Gateway</div>
                      </div>
                      <div className="font-mono text-emerald-400 font-bold">+$149.00</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Banking & Tax Details */}
            {activeTab === 'banking' && (
              <form onSubmit={handleSave} className="space-y-6">
                <h2 className="text-lg font-black text-white border-b border-purple-500/20 pb-3">
                  Tutor Payout Banking Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Bank Name</label>
                    <input
                      type="text"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Account Number</label>
                    <input
                      type="text"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">IFSC / Swift Code</label>
                    <input
                      type="text"
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Tax ID / PAN / EIN</label>
                    <input
                      type="text"
                      value={taxId}
                      onChange={(e) => setTaxId(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-bold text-xs shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Update Banking Credentials</span>
                </button>
              </form>
            )}

            {/* TAB 3: Tutor Settings */}
            {activeTab === 'settings' && (
              <div className="space-y-4 text-xs">
                <h2 className="text-lg font-black text-white border-b border-purple-500/20 pb-3">
                  Tutor Profile Configurations
                </h2>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="font-bold text-white">Auto-approve Student LMS Enrollment</div>
                  <div className="text-[11px] text-purple-300">Grant instant access after Net Banking confirmation</div>
                </div>
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
};
