import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getListingDetail } from '../api/listings';
import { createOrder } from '../api/orders';
import type { Listing } from '../types/listing';
import { isLoggedIn } from '../utils/auth';

function formatPrice(priceCents: number) {
  return `CNY ${(priceCents / 100).toFixed(2)}`;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleString();
}

export function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [purchaseMessage, setPurchaseMessage] = useState('');

  useEffect(() => {
    async function fetchListingDetail() {
      if (!id) {
        setErrorMessage('Listing id is missing.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setErrorMessage('');
        const response = await getListingDetail(id);
        setListing(response.data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setErrorMessage(error.response?.data?.message ?? 'Failed to load listing detail.');
        } else {
          setErrorMessage('Failed to load listing detail.');
        }
      } finally {
        setLoading(false);
      }
    }

    void fetchListingDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="content-card">
        <h1>Listing Detail</h1>
        <p className="page-desc">Loading...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="content-card">
        <h1>Listing Detail</h1>
        <div className="error-text">{errorMessage}</div>
        <p className="detail-back-link">
          <Link to="/">Back to listings</Link>
        </p>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="content-card">
        <h1>Listing Detail</h1>
        <p className="page-desc">Listing not found.</p>
      </div>
    );
  }

  const handleBuy = async () => {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }

    try {
      setPurchaseLoading(true);
      setPurchaseMessage('');
      await createOrder({ listing_id: listing.id });
      navigate('/me/orders');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setPurchaseMessage(error.response?.data?.message ?? 'Failed to create order.');
      } else {
        setPurchaseMessage('Failed to create order.');
      }
    } finally {
      setPurchaseLoading(false);
    }
  };

  return (
    <div className="content-card detail-card">
      <p className="detail-back-link">
        <Link to="/">Back to listings</Link>
      </p>

      <h1>{listing.title}</h1>
      <p className="detail-price">{formatPrice(listing.price_cents)}</p>
      <div className="detail-actions">
        <button className="primary-button" disabled={purchaseLoading} onClick={handleBuy} type="button">
          {purchaseLoading ? 'Buying...' : 'Buy'}
        </button>
        {purchaseMessage ? <div className="error-text inline-error">{purchaseMessage}</div> : null}
      </div>

      <div className="detail-section">
        <h2>Description</h2>
        <p>{listing.description || 'No description'}</p>
      </div>

      <div className="detail-grid">
        <div className="detail-item">
          <span className="detail-label">Listing ID</span>
          <span>{listing.id}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Seller ID</span>
          <span>{listing.seller_id}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Category ID</span>
          <span>{listing.category_id ?? 'None'}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Status</span>
          <span>{listing.status}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Created At</span>
          <span>{formatDate(listing.created_at)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Updated At</span>
          <span>{formatDate(listing.updated_at)}</span>
        </div>
      </div>
    </div>
  );
}
