
import React, { useState } from 'react';
import { TransactionDetails } from '../types';
import { FIXED_SEND_MONEY_FEE, MERCHANT_NUMBER, MERCHANT_NAME } from '../constants';

interface InfoStepProps {
  onNext: (details: TransactionDetails) => void;
}

const InfoStep: React.FC<InfoStepProps> = ({ onNext }) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleNext = () => {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    if (amt > 25000) {
      setError('Amount exceeds daily limit (25,000 BDT)');
      return;
    }

    onNext({
      recipient: MERCHANT_NUMBER,
      amount: amt,
      fee: FIXED_SEND_MONEY_FEE,
      total: amt + FIXED_SEND_MONEY_FEE,
      reference: 'Send Money to ' + MERCHANT_NUMBER
    });
  };

  return (
    <div className="space-y-6">
      {/* Recipient Profile Card */}
      <div className="bg-pink-50 border border-pink-100 p-4 rounded-2xl flex items-center gap-4">
        <div className="w-14 h-14 bg-white border border-pink-200 rounded-full flex items-center justify-center shadow-sm overflow-hidden p-2">
           <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/BKash_logo.svg/512px-BKash_logo.svg.png" 
            alt="bKash" 
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <div className="flex items-center gap-1">
            <h3 className="font-bold text-gray-800 tracking-tight">{MERCHANT_NAME}</h3>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.24.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-sm font-bold bkash-pink-text">{MERCHANT_NUMBER}</p>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Enter Amount</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">৳</span>
          <input
            type="number"
            className="w-full pl-10 pr-4 py-5 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-[#e2136e] focus:bg-white transition-all outline-none text-3xl font-bold text-gray-800"
            placeholder="0"
            value={amount}
            autoFocus
            onChange={(e) => {
              setAmount(e.target.value);
              setError('');
            }}
          />
        </div>
        <div className="mt-3 flex justify-between items-center text-[11px]">
          <span className="text-gray-400 font-medium">Fee: ৳{FIXED_SEND_MONEY_FEE.toFixed(2)}</span>
          <span className="text-gray-400 font-medium">Limit: ৳25,000.00</span>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 text-red-500 text-xs rounded-xl border border-red-100 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}

      <div className="pt-2">
        <div className="flex justify-between items-end mb-6">
          <span className="text-sm text-gray-500 font-medium">Total Payable</span>
          <div className="text-right">
            <span className="text-3xl font-black bkash-pink-text">৳{(parseFloat(amount || '0') + FIXED_SEND_MONEY_FEE).toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={handleNext}
          className="w-full py-5 bkash-pink text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-pink-200/50 transform active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          PROCEED
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default InfoStep;
