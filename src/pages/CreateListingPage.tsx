import axios from 'axios';
import { FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createListing } from '../api/listings';
import { isLoggedIn } from '../utils/auth';

function parsePriceToCents(priceText: string) {
  const parsed = Number(priceText);

  if (Number.isNaN(parsed) || parsed < 0) {
    return null;
  }

  return Math.round(parsed * 100);
}

export function CreateListingPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const priceCents = parsePriceToCents(price);
    if (priceCents === null) {
      setErrorMessage('Please enter a valid price.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMessage('');

      await createListing({
        title,
        description,
        price_cents: priceCents,
        publish: true
      });

      navigate('/me/listings', { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message ?? 'Failed to create listing.');
      } else {
        setErrorMessage('Failed to create listing.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="content-card form-card">
      <h1>Create Listing</h1>
      <p className="page-desc">Fill in title, description and price, then publish the listing.</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>Title</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter listing title"
            required
          />
        </label>

        <label>
          <span>Description</span>
          <textarea
            className="form-textarea"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter listing description"
            rows={6}
            required
          />
        </label>

        <label>
          <span>Price</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="Enter price, e.g. 99.99"
            required
          />
        </label>

        {errorMessage ? <div className="error-text">{errorMessage}</div> : null}

        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting ? 'Publishing...' : 'Publish Listing'}
        </button>
      </form>
    </div>
  );
}
