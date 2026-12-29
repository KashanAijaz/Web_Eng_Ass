import {
  Flame,
  LayoutDashboard,
  PlusCircle,
  ReceiptText,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Sidebar({ mode, activeSection, onSelectSection, onToggleMode }) {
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

      {mode === 'admin' ? (
        <>
          <div className="mode-tag">Admin Portal</div>
          <nav className="side-nav">
            <button
              type="button"
              className={`side-link ${activeSection === 'dashboard' ? 'active' : ''}`}
              onClick={() => onSelectSection('dashboard')}
            >
              <span className="side-link-left">
                <LayoutDashboard size={17} />
                <span>Dashboard</span>
              </span>
            </button>
            <button
              type="button"
              className={`side-link ${activeSection === 'menu-mgmt' ? 'active' : ''}`}
              onClick={() => onSelectSection('menu-mgmt')}
            >
              <span className="side-link-left">
                <UtensilsCrossed size={17} />
                <span>Menu Mgmt</span>
              </span>
            </button>
            <button
              type="button"
              className={`side-link ${activeSection === 'add-dish' ? 'active' : ''}`}
              onClick={() => onSelectSection('add-dish')}
            >
              <span className="side-link-left">
                <PlusCircle size={17} />
                <span>Add Dish</span>
              </span>
            </button>
            <button
              type="button"
              className={`side-link ${activeSection === 'orders' ? 'active' : ''}`}
              onClick={() => onSelectSection('orders')}
            >
              <span className="side-link-left">
                <ReceiptText size={17} />
                <span>Orders</span>
              </span>
            </button>
            <button type="button" className="side-link" onClick={onToggleMode}>
              <span className="side-link-left">
                <ShoppingBag size={17} />
                <span>User View</span>
              </span>
            </button>
          </nav>
        </>
      ) : (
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
      )}

      <div className="sidebar-footer">
        <strong>ATK Karahi & Handi</strong>
        <br />
        Kashan · Taha · Ahad
      </div>
    </aside>
  );
}
