import { categoryLabel } from '../data/products.js';

export default function CategoryFilter({ categories, active, onChange }) {
  const options = ['all', ...categories];
  return (
    <div className="chips" role="group" aria-label="Filter by category">
      {options.map((c) => (
        <button
          key={c}
          className={`chip ${active === c ? 'active' : ''}`}
          onClick={() => onChange(c)}
          aria-pressed={active === c}
        >
          {c === 'all' ? 'All' : categoryLabel(c)}
        </button>
      ))}
    </div>
  );
}
