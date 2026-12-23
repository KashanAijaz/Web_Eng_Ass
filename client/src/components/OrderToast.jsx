export default function OrderToast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast-banner" role="status">
      <span>{message}</span>
      <button type="button" className="toast-close" onClick={onClose}>
        Dismiss
      </button>
    </div>
  );
}
