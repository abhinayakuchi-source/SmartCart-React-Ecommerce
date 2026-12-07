import { useShop } from '../context/ShopContext.jsx';

export default function Toast() {
  const { toasts, dismissToast } = useShop();
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span className="toast-icon">{t.type === 'info' ? 'ℹ️' : '✅'}</span>
          <span>{t.message}</span>
          <button onClick={() => dismissToast(t.id)} aria-label="Dismiss notification">×</button>
        </div>
      ))}
    </div>
  );
}
