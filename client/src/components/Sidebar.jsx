import { Flame, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Sidebar({ activeSection, onSelectSection }) {
  const { itemCount } = useCart();

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Flame size={20} />
        </div>
        <div>
          <div className="brand-name">ATK Karahi</div>
          <div className="brand-sub">& Handi Kitchen</div>
        </div>
      </div>

      <nav className="side-nav">
        <button
          type="button"
          className={`side-link ${activeSection === 'menu' ? 'active' : ''}`}
          onClick={() => onSelectSection('menu')}
        >
          <span className="side-link-left">
            <UtensilsCrossed size={17} />
            <span>Our Menu</span>
          </span>
        </button>

        <button
          type="button"
          className={`side-link ${activeSection === 'order' ? 'active' : ''}`}
          onClick={() => onSelectSection('order')}
        >
          <span className="side-link-left">
            <ShoppingBag size={17} />
            <span>My Order</span>
          </span>
          {itemCount > 0 && <span className="side-badge">{itemCount}</span>}
        </button>
      </nav>

      <div className="sidebar-footer">
        <strong>ATK Karahi & Handi</strong>
        <br />
        Kashan · Taha · Ahad
      </div>
    </aside>
  );
}
