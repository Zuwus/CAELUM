
import { memo } from 'react';

function Balloon({ message, index, delay, onSelect }) {
  const duration = 70 + ((index * 37) % 30);
  const sway = 7 + ((index * 5) % 5);

  return (
    <div
      className="balloon-lane"
      style={{
        left: `${message.x}%`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    >
      <button
        type="button"
        className="balloon-hit"
        aria-label={`Open message${message.title ? `: ${message.title}` : ''}`}
        onClick={() => onSelect(message)}
        style={{
          animationDuration: `${sway}s`,
          animationDelay: `${-index * 1.7}s`,
        }}
      >
        <svg
          className="balloon-art"
          viewBox="0 0 40 56"
          width="40"
          height="56"
          aria-hidden="true"
        >
          {/* Main balloon envelope */}
          <path
            d="M20 1C9 1 2 9 2 19c0 11 9 20 14 25h8c5-5 14-14 14-25C38 9 31 1 20 1Z"
            fill="#D94B4B"
          />

          {/* White center stripe */}
          <path
            d="M20 1c-5 6-7 17-5 43h10c2-26 0-37-5-43Z"
            fill="#FFF9F2"
          />

          {/* Balloon rim */}
          <path
            d="M14 44h12l-2 5h-8Z"
            fill="#B83D3D"
          />

          {/* Ropes */}
          <path
            d="M16 49l2 4m6-4-2 4"
            stroke="#8B674E"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Basket */}
          <rect
            x="17"
            y="52"
            width="6"
            height="3.5"
            rx="1"
            fill="#9B7555"
          />
        </svg>
      </button>
    </div>
  );
}

export default memo(Balloon);