import { http } from './http';
import type {
  CreateListingRequest,
  GetListingsParams,
  ListingEnvelope,
  ListingsPageEnvelope
} from '../types/listing';

export async function getListings(params: GetListingsParams = {}) {
  const response = await http.get<ListingsPageEnvelope>('/api/v1/listings', { params });
  return response.data;
}

export async function getListingDetail(id: string | number) {
  const response = await http.get<ListingEnvelope>(`/api/v1/listings/${id}`);
  return response.data;
}

export async function createListing(payload: CreateListingRequest) {
  const response = await http.post<ListingEnvelope>('/api/v1/listings', payload);
  return response.data;
}

export async function getMyListings(params: GetListingsParams = {}) {
  const response = await http.get<ListingsPageEnvelope>('/api/v1/users/me/listings', { params });
  return response.data;
}
