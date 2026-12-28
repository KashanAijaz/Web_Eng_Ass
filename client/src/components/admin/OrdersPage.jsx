function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-PK', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function OrdersPage({ orders, onToggleStatus, busy }) {
  return (
    <div id="admin-orders" className="admin-panel">
      <div className="admin-panel-head">
        <h2>Orders</h2>
        <span>Newest first · click chip to toggle</span>
      </div>

      {orders.length === 0 ? (
        <div className="order-empty">No orders placed yet.</div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const status = order.status || 'pending';
            const nextStatus = status === 'pending' ? 'delivered' : 'pending';
            const itemSummary = (order.items || [])
              .map((item) => `${item.dish_name} ×${item.quantity}`)
              .join(', ');

            return (
              <div key={order.id} className="order-row-card">
                <div className="order-row-main">
                  <div className="order-row-title">
                    #{order.id} — {order.customer_name}
                  </div>
                  <div className="order-row-items">{itemSummary || 'No items recorded'}</div>
                  <div className="order-row-date">{formatDate(order.created_at)}</div>
                </div>

                <div className="order-row-right">
                  <span className="order-row-total">
                    Rs. {Number(order.total_amount).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    className={`status-chip ${status}`}
                    disabled={busy}
                    title={`Mark as ${nextStatus}`}
                    onClick={() => onToggleStatus(order.id, nextStatus)}
                  >
                    {status}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
