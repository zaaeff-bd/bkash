
import React, { useState, useEffect } from 'react';

interface OtpStepProps {
  onNext: () => void;
  onBack: () => void;
}

const OtpStep: React.FC<OtpStepProps> = ({ onNext, onBack }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      // Auto focus next
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const isComplete = otp.every(v => v !== '');

  return (
    <div className="space-y-6 text-center">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Verification</h2>
        <p className="text-sm text-gray-500 mt-1">We've sent a 6-digit code to your number</p>
      </div>

      <div className="flex justify-between gap-2">
        {otp.map((digit, idx) => (
          <input
            key={idx}
            id={`otp-${idx}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className="w-full h-12 text-center text-xl font-bold bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-[#e2136e] focus:ring-0 outline-none transition-all"
          />
        ))}
      </div>

      <div className="text-sm">
        {timer > 0 ? (
          <p className="text-gray-400">Resend code in <span className="text-gray-800 font-bold">{timer}s</span></p>
        ) : (
          <button className="bkash-pink-text font-bold hover:underline">Resend OTP</button>
        )}
      </div>

      <div className="flex gap-4 pt-4">
        <button
          onClick={onBack}
          className="flex-1 py-4 border-2 border-gray-200 text-gray-500 font-bold rounded-xl hover:bg-gray-50 transition-all"
        >
          BACK
        </button>
        <button
          disabled={!isComplete}
          onClick={onNext}
          className={`flex-1 py-4 font-bold rounded-xl shadow-lg transition-all ${
            isComplete ? 'bkash-pink text-white active:scale-95' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          VERIFY
        </button>
      </div>
    </div>
  );
};

export default OtpStep;
