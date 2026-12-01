import { memo } from 'react';

const CLOUDS = [
  [8, 220, 190, -40, 0.85],
  [22, 150, 240, -150, 0.6],
  [36, 280, 210, -90, 0.7],
  [52, 180, 260, -20, 0.55],
  [64, 240, 200, -170, 0.75],
  [78, 160, 230, -110, 0.5],
  [88, 260, 250, -60, 0.65],
];

const STARS = Array.from({ length: 65 }, (_, i) => ({
  left: `${(i * 37.7 + 11) % 100}%`,
  top: `${(i * 23.9 + 7) % 90}%`,
  size: i % 5 === 0 ? 3 : 2,
  delay: `${(i * 0.73) % 5}s`,
  opacity: 0.4 + ((i * 13) % 6) * 0.1,
}));

function Sky({ theme }) {
  return (
    <div className={`sky sky-${theme}`} aria-hidden="true">
      {theme === 'night' && (
        <>
          <div className="stars">
            {STARS.map((star, i) => (
              <span
                key={i}
                className="star"
                style={{
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                  opacity: star.opacity,
                  animationDelay: star.delay,
                }}
              />
            ))}
          </div>

          <div className="moon" />
        </>
      )}

      {CLOUDS.map(([top, w, dur, delay, o], i) => (
        <div
          key={i}
          className="cloud"
          style={{
            top: `${top}%`,
            width: w,
            height: w * 0.28,
            opacity: o,
            animationDuration: `${dur}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default memo(Sky);