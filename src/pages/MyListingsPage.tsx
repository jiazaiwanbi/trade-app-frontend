import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMyListings } from '../api/listings';
import type { Listing } from '../types/listing';
import { isLoggedIn } from '../utils/auth';

function formatPrice(priceCents: number) {
  return `CNY ${(priceCents / 100).toFixed(2)}`;
}

export function MyListingsPage() {
  const navigate = useNavigate();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { replace: true });
      return;
    }

    async function fetchMyListings() {
      try {
        setLoading(true);
        setErrorMessage('');
        const response = await getMyListings({ page: 1, page_size: 20 });
        setListings(response.data.items);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setErrorMessage(error.response?.data?.message ?? 'Failed to load your listings.');
        } else {
          setErrorMessage('Failed to load your listings.');
        }
      } finally {
        setLoading(false);
      }
    }

    void fetchMyListings();
  }, [navigate]);

  return (
    <div className="content-card listings-card">
      <div className="page-header-row">
        <div>
          <h1>My Listings</h1>
          <p className="page-desc">These are the listings you have created.</p>
        </div>
        <Link className="primary-link" to="/listings/create">
          Create New
        </Link>
      </div>

      {loading ? <p className="page-desc">Loading...</p> : null}
      {errorMessage ? <div className="error-text">{errorMessage}</div> : null}

      {!loading && !errorMessage && listings.length === 0 ? (
        <div className="placeholder-box">You have not created any listings yet.</div>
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
              <span>ID #{listing.id}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
