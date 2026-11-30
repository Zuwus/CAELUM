import { memo, useMemo, useRef } from 'react';
import Balloon from './Balloon.jsx';

const PHI = 0.618033988749895;

// Golden-ratio lanes spread balloons across the width, limiting overlap.
const laneX = (index) => 6 + ((index * PHI) % 1) * 88;

function BalloonField({ messages, onSelect }) {
  // This component mounts after the initial fetch, so capture the true initial set.
  const initialIds = useRef(new Set(messages.map((message) => message.id)));

  const placed = useMemo(
    () => messages.map((message, index) => ({
      message: { ...message, x: laneX(index) },
      // Stagger the starting set; newly submitted balloons launch after a short pause.
      delay: initialIds.current.has(message.id) ? index * 6 : 3,
    })),
    [messages]
  );

  return (
    <div className="balloon-field">
      {placed.map(({ message, delay }, index) => (
        <Balloon
          key={message.id}
          message={message}
          index={index}
          delay={delay}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default memo(BalloonField);
