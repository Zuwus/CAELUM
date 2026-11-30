import { useEffect } from 'react';

export default function MessagePopup({ message, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="scrim" onClick={onClose}>
      <article className="card" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {message.title && <h2 className="card-title">{message.title}</h2>}
        <p className="card-body">{message.body}</p>
        <button className="link-btn" onClick={onClose} autoFocus>Close</button>
      </article>
    </div>
  );
}
