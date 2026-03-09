import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getListings } from '../api/listings';
import type { Listing } from '../types/listing';

function formatPrice(priceCents: number) {
  return `CNY ${(priceCents / 100).toFixed(2)}`;
}

export function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function fetchListings() {
      try {
        setLoading(true);
        setErrorMessage('');
        const response = await getListings({ page: 1, page_size: 20 });
        setListings(response.data.items);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setErrorMessage(error.response?.data?.message ?? 'Failed to load listings.');
        } else {
          setErrorMessage('Failed to load listings.');
        }
      } finally {
        setLoading(false);
      }
    }

    void fetchListings();
  }, []);

  return (
    <div className="content-card listings-card">
      <h1>Listings</h1>
      <p className="page-desc">Browse published listings and click a card to open the detail page.</p>

      {loading ? <p className="page-desc">Loading...</p> : null}
      {errorMessage ? <div className="error-text">{errorMessage}</div> : null}

      {!loading && !errorMessage && listings.length === 0 ? (
        <div className="placeholder-box">No listings found.</div>
      ) : null}

      <div className="listing-grid">
        {listings.map((listing) => (
          <Link className="listing-card" key={listing.id} to={`/listings/${listing.id}`}>
            <div className="listing-card-header">
              <h2>{listing.title}</h2>
              <span className="listing-status">{listing.status}</span>
            </div>

            <p className="listing-desc">{listing.description || 'No description'}</p>

            <div className="listing-card-footer">
              <strong>{formatPrice(listing.price_cents)}</strong>
              <span>Seller #{listing.seller_id}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
