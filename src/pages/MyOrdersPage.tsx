import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMyOrders } from '../api/orders';
import type { Order } from '../types/order';
import { isLoggedIn } from '../utils/auth';

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleString();
}

export function MyOrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { replace: true });
      return;
    }

    async function fetchOrders() {
      try {
        setLoading(true);
        setErrorMessage('');
        const response = await getMyOrders({ page: 1, page_size: 20 });
        setOrders(response.data.items);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setErrorMessage(error.response?.data?.message ?? 'Failed to load your orders.');
        } else {
          setErrorMessage('Failed to load your orders.');
        }
      } finally {
        setLoading(false);
      }
    }

    void fetchOrders();
  }, [navigate]);

  return (
    <div className="content-card listings-card">
      <h1>My Orders</h1>
      <p className="page-desc">This page shows the orders you have created.</p>

      {loading ? <p className="page-desc">Loading...</p> : null}
      {errorMessage ? <div className="error-text">{errorMessage}</div> : null}

      {!loading && !errorMessage && orders.length === 0 ? (
        <div className="placeholder-box">You have not created any orders yet.</div>
      ) : null}

      <div className="order-list">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-card-header">
              <h2>Order #{order.id}</h2>
              <span className="listing-status">{order.status}</span>
            </div>

            <div className="order-meta">
              <span>Listing ID: {order.listing_id}</span>
              <span>Buyer ID: {order.buyer_id}</span>
              <span>Seller ID: {order.seller_id}</span>
              <span>Created At: {formatDate(order.created_at)}</span>
            </div>

            <Link className="text-link" to={`/listings/${order.listing_id}`}>
              View Listing
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
