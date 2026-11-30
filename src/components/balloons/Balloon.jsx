import { memo } from 'react';

const COLORS = ['#ef6f6c', '#f4b860', '#6cc5b0', '#7ea7e8', '#b58be0', '#f09bb5', '#8fcf7a'];

function Balloon({ message, index, delay, onSelect }) {
  const color = COLORS[index % COLORS.length];
  const accent = COLORS[(index + 3) % COLORS.length];
  const duration = 70 + ((index * 37) % 30); // 70-99s: slow and slightly varied
  const sway = 7 + ((index * 5) % 5);

  return (
    <div
      className="balloon-lane"
      style={{ left: `${message.x}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      <button
        type="button"
        className="balloon-hit"
        aria-label={`Open message${message.title ? `: ${message.title}` : ''}`}
        onClick={() => onSelect(message)}
        style={{ animationDuration: `${sway}s`, animationDelay: `${-index * 1.7}s` }}
      >
        <svg className="balloon-art" viewBox="0 0 30 44" width="30" height="44">
          <path d="M15 1C7 1 2 7 2 14c0 8 6 14 10 17h6c4-3 10-9 10-17C28 7 23 1 15 1Z" fill={color} />
          <path d="M15 1c-4 4-5 20-3 30h6c2-10 1-26-3-30Z" fill={accent} opacity=".75" />
          <path d="M12 31l1 5M18 31l-1 5" stroke="#6b5a4a" strokeWidth=".7" />
          <rect x="12.5" y="36" width="5" height="4" rx="1" fill="#8a6a4a" />
        </svg>
      </button>
    </div>
  );
}
export default memo(Balloon);
