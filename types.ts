
export enum PaymentStep {
  INFO = 'INFO',
  OTP = 'OTP',
  PIN = 'PIN',
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE'
}

export interface TransactionDetails {
  recipient: string;
  amount: number;
  fee: number;
  total: number;
  reference: string;
  transactionId?: string;
  timestamp?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
