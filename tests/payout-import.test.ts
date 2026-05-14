import { describe, it, expect } from 'vitest';
import { PayoutImportService } from '../src/services/PayoutImportService.js';

describe('PayoutImportService', () => {
  it('should successfully import valid JSON payout items', async () => {
    const validData = [
      {
        recipient: 'GDNCU7B3766A57S6JNVWJS5L36Z53G27P447S664Z3V4P6J2G4U66666',
        amount: '100.00',
        asset: { code: 'XLM' },
      },
    ];

    const result = await PayoutImportService.fromJson(validData);
    expect(result.valid.length).toBe(1);
    expect(result.errors.length).toBe(0);
  });

  it('should catch validation errors in invalid items', async () => {
    const invalidData = [
      {
        recipient: 'invalid-address',
        amount: 'not-a-number',
        asset: { code: 'TOO_LONG_ASSET_CODE' },
      },
    ];

    const result = await PayoutImportService.fromJson(invalidData);
    expect(result.valid.length).toBe(0);
    expect(result.errors.length).toBe(1);
    expect(result.errors[0].row).toBe(1);
  });
});
