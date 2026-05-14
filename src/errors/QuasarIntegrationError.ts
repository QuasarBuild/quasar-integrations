import { ErrorCode } from './errorCodes.js';

export class QuasarIntegrationError extends Error {
  public readonly code: ErrorCode;
  public readonly details?: any;

  constructor(code: ErrorCode, message: string, details?: any) {
    super(message);
    this.name = 'QuasarIntegrationError';
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, QuasarIntegrationError.prototype);
  }

  public static fromError(code: ErrorCode, error: unknown): QuasarIntegrationError {
    if (error instanceof Error) {
      return new QuasarIntegrationError(code, error.message, { originalError: error });
    }
    return new QuasarIntegrationError(code, String(error));
  }
}
