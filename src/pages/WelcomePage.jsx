export default function WelcomePage({ onEnter, theme, onToggleTheme }) {
  return (
    <main className="page welcome">
      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} mode`}
        aria-pressed={theme === 'night'}
      >
        {theme === 'day' ? '☾' : '☀'}
      </button>

      <h1 className="wordmark">Caelum</h1>
      <p className="tagline">Leave a thought behind. Watch it rise.</p>
      <p className="sub">
        Every message becomes a small balloon, drifting through a quiet sky.
        Anonymous, and meant to be found by chance.
      </p>
      <button className="btn" onClick={onEnter}>Enter the sky</button>
    </main>
  );
}