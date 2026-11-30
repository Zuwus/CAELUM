import { useEffect, useState } from 'react';
import { BODY_MAX, TITLE_MAX, len, validate } from '../../utils/validation.js';

export default function MessageForm({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !busy) onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [busy, onCancel]);

  const send = async (event) => {
    event.preventDefault();
    const found = validate({ title, body });
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await onSubmit({ title: title.trim(), body: body.trim() });
    } catch {
      setErrors({ body: 'Could not send. Try again in a moment.' });
      setBusy(false);
    }
  };

  const cancel = () => {
    if (!busy) onCancel();
  };

  return (
    <div className="scrim" onClick={cancel}>
      <form
        className="card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="message-form-title"
        onSubmit={send}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="message-form-title" className="card-title">Leave a thought</h2>

        <label className="field">
          <span>Title <em>(optional)</em></span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'title-error title-count' : 'title-count'}
          />
          <small id="title-count" className={len(title) > TITLE_MAX ? 'over' : ''}>
            {len(title)}/{TITLE_MAX}
          </small>
        </label>
        {errors.title && <p id="title-error" className="error" role="alert">{errors.title}</p>}

        <label className="field">
          <span>Message</span>
          <textarea
            rows={5}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            autoFocus
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? 'body-error body-count' : 'body-count'}
          />
          <small id="body-count" className={len(body) > BODY_MAX ? 'over' : ''}>
            {len(body)}/{BODY_MAX}
          </small>
        </label>
        {errors.body && <p id="body-error" className="error" role="alert">{errors.body}</p>}

        <div className="actions">
          <button className="link-btn" type="button" onClick={cancel} disabled={busy}>Cancel</button>
          <button className="btn" type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Release balloon'}
          </button>
        </div>
      </form>
    </div>
  );
}
