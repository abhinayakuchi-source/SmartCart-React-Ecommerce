export default function Rating({ rate = 0, count = 0 }) {
  const full = Math.round(rate);
  return (
    <span className="rating" aria-label={`Rated ${rate} out of 5 from ${count} reviews`}>
      <span className="rating-stars" aria-hidden="true">
        {'★'.repeat(full)}
        <span className="rating-off">{'★'.repeat(5 - full)}</span>
      </span>
      <span className="rating-text">{rate.toFixed(1)} ({count})</span>
    </span>
  );
}
