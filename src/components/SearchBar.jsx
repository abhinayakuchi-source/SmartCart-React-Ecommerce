export default function SearchBar({ value, onChange, onSubmit, placeholder = 'Search products…', large = false }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(value);
  };
  return (
    <form className={`searchbar ${large ? 'searchbar-large' : ''}`} onSubmit={handleSubmit} role="search">
      <span className="searchbar-icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
      />
      {value && !onSubmit && (
        <button type="button" className="searchbar-clear" onClick={() => onChange('')} aria-label="Clear search">×</button>
      )}
      {onSubmit && <button type="submit" className="btn btn-primary">Search</button>}
    </form>
  );
}
