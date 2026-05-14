import { StellarActivityClient } from '../clients/StellarActivityClient.js';
import { logger } from '../utils/logger.js';
import { QuasarIntegrationError, ErrorCode } from '../errors/QuasarIntegrationError.js';

export interface SyncState {
  accountId: string;
  network: string;
  cursor?: string;
  lastSyncedAt: number;
}

export class ActivitySyncService {
  private client: StellarActivityClient;

  constructor(client: StellarActivityClient) {
    this.client = client;
  }

  public async sync(state: SyncState): Promise<{ records: any[]; nextCursor?: string }> {
    try {
      logger.info({ accountId: state.accountId, cursor: state.cursor }, 'Starting activity sync');
      
      const payments = await this.client.listRecentPayments(state.accountId, {
        cursor: state.cursor,
        order: 'asc',
      });

      const records = payments.records;
      const nextCursor = records.length > 0 ? records[records.length - 1].paging_token : state.cursor;

      logger.info({ count: records.length, nextCursor }, 'Sync completed');
      
      return { records, nextCursor };
    } catch (error) {
      throw QuasarIntegrationError.fromError(ErrorCode.SYNC_FAILURE, error);
    }
  }
}
