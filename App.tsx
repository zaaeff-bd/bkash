
import React, { useState } from 'react';
import { PaymentStep, TransactionDetails } from './types';
import Layout from './components/Layout';
import InfoStep from './components/InfoStep';
import OtpStep from './components/OtpStep';
import PinStep from './components/PinStep';
import SuccessScreen from './components/SuccessScreen';
import ChatSupport from './components/ChatSupport';

const App: React.FC = () => {
  const [step, setStep] = useState<PaymentStep>(PaymentStep.INFO);
  const [details, setDetails] = useState<TransactionDetails | null>(null);

  const handleInfoComplete = (data: TransactionDetails) => {
    setDetails(data);
    setStep(PaymentStep.OTP);
  };

  const handleOtpVerify = () => {
    setStep(PaymentStep.PIN);
  };

  const handlePinConfirm = () => {
    // Simulate API delay
    const txId = Math.random().toString(36).substring(2, 10).toUpperCase();
    if (details) {
      setDetails({ ...details, transactionId: `TXN${txId}` });
    }
    setStep(PaymentStep.SUCCESS);
  };

  const resetFlow = () => {
    setStep(PaymentStep.INFO);
    setDetails(null);
  };

  const renderStep = () => {
    switch (step) {
      case PaymentStep.INFO:
        return <InfoStep onNext={handleInfoComplete} />;
      case PaymentStep.OTP:
        return <OtpStep onNext={handleOtpVerify} onBack={() => setStep(PaymentStep.INFO)} />;
      case PaymentStep.PIN:
        return <PinStep onConfirm={handlePinConfirm} onBack={() => setStep(PaymentStep.OTP)} />;
      case PaymentStep.SUCCESS:
        return details ? <SuccessScreen details={details} onClose={resetFlow} /> : null;
      default:
        return <InfoStep onNext={handleInfoComplete} />;
    }
  };

  return (
    <>
      <Layout>
        <div className="transition-all duration-300 ease-in-out">
          {renderStep()}
        </div>
      </Layout>
      <ChatSupport />
    </>
  );
};

export default App;
