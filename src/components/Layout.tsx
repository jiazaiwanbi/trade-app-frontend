import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { clearAuth, getStoredUser, isLoggedIn } from '../utils/auth';

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  const currentUser = getStoredUser();

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          Trade App
        </Link>

        <nav className="nav-links">
          <Link className={location.pathname === '/' ? 'active' : ''} to="/">
            Listings
          </Link>

          {loggedIn ? (
            <>
              <Link className={location.pathname === '/listings/create' ? 'active' : ''} to="/listings/create">
                Create
              </Link>
              <Link className={location.pathname === '/me/listings' ? 'active' : ''} to="/me/listings">
                My Listings
              </Link>
              <Link className={location.pathname === '/me/orders' ? 'active' : ''} to="/me/orders">
                My Orders
              </Link>
              <span className="welcome-text">Hi, {currentUser?.nickname ?? currentUser?.email ?? 'User'}</span>
              <button className="link-button" onClick={handleLogout} type="button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className={location.pathname === '/login' ? 'active' : ''} to="/login">
                Login
              </Link>
              <Link className={location.pathname === '/register' ? 'active' : ''} to="/register">
                Register
              </Link>
            </>
          )}
        </nav>
      </header>

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}
