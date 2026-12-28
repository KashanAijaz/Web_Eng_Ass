import { useState } from 'react';

const DEFAULT_CATEGORIES = ['Karahi', 'Handi', 'BBQ & Starters', 'Tandoor & Breads', 'Drinks'];

export default function AddDishForm({ onAddDish, busy }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Karahi');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Dish name is required.');
      return;
    }
    if (!category.trim()) {
      setError('Category is required.');
      return;
    }
    if (!price || Number(price) <= 0) {
      setError('Enter a valid price in Rs.');
      return;
    }

    const ok = await onAddDish({
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      price: Number(price),
      is_available: isAvailable ? 1 : 0,
    });

    if (ok) {
      setName('');
      setPrice('');
      setDescription('');
      setIsAvailable(true);
    }
  }

  return (
    <div id="admin-add" className="admin-panel">
      <div className="admin-panel-head">
        <h2>Add a Dish</h2>
        <span>POST /api/menu</span>
      </div>

      <form className="add-dish-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-input"
          placeholder="Dish name (e.g. Chicken Achari Karahi)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="form-row-2">
          <input
            list="atk-categories"
            className="form-input"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <datalist id="atk-categories">
            {DEFAULT_CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>

          <input
            type="number"
            min="1"
            className="form-input"
            placeholder="Price (Rs.)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <input
          type="text"
          className="form-input"
          placeholder="Short description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="form-check">
          <input
            type="checkbox"
            checked={isAvailable}
            onChange={(e) => setIsAvailable(e.target.checked)}
          />
          Available for ordering
        </label>

        {error && <p className="order-error">{error}</p>}

        <button type="submit" className="place-btn" disabled={busy}>
          {busy ? 'Saving...' : 'Save to Menu'}
        </button>
      </form>
    </div>
  );
}
