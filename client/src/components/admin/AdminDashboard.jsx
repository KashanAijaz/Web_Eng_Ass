export default function AdminDashboard({ stats }) {
  return (
    <section className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">Total Dishes</div>
        <div className="stat-value">{stats.totalDishes}</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Total Orders</div>
        <div className="stat-value">{stats.totalOrders}</div>
      </div>

      <div className="stat-card highlight">
        <div className="stat-label">Total Revenue</div>
        <div className="stat-value">Rs. {Number(stats.totalRevenue).toLocaleString()}</div>
      </div>
    </section>
  );
}
