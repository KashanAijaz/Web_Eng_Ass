import { useEffect, useMemo, useState } from 'react';
import {
  createDish,
  deleteDish,
  fetchMenu,
  fetchOrders,
  fetchStats,
  placeOrder,
  updateDish,
  updateOrderStatus,
} from './api';
import { useCart } from './context/CartContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import MenuCard from './components/MenuCard';
import Loader from './components/Loader';
import ErrorState from './components/ErrorState';
import OrderPanel from './components/OrderPanel';
import OrderToast from './components/OrderToast';
import AdminDashboard from './components/admin/AdminDashboard';
import MenuTable from './components/admin/MenuTable';
import AddDishForm from './components/admin/AddDishForm';
import OrdersPage from './components/admin/OrdersPage';

export default function App() {
  const { clearCart } = useCart();

  const [mode, setMode] = useState('user');
  const [activeSection, setActiveSection] = useState('menu');

  const [dishes, setDishes] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalDishes: 0, totalOrders: 0, totalRevenue: 0 });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionBusy, setActionBusy] = useState(false);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState({ message: '', variant: 'success' });

  function showToast(message, variant = 'success') {
    setToast({ message, variant });
  }

  async function loadUserMenu() {
    setLoading(true);
    setError('');
    try {
      const menuData = await fetchMenu();
      setDishes(menuData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadAdminData() {
    setLoading(true);
    setError('');
    try {
      const [menuData, orderData, statsData] = await Promise.all([
        fetchMenu(),
        fetchOrders(),
        fetchStats(),
      ]);
      setDishes(menuData);
      setOrders(orderData);
      setStats(statsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (mode === 'admin') {
      loadAdminData();
    } else {
      loadUserMenu();
    }
  }, [mode]);

  function handleToggleMode() {
    setToast({ message: '', variant: 'success' });
    setMode((prev) => {
      const next = prev === 'user' ? 'admin' : 'user';
      setActiveSection(next === 'admin' ? 'dashboard' : 'menu');
      return next;
    });
  }

  function handleSelectSection(section) {
    setActiveSection(section);
    const idMap = {
      order: 'order-panel',
      'menu-mgmt': 'admin-menu',
      'add-dish': 'admin-add',
      orders: 'admin-orders',
    };
    const target = idMap[section];
    if (target) {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const categories = useMemo(() => {
    const unique = new Set(dishes.map((dish) => dish.category));
    return ['All', ...Array.from(unique)];
  }, [dishes]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dishes.filter((dish) => {
      const matchesCat = activeCategory === 'All' || dish.category === activeCategory;
      const matchesSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q) ||
        (dish.description || '').toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [dishes, activeCategory, searchQuery]);

  async function handleSubmitOrder(customerName, items) {
    setActionBusy(true);
    try {
      const result = await placeOrder(customerName, items);
      clearCart();
      showToast(result.message || `Order #${result.orderId} placed!`, 'success');
      return true;
    } catch (err) {
      showToast(err.message || 'Could not place order.', 'error');
      return false;
    } finally {
      setActionBusy(false);
    }
  }

  async function handleAddDish(payload) {
    setActionBusy(true);
    try {
      await createDish(payload);
      await loadAdminData();
      showToast(`Added "${payload.name}" to menu.`);
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    } finally {
      setActionBusy(false);
    }
  }

  async function handleUpdateDish(id, payload) {
    setActionBusy(true);
    try {
      await updateDish(id, payload);
      await loadAdminData();
      showToast(`Updated "${payload.name}".`);
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    } finally {
      setActionBusy(false);
    }
  }

  async function handleDeleteDish(id) {
    setActionBusy(true);
    try {
      await deleteDish(id);
      await loadAdminData();
      showToast('Dish deleted from menu.');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    } finally {
      setActionBusy(false);
    }
  }

  async function handleToggleOrderStatus(orderId, nextStatus) {
    setActionBusy(true);
    try {
      await updateOrderStatus(orderId, nextStatus);
      await loadAdminData();
      showToast(`Order #${orderId} marked ${nextStatus}.`);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setActionBusy(false);
    }
  }

  return (
    <div className={`app-shell ${mode === 'admin' ? 'admin-mode' : ''}`}>
      <Sidebar
        mode={mode}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onToggleMode={handleToggleMode}
      />

      <main className="main-area">
        <Navbar
          mode={mode}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onJumpToOrder={() => handleSelectSection('order')}
          onToggleMode={handleToggleMode}
        />

        <OrderToast
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast({ message: '', variant: 'success' })}
        />

        {mode === 'admin' ? (
          <>
            {loading && <Loader message="Loading dashboard from MySQL..." />}
            {!loading && error && <ErrorState message={error} onRetry={loadAdminData} />}
            {!loading && !error && (
              <>
                <AdminDashboard stats={stats} />
                <MenuTable
                  dishes={dishes}
                  onUpdateDish={handleUpdateDish}
                  onDeleteDish={handleDeleteDish}
                  busy={actionBusy}
                />
                <div className="admin-grid-bottom">
                  <AddDishForm onAddDish={handleAddDish} busy={actionBusy} />
                  <OrdersPage
                    orders={orders}
                    onToggleStatus={handleToggleOrderStatus}
                    busy={actionBusy}
                  />
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <Hero
              tag="Fresh from the wok & clay pot"
              title="ATK Karahi & Handi"
              subtitle="Sizzling wok-cooked karahis, velvety clay-pot handis, and hot tandoori breads served fresh to order."
              highlights={['Chicken Karahi', 'White Handi', 'Makhni Handi']}
            />

            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />

            {loading && <Loader />}
            {!loading && error && <ErrorState message={error} onRetry={loadUserMenu} />}

            {!loading && !error && filteredDishes.length === 0 && (
              <div className="state-box">
                <h3>No matching dishes</h3>
                <p>Try a different category or clear your search.</p>
              </div>
            )}

            {!loading && !error && filteredDishes.length > 0 && (
              <section className="menu-grid">
                {filteredDishes.map((dish) => (
                  <MenuCard key={dish.id} dish={dish} />
                ))}
              </section>
            )}
          </>
        )}
      </main>

      {mode === 'user' && (
        <OrderPanel onSubmitOrder={handleSubmitOrder} submitting={actionBusy} />
      )}
    </div>
  );
}
