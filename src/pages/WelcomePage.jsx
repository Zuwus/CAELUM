export default function WelcomePage({ onEnter }) {
  return (
    <main className="page welcome">
      <h1 className="wordmark">Caelum</h1>
      <p className="tagline">Leave a thought behind. Watch it rise.</p>
      <p className="sub">Every message becomes a small balloon, drifting through a quiet sky. Anonymous, and meant to be found by chance.</p>
      <button className="btn" onClick={onEnter}>Enter the sky</button>
    </main>
  );
}
