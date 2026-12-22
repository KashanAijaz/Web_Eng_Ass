export default function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="filter-bar">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
