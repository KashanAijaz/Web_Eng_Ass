import { AlertTriangle } from 'lucide-react';

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state-box error" role="alert">
      <AlertTriangle size={28} />
      <h3>Could not load the menu</h3>
      <p>{message}</p>
      <button type="button" className="retry-btn" onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
}
