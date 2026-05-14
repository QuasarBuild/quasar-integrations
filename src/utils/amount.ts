import { BigNumber } from 'bignumber.js';

export const toStroops = (amount: string | number): string => {
  return new BigNumber(amount).times(10000000).toFixed(0);
};

export const fromStroops = (stroops: string | number): string => {
  return new BigNumber(stroops).dividedBy(10000000).toString();
};

export const formatAmount = (amount: string | number, decimals: number = 7): string => {
  return new BigNumber(amount).toFixed(decimals);
};
