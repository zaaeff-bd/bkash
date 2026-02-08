
import React, { useState, useRef } from 'react';

interface PinStepProps {
  onConfirm: () => void;
  onBack: () => void;
}

const PinStep: React.FC<PinStepProps> = ({ onConfirm, onBack }) => {
  const [pin, setPin] = useState('');
  const [isHolding, setIsHolding] = useState(false);
  const holdTimeoutRef = useRef<any>(null);

  const isComplete = pin.length === 5;

  const startHold = () => {
    if (!isComplete) return;
    setIsHolding(true);
    holdTimeoutRef.current = setTimeout(() => {
      onConfirm();
    }, 2000); // 2 seconds hold simulation
  };

  const endHold = () => {
    setIsHolding(false);
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
    }
  };

  return (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#e2136e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-800">Enter PIN</h2>
        <p className="text-sm text-gray-500 mt-1">Please enter your 5-digit bKash PIN</p>
      </div>

      <div className="max-w-[200px] mx-auto">
        <input
          type="password"
          maxLength={5}
          value={pin}
          inputMode="numeric"
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          className="w-full tracking-[1.5em] text-center py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-[#e2136e] focus:ring-0 outline-none text-2xl font-bold"
          autoFocus
        />
      </div>

      <div className="pt-4 space-y-4">
        <div className="relative h-16 w-full rounded-full overflow-hidden bg-gray-100 border-2 border-dashed border-gray-300 group">
          <button
            onMouseDown={startHold}
            onMouseUp={endHold}
            onMouseLeave={endHold}
            onTouchStart={startHold}
            onTouchEnd={endHold}
            disabled={!isComplete}
            className={`absolute inset-0 z-20 w-full h-full font-bold transition-colors select-none ${
              isComplete ? 'text-[#e2136e] active:bg-pink-50' : 'text-gray-300 cursor-not-allowed'
            }`}
          >
            {isHolding ? 'HOLDING...' : 'TAP AND HOLD TO CONFIRM'}
          </button>
          
          {isHolding && (
            <div className="absolute left-0 top-0 h-full bg-[#e2136e] opacity-20 animate-progress z-10" />
          )}
        </div>

        <button
          onClick={onBack}
          className="w-full py-4 text-gray-400 text-sm font-bold hover:text-gray-600 transition-all uppercase tracking-widest"
        >
          Go Back
        </button>
      </div>

      <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
        <p className="text-[10px] text-yellow-700 uppercase font-bold tracking-widest leading-relaxed">
          Security Alert: Never share your bKash PIN, OTP or security code with anyone.
        </p>
      </div>
    </div>
  );
};

export default PinStep;
