import { memo, useMemo, useState } from 'react';
import Balloon from './Balloon.jsx';

const PHI = 0.618033988749895;

// Golden-ratio lanes spread balloons across the width.
const laneX = (index) => 6 + ((index * PHI) % 1) * 88;

function BalloonField({ messages, onSelect }) {
  const [initialIds] = useState(
    () => new Set(messages.map((message) => message.id))
  );

  const placed = useMemo(
    () =>
      messages.map((message, index) => {
        const isInitial = initialIds.has(message.id);

        return {
          message: { ...message, x: laneX(index) },
          delay: isInitial ? index * 6 : 3,
          isNew: !isInitial,
        };
      }),
    [messages, initialIds]
  );

  return (
    <div className="balloon-field">
      {placed.map(({ message, delay, isNew }, index) => (
        <div key={message.id}>
          {isNew && (
            <div
              className="balloon-arrival-glow"
              style={{
                left: `${message.x}%`,
                animationDelay: `${delay}s`,
              }}
            />
          )}

          <Balloon
            message={message}
            index={index}
            delay={isNew ? delay + 0.7 : delay}
            isNew={isNew}
            onSelect={onSelect}
          />
        </div>
      ))}
    </div>
  );
}

export default memo(BalloonField);
