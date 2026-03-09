export interface Listing {
  id: number;
  seller_id: number;
  category_id: number | null;
  title: string;
  description: string;
  price_cents: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ListingsPageData {
  page: number;
  page_size: number;
  total: number;
  items: Listing[];
}

export interface ListingEnvelope {
  code: string;
  message: string;
  data: Listing;
}

export interface ListingsPageEnvelope {
  code: string;
  message: string;
  data: ListingsPageData;
}

export interface GetListingsParams {
  keyword?: string;
  category_id?: number;
  page?: number;
  page_size?: number;
}

export interface CreateListingRequest {
  title: string;
  description: string;
  price_cents: number;
  category_id?: number | null;
  publish?: boolean;
}
