import { EmptyState } from '../components/States.jsx';

export default function NotFound() {
  return (
    <div className="container page">
      <EmptyState icon="🧭" title="404 – Page not found" text="The page you're looking for doesn't exist or has moved." actionLabel="Back to home" actionTo="/" />
    </div>
  );
}
