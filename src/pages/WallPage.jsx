import { useCallback, useEffect, useState } from 'react';
import BalloonField from '../components/balloons/BalloonField.jsx';
import MessageForm from '../components/message/MessageForm.jsx';
import MessagePopup from '../components/message/MessagePopup.jsx';
import useMessages from '../hooks/useMessages.js';

  export default function WallPage({ onBack, theme, onToggleTheme }) {  const { messages, loading, loadError, reload, add } = useMessages();
  const [selected, setSelected] = useState(null);
  const [composing, setComposing] = useState(false);
  const [notice, setNotice] = useState('');

  const select = useCallback((message) => setSelected(message), []);
  const close = useCallback(() => setSelected(null), []);
  const cancelCompose = useCallback(() => setComposing(false), []);

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 4000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const submit = async (draft) => {
    await add(draft);
    setComposing(false);
    setNotice('Your balloon is on its way up.');
  };

  return (
    <main className="page wall">
      <button
      className="theme-toggle"
      type="button"
      onClick={onToggleTheme}
      aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} mode`}
  aria-pressed={theme === 'night'}
>
  {theme === 'day' ? '☾' : '☀'}
</button>
      <header className="wall-bar">
        <button className="link-btn wordmark-sm" type="button" onClick={onBack}>Caelum</button>
      </header>

      {loading && <p className="wall-status" role="status">Gathering messages…</p>}
      {loadError && (
        <div className="wall-status wall-error" role="alert">
          <p>{loadError}</p>
          <button className="link-btn" type="button" onClick={reload}>Try again</button>
        </div>
      )}
      {!loading && !loadError && <BalloonField messages={messages} onSelect={select} />}

      <footer className="wall-foot">
        <button className="btn" type="button" onClick={() => setComposing(true)}>Leave a thought</button>
      </footer>

      {notice && <p className="notice" role="status">{notice}</p>}
      {selected && <MessagePopup message={selected} onClose={close} />}
      {composing && <MessageForm onSubmit={submit} onCancel={cancelCompose} />}
    </main>
  );
}
