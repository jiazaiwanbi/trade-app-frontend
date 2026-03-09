export interface Order {
  id: number;
  listing_id: number;
  buyer_id: number;
  seller_id: number;
  status: 'created' | 'cancelled' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface OrdersPageData {
  page: number;
  page_size: number;
  total: number;
  items: Order[];
}

export interface OrderEnvelope {
  code: string;
  message: string;
  data: Order;
}

export interface OrdersPageEnvelope {
  code: string;
  message: string;
  data: OrdersPageData;
}

export interface CreateOrderRequest {
  listing_id: number;
}

export interface GetOrdersParams {
  page?: number;
  page_size?: number;
}
