import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Lock,
  CreditCard,
  QrCode,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { allCourses, bankNetBankingProviders } from '../data/extendedMockData';

/**
 * CheckoutPage Component
 * Handles course ordering via Net Banking with clean modular bank selection, order summary,
 * and future-proof design so extra payment methods can be plugged in without redundant fields.
 */
export const CheckoutPage = ({ courseId, onBack, onSuccessNavigateLms }) => {
  const course = allCourses.find((c) => c.id === courseId) || allCourses[0];
  
  const [selectedBank, setSelectedBank] = useState('hdfc');
  const [paymentMode, setPaymentMode] = useState('netbanking'); // 'netbanking' | 'future_gateway'
  const [accountName, setAccountName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);

  const totalAmount = course.price;
  const taxAmount = Math.round(course.price * 0.18);
  const finalTotal = totalAmount + taxAmount;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsOrderComplete(true);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-10 px-4 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Top Back Navigation */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Course Details</span>
        </button>

        {/* Page Header */}
        <div className="text-center max-w-xl mx-auto">
          <h1 className="text-3xl font-black text-white">Complete Your Order</h1>
          <p className="text-xs text-purple-200/80 mt-1">
            Secure checkout powered by encrypted Net Banking payment gateway
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Net Banking Method & Form */}
          <div className="md:col-span-7 bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
            
            {/* Payment Method Selector Tab (Net Banking vs Modular Gateway placeholder) */}
            <div>
              <label className="block text-xs font-semibold text-purple-200 mb-2">
                Select Payment Method
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMode('netbanking')}
                  className={`p-3 rounded-2xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                    paymentMode === 'netbanking'
                      ? 'bg-purple-600/20 border-purple-400 text-white shadow-md'
                      : 'bg-white/5 border-white/10 text-purple-300 hover:bg-white/10'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-purple-300" />
                  <div>
                    <div className="text-xs font-bold">Net Banking</div>
                    <div className="text-[10px] text-purple-300/70">Direct Bank Portal</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMode('future_gateway')}
                  className={`p-3 rounded-2xl border text-left flex items-center gap-2 transition-all cursor-pointer opacity-80 ${
                    paymentMode === 'future_gateway'
                      ? 'bg-purple-600/20 border-purple-400 text-white shadow-md'
                      : 'bg-white/5 border-white/10 text-purple-300 hover:bg-white/10'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-indigo-300" />
                  <div>
                    <div className="text-xs font-bold">Card / Gateway</div>
                    <div className="text-[10px] text-emerald-400 font-semibold">Modular (Stripe Ready)</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Net Banking Form */}
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              
              {paymentMode === 'netbanking' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-purple-200 mb-2">
                      Choose Your Preferred Bank
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {bankNetBankingProviders.map((bank) => (
                        <div
                          key={bank.id}
                          onClick={() => setSelectedBank(bank.id)}
                          className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-all ${
                            selectedBank === bank.id
                              ? 'bg-purple-600/30 border-purple-400 text-white font-bold'
                              : 'bg-white/5 border-white/10 text-purple-200/80 hover:bg-white/10'
                          }`}
                        >
                          <span className="text-lg">{bank.logo}</span>
                          <span className="text-xs truncate">{bank.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-purple-200 mb-1">
                      Account Holder Name
                    </label>
                    <input
                      type="text"
                      required
                      value={accountName}
                      onChange={(e) => setAccountName(e.target.value)}
                      placeholder="e.g. Alex Richard"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-purple-200 mb-1">
                      Email Address for Receipt & Access
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                    />
                  </div>
                </>
              ) : (
                /* Modular Gateway Info */
                <div className="bg-purple-950/40 border border-purple-500/30 rounded-2xl p-4 text-xs space-y-2">
                  <div className="font-bold text-purple-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Modular Gateway Connector Active</span>
                  </div>
                  <p className="text-purple-200/80 leading-relaxed">
                    This order system is decoupled from payment providers. Direct Net Banking routing is currently active, and additional gateways (Stripe / Razorpay / PayPal) can be enabled seamlessly without asking users for redundant account inputs.
                  </p>
                </div>
              )}

              {/* Submit Payment CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-sm shadow-xl shadow-emerald-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Connecting to Bank Portal...</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    <span>Pay ${finalTotal} via Net Banking</span>
                  </span>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-purple-300/70 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>256-Bit Bank Level Encryption Security</span>
              </div>
            </form>

          </div>

          {/* Right Column: Order Summary */}
          <div className="md:col-span-5 bg-[#180b45] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-purple-500/20 pb-3">
              Order Summary
            </h3>

            <div className="flex items-center gap-3">
              <img
                src={course.banner}
                alt={course.title}
                referrerPolicy="no-referrer"
                className="w-16 h-12 rounded-xl object-cover"
              />
              <div>
                <h4 className="text-xs font-bold text-white line-clamp-1">{course.title}</h4>
                <div className="text-[11px] text-purple-300">{course.duration} • Lifetime Access</div>
              </div>
            </div>

            <div className="space-y-2 text-xs text-purple-200/80 pt-3 border-t border-purple-500/20">
              <div className="flex justify-between">
                <span>Course Price</span>
                <span className="font-mono text-white">${totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>GST / Educational Tax (18%)</span>
                <span className="font-mono text-white">${taxAmount}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-purple-500/20 text-sm font-black text-white">
                <span>Total Amount</span>
                <span className="text-amber-300 font-mono">${finalTotal}</span>
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-3.5 text-[11px] text-purple-300 space-y-1">
              <div className="font-bold text-white">Instant Course Access</div>
              <p>Upon payment completion, your course will be added to your LMS Dashboard automatically.</p>
            </div>
          </div>

        </div>

        {/* Order Confirmation Modal Popover */}
        <AnimatePresence>
          {isOrderComplete && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#1d0e57] border border-purple-500/30 rounded-3xl p-8 max-w-md w-full text-center space-y-4 text-white shadow-2xl"
              >
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-400/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-white">Payment Successful!</h3>
                <p className="text-xs text-purple-200 leading-relaxed">
                  Your Net Banking transaction for <strong className="text-white">{course.title}</strong> was processed. Receipt sent to your email.
                </p>
                <div className="bg-white/5 p-3 rounded-2xl text-xs text-purple-300">
                  Order ID: <span className="font-mono text-amber-300">XCL-NETBANK-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <button
                  onClick={() => onSuccessNavigateLms(course.id)}
                  className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Start Learning in LMS Dashboard →
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
