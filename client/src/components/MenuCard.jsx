import { useCart } from '../context/CartContext';

export default function MenuCard({ dish }) {
  const { addItem, isInCart } = useCart();
  const added = isInCart(dish.id);
  const soldOut = !dish.is_available;

  let buttonLabel = 'Add to Order';
  if (soldOut) buttonLabel = 'Sold Out';
  else if (added) buttonLabel = 'Added ✓';

  return (
    <article className={`dish-card ${soldOut ? 'sold-out' : ''}`}>
      <div className="dish-card-top">
        <span className="cat-pill">{dish.category}</span>
        {soldOut && <span className="sold-badge">Sold out</span>}
      </div>

      <h3 className="dish-title">{dish.name}</h3>
      <p className="dish-desc">{dish.description}</p>
      <div className="dish-price">Rs. {Number(dish.price).toLocaleString()}</div>

      <button
        type="button"
        className={`add-btn ${added ? 'added' : ''}`}
        disabled={soldOut || added}
        onClick={() => addItem(dish)}
      >
        {buttonLabel}
      </button>
    </article>
  );
}
