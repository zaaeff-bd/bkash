
import React from 'react';
import { MERCHANT_NUMBER } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-[#f0f2f5]">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bkash-gradient p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg overflow-hidden p-1">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/BKash_logo.svg/512px-BKash_logo.svg.png" 
                alt="bKash Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight leading-none">bKash</h1>
              <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold mt-1">Payment Portal</p>
            </div>
          </div>
          <div className="text-right flex flex-col items-end">
            <div className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter backdrop-blur-sm">
              ID: {MERCHANT_NUMBER.slice(-4)}
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-8">
          {children}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between items-center">
          <div className="flex gap-2">
            <div className="w-6 h-4 bg-gray-200 rounded-sm"></div>
            <div className="w-6 h-4 bg-gray-200 rounded-sm"></div>
          </div>
          <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">Verified Gateway</span>
        </div>
      </div>
      
      {/* Footer Info */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <p className="text-gray-400 text-xs flex items-center gap-2 font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Secure SSL Encrypted Connection
        </p>
      </div>
    </div>
  );
};

export default Layout;
