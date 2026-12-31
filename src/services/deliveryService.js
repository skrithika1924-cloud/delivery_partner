import { INITIAL_ORDERS, ORDER_STATUSES } from '../data/dummyData';
import { simulateNetworkDelay } from './apiClient';

export const deliveryService = {
  async fetchOrders() {
    await simulateNetworkDelay(150);
    return [...INITIAL_ORDERS];
  },

  async updateStatus(orderId, nextStatus) {
    await simulateNetworkDelay(150);
    return { orderId, nextStatus, updatedAt: new Date().toISOString() };
  },

  getNextAllowedActions(status) {
    switch (status) {
      case ORDER_STATUSES.AVAILABLE:
        return [
          { label: 'Accept Order', nextStatus: ORDER_STATUSES.ACCEPTED, variant: 'orange' },
          { label: 'Reject', nextStatus: ORDER_STATUSES.CANCELLED, variant: 'outline-danger' },
        ];
      case ORDER_STATUSES.ACCEPTED:
        return [
          { label: 'Head to Pickup', nextStatus: ORDER_STATUSES.PICKUP_PENDING, variant: 'navy' },
          { label: 'Cancel Order', nextStatus: ORDER_STATUSES.CANCELLED, variant: 'outline-danger' },
        ];
      case ORDER_STATUSES.PICKUP_PENDING:
        return [
          { label: 'Confirm Picked Up', nextStatus: ORDER_STATUSES.PICKED_UP, variant: 'orange' },
        ];
      case ORDER_STATUSES.PICKED_UP:
        return [
          { label: 'Start Delivery', nextStatus: ORDER_STATUSES.OUT_FOR_DELIVERY, variant: 'navy' },
        ];
      case ORDER_STATUSES.OUT_FOR_DELIVERY:
        return [
          { label: 'Mark Completed', nextStatus: ORDER_STATUSES.COMPLETED, variant: 'success' },
        ];
      default:
        return [];
    }
  },
};
