import { Horizon, Networks, Server } from '@stellar/stellar-sdk';
import { logger } from '../utils/logger.js';
import { QuasarIntegrationError, ErrorCode } from '../errors/QuasarIntegrationError.js';

export interface ActivityFilter {
  assetCode?: string;
  assetIssuer?: string;
  memo?: string;
  limit?: number;
  cursor?: string;
  order?: 'asc' | 'desc';
}

export class StellarActivityClient {
  private server: Server;

  constructor(horizonUrl: string) {
    this.server = new Server(horizonUrl);
  }

  public async getAccount(accountId: string): Promise<Horizon.ServerApi.AccountRecord> {
    try {
      return await this.server.accounts().accountId(accountId).call();
    } catch (error) {
      throw QuasarIntegrationError.fromError(ErrorCode.HORIZON_REQUEST_FAILURE, error);
    }
  }

  public async listRecentPayments(
    accountId: string,
    filter: ActivityFilter = {}
  ): Promise<Horizon.ServerApi.CollectionPage<Horizon.ServerApi.PaymentOperationRecord>> {
    try {
      let query = this.server
        .payments()
        .forAccount(accountId)
        .order(filter.order || 'desc')
        .limit(filter.limit || 10);

      if (filter.cursor) {
        query = query.cursor(filter.cursor);
      }

      return await query.call();
    } catch (error) {
      throw QuasarIntegrationError.fromError(ErrorCode.HORIZON_REQUEST_FAILURE, error);
    }
  }

  public async getTransactionByHash(hash: string): Promise<Horizon.ServerApi.TransactionRecord> {
    try {
      return await this.server.transactions().transaction(hash).call();
    } catch (error) {
      throw QuasarIntegrationError.fromError(ErrorCode.HORIZON_REQUEST_FAILURE, error);
    }
  }
}
