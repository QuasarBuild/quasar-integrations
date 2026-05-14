import { stringify } from 'node:querystring'; // Just a placeholder for CSV logic or use a library
import { logger } from '../../utils/logger.js';
import { QuasarIntegrationError, ErrorCode } from '../../errors/QuasarIntegrationError.js';

export interface AccountingRecord {
  date: string;
  txHash: string;
  operationId: string;
  direction: 'inbound' | 'outbound';
  source: string;
  destination: string;
  assetCode: string;
  assetIssuer?: string;
  amount: string;
  memo?: string;
  reference?: string;
  contactName?: string;
  category?: string;
  notes?: string;
}

export class CsvAccountingConnector {
  public static toCsv(records: AccountingRecord[]): string {
    if (records.length === 0) return '';

    const headers = Object.keys(records[0]).join(',');
    const rows = records.map(record => {
      return Object.values(record)
        .map(value => {
          const str = String(value || '');
          return str.includes(',') ? `"${str}"` : str;
        })
        .join(',');
    });

    return [headers, ...rows].join('\n');
  }
}
