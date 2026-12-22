export default function Loader({ message = 'Loading menu from kitchen...' }) {
  return (
    <div className="state-box" role="status">
      <div className="spinner" />
      <h3>Just a moment</h3>
      <p>{message}</p>
    </div>
  );
}
