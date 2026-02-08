
import React from 'react';
import { TransactionDetails } from '../types';

interface SuccessScreenProps {
  details: TransactionDetails;
  onClose: () => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ details, onClose }) => {
  return (
    <div className="space-y-6 text-center">
      <div className="relative mx-auto w-24 h-24">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-white border-2 border-green-50 rounded-full p-2 shadow-md">
           <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/BKash_logo.svg/512px-BKash_logo.svg.png" 
            alt="bKash" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-black text-gray-800 tracking-tight">Success!</h2>
        <p className="text-sm text-gray-500 mt-1">Transaction completed successfully</p>
      </div>

      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-left space-y-3 shadow-inner">
        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
          <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">TrxID</span>
          <span className="text-sm font-mono font-bold text-gray-700">{details.transactionId}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500 font-medium">Recipient</span>
          <span className="text-sm font-bold text-gray-800">{details.recipient}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500 font-medium">Amount</span>
          <span className="text-sm font-bold text-gray-800">৳{details.amount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-gray-200">
          <span className="text-sm font-black text-gray-800 uppercase tracking-tighter">Total</span>
          <span className="text-xl font-black bkash-pink-text">৳{details.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <button
          onClick={onClose}
          className="w-full py-4 bkash-pink text-white font-bold rounded-2xl shadow-xl hover:shadow-pink-200/50 transform active:scale-[0.98] transition-all"
        >
          DONE
        </button>
        <button className="w-full py-4 text-[#e2136e] font-bold rounded-2xl hover:bg-pink-50 transition-all flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          DOWNLOAD RECEIPT
        </button>
      </div>
    </div>
  );
};

export default SuccessScreen;
