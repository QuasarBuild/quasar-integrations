import { PayoutItem, PayoutItemSchema } from '../validation/payout.js';
import { logger } from '../utils/logger.js';
import { QuasarIntegrationError, ErrorCode } from '../errors/QuasarIntegrationError.js';

export interface ImportResult {
  valid: PayoutItem[];
  errors: Array<{ row: number; errors: any }>;
}

export class PayoutImportService {
  public static async fromJson(data: any[]): Promise<ImportResult> {
    const valid: PayoutItem[] = [];
    const errors: Array<{ row: number; errors: any }> = [];

    data.forEach((item, index) => {
      const result = PayoutItemSchema.safeParse(item);
      if (result.success) {
        valid.push(result.data);
      } else {
        errors.push({ row: index + 1, errors: result.error.format() });
      }
    });

    return { valid, errors };
  }

  public static async fromCsv(csvContent: string): Promise<ImportResult> {
    // Very basic CSV parser for example purposes
    const lines = csvContent.trim().split('\n');
    if (lines.length < 2) {
      throw new QuasarIntegrationError(ErrorCode.INVALID_CSV, 'CSV must have a header and at least one row');
    }

    const headers = lines[0].split(',').map(h => h.trim());
    const data = lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim());
      const obj: any = {};
      headers.forEach((header, index) => {
        if (header === 'assetCode') {
          obj.asset = obj.asset || {};
          obj.asset.code = values[index];
        } else if (header === 'assetIssuer') {
          obj.asset = obj.asset || {};
          obj.asset.issuer = values[index] || undefined;
        } else {
          obj[header] = values[index];
        }
      });
      return obj;
    });

    return this.fromJson(data);
  }
}
