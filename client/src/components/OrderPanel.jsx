import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function OrderPanel({ onSubmitOrder, submitting }) {
  const { items, removeItem, itemCount, total } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [formError, setFormError] = useState('');

  async function handlePlaceOrder(e) {
    e.preventDefault();
    setFormError('');

    if (items.length === 0) {
      setFormError('Add at least one dish first.');
      return;
    }
    if (!customerName.trim()) {
      setFormError('Please enter your name.');
      return;
    }

    const ok = await onSubmitOrder(customerName.trim(), items);
    if (ok) {
      setCustomerName('');
    }
  }

  return (
    <aside id="order-panel" className="order-panel">
      <div className="order-header">
        <h2>My Order</h2>
        <span>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className="order-list">
        {items.length === 0 ? (
          <div className="order-empty">
            Your plate is empty. Pick a karahi, handi, or starter from the menu.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="order-item">
              <div className="order-item-info">
                <div className="order-item-name">{item.name}</div>
                <div className="order-item-meta">
                  {item.category} · Rs. {Number(item.price).toLocaleString()}
                </div>
              </div>
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <form className="order-footer" onSubmit={handlePlaceOrder}>
        <div className="summary-row">
          <span>Items</span>
          <span>{itemCount}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>Rs. {total.toLocaleString()}</span>
        </div>

        <input
          type="text"
          className="name-input"
          placeholder="Your name (e.g. Ali)"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        {formError && <p className="order-error">{formError}</p>}

        <button
          type="submit"
          className="place-btn"
          disabled={submitting || items.length === 0}
        >
          {submitting ? 'Placing order...' : 'Place Order →'}
        </button>

        <p className="order-note">Saved straight to MySQL database</p>
      </form>
    </aside>
  );
}
