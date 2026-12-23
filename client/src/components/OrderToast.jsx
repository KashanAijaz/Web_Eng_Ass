export default function OrderToast({ message, variant = 'success', onClose }) {
  if (!message) return null;

  return (
    <div className={`toast-banner ${variant === 'error' ? 'error' : ''}`} role="status">
      <span>{message}</span>
      <button type="button" className="toast-close" onClick={onClose}>
        Dismiss
      </button>
    </div>
  );
}
