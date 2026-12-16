export default function Popup({ title, children, actions }) {
  return (
    <div className="popup-backdrop" role="dialog" aria-modal="true" aria-labelledby="popup-title">
      <div className="popup">
        <h2 id="popup-title">{title}</h2>
        {children}
        <div className="popup-actions">{actions}</div>
      </div>
    </div>
  );
}