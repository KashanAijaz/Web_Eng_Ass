import { useEffect, useMemo, useState } from 'react';
import { fetchMenu, placeOrder } from './api';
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

export default function App() {
  const { clearCart } = useCart();
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('menu');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState('');

  async function loadDishes() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchMenu();
      setDishes(data);
    } catch {
      setError('Unable to reach the backend server on port 4000. Make sure Express and MySQL are running.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDishes();
  }, []);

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
    setSubmitting(true);
    setConfirmation('');
    try {
      const result = await placeOrder(customerName, items);
      clearCart();
      setConfirmation(result.message || `Order #${result.orderId} placed!`);
      return true;
    } catch (err) {
      setError(err.message || 'Order failed. Please check the server and try again.');
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  function scrollToOrder() {
    setActiveSection('order');
    const el = document.getElementById('order-panel');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          if (sec === 'order') scrollToOrder();
        }}
      />

      <main className="main-area">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onJumpToOrder={scrollToOrder}
        />

        <OrderToast message={confirmation} onClose={() => setConfirmation('')} />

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

        {!loading && error && <ErrorState message={error} onRetry={loadDishes} />}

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
      </main>

      <OrderPanel onSubmitOrder={handleSubmitOrder} submitting={submitting} />
    </div>
  );
}
