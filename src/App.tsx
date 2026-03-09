import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CreateListingPage } from './pages/CreateListingPage';
import { ListingDetailPage } from './pages/ListingDetailPage';
import { LoginPage } from './pages/LoginPage';
import { MyListingsPage } from './pages/MyListingsPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { RegisterPage } from './pages/RegisterPage';
import { ListingsPage } from './pages/ListingsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ListingsPage />} />
        <Route path="/listings/create" element={<CreateListingPage />} />
        <Route path="/listings/:id" element={<ListingDetailPage />} />
        <Route path="/me/listings" element={<MyListingsPage />} />
        <Route path="/me/orders" element={<MyOrdersPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
