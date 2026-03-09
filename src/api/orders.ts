import { http } from './http';
import type { CreateOrderRequest, GetOrdersParams, OrderEnvelope, OrdersPageEnvelope } from '../types/order';

export async function createOrder(payload: CreateOrderRequest) {
  const response = await http.post<OrderEnvelope>('/api/v1/orders', payload);
  return response.data;
}

export async function getMyOrders(params: GetOrdersParams = {}) {
  const response = await http.get<OrdersPageEnvelope>('/api/v1/users/me/orders', { params });
  return response.data;
}
