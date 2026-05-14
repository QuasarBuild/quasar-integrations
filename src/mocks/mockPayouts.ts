import { PayoutItem } from '../validation/payout.js';

export const mockPayoutItems: PayoutItem[] = [
  {
    recipient: 'GDNCU7B3766A57S6JNVWJS5L36Z53G27P447S664Z3V4P6J2G4U66666',
    amount: '100.0000000',
    asset: { code: 'XLM' },
    memo: 'Service Payment',
    referenceId: 'REF-001',
    category: 'Consulting',
  },
  {
    recipient: 'GABCU7B3766A57S6JNVWJS5L36Z53G27P447S664Z3V4P6J2G4U12345',
    amount: '50.50',
    asset: { code: 'USDC', issuer: 'GABCU7B3766A57S6JNVWJS5L36Z53G27P447S664Z3V4P6J2G4U67890' },
    memo: 'Expense Reimbursement',
    referenceId: 'REF-002',
    category: 'Travel',
  },
];
