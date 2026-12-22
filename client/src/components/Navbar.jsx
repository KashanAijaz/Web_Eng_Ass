import { Search, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar({ searchQuery, onSearchChange, onJumpToOrder }) {
  const { itemCount, total } = useCart();

  return (
    <header className="topbar">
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

      <button type="button" className="cart-pill" onClick={onJumpToOrder}>
        <ShoppingCart size={16} />
        <span>Rs. {total.toLocaleString()}</span>
        <span className="cart-pill-count">{itemCount}</span>
      </button>
    </header>
  );
}
