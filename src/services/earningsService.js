import {
  MONTHLY_PERFORMANCE_DATA,
  PAYMENT_HISTORY,
  WEEKLY_EARNINGS_DATA,
} from '../data/dummyData';
import { simulateNetworkDelay } from './apiClient';

export const earningsService = {
  async getWeeklyEarnings() {
    await simulateNetworkDelay(150);
    return [...WEEKLY_EARNINGS_DATA];
  },

  async getMonthlyPerformance() {
    await simulateNetworkDelay(150);
    return [...MONTHLY_PERFORMANCE_DATA];
  },

  async getPaymentHistory() {
    await simulateNetworkDelay(150);
    return [...PAYMENT_HISTORY];
  },
};
