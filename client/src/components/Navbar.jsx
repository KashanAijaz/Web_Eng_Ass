import { ArrowLeftRight, Search, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar({
  mode,
  searchQuery,
  onSearchChange,
  onJumpToOrder,
  onToggleMode,
}) {
  const { itemCount, total } = useCart();

  return (
    <header className="topbar">
      {mode === 'admin' ? (
        <div className="admin-heading">
          <h1>Admin Dashboard</h1>
          <p>Manage menu items and track live orders from MySQL</p>
        </div>
      ) : (
        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search karahi, handi, naan..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      )}

      <div className="topbar-actions">
        <button type="button" className="toggle-mode-btn" onClick={onToggleMode}>
          <ArrowLeftRight size={15} />
          <span>{mode === 'admin' ? 'User View' : 'Admin View'}</span>
        </button>

        {mode === 'user' && (
          <button type="button" className="cart-pill" onClick={onJumpToOrder}>
            <ShoppingCart size={16} />
            <span>Rs. {total.toLocaleString()}</span>
            <span className="cart-pill-count">{itemCount}</span>
          </button>
        )}
      </div>
    </header>
  );
}
