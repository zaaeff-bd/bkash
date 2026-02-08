
export const BKASH_PINK = '#e2136e';
export const SEND_MONEY_LIMIT = 25000;
export const SEND_MONEY_FEE_THRESHOLD = 100;
export const SEND_MONEY_FEE_PERCENT = 0.0185; 
export const FIXED_SEND_MONEY_FEE = 5; 

export const MERCHANT_NUMBER = '01738419922';
export const MERCHANT_NAME = 'Verified Receiver';

export const SUPPORT_SYSTEM_PROMPT = `
You are a helpful bKash Virtual Assistant. 
You help users sending money to ${MERCHANT_NUMBER}.
Key info:
- Send Money fee is usually 5 BDT for amounts up to 25,000 BDT.
- Daily limit: 25,000 BDT.
- Always be polite.
- If users ask who they are paying, tell them they are paying ${MERCHANT_NAME} (${MERCHANT_NUMBER}).
`;
