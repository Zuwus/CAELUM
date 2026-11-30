import { memo } from 'react';

// top %, width px, duration s, negative delay s (clouds start already scattered), opacity
const CLOUDS = [
  [8, 220, 190, -40, 0.85], [22, 150, 240, -150, 0.6], [36, 280, 210, -90, 0.7],
  [52, 180, 260, -20, 0.55], [64, 240, 200, -170, 0.75], [78, 160, 230, -110, 0.5],
  [88, 260, 250, -60, 0.65],
];

function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {CLOUDS.map(([top, w, dur, delay, o], i) => (
        <div
          key={i}
          className="cloud"
          style={{ top: `${top}%`, width: w, height: w * 0.28, opacity: o,
                   animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
export default memo(Sky);
